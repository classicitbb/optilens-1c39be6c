import { sendManagedEmail } from '../_shared/email/managed-send.ts'

// Static intranet entry point: never put a ticket, customer, or order ID in mail.
const HELPDESK_URL = 'https://classicvisions.net/admin/helpdesk/tickets'
const SUBJECT = 'Urgent: Lab tickets need attention'
const BODY = 'One or more lab tickets have been open for more than 14 days. Please review the tickets marked Needs attention in OpticAdmin, update the next action, and close any that have been resolved.'

// deno-lint-ignore no-explicit-any
export async function processLabEscalations(db: any) {
  const { data: marked, error: queueError } = await db.rpc('queue_helpdesk_lab_escalations')
  if (queueError) throw new Error('Could not queue lab escalations')

  const lease = crypto.randomUUID()
  const { data: rows, error: claimError } = await db.rpc('claim_helpdesk_lab_escalation_mail', { p_lease: lease })
  if (claimError) throw new Error('Could not claim lab escalation mail')

  const results = { marked: Number(marked ?? 0), sent: 0, suppressed: 0, failed: 0 }
  for (const row of rows ?? []) {
    try {
      const result = await sendManagedEmail(db, {
        messageId: row.id,
        idempotencyKey: 'helpdesk-lab-escalation:' + row.id,
        to: row.recipient_email,
        subject: SUBJECT,
        text: BODY + '\n\n' + HELPDESK_URL,
        html: '<p>' + BODY + '</p><p><a href="' + HELPDESK_URL + '">Open OpticAdmin Helpdesk</a></p>',
        label: 'helpdesk-lab-escalation',
      })

      if (result.status === 'failed') {
        results.failed++
        continue
      }
      const { error } = await db.from('helpdesk_lab_escalation_mail')
        .update({ state: result.status, claimed_by: null })
        .eq('id', row.id)
        .eq('claimed_by', lease)
      if (error) results.failed++
      else results[result.status]++
    } catch {
      // The lease and provider idempotency key handle an interrupted delivery.
      results.failed++
    }
  }
  return results
}

