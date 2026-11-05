import { test } from "node:test";
import assert from "node:assert/strict";
import { handleToolRoutes, isEmail, isToolEvent, isToolName, safeShareUrl, utcDay, } from "../src/tool-leads.js";
function createDb() {
    const events = new Map();
    const leads = [];
    return {
        events,
        leads,
        prepare(query) {
            const q = query.replace(/\s+/g, " ").trim();
            let params = [];
            const stmt = {
                bind(...next) {
                    params = next;
                    return stmt;
                },
                async run() {
                    if (q.startsWith("INSERT INTO tool_events")) {
                        const key = params.slice(0, 3).join("|");
                        events.set(key, (events.get(key) || 0) + 1);
                    }
                    else if (q.startsWith("INSERT INTO tool_leads")) {
                        leads.push(params);
                    }
                    return { success: true };
                },
                async first() {
                    if (q.includes("FROM tool_leads")) {
                        const found = leads.find((row) => row[0] === params[0] && row[1] === params[1]);
                        return found ? { id: 1 } : null;
                    }
                    return null;
                },
                async all() {
                    const results = [];
                    events.forEach((count, key) => {
                        const [day, tool, event] = key.split("|");
                        void day;
                        results.push({ tool, event, count });
                    });
                    return { results };
                },
            };
            return stmt;
        },
    };
}
const cors = new Headers({ "Access-Control-Allow-Origin": "*" });
function call(db, path, method, body) {
    const request = new Request("https://example.com" + path, {
        method,
        body: body === undefined ? undefined : JSON.stringify(body),
        headers: body === undefined ? undefined : { "content-type": "text/plain" },
    });
    return handleToolRoutes(request, { DB: db }, path, cors);
}
test("tool lead validators reject empty and unsafe values", () => {
    assert.equal(isToolName("rice"), true);
    assert.equal(isToolName("billing"), false);
    assert.equal(isToolEvent("email"), true);
    assert.equal(isToolEvent("purchase"), false);
    assert.equal(isEmail("a@b.co"), true);
    assert.equal(isEmail("not-an-email"), false);
    assert.equal(safeShareUrl("javascript:alert(1)"), "");
    assert.equal(safeShareUrl("https://theminiceo.ir/frameworks/rice-scoring/#s=abc"), "https://theminiceo.ir/frameworks/rice-scoring/#s=abc");
    assert.equal(utcDay(Date.UTC(2026, 9, 29, 3, 0, 0)), "2026-10-29");
});
test("tool routes ignore unrelated paths", async () => {
    const db = createDb();
    const response = await call(db, "/api/config", "GET");
    assert.equal(response, null);
});
test("tool event increments open and refuses a client-sent email event", async () => {
    const db = createDb();
    const ok = await call(db, "/api/tool-event", "POST", { event: "open", tool: "rice" });
    assert.equal(ok?.status, 202);
    const rejected = await call(db, "/api/tool-event", "POST", { event: "email", tool: "rice" });
    assert.equal(rejected?.status, 400);
    const stats = await call(db, "/api/tool-stats", "GET");
    assert.equal(stats?.status, 200);
    const body = await stats.json();
    assert.equal(body.totals.open, 1);
    assert.equal(body.totals.email, 0);
    assert.equal(body.tools.rice.open, 1);
});
test("tool lead stores the summary once and does not pretend the email was sent", async () => {
    const db = createDb();
    const first = await call(db, "/api/tool-lead", "POST", {
        email: "pm@example.com",
        tool: "jtbd",
        lang: "fa",
        summary: "وقتی جمعه شب تنها هستم، می‌خواهم غذای گرم داشته باشم.",
        shareUrl: "https://theminiceo.ir/jobs-to-be-done/#s=abc",
    });
    assert.equal(first?.status, 200);
    const firstBody = await first.json();
    assert.equal(firstBody.ok, true);
    assert.equal(firstBody.emailed, false);
    assert.equal(firstBody.duplicate, false);
    assert.equal(db.leads.length, 1);
    const again = await call(db, "/api/tool-lead", "POST", {
        email: "pm@example.com",
        tool: "jtbd",
        summary: "همان خلاصه",
    });
    const againBody = await again.json();
    assert.equal(againBody.duplicate, true);
    assert.equal(db.leads.length, 1);
    const stats = await call(db, "/api/tool-stats", "GET");
    const statsBody = await stats.json();
    assert.equal(statsBody.totals.email, 1);
});
test("tool lead rejects a missing summary and a bad tool", async () => {
    const db = createDb();
    const badTool = await call(db, "/api/tool-lead", "POST", { email: "pm@example.com", tool: "nope", summary: "x" });
    assert.equal(badTool?.status, 400);
    const badSummary = await call(db, "/api/tool-lead", "POST", { email: "pm@example.com", tool: "rice", summary: "  " });
    assert.equal(badSummary?.status, 400);
});
