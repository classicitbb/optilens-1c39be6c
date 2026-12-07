import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(process.env.LAB_AGING_SQL_TEST_MODULE_PATH || import.meta.url);
const { PGlite } = require("@electric-sql/pglite");
const db = new PGlite();
try {
  await db.exec(`
    CREATE ROLE service_role; CREATE ROLE authenticated; CREATE ROLE anon;
    CREATE TABLE public.helpdesk_tickets (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(), tenant_key text NOT NULL, ticket_number text NOT NULL,
      title text NOT NULL, description text, priority integer, source_channel text, opened_at timestamptz,
      closed_at timestamptz, customer_email text, partner_contact_id uuid, owner_user_id uuid,
      UNIQUE (tenant_key, ticket_number)
    );
    CREATE TABLE public.helpdesk_ticket_events (ticket_id uuid REFERENCES public.helpdesk_tickets, event_type text, payload jsonb);
    GRANT SELECT, INSERT ON public.helpdesk_tickets, public.helpdesk_ticket_events TO service_role;
  `);
  await db.exec(readFileSync(new URL("../supabase/migrations/20261207212000_lab_order_investigation_tickets.sql", import.meta.url), "utf8"));
  const rows = [
    { order_id: 1, received_at: new Date(Date.now() - (15 * 24 - 1) * 3600000).toISOString() },
    { order_id: 2, received_at: new Date(Date.now() - (15 * 24 + 1) * 3600000).toISOString() },
    { order_id: 3, received_at: new Date(Date.now() - (16 * 24 + 1) * 3600000).toISOString() },
  ];
  const run = async (apply, orders = rows) => (await db.query(
    "SELECT public.lab_order_aging_create_tickets($1::jsonb,$2) AS result", [JSON.stringify(orders), apply],
  )).rows[0].result;
  await db.exec("SET ROLE anon");
  await assert.rejects(run(true), /permission denied/);
  await db.exec("SET ROLE authenticated");
  await assert.rejects(run(true), /permission denied/);
  await db.exec("SET ROLE service_role");
  assert.deepEqual(await run(false), { warning: 1, due_without_ticket: 1, created: 0 });
  assert.deepEqual((await db.query("SELECT ticket_number FROM helpdesk_tickets")).rows, []);
  await assert.rejects(run(true, [{ order_id: 0, received_at: rows[2].received_at }]), /Invalid order reference/);
  assert.deepEqual(await run(true, [...rows, rows[2]]), { warning: 1, due_without_ticket: 1, created: 1 });
  assert.deepEqual(await run(true), { warning: 1, due_without_ticket: 0, created: 0 });
  assert.deepEqual((await db.query("SELECT ticket_number, source_channel, customer_email, partner_contact_id, owner_user_id FROM helpdesk_tickets")).rows, [
    { ticket_number: "LAB-AGE-3", source_channel: "api", customer_email: null, partner_contact_id: null, owner_user_id: null },
  ]);
  assert.deepEqual((await db.query("SELECT event_type FROM helpdesk_ticket_events")).rows, [{ event_type: "ticket_created" }]);
  await db.exec("RESET ROLE; UPDATE helpdesk_tickets SET closed_at = now(); SET ROLE service_role");
  assert.deepEqual(await run(true), { warning: 1, due_without_ticket: 0, created: 0 });
  console.log("Aging thresholds, privilege isolation, dry-run, duplicate/repeat protection and staff-only ticket payload passed.");
} finally {
  await db.close();
}
