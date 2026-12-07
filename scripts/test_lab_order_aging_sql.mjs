import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(process.env.LAB_AGING_SQL_TEST_MODULE_PATH || import.meta.url);
const { PGlite } = require("@electric-sql/pglite");
const db = new PGlite();
const uuid = (id) => "00000000-0000-4000-8000-" + String(id).padStart(12, "0");
const lab = uuid(1);
const invalidTeams = [null, uuid(2), uuid(3), uuid(4), uuid(99)];
try {
  await db.exec(`
    CREATE ROLE service_role BYPASSRLS; CREATE ROLE authenticated; CREATE ROLE anon;
    CREATE TABLE public.helpdesk_teams (id uuid PRIMARY KEY, tenant_key text NOT NULL, visibility text NOT NULL, is_active boolean NOT NULL);
    INSERT INTO public.helpdesk_teams VALUES ('${lab}','default','internal',true), ('${uuid(2)}','default','public',true),
      ('${uuid(3)}','default','internal',false), ('${uuid(4)}','other','internal',true);
    CREATE TABLE public.helpdesk_tickets (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(), tenant_key text NOT NULL, ticket_number text NOT NULL,
      title text NOT NULL, description text, priority integer CHECK (priority BETWEEN 0 AND 5),
      source_channel text CHECK (source_channel IN ('manual', 'email', 'phone', 'chat', 'portal', 'api', 'odoo_sync')),
      opened_at timestamptz, team_id uuid REFERENCES public.helpdesk_teams,
      closed_at timestamptz, customer_email text, partner_contact_id uuid, owner_user_id uuid,
      UNIQUE (tenant_key, ticket_number)
    );
    CREATE TABLE public.helpdesk_ticket_events (ticket_id uuid REFERENCES public.helpdesk_tickets, event_type text NOT NULL, payload jsonb);
    ALTER TABLE public.helpdesk_tickets ENABLE ROW LEVEL SECURITY;
    ALTER TABLE public.helpdesk_ticket_events ENABLE ROW LEVEL SECURITY;
    GRANT SELECT ON public.helpdesk_teams TO service_role;
    GRANT SELECT, INSERT ON public.helpdesk_tickets, public.helpdesk_ticket_events TO service_role;
    GRANT SELECT ON public.helpdesk_tickets, public.helpdesk_ticket_events TO authenticated;
    CREATE POLICY ticket_staff_or_customer ON public.helpdesk_tickets FOR SELECT TO authenticated USING (
      current_setting('test.staff', true) = 'yes'
      OR owner_user_id = '${uuid(10)}' OR partner_contact_id = '${uuid(11)}'
    );
    CREATE POLICY event_staff_or_customer ON public.helpdesk_ticket_events FOR SELECT TO authenticated USING (
      current_setting('test.staff', true) = 'yes' OR EXISTS (
        SELECT 1 FROM public.helpdesk_tickets t WHERE t.id = ticket_id AND
          (t.owner_user_id = '${uuid(10)}' OR t.partner_contact_id = '${uuid(11)}')
      )
    );
  `);
  await db.exec(readFileSync(new URL("../supabase/migrations/20261207212000_lab_order_investigation_tickets.sql", import.meta.url), "utf8"));
  const rows = [
    { order_id: 1, received_at: new Date(Date.now() - (15 * 24 - 1) * 3600000).toISOString() },
    { order_id: 2, received_at: new Date(Date.now() - (15 * 24 + 1) * 3600000).toISOString() },
    { order_id: 3, received_at: new Date(Date.now() - (16 * 24 + 1) * 3600000).toISOString() },
  ];
  const run = async (apply, team = lab, orders = rows) => (await db.query(
    "SELECT public.lab_order_aging_create_tickets($1::jsonb,$2::uuid,$3) AS result", [JSON.stringify(orders), team, apply],
  )).rows[0].result;
  const tickets = async () => (await db.query("SELECT ticket_number, team_id, source_channel, customer_email, partner_contact_id, owner_user_id FROM helpdesk_tickets")).rows;
  const events = async () => (await db.query("SELECT event_type FROM helpdesk_ticket_events")).rows;
  await db.exec("SET ROLE anon");
  await assert.rejects(run(true), /permission denied/);
  await db.exec("SET ROLE authenticated");
  await assert.rejects(run(true), /permission denied/);
  await db.exec("SET ROLE service_role");
  for (const team of invalidTeams) {
    assert.deepEqual(await run(false, team), { team_ready: false, warning: 1, due_without_ticket: 1, created: 0 });
    assert.deepEqual(await run(true, team), { team_ready: false, warning: 1, due_without_ticket: 1, created: 0 });
  }
  assert.deepEqual(await run(false), { team_ready: true, warning: 1, due_without_ticket: 1, created: 0 });
  assert.deepEqual(await tickets(), []);
  assert.deepEqual(await events(), []);
  await assert.rejects(run(true, lab, [{ order_id: 0, received_at: rows[2].received_at }]), /Invalid order reference/);
  assert.deepEqual(await run(true, lab, [...rows, rows[2]]), { team_ready: true, warning: 1, due_without_ticket: 1, created: 1 });
  assert.deepEqual(await run(true), { team_ready: true, warning: 1, due_without_ticket: 0, created: 0 });
  assert.deepEqual(await tickets(), [
    { ticket_number: "LAB-AGE-3", team_id: lab, source_channel: "api", customer_email: null, partner_contact_id: null, owner_user_id: null },
  ]);
  assert.deepEqual(await events(), [{ event_type: "ticket_created" }]);
  await db.exec("SET ROLE authenticated; SET test.staff = 'no'");
  assert.deepEqual(await tickets(), []);
  assert.deepEqual(await events(), []);
  await db.exec("SET test.staff = 'yes'");
  assert.equal((await tickets()).length, 1);
  assert.equal((await events()).length, 1);
  await db.exec("RESET ROLE; UPDATE helpdesk_tickets SET closed_at = now(); SET ROLE service_role");
  assert.deepEqual(await run(true), { team_ready: true, warning: 1, due_without_ticket: 0, created: 0 });
  console.log("Aging thresholds, role isolation, invalid Lab-team gates, dry run, deduplication, routing and staff-only visibility passed.");
} finally {
  await db.close();
}
