/**
 * Usage counts and summary email for the interactive framework tools.
 * Kept off the payment routes. Emails are stored in D1; the public stats
 * response has counts only.
 */
export const TOOL_NAMES = [
    "jtbd",
    "sprint",
    "opportunity",
    "rice",
    "aarrr",
    "heart",
    "northstar",
    "plg",
    "dualtrack",
    "ost",
    "discovery",
];
export const TOOL_EVENTS = ["open", "complete", "share", "email"];
const DAY_MS = 24 * 60 * 60 * 1000;
const SUMMARY_LIMIT = 4000;
const SHARE_LIMIT = 7000;
const schemaReady = new WeakMap();
export function isToolName(value) {
    return typeof value === "string" && TOOL_NAMES.includes(value);
}
export function isToolEvent(value) {
    return typeof value === "string" && TOOL_EVENTS.includes(value);
}
export function isEmail(value) {
    return typeof value === "string" && value.length <= 200 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}
export function safeShareUrl(value) {
    if (typeof value !== "string" || value.length > SHARE_LIMIT)
        return "";
    try {
        const url = new URL(value);
        if (url.protocol !== "https:" && url.protocol !== "http:")
            return "";
        return url.toString();
    }
    catch {
        return "";
    }
}
export function utcDay(now = Date.now()) {
    return new Date(now).toISOString().slice(0, 10);
}
function json(data, status, cors) {
    const headers = new Headers(cors);
    headers.set("Content-Type", "application/json; charset=utf-8");
    headers.set("Cache-Control", "no-store");
    return new Response(JSON.stringify(data), { status, headers });
}
async function readBody(request) {
    const text = await request.text();
    if (!text.trim())
        return {};
    const data = JSON.parse(text);
    if (!data || typeof data !== "object" || Array.isArray(data)) {
        throw new Error("BODY");
    }
    return data;
}
export async function ensureToolSchema(db) {
    let pending = schemaReady.get(db);
    if (!pending) {
        pending = (async () => {
            await db
                .prepare(`CREATE TABLE IF NOT EXISTS tool_events (
            day TEXT NOT NULL,
            tool TEXT NOT NULL,
            event TEXT NOT NULL,
            count INTEGER NOT NULL DEFAULT 0,
            PRIMARY KEY (day, tool, event)
          )`)
                .run();
            await db
                .prepare(`CREATE TABLE IF NOT EXISTS tool_leads (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT NOT NULL,
            tool TEXT NOT NULL,
            lang TEXT NOT NULL DEFAULT 'fa',
            summary TEXT NOT NULL,
            share_url TEXT NOT NULL DEFAULT '',
            created_at INTEGER NOT NULL
          )`)
                .run();
        })().catch((err) => {
            schemaReady.delete(db);
            throw err;
        });
        schemaReady.set(db, pending);
    }
    await pending;
}
async function bumpEvent(db, tool, event, now = Date.now()) {
    await db
        .prepare(`INSERT INTO tool_events (day, tool, event, count) VALUES (?, ?, ?, 1)
       ON CONFLICT(day, tool, event) DO UPDATE SET count = count + 1`)
        .bind(utcDay(now), tool, event)
        .run();
}
function escapeHtml(value) {
    return value.replace(/[&<>"']/g, (ch) => {
        const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
        return map[ch];
    });
}
async function sendSummaryEmail(env, to, tool, lang, summary, shareUrl) {
    const fa = lang !== "en";
    const subject = fa ? `خلاصهٔ ${tool} — مدیرعامل کوچک` : `${tool} summary — TheMiniCEO`;
    const linkLine = shareUrl ? (fa ? `لینک خروجی: ${shareUrl}` : `Share link: ${shareUrl}`) : "";
    const text = [summary, linkLine].filter(Boolean).join("\n\n");
    const html = `<pre style="font-family:inherit;white-space:pre-wrap">${escapeHtml(text)}</pre>`;
    const from = env.EMAIL_FROM || "TheMiniCEO <books@theminiceo.ir>";
    if (env.EMAIL && typeof env.EMAIL.send === "function") {
        try {
            let EmailMsgClass;
            try {
                const cfEmailModule = await import("cloudflare:email");
                EmailMsgClass = cfEmailModule.EmailMessage;
            }
            catch {
                EmailMsgClass = globalThis.EmailMessage;
            }
            if (EmailMsgClass) {
                const fromAddress = "books@theminiceo.ir";
                const subjectEncoded = `=?utf-8?B?${Buffer.from(subject).toString("base64")}?=`;
                const rawMime = [
                    `From: TheMiniCEO <${fromAddress}>`,
                    `To: <${to}>`,
                    `Subject: ${subjectEncoded}`,
                    `MIME-Version: 1.0`,
                    `Content-Type: text/plain; charset=utf-8`,
                    `Content-Transfer-Encoding: 8bit`,
                    ``,
                    text,
                ].join("\r\n");
                await env.EMAIL.send(new EmailMsgClass(fromAddress, to, rawMime));
                return true;
            }
        }
        catch (err) {
            console.warn("[ToolLead] Cloudflare email failed:", err);
        }
    }
    const apiKey = env.RESEND_API_KEY?.trim();
    if (!apiKey)
        return false;
    try {
        const response = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${apiKey}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ from, to: [to], subject, html, text }),
        });
        return response.ok;
    }
    catch (err) {
        console.warn("[ToolLead] Resend failed:", err);
        return false;
    }
}
export async function handleToolRoutes(request, env, pathname, cors) {
    const isEvent = pathname === "/api/tool-event" || pathname === "/tool-event";
    const isLead = pathname === "/api/tool-lead" || pathname === "/tool-lead";
    const isStats = pathname === "/api/tool-stats" || pathname === "/tool-stats";
    if (!isEvent && !isLead && !isStats)
        return null;
    if (!env.DB) {
        return json({ ok: false, error: "NO_DB" }, 503, cors);
    }
    try {
        await ensureToolSchema(env.DB);
    }
    catch (err) {
        console.error("[ToolLead] schema:", err);
        return json({ ok: false, error: "SCHEMA" }, 500, cors);
    }
    if (request.method === "GET" && isStats) {
        const rows = await env.DB.prepare(`SELECT tool, event, SUM(count) AS count FROM tool_events GROUP BY tool, event`).all();
        const totals = { open: 0, complete: 0, share: 0, email: 0 };
        const tools = {};
        for (const row of rows.results || []) {
            if (!tools[row.tool])
                tools[row.tool] = { open: 0, complete: 0, share: 0, email: 0 };
            tools[row.tool][row.event] = Number(row.count) || 0;
            if (row.event in totals)
                totals[row.event] += Number(row.count) || 0;
        }
        return json({ ok: true, totals, tools }, 200, cors);
    }
    if (request.method !== "POST" || (!isEvent && !isLead)) {
        return json({ ok: false, error: "METHOD" }, 405, cors);
    }
    let body;
    try {
        body = await readBody(request);
    }
    catch {
        return json({ ok: false, error: "BODY" }, 400, cors);
    }
    if (!isToolName(body.tool)) {
        return json({ ok: false, error: "TOOL" }, 400, cors);
    }
    if (isEvent) {
        if (!isToolEvent(body.event) || body.event === "email") {
            return json({ ok: false, error: "EVENT" }, 400, cors);
        }
        await bumpEvent(env.DB, body.tool, body.event);
        return json({ ok: true }, 202, cors);
    }
    if (!isEmail(body.email)) {
        return json({ ok: false, error: "EMAIL" }, 400, cors);
    }
    const summary = typeof body.summary === "string" ? body.summary.trim().slice(0, SUMMARY_LIMIT) : "";
    if (!summary) {
        return json({ ok: false, error: "SUMMARY" }, 400, cors);
    }
    const lang = body.lang === "en" ? "en" : "fa";
    const share = safeShareUrl(body.shareUrl);
    const since = Date.now() - DAY_MS;
    const existing = await env.DB.prepare(`SELECT id FROM tool_leads WHERE email = ? AND tool = ? AND created_at > ? LIMIT 1`)
        .bind(body.email, body.tool, since)
        .first();
    if (existing) {
        return json({ ok: true, duplicate: true, emailed: false }, 200, cors);
    }
    await env.DB.prepare(`INSERT INTO tool_leads (email, tool, lang, summary, share_url, created_at) VALUES (?, ?, ?, ?, ?, ?)`)
        .bind(body.email, body.tool, lang, summary, share, Date.now())
        .run();
    await bumpEvent(env.DB, body.tool, "email");
    const emailed = await sendSummaryEmail(env, body.email, body.tool, lang, summary, share);
    return json({ ok: true, emailed, duplicate: false }, 200, cors);
}
