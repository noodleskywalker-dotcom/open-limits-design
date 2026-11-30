// Enquiry topic codes: website classifier → "OL Enquiry Topics" on the GoHighLevel opportunity.
// Synthetic text only. Never touches the network.
import { test, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { encodeSignalField, extractEnquirySignals, redactPii } from "../../lib/crm/enquiry-topics";
import { enquiryTopicsFor, processOutbox, type LeadStore, type OutboxLead, type OutboxPatch } from "../../lib/crm/outbox";
import { supabaseLeadStore } from "../../lib/crm/handoff";
import { GhlHandoffClient, GhlHandoffError, ghlHandoffConfig } from "../../lib/crm/ghl";

const PII = { name: "Fixture Person Zq", email: "fixture.zq@example.test", phone: "+974 5550 1234" };
const MESSAGE = `My name is ${PII.name}. Call me on ${PII.phone} or ${PII.email}. How much does a villa design cost, and can you renovate our majlis?`;
const WORDS_FROM_MESSAGE = ["Fixture", "Zq", "5550", "example.test", "Call me", "How much", "renovate our"];

let logs: string[] = [];
const originals = { log: console.log, info: console.info, warn: console.warn, error: console.error };
beforeEach(() => {
  logs = [];
  for (const level of ["log", "info", "warn", "error"] as const) console[level] = (...args: unknown[]) => void logs.push(args.map(String).join(" "));
});
afterEach(() => {
  Object.assign(console, originals);
  const text = logs.join("\n");
  for (const secret of [...Object.values(PII), ...WORDS_FROM_MESSAGE]) assert.ok(!text.includes(secret), `logs must not contain "${secret}"`);
});

const topics = (text: string) => extractEnquirySignals(text).topics;

test("classifier: one topic, several topics, Arabic, English, bilingual and no obvious topic", () => {
  assert.deepEqual(topics("We need a new kitchen."), ["KITCHEN"]);
  assert.deepEqual(topics("I want to renovate my majlis with new lighting and a bigger kitchen."), ["KITCHEN", "LIGHTING", "MAJLIS", "RENOVATION"]);
  assert.deepEqual(topics("أريد تجديد المجلس مع إضاءة جديدة"), ["LIGHTING", "MAJLIS", "RENOVATION"]);
  assert.deepEqual(topics("What are the steps and how long does the process take?"), ["DESIGN_PROCESS", "PROJECT_TIMELINE"]);
  assert.deepEqual(topics("Hello, مرحبا. I need interior design for my apartment, كم السعر؟"), ["APARTMENT_INTERIOR", "INTERIOR_DESIGN", "INTERIOR_DESIGN_COST"]);
  assert.deepEqual(extractEnquirySignals("Hello, please contact me."), { topics: [], pains: [], services: [] });
  // Cost questions keep their commercial subtopic instead of one generic "pricing" bucket.
  assert.deepEqual(topics("How much does a villa design cost?"), ["VILLA_DESIGN", "VILLA_DESIGN_COST"]);
  assert.deepEqual(topics("What are your fees?"), ["PRICING"]);
  // Short words do not match inside longer ones.
  assert.ok(!topics("We would like to decorate and separate the rooms.").includes("PRICING"));
  assert.deepEqual(topics("Need shop drawings and technical drawings for landscaping."), ["LANDSCAPING", "TECHNICAL_DRAWINGS"]);
});

test("classifier: produces exactly the same codes as Growth OS for the shared vectors", () => {
  const vectors = JSON.parse(readFileSync(new URL("./fixtures/enquiry-topic-vectors.json", import.meta.url), "utf8")) as { text: string; expected: string }[];
  assert.ok(vectors.length >= 10);
  for (const vector of vectors) assert.equal(encodeSignalField(extractEnquirySignals(vector.text)), vector.expected, vector.text.slice(0, 40));
});

test("no PII leakage: the field holds fixed codes only, never a word of the enquiry", () => {
  const redacted = redactPii(MESSAGE);
  for (const secret of [PII.name, "5550", PII.email]) assert.ok(!redacted.includes(secret));
  const field = enquiryTopicsFor({ message: MESSAGE, projectType: "Interior Design" })!;
  assert.equal(field, "v1|T:CONSULTATION,INTERIOR_DESIGN,MAJLIS,RENOVATION,VILLA_DESIGN,VILLA_DESIGN_COST|P:|S:RENOVATION");
  assert.match(field, /^v1\|T:[A-Z0-9_,]*\|P:[A-Z0-9_,]*\|S:[A-Z0-9_,]*$/);
  for (const secret of [...Object.values(PII), ...WORDS_FROM_MESSAGE]) assert.ok(!field.includes(secret));
  // Every possible output has this shape, whatever the input.
  for (const text of ["<script>alert(1)</script>", "a".repeat(20000), "🙂🙂🙂", "\u0000\u0001", PII.email]) {
    assert.match(enquiryTopicsFor({ message: text, projectType: null })!, /^v1\|T:[A-Z0-9_,]*\|P:[A-Z0-9_,]*\|S:[A-Z0-9_,]*$/);
  }
});

test("field value: null without a message or topic-bearing project type; project type adds its own code", () => {
  assert.equal(enquiryTopicsFor({ message: null, projectType: null }), null);
  assert.equal(enquiryTopicsFor({ message: "   ", projectType: "Architecture" }), null);
  assert.equal(enquiryTopicsFor({ message: null, projectType: "Furniture Supply" }), "v1|T:FURNITURE|P:|S:");
  assert.equal(enquiryTopicsFor({ message: "Hello, please contact me.", projectType: "Other" }), "v1|T:|P:|S:", "classified, nothing found");
  assert.equal(enquiryTopicsFor({ message: "A new kitchen please", projectType: "Fit-Out" }), "v1|T:CONSTRUCTION,KITCHEN|P:|S:");
});

// ---- store: the message is classified and dropped before the outbox sees the lead ----
test("store: claimed leads carry topic codes and never the message", async () => {
  const row = {
    id: "lead-1", name: PII.name, email: PII.email, phone: PII.phone, project_type: "Interior Design", message: MESSAGE, source: "contact_form", locale: "en",
    utm_campaign: null, tracking_ref: null, crm_stage: "NEW_ENQUIRY", crm_attempts: 0, ghl_contact_id: null, ghl_opportunity_id: null, notes: "internal note"
  };
  const supabase = { async rpc(fn: string) { assert.equal(fn, "claim_crm_handoff"); return { data: [row], error: null }; } };
  const [claimed] = await supabaseLeadStore(supabase as never).claimDue(10, 120);
  assert.equal(claimed.enquiry_topics, "v1|T:CONSULTATION,INTERIOR_DESIGN,MAJLIS,RENOVATION,VILLA_DESIGN,VILLA_DESIGN_COST|P:|S:RENOVATION");
  assert.equal((claimed as unknown as Record<string, unknown>).message, undefined);
  assert.equal((claimed as unknown as Record<string, unknown>).notes, undefined);
});

// ---- outbox → GoHighLevel ----
function lead(overrides: Partial<OutboxLead> = {}): OutboxLead {
  return {
    id: "lead-1", name: PII.name, email: PII.email, phone: PII.phone, project_type: "Interior Design", source: "contact_form", locale: "en",
    utm_campaign: "villa_q4", tracking_ref: "0123456789abcdef0123456789abcdef", enquiry_topics: "v1|T:MAJLIS,VILLA_DESIGN_COST|P:|S:", crm_stage: "NEW_ENQUIRY", crm_attempts: 0,
    ghl_contact_id: null, ghl_opportunity_id: null, ...overrides
  };
}
function memoryStore(input: OutboxLead[]) {
  const rows = input as (OutboxLead & Record<string, unknown>)[];
  const patches: { id: string; patch: OutboxPatch }[] = [];
  const store: LeadStore = {
    async claimDue() { return rows.filter((row) => row.crm_status !== "SYNCED").map((row) => ({ ...row })); },
    async update(id, patch) { patches.push({ id, patch }); const row = rows.find((r) => r.id === id); if (row) Object.assign(row, patch); }
  };
  return { store, patches, rows };
}
const IDS = { ol_tracking_ref: "fTR", opportunity_tracking_ref: "fOTR", opportunity_enquiry_topics: "fTOPICS" };
type Fields = { id: string; field_value: string }[];

test("outbox: the new opportunity carries the topic codes; the contact does not; nothing is sent without the field id", async () => {
  const contact: Fields[] = [], opportunity: Fields[] = [];
  const ghl = {
    async findOrCreateContact(c: { customFields: Fields }) { contact.push(c.customFields); return { id: "contact-AAA111", created: true }; },
    async findOpportunity() { return null; },
    async createOpportunity(input: { customFields: Fields }) { opportunity.push(input.customFields); return "opp-BBB222"; }
  };
  await processOutbox(memoryStore([lead()]).store, ghl, { fieldIds: IDS });
  assert.deepEqual(opportunity[0], [{ id: "fOTR", field_value: "0123456789abcdef0123456789abcdef" }, { id: "fTOPICS", field_value: "v1|T:MAJLIS,VILLA_DESIGN_COST|P:|S:" }]);
  assert.ok(contact[0].every((f) => f.id !== "fTOPICS"), "topics belong to the enquiry, not to the person");
  await processOutbox(memoryStore([lead()]).store, ghl, { fieldIds: { opportunity_tracking_ref: "fOTR" } });
  assert.deepEqual(opportunity[1], [{ id: "fOTR", field_value: "0123456789abcdef0123456789abcdef" }]);
  await processOutbox(memoryStore([lead({ enquiry_topics: null, tracking_ref: null })]).store, ghl, { fieldIds: IDS });
  assert.deepEqual(opportunity[2], []);
});

test("duplicate enquiry: an existing open opportunity is reused and its fields are never overwritten", async () => {
  const calls: string[] = [];
  const ghl = {
    async findOrCreateContact() { calls.push("contact"); return { id: "contact-AAA111", created: false }; },
    async findOpportunity() { calls.push("find"); return "opp-EXISTING"; },
    async createOpportunity() { calls.push("create"); return "opp-NEW"; }
  };
  const { store, rows } = memoryStore([lead({ id: "lead-2", enquiry_topics: "v1|T:KITCHEN|P:|S:" })]);
  const result = await processOutbox(store, ghl, { fieldIds: IDS });
  assert.equal(result.synced, 1);
  assert.deepEqual(calls, ["contact", "find"], "no create and no update call exists for an existing opportunity");
  assert.equal(rows[0].ghl_opportunity_id, "opp-EXISTING");
});

test("retry: after an outage the same codes are sent once, without creating a second contact", async () => {
  let outage = true;
  const contactCalls: number[] = [], created: Fields[] = [];
  const ghl = {
    async findOrCreateContact() { contactCalls.push(1); return { id: "contact-AAA111", created: true }; },
    async findOpportunity() { return null; },
    async createOpportunity(input: { customFields: Fields }) {
      if (outage) throw new GhlHandoffError("GHL_UNAVAILABLE", 503);
      created.push(input.customFields);
      return "opp-BBB222";
    }
  };
  const { store, rows } = memoryStore([lead()]);
  const first = await processOutbox(store, ghl, { fieldIds: IDS });
  assert.deepEqual([first.synced, first.retried], [0, 1]);
  assert.equal(rows[0].ghl_contact_id, "contact-AAA111");
  outage = false;
  const second = await processOutbox(store, ghl, { fieldIds: IDS });
  assert.equal(second.synced, 1);
  assert.equal(contactCalls.length, 1, "the saved contact id is reused");
  assert.equal(created.length, 1);
  assert.deepEqual(created[0][1], { id: "fTOPICS", field_value: "v1|T:MAJLIS,VILLA_DESIGN_COST|P:|S:" });
  assert.equal((await processOutbox(store, ghl, { fieldIds: IDS })).claimed, 0, "nothing left to send");
});

test("GoHighLevel request: the opportunity body carries the code field and no enquiry text; the field id comes from configuration", async () => {
  const env = {
    GHL_HANDOFF_ENABLED: "true", GHL_PRIVATE_INTEGRATION_TOKEN: "pit-fixture-" + "x".repeat(40), GHL_LOCATION_ID: "FixtureLoc000000001", GHL_PIPELINE_ID: "pipeOpenLimits01",
    GHL_STAGE_NEW_ENQUIRY_ID: "stage-new-001", GHL_STAGE_CONSULTATION_BOOKED_ID: "stage-consult-001", GHL_OPP_FIELD_ENQUIRY_TOPICS_ID: "fieldTopics0001"
  };
  const config = ghlHandoffConfig(env, "APPROVED")!;
  assert.equal(config.fieldIds.opportunity_enquiry_topics, "fieldTopics0001");
  assert.equal(ghlHandoffConfig({ ...env, GHL_OPP_FIELD_ENQUIRY_TOPICS_ID: "not a valid id!" }, "APPROVED")!.fieldIds.opportunity_enquiry_topics, undefined);
  const bodies: { url: string; body: unknown }[] = [];
  const fakeFetch = (async (url: URL, init: RequestInit) => {
    bodies.push({ url: String(url), body: init.body ? JSON.parse(String(init.body)) : null });
    if (String(url).includes("/contacts/search/duplicate")) return Response.json({ contact: null });
    if (String(url).endsWith("/contacts/")) return Response.json({ contact: { id: "contact-AAA111" } });
    if (String(url).includes("/opportunities/search")) return Response.json({ opportunities: [] });
    return Response.json({ opportunity: { id: "opp-BBB222" } });
  }) as unknown as typeof fetch;
  const field = enquiryTopicsFor({ message: MESSAGE, projectType: "Interior Design" });
  await processOutbox(memoryStore([lead({ enquiry_topics: field })]).store, new GhlHandoffClient(config, fakeFetch), { fieldIds: config.fieldIds });
  const create = bodies.find((b) => b.url.endsWith("/opportunities/"))!.body as { customFields: { id: string; fieldValue: string }[] };
  assert.deepEqual(create.customFields, [{ id: "fieldTopics0001", fieldValue: field }]);
  const everything = JSON.stringify(bodies);
  for (const word of WORDS_FROM_MESSAGE.filter((w) => !["Fixture", "Zq", "5550", "example.test"].includes(w))) assert.ok(!everything.includes(word), `request must not contain enquiry wording "${word}"`);
  assert.ok(!bodies.some((b) => /PUT|PATCH/.test(JSON.stringify(b))));
});
