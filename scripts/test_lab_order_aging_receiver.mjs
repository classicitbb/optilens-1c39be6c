import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import { createHash, timingSafeEqual } from "node:crypto";
import { runInNewContext } from "node:vm";

const source = readFileSync(new URL("../supabase/functions/lab-order-aging/index.ts", import.meta.url), "utf8");
const config = new Map([["LAB_ORDER_AGING_SECRET", "test-only"], ["SUPABASE_URL", "https://example.test"]]);
let handler;
const calls = [];
runInNewContext(stripTypeScriptTypes(source.replace(/^import .*;$/gm, ""), { mode: "strip" }), {
  createHash, timingSafeEqual, Request, Response, console,
  createClient: () => ({
    rpc: (...args) => {
      calls.push(args);
      return { data: { created: args[1].p_apply ? 1 : 0, warning: 0 }, error: null };
    },
  }),
  Deno: { serve: (f) => { handler = f; }, env: { get: (name) => config.get(name) } },
});
const order = { order_id: 42, received_at: "2026-11-10T03:04:05.000Z" };
const invoke = (body, key = "test-only", method = "POST") => handler(new Request("https://example.test/functions/v1/lab-order-aging", {
  method, headers: { "x-lab-aging-key": key }, ...(method === "POST" ? { body: JSON.stringify(body) } : {}),
}));
assert.equal((await invoke(null, "test-only", "GET")).status, 405);
assert.equal((await invoke({ dry_run: true, orders: [order] }, "wrong")).status, 401);
assert.equal((await invoke({ dry_run: true, orders: [{ ...order, patient: "not permitted" }] })).status, 400);
assert.equal((await invoke({ orders: [order] })).status, 400);
assert.equal((await invoke({ dry_run: false, orders: [order] })).status, 409);
assert.equal(calls.length, 0);
assert.equal((await invoke({ dry_run: true, orders: [order] })).status, 200);
assert.equal(calls.at(-1)[1].p_apply, false);
config.set("LAB_ORDER_AGING_APPLY", "true");
assert.equal((await invoke({ dry_run: false, orders: [order] })).status, 200);
assert.equal(calls.at(-1)[0], "lab_order_aging_create_tickets");
assert.equal(calls.at(-1)[1].p_apply, true);
console.log("Aging receiver denies unauthorized, overbroad, and disabled writes; validated preview and enabled apply.");
