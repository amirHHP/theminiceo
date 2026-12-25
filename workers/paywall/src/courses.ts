/**
 * Course Learning Hub API Router & Business Logic
 * Handles passwordless email auth (Magic Link + 6-digit OTP), D1 enrollments & progress,
 * interactive widget state persistence, Arvan S3 presigned URLs, R2 streaming fallback, and admin APIs.
 */

import { base64UrlDecode, base64UrlEncode } from "./token.js";
import { createS3PresignedGetUrl } from "./s3-presign.js";
import { sendGenericEmail, escapeHtml, type EmailEnv } from "./email.js";
import { parseRangeHeader, sanitizeDownloadFilename } from "./storage.js";
import {
  COURSE_CATALOG,
  getCourseDefinition,
  getCourseLesson,
  type CourseAttachment,
  type CourseLesson,
  type InteractiveWidget,
  type StorageBackend,
} from "./courses-data.js";

export interface CourseEnv extends EmailEnv {
  DB?: D1Database;
  BOOKS_BUCKET?: R2Bucket;
  COURSES_BUCKET?: R2Bucket;
  DOWNLOAD_HMAC_SECRET?: string;
  COURSE_SESSION_SECRET?: string;
  COURSE_ADMIN_SECRET?: string;
  BASE_URL?: string;
  ARVAN_ENDPOINT?: string;
  ARVAN_COURSES_BUCKET?: string;
  ARVAN_BUCKET?: string;
  ARVAN_ACCESS_KEY?: string;
  ARVAN_SECRET_KEY?: string;
  ARVAN_REGION?: string;
  ARVAN_ADDRESSING_STYLE?: string;
  COURSE_ZEEG_URL?: string;
}

interface EnrollmentRow {
  id: number;
  email: string;
  course_id: string;
  student_name: string;
  payment_ref: string;
  source: string;
  status: string;
  granted_at: number;
  expires_at: number | null;
}

interface ProgressRow {
  email: string;
  course_id: string;
  lesson_id: string;
  completed: number;
  completed_at: number | null;
  state_json: string;
  updated_at: number;
}

interface LessonOverrideRow {
  course_id: string;
  lesson_id: string;
  storage: string | null;
  video_key: string | null;
  text_fa: string | null;
  text_en: string | null;
  attachments_json: string | null;
  interactive_json: string | null;
  is_published: number;
  updated_at: number;
}

interface LoginCodeRow {
  id: number;
  email: string;
  code_hash: string;
  expires_at: number;
  attempts: number;
  used_at: number | null;
  created_at: number;
}

const enc = new TextEncoder();
const courseSchemaReady = new WeakMap<D1Database, Promise<void>>();

const OTP_TTL_SECONDS = 15 * 60; // 15 minutes
const MAGIC_LOGIN_TTL_SECONDS = 30 * 60; // 30 minutes
const WELCOME_MAGIC_TTL_SECONDS = 7 * 24 * 60 * 60; // 7 days
const SESSION_TTL_SECONDS = 14 * 24 * 60 * 60; // 14 days
const MEDIA_TTL_SECONDS = 2 * 60 * 60; // 2 hours
const MAX_OTP_ATTEMPTS = 5;
const MAX_STATE_BYTES = 16384;

function json(data: unknown, status: number, cors: Headers): Response {
  const headers = new Headers(cors);
  headers.set("Content-Type", "application/json; charset=utf-8");
  headers.set("Cache-Control", "no-store");
  return new Response(JSON.stringify(data), { status, headers });
}

function normalizeEmail(raw: unknown): string {
  if (typeof raw !== "string") return "";
  return raw.trim().toLowerCase();
}

function isValidEmail(email: string): boolean {
  return email.length > 3 && email.length <= 200 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function getCourseSecret(env: CourseEnv): string | null {
  const secret = env.COURSE_SESSION_SECRET?.trim() || env.DOWNLOAD_HMAC_SECRET?.trim();
  return secret || null;
}

function constantTimeEqual(a: string, b: string): boolean {
  const aBytes = enc.encode(a);
  const bBytes = enc.encode(b);
  if (aBytes.length !== bBytes.length) return false;
  let diff = 0;
  for (let i = 0; i < aBytes.length; i++) {
    diff |= aBytes[i] ^ bBytes[i];
  }
  return diff === 0;
}

function randomHex(byteCount = 12): string {
  const bytes = new Uint8Array(byteCount);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

function generateSixDigitOtp(): string {
  const arr = new Uint32Array(1);
  // Rejection sampling to avoid modulo bias over 900000 values
  const limit = Math.floor(0xffffffff / 900000) * 900000;
  let value: number;
  do {
    crypto.getRandomValues(arr);
    value = arr[0];
  } while (value >= limit);
  return String(100000 + (value % 900000));
}

async function sha256Hex(input: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", enc.encode(input));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

async function hashOtp(email: string, code: string, secret: string): Promise<string> {
  return sha256Hex(`course-otp:${email.toLowerCase()}:${code}:${secret}`);
}

async function getHmacKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

async function signToken<T extends Record<string, unknown>>(
  payload: T,
  secret: string
): Promise<string> {
  const b64Payload = base64UrlEncode(JSON.stringify(payload));
  const key = await getHmacKey(secret);
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(b64Payload));
  const b64Sig = base64UrlEncode(new Uint8Array(sig));
  return `${b64Payload}.${b64Sig}`;
}

async function verifyToken<T extends { purpose?: string; exp?: number }>(
  token: string,
  expectedPurpose: string,
  secret: string,
  nowSec?: number
): Promise<{ valid: true; payload: T } | { valid: false; error: string; status: number }> {
  if (!token || typeof token !== "string") {
    return { valid: false, error: "MISSING_TOKEN", status: 401 };
  }
  const parts = token.trim().split(".");
  if (parts.length !== 2 || !parts[0] || !parts[1]) {
    return { valid: false, error: "MALFORMED_TOKEN", status: 401 };
  }
  const [b64Payload, b64Sig] = parts;
  let sigBytes: Uint8Array;
  try {
    sigBytes = base64UrlDecode(b64Sig);
  } catch {
    return { valid: false, error: "MALFORMED_TOKEN", status: 401 };
  }

  const key = await getHmacKey(secret);
  const ok = await crypto.subtle.verify("HMAC", key, sigBytes, enc.encode(b64Payload));
  if (!ok) {
    return { valid: false, error: "INVALID_SIGNATURE", status: 401 };
  }

  let parsed: T;
  try {
    parsed = JSON.parse(new TextDecoder().decode(base64UrlDecode(b64Payload))) as T;
  } catch {
    return { valid: false, error: "MALFORMED_TOKEN", status: 401 };
  }

  if (!parsed || parsed.purpose !== expectedPurpose) {
    return { valid: false, error: "INVALID_TOKEN_PURPOSE", status: 401 };
  }

  const now = nowSec ?? Math.floor(Date.now() / 1000);
  if (typeof parsed.exp !== "number" || parsed.exp < now) {
    return { valid: false, error: "TOKEN_EXPIRED", status: 401 };
  }

  return { valid: true, payload: parsed };
}

export async function ensureCourseSchema(db: D1Database): Promise<void> {
  let pending = courseSchemaReady.get(db);
  if (!pending) {
    pending = (async () => {
      await db
        .prepare(
          `CREATE TABLE IF NOT EXISTS course_enrollments (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT NOT NULL,
            course_id TEXT NOT NULL,
            student_name TEXT NOT NULL DEFAULT '',
            payment_ref TEXT NOT NULL DEFAULT '',
            source TEXT NOT NULL DEFAULT 'manual',
            status TEXT NOT NULL DEFAULT 'active',
            granted_at INTEGER NOT NULL,
            expires_at INTEGER,
            email_sent_count INTEGER NOT NULL DEFAULT 0,
            last_emailed_at INTEGER,
            UNIQUE (email, course_id)
          )`
        )
        .run();
      // Safe migrations for existing course_enrollments tables
      for (const alterSql of [
        `ALTER TABLE course_enrollments ADD COLUMN email_sent_count INTEGER NOT NULL DEFAULT 0`,
        `ALTER TABLE course_enrollments ADD COLUMN last_emailed_at INTEGER`,
      ]) {
        try {
          await db.prepare(alterSql).run();
        } catch {
          // Column already exists
        }
      }
      await db
        .prepare(
          `CREATE TABLE IF NOT EXISTS course_login_codes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT NOT NULL,
            code_hash TEXT NOT NULL,
            expires_at INTEGER NOT NULL,
            attempts INTEGER NOT NULL DEFAULT 0,
            used_at INTEGER,
            created_at INTEGER NOT NULL
          )`
        )
        .run();
      await db
        .prepare(
          `CREATE TABLE IF NOT EXISTS course_progress (
            email TEXT NOT NULL,
            course_id TEXT NOT NULL,
            lesson_id TEXT NOT NULL,
            completed INTEGER NOT NULL DEFAULT 0,
            completed_at INTEGER,
            state_json TEXT NOT NULL DEFAULT '{}',
            updated_at INTEGER NOT NULL,
            PRIMARY KEY (email, course_id, lesson_id)
          )`
        )
        .run();
      await db
        .prepare(
          `CREATE TABLE IF NOT EXISTS course_lesson_overrides (
            course_id TEXT NOT NULL,
            lesson_id TEXT NOT NULL,
            storage TEXT,
            video_key TEXT,
            text_fa TEXT,
            text_en TEXT,
            attachments_json TEXT,
            interactive_json TEXT,
            is_published INTEGER NOT NULL DEFAULT 1,
            updated_at INTEGER NOT NULL,
            PRIMARY KEY (course_id, lesson_id)
          )`
        )
        .run();
    })().catch((err) => {
      courseSchemaReady.delete(db);
      throw err;
    });
    courseSchemaReady.set(db, pending);
  }
  await pending;
}

async function readJsonBody(request: Request): Promise<Record<string, unknown>> {
  const text = await request.text();
  if (!text.trim()) return {};
  const parsed = JSON.parse(text) as unknown;
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error("BODY");
  }
  return parsed as Record<string, unknown>;
}

function getBearerToken(request: Request): string {
  const auth = request.headers.get("Authorization") || "";
  const match = auth.match(/^Bearer\s+(.+)$/i);
  return match ? match[1].trim() : "";
}

function isEnrollmentActive(row: EnrollmentRow, nowSec: number): boolean {
  if (row.status !== "active") return false;
  if (row.expires_at !== null && row.expires_at !== undefined && row.expires_at < nowSec) {
    return false;
  }
  return true;
}

function parseJsonSafe<T>(raw: string | null | undefined, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function mergeLessonOverride(base: CourseLesson, override?: LessonOverrideRow): CourseLesson | null {
  if (!override) return base;
  if (override.is_published === 0) return null;

  const storage: StorageBackend =
    override.storage === "r2" || override.storage === "arvan" || override.storage === "youtube"
      ? override.storage
      : base.storage;

  const attachments = override.attachments_json
    ? parseJsonSafe<CourseAttachment[]>(override.attachments_json, base.attachments)
    : base.attachments;

  const interactive = override.interactive_json
    ? parseJsonSafe<InteractiveWidget | undefined>(override.interactive_json, base.interactive)
    : base.interactive;

  return {
    ...base,
    storage,
    videoKey: override.video_key !== null && override.video_key !== undefined ? override.video_key : base.videoKey,
    textContent: {
      fa: override.text_fa !== null && override.text_fa !== undefined ? override.text_fa : base.textContent.fa,
      en: override.text_en !== null && override.text_en !== undefined ? override.text_en : base.textContent.en,
    },
    attachments,
    interactive,
  };
}

function guessContentType(key: string): string {
  const lower = key.toLowerCase();
  if (lower.endsWith(".mp4")) return "video/mp4";
  if (lower.endsWith(".webm")) return "video/webm";
  if (lower.endsWith(".mov")) return "video/quicktime";
  if (lower.endsWith(".pdf")) return "application/pdf";
  if (lower.endsWith(".zip")) return "application/zip";
  if (lower.endsWith(".json")) return "application/json; charset=utf-8";
  if (lower.endsWith(".md") || lower.endsWith(".txt")) return "text/plain; charset=utf-8";
  return "application/octet-stream";
}

function buildLoginUrl(baseUrl: string, magicToken: string, lang: string): string {
  const cleanBase = baseUrl.replace(/\/+$/, "");
  const prefix = lang === "en" ? "/en/learn/" : "/learn/";
  return `${cleanBase}${prefix}?token=${encodeURIComponent(magicToken)}`;
}

async function sendCourseLoginEmail(params: {
  env: CourseEnv;
  to: string;
  studentName?: string;
  courseTitle?: string;
  magicUrl: string;
  otpCode?: string;
  lang: string;
  isWelcome?: boolean;
  zeegUrl?: string;
}): Promise<{ success: boolean; simulated?: boolean; error?: string }> {
  const fa = params.lang !== "en";
  const safeName = escapeHtml(params.studentName || "");
  const safeCourseTitle = escapeHtml(params.courseTitle || "");
  const safeMagicUrl = escapeHtml(params.magicUrl);
  const safeZeegUrl = params.zeegUrl ? escapeHtml(params.zeegUrl) : "";
  const safeOtp = params.otpCode ? escapeHtml(params.otpCode) : "";

  const greeting = safeName ? (fa ? `${safeName} عزیز،` : `Hi ${safeName},`) : fa ? "سلام،" : "Hello,";
  const subject = params.isWelcome
    ? fa
      ? `دسترسی دوره «${params.courseTitle || "مدیرعامل کوچک"}» فعال شد — مدیرعامل کوچک`
      : `Your Access to "${params.courseTitle || "Course"}" is Ready — TheMiniCEO`
    : fa
      ? `کد ورود به پورتال دوره‌های مدیرعامل کوچک${params.otpCode ? `: ${params.otpCode}` : ""}`
      : `Your TheMiniCEO Learning Portal Sign-In${params.otpCode ? `: ${params.otpCode}` : ""}`;

  const otpSectionHtml = safeOtp
    ? `<div style="margin:18px 0;padding:14px 18px;border-radius:10px;background:#0f172a;border:1px solid #334155;text-align:center;">
         <div style="font-size:12px;color:#94a3b8;margin-bottom:6px;">${fa ? "کد یک‌بارمصرف ورود (اعتبار ۱۵ دقیقه)" : "One-Time Sign-In Code (valid 15 min)"}</div>
         <div style="font-size:28px;font-weight:800;letter-spacing:6px;color:#38bdf8;font-family:monospace;">${safeOtp}</div>
       </div>`
    : "";

  const zeegSectionHtml =
    params.isWelcome && safeZeegUrl
      ? `<p style="margin:14px 0 0;font-size:13px;line-height:1.7;color:#cbd5e1;">
           ${
             fa
               ? `برای هماهنگی جلسات ۱-به-۱ منتورشیپ می‌توانید از <a href="${safeZeegUrl}" style="color:#38bdf8;">لینک تقویم گوگل</a> زمان دلخواه‌تان را رزرو کنید.`
               : `You can schedule your private 1-on-1 mentorship calls anytime via <a href="${safeZeegUrl}" style="color:#38bdf8;">our Google Calendar</a>.`
           }
         </p>`
      : "";

  const html = `<!DOCTYPE html>
<html lang="${fa ? "fa" : "en"}" dir="${fa ? "rtl" : "ltr"}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:24px 12px;background:#0f172a;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#f8fafc;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
    <tr><td align="center">
      <table role="presentation" width="100%" style="max-width:560px;background:#1e293b;border-radius:14px;border:1px solid #334155;overflow:hidden;" cellpadding="0" cellspacing="0">
        <tr><td style="padding:22px 24px;border-bottom:1px solid #334155;background:#0f172a;">
          <div style="font-size:18px;font-weight:800;color:#f8fafc;">${fa ? "مدیرعامل کوچک | پورتال یادگیری" : "TheMiniCEO | Learning Hub"}</div>
        </td></tr>
        <tr><td style="padding:24px;text-align:${fa ? "right" : "left"};">
          <p style="margin:0 0 12px;font-size:15px;color:#e2e8f0;">${greeting}</p>
          <p style="margin:0 0 16px;font-size:14px;line-height:1.75;color:#cbd5e1;">
            ${
              params.isWelcome
                ? fa
                  ? `دسترسی شما به دوره <strong>${safeCourseTitle}</strong> در پورتال آموزشی فعال شد. از دکمه زیر می‌توانید مستقیم وارد جلسات دوره شوید:`
                  : `Your enrollment in <strong>${safeCourseTitle}</strong> is now active. Click below to enter your course workspace:`
                : fa
                  ? "برای ورود به پنل دوره‌های آموزشی خود، روی دکمه زیر کلیک کنید یا کد ۶ رقمی زیر را در صفحه ورود وارد نمایید:"
                  : "Click the button below to sign in to your Learning Portal, or enter the 6-digit code on the login page:"
            }
          </p>
          ${otpSectionHtml}
          <div style="text-align:center;margin:20px 0;">
            <a href="${safeMagicUrl}" style="display:inline-block;background:#059669;color:#ffffff;font-weight:700;font-size:15px;padding:13px 28px;border-radius:10px;text-decoration:none;">
              ${fa ? "ورود مستقیم به دوره ←" : "Open Learning Portal →"}
            </a>
          </div>
          ${zeegSectionHtml}
          <p style="margin:18px 0 0;font-size:12px;color:#94a3b8;line-height:1.6;">
            ${fa ? "اگر دکمه باز نشد، این لینک را در مرورگر کپی کنید:" : "If the button does not work, copy this link:"}<br>
            <span style="word-break:break-all;color:#38bdf8;">${safeMagicUrl}</span>
          </p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

  const textGreeting = params.studentName
    ? fa
      ? `${params.studentName} عزیز،`
      : `Hi ${params.studentName},`
    : fa
      ? "سلام،"
      : "Hello,";

  const textLines = [
    textGreeting,
    "",
    params.isWelcome
      ? fa
        ? `دسترسی شما به دوره ${params.courseTitle || ""} فعال شد.`
        : `Your enrollment in ${params.courseTitle || ""} is now active.`
      : fa
        ? "لینک و کد ورود به پورتال یادگیری مدیرعامل کوچک:"
        : "Sign in to TheMiniCEO Learning Portal:",
    params.otpCode ? (fa ? `کد ورود: ${params.otpCode}` : `Code: ${params.otpCode}`) : "",
    `${fa ? "لینک ورود" : "Login Link"}: ${params.magicUrl}`,
    params.isWelcome && params.zeegUrl
      ? `${fa ? "رزرو جلسه منتورشیپ (تقویم گوگل)" : "Book 1-on-1 Session (Google Calendar)"}: ${params.zeegUrl}`
      : "",
  ].filter(Boolean);

  return sendGenericEmail({
    to: params.to,
    subject,
    html,
    text: textLines.join("\n"),
    fromName: "TheMiniCEO Courses",
    fromEmail: "books@theminiceo.ir",
    env: params.env,
  });
}

async function resolveStorageUrl(params: {
  env: CourseEnv;
  storage: StorageBackend;
  key: string;
  email: string;
  courseId: string;
  lessonId: string;
  filename: string;
  download: boolean;
  baseUrl: string;
}): Promise<{ url: string | null; reason?: string }> {
  const cleanKey = params.key.trim().replace(/^\/+/, "");
  if (!cleanKey) {
    return { url: null, reason: "NO_KEY" };
  }

  if (params.storage === "youtube") {
    if (!/^[a-zA-Z0-9_-]{6,20}$/.test(cleanKey)) {
      return { url: null, reason: "INVALID_YOUTUBE_ID" };
    }
    return { url: `https://www.youtube-nocookie.com/embed/${cleanKey}?rel=0` };
  }

  if (params.storage === "r2") {
    const r2 = params.env.COURSES_BUCKET || params.env.BOOKS_BUCKET;
    if (!r2) {
      return { url: null, reason: "R2_NOT_CONFIGURED" };
    }
    const secret = getCourseSecret(params.env);
    if (!secret) {
      return { url: null, reason: "SECRET_NOT_CONFIGURED" };
    }
    const nowSec = Math.floor(Date.now() / 1000);
    const token = await signToken(
      {
        purpose: "course-r2-media",
        email: params.email,
        courseId: params.courseId,
        lessonId: params.lessonId,
        key: cleanKey,
        filename: params.filename,
        download: params.download,
        exp: nowSec + MEDIA_TTL_SECONDS,
        nonce: randomHex(8),
      },
      secret
    );
    const cleanBase = params.baseUrl.replace(/\/+$/, "");
    return { url: `${cleanBase}/api/courses/r2-media?token=${encodeURIComponent(token)}` };
  }

  // Default: ArvanCloud S3 Private Bucket via SigV4 Presigned URL
  const accessKeyId = params.env.ARVAN_ACCESS_KEY?.trim();
  const secretAccessKey = params.env.ARVAN_SECRET_KEY?.trim();
  const bucket = (params.env.ARVAN_COURSES_BUCKET || params.env.ARVAN_BUCKET || "tmc-pdfs").trim();
  const endpoint = (params.env.ARVAN_ENDPOINT || "https://s3.ir-thr-at1.arvanstorage.ir").trim();
  const region = (params.env.ARVAN_REGION || "us-east-1").trim();
  const addressingStyle = params.env.ARVAN_ADDRESSING_STYLE === "virtual" ? "virtual" : "path";

  if (!accessKeyId || !secretAccessKey) {
    return { url: null, reason: "ARVAN_NOT_CONFIGURED" };
  }

  const safeName = sanitizeDownloadFilename(params.filename);
  const url = await createS3PresignedGetUrl({
    endpoint,
    bucket,
    key: cleanKey,
    accessKeyId,
    secretAccessKey,
    region,
    addressingStyle,
    expiresSeconds: MEDIA_TTL_SECONDS,
    responseContentDisposition: params.download ? `attachment; filename="${safeName}"` : undefined,
    responseContentType: guessContentType(cleanKey),
  });
  return { url };
}

async function requireStudentSession(
  request: Request,
  env: CourseEnv,
  cors: Headers
): Promise<{ ok: true; email: string } | { ok: false; response: Response }> {
  const secret = getCourseSecret(env);
  if (!secret) {
    return {
      ok: false,
      response: json({ ok: false, error: "SECRET_NOT_CONFIGURED" }, 503, cors),
    };
  }
  const token = getBearerToken(request);
  const verified = await verifyToken<{ purpose: string; email: string; exp: number }>(
    token,
    "course-session",
    secret
  );
  if (!verified.valid) {
    return {
      ok: false,
      response: json({ ok: false, error: verified.error }, verified.status, cors),
    };
  }
  const email = normalizeEmail(verified.payload.email);
  if (!isValidEmail(email)) {
    return { ok: false, response: json({ ok: false, error: "INVALID_SESSION" }, 401, cors) };
  }
  return { ok: true, email };
}

function requireAdminAuth(request: Request, env: CourseEnv, cors: Headers): Response | null {
  const configured = env.COURSE_ADMIN_SECRET?.trim();
  if (!configured) {
    return json({ ok: false, error: "ADMIN_NOT_CONFIGURED" }, 503, cors);
  }
  const provided = getBearerToken(request);
  if (!provided || !constantTimeEqual(provided, configured)) {
    return json({ ok: false, error: "UNAUTHORIZED" }, 401, cors);
  }
  return null;
}

async function getMergedCourseLessons(
  db: D1Database,
  courseId: string
): Promise<CourseLesson[]> {
  const course = getCourseDefinition(courseId);
  if (!course) return [];
  const rows = await db
    .prepare(`SELECT * FROM course_lesson_overrides WHERE course_id = ?`)
    .bind(course.id)
    .all<LessonOverrideRow>();

  const overrideMap = new Map<string, LessonOverrideRow>();
  for (const r of rows.results || []) {
    overrideMap.set(r.lesson_id, r);
  }

  const merged: CourseLesson[] = [];
  for (const lesson of course.lessons) {
    const next = mergeLessonOverride(lesson, overrideMap.get(lesson.id));
    if (next) merged.push(next);
  }
  return merged;
}

/**
 * Main router for all /api/courses/* endpoints.
 * Returns null if pathname does not belong to the course domain.
 */
export async function handleCourseRoutes(
  request: Request,
  env: CourseEnv,
  pathname: string,
  cors: Headers,
  ctx?: ExecutionContext
): Promise<Response | null> {
  if (!pathname.startsWith("/api/courses")) {
    return null;
  }

  // 1. Stream R2-backed course media (if any lesson uses storage: "r2")
  if (request.method === "GET" && pathname === "/api/courses/r2-media") {
    const secret = getCourseSecret(env);
    if (!secret) {
      return json({ ok: false, error: "SECRET_NOT_CONFIGURED" }, 503, cors);
    }
    const reqUrl = new URL(request.url);
    const token = reqUrl.searchParams.get("token") || "";
    const verified = await verifyToken<{
      purpose: string;
      key: string;
      filename: string;
      download?: boolean;
      exp: number;
    }>(token, "course-r2-media", secret);
    if (!verified.valid) {
      return json({ ok: false, error: verified.error }, verified.status, cors);
    }

    const r2 = env.COURSES_BUCKET || env.BOOKS_BUCKET;
    if (!r2) {
      return json({ ok: false, error: "STORAGE_NOT_CONFIGURED" }, 404, cors);
    }

    const rangeHeader = request.headers.get("Range");
    const parsedRange = rangeHeader ? parseRangeHeader(rangeHeader) : undefined;
    const obj = await r2.get(verified.payload.key, parsedRange ? { range: parsedRange } : {});
    if (!obj) {
      return json({ ok: false, error: "FILE_NOT_FOUND" }, 404, cors);
    }

    const headers = new Headers(cors);
    headers.set("Content-Type", guessContentType(verified.payload.key));
    headers.set("Accept-Ranges", "bytes");
    headers.set("Cache-Control", "private, no-transform, max-age=0");
    if (verified.payload.download) {
      const safeName = sanitizeDownloadFilename(verified.payload.filename);
      headers.set("Content-Disposition", `attachment; filename="${safeName}"`);
    }

    let status = 200;
    if (parsedRange) {
      status = 206;
      let start = 0;
      let length = obj.size;
      if ("offset" in parsedRange && typeof parsedRange.offset === "number") {
        start = parsedRange.offset;
        if ("length" in parsedRange && typeof parsedRange.length === "number") {
          length = parsedRange.length;
        }
      } else if ("suffix" in parsedRange && typeof parsedRange.suffix === "number") {
        start = Math.max(0, obj.size - parsedRange.suffix);
        length = Math.min(obj.size, parsedRange.suffix);
      }
      headers.set("Content-Range", `bytes ${start}-${start + length - 1}/${obj.size}`);
      headers.set("Content-Length", String(length));
    } else {
      headers.set("Content-Length", String(obj.size));
    }

    return new Response(obj.body, { status, headers });
  }

  if (!env.DB) {
    return json({ ok: false, error: "NO_DB" }, 503, cors);
  }

  try {
    await ensureCourseSchema(env.DB);
  } catch (err) {
    console.error("[Courses] Schema initialization error:", err);
    return json({ ok: false, error: "SCHEMA_ERROR" }, 500, cors);
  }

  const baseUrl = env.BASE_URL || "https://theminiceo.ir";
  const secret = getCourseSecret(env);
  if (!secret) {
    return json({ ok: false, error: "SECRET_NOT_CONFIGURED" }, 503, cors);
  }
  const nowSec = Math.floor(Date.now() / 1000);

  // 2. POST /api/courses/auth/request-code
  if (request.method === "POST" && pathname === "/api/courses/auth/request-code") {
    let body: Record<string, unknown>;
    try {
      body = await readJsonBody(request);
    } catch {
      return json({ ok: false, error: "INVALID_JSON" }, 400, cors);
    }

    const email = normalizeEmail(body.email);
    const lang = body.lang === "en" ? "en" : "fa";
    if (!isValidEmail(email)) {
      return json({ ok: false, error: "INVALID_EMAIL" }, 400, cors);
    }

    // Rate-limit OTP generation (max 5 requests in 15 minutes per email)
    const recentCountRow = await env.DB.prepare(
      `SELECT COUNT(*) AS cnt FROM course_login_codes WHERE email = ? AND created_at > ?`
    )
      .bind(email, nowSec - OTP_TTL_SECONDS)
      .first<{ cnt: number }>();

    if ((recentCountRow?.cnt || 0) >= 5) {
      return json({ ok: false, error: "RATE_LIMIT_EXCEEDED" }, 429, cors);
    }

    const enrollments = await env.DB.prepare(
      `SELECT * FROM course_enrollments WHERE email = ? AND status = 'active'`
    )
      .bind(email)
      .all<EnrollmentRow>();

    const activeEnrollments = (enrollments.results || []).filter((r) => isEnrollmentActive(r, nowSec));

    if (activeEnrollments.length > 0) {
      const otpCode = generateSixDigitOtp();
      const codeHash = await hashOtp(email, otpCode, secret);
      await env.DB.prepare(
        `INSERT INTO course_login_codes (email, code_hash, expires_at, attempts, created_at) VALUES (?, ?, ?, 0, ?)`
      )
        .bind(email, codeHash, nowSec + OTP_TTL_SECONDS, nowSec)
        .run();

      const magicToken = await signToken(
        {
          purpose: "course-magic",
          email,
          exp: nowSec + MAGIC_LOGIN_TTL_SECONDS,
          nonce: randomHex(8),
        },
        secret
      );
      const magicUrl = buildLoginUrl(baseUrl, magicToken, lang);

      const emailPromise = sendCourseLoginEmail({
        env,
        to: email,
        studentName: activeEnrollments[0].student_name,
        magicUrl,
        otpCode,
        lang,
      })
        .then((res) => {
          if (!res.success) {
            console.error("[Courses] Login email rejected:", res.error);
          }
        })
        .catch((err) => {
          console.error("[Courses] Login email dispatch failed:", err);
        });

      if (ctx && typeof ctx.waitUntil === "function") {
        ctx.waitUntil(emailPromise);
      } else {
        await emailPromise;
      }
    }

    // Uniform response avoids email enumeration while guiding genuine buyers
    return json({ ok: true, sent: true }, 200, cors);
  }

  // 3. POST /api/courses/auth/verify
  if (request.method === "POST" && pathname === "/api/courses/auth/verify") {
    let body: Record<string, unknown>;
    try {
      body = await readJsonBody(request);
    } catch {
      return json({ ok: false, error: "INVALID_JSON" }, 400, cors);
    }

    let verifiedEmail = "";

    if (typeof body.magicToken === "string" && body.magicToken.trim()) {
      const check = await verifyToken<{ purpose: string; email: string; exp: number }>(
        body.magicToken.trim(),
        "course-magic",
        secret,
        nowSec
      );
      if (!check.valid) {
        return json({ ok: false, error: check.error }, check.status, cors);
      }
      verifiedEmail = normalizeEmail(check.payload.email);
    } else {
      const email = normalizeEmail(body.email);
      const code = typeof body.code === "string" ? body.code.trim() : "";
      if (!isValidEmail(email) || !/^\d{6}$/.test(code)) {
        return json({ ok: false, error: "INVALID_CODE_FORMAT" }, 400, cors);
      }

      const latest = await env.DB.prepare(
        `SELECT * FROM course_login_codes WHERE email = ? AND used_at IS NULL ORDER BY id DESC LIMIT 1`
      )
        .bind(email)
        .first<LoginCodeRow>();

      if (!latest || latest.expires_at < nowSec) {
        return json({ ok: false, error: "CODE_EXPIRED" }, 401, cors);
      }
      if (latest.attempts >= MAX_OTP_ATTEMPTS) {
        return json({ ok: false, error: "TOO_MANY_ATTEMPTS" }, 429, cors);
      }

      const expectedHash = await hashOtp(email, code, secret);
      if (!constantTimeEqual(expectedHash, latest.code_hash)) {
        await env.DB.prepare(`UPDATE course_login_codes SET attempts = attempts + 1 WHERE id = ?`)
          .bind(latest.id)
          .run();
        return json({ ok: false, error: "INVALID_CODE" }, 401, cors);
      }

      await env.DB.prepare(`UPDATE course_login_codes SET used_at = ? WHERE id = ?`)
        .bind(nowSec, latest.id)
        .run();

      verifiedEmail = email;
    }

    const enrollments = await env.DB.prepare(
      `SELECT * FROM course_enrollments WHERE email = ? AND status = 'active'`
    )
      .bind(verifiedEmail)
      .all<EnrollmentRow>();

    const active = (enrollments.results || []).filter((r) => isEnrollmentActive(r, nowSec));
    if (active.length === 0) {
      return json({ ok: false, error: "NO_ACTIVE_ENROLLMENT" }, 403, cors);
    }

    const exp = nowSec + SESSION_TTL_SECONDS;
    const sessionToken = await signToken(
      {
        purpose: "course-session",
        email: verifiedEmail,
        exp,
        nonce: randomHex(8),
      },
      secret
    );

    return json(
      {
        ok: true,
        sessionToken,
        expiresAt: exp,
        student: {
          email: verifiedEmail,
          name: active[0].student_name || "",
        },
      },
      200,
      cors
    );
  }

  // 4. Admin Routes
  if (pathname.startsWith("/api/courses/admin/")) {
    const authErr = requireAdminAuth(request, env, cors);
    if (authErr) return authErr;

    if (request.method === "POST" && pathname === "/api/courses/admin/enroll") {
      let body: Record<string, unknown>;
      try {
        body = await readJsonBody(request);
      } catch {
        return json({ ok: false, error: "INVALID_JSON" }, 400, cors);
      }

      const email = normalizeEmail(body.email);
      const courseId = typeof body.courseId === "string" ? body.courseId.trim().toLowerCase() : "";
      const course = getCourseDefinition(courseId);
      if (!isValidEmail(email) || !course) {
        return json({ ok: false, error: "INVALID_INPUT" }, 400, cors);
      }

      const studentName = typeof body.studentName === "string" ? body.studentName.trim().slice(0, 120) : "";
      const paymentRef = typeof body.paymentRef === "string" ? body.paymentRef.trim().slice(0, 120) : "";
      const source = typeof body.source === "string" ? body.source.trim().slice(0, 40) : "zarinpal_link";
      const sendWelcome = body.sendWelcomeEmail !== false;
      const lang = body.lang === "en" ? "en" : "fa";

      await env.DB.prepare(
        `INSERT INTO course_enrollments (email, course_id, student_name, payment_ref, source, status, granted_at, expires_at)
         VALUES (?, ?, ?, ?, ?, 'active', ?, NULL)
         ON CONFLICT(email, course_id) DO UPDATE SET
           student_name = CASE WHEN excluded.student_name != '' THEN excluded.student_name ELSE course_enrollments.student_name END,
           payment_ref = CASE WHEN excluded.payment_ref != '' THEN excluded.payment_ref ELSE course_enrollments.payment_ref END,
           source = excluded.source,
           status = 'active',
           granted_at = excluded.granted_at`
      )
        .bind(email, course.id, studentName, paymentRef, source, nowSec)
        .run();

      let emailed = false;
      let emailError: string | undefined;
      let loginUrl: string | undefined;
      if (sendWelcome) {
        const magicToken = await signToken(
          {
            purpose: "course-magic",
            email,
            exp: nowSec + WELCOME_MAGIC_TTL_SECONDS,
            nonce: randomHex(8),
          },
          secret
        );
        loginUrl = buildLoginUrl(baseUrl, magicToken, lang);
        const zeegUrl = env.COURSE_ZEEG_URL || course.zeegUrl;
        const emailResult = await sendCourseLoginEmail({
          env,
          to: email,
          studentName,
          courseTitle: lang === "en" ? course.title.en : course.title.fa,
          magicUrl: loginUrl,
          lang,
          isWelcome: true,
          zeegUrl,
        });
        emailed = emailResult.success;
        if (emailed) {
          await env.DB.prepare(
            `UPDATE course_enrollments
             SET email_sent_count = COALESCE(email_sent_count, 0) + 1,
                 last_emailed_at = ?
             WHERE email = ? AND course_id = ?`
          )
            .bind(nowSec, email, course.id)
            .run();
        } else {
          emailError = emailResult.error;
        }
      }

      return json({ ok: true, email, courseId: course.id, emailed, emailError, loginUrl }, 200, cors);
    }

    if (request.method === "POST" && pathname === "/api/courses/admin/revoke") {
      let body: Record<string, unknown>;
      try {
        body = await readJsonBody(request);
      } catch {
        return json({ ok: false, error: "INVALID_JSON" }, 400, cors);
      }
      const email = normalizeEmail(body.email);
      const courseId = typeof body.courseId === "string" ? body.courseId.trim().toLowerCase() : "";
      if (!isValidEmail(email) || !courseId) {
        return json({ ok: false, error: "INVALID_INPUT" }, 400, cors);
      }
      await env.DB.prepare(
        `UPDATE course_enrollments SET status = 'revoked' WHERE email = ? AND course_id = ?`
      )
        .bind(email, courseId)
        .run();
      return json({ ok: true, email, courseId, status: "revoked" }, 200, cors);
    }

    if (request.method === "GET" && pathname === "/api/courses/admin/courses") {
      const courses = Object.values(COURSE_CATALOG).map((c) => ({
        id: c.id,
        title: c.title,
        subtitle: c.subtitle,
        lessons: c.lessons.map((l) => ({
          id: l.id,
          number: l.number,
          title: l.title,
          storage: l.storage,
          videoKey: l.videoKey || "",
        })),
      }));
      return json({ ok: true, courses }, 200, cors);
    }

    if (request.method === "GET" && pathname === "/api/courses/admin/enrollments") {
      const reqUrl = new URL(request.url);
      const courseId = reqUrl.searchParams.get("courseId")?.trim().toLowerCase();
      const rows = courseId
        ? await env.DB.prepare(
            `SELECT e.email, e.course_id, e.student_name, e.payment_ref, e.source, e.status, e.granted_at,
                    COALESCE(e.email_sent_count, 0) AS email_sent_count, e.last_emailed_at,
                    COALESCE(SUM(CASE WHEN p.completed = 1 THEN 1 ELSE 0 END), 0) AS completed_lessons
             FROM course_enrollments e
             LEFT JOIN course_progress p ON p.email = e.email AND p.course_id = e.course_id
             WHERE e.course_id = ?
             GROUP BY e.id
             ORDER BY e.granted_at DESC`
          )
            .bind(courseId)
            .all()
        : await env.DB.prepare(
            `SELECT e.email, e.course_id, e.student_name, e.payment_ref, e.source, e.status, e.granted_at,
                    COALESCE(e.email_sent_count, 0) AS email_sent_count, e.last_emailed_at,
                    COALESCE(SUM(CASE WHEN p.completed = 1 THEN 1 ELSE 0 END), 0) AS completed_lessons
             FROM course_enrollments e
             LEFT JOIN course_progress p ON p.email = e.email AND p.course_id = e.course_id
             GROUP BY e.id
             ORDER BY e.granted_at DESC`
          ).all();

      return json({ ok: true, enrollments: rows.results || [] }, 200, cors);
    }

    if (request.method === "POST" && pathname === "/api/courses/admin/lesson") {
      let body: Record<string, unknown>;
      try {
        body = await readJsonBody(request);
      } catch {
        return json({ ok: false, error: "INVALID_JSON" }, 400, cors);
      }
      const courseId = typeof body.courseId === "string" ? body.courseId.trim().toLowerCase() : "";
      const lessonId = typeof body.lessonId === "string" ? body.lessonId.trim() : "";
      if (!getCourseLesson(courseId, lessonId)) {
        return json({ ok: false, error: "LESSON_NOT_FOUND" }, 404, cors);
      }
      const storage =
        body.storage === "arvan" || body.storage === "r2" || body.storage === "youtube"
          ? body.storage
          : null;
      const videoKey = typeof body.videoKey === "string" ? body.videoKey.trim() : null;
      const textFa = typeof body.textFa === "string" ? body.textFa : null;
      const textEn = typeof body.textEn === "string" ? body.textEn : null;
      const attachmentsJson = body.attachments !== undefined ? JSON.stringify(body.attachments) : null;
      const interactiveJson = body.interactive !== undefined ? JSON.stringify(body.interactive) : null;
      const isPublished = body.isPublished === false ? 0 : 1;

      await env.DB.prepare(
        `INSERT INTO course_lesson_overrides
           (course_id, lesson_id, storage, video_key, text_fa, text_en, attachments_json, interactive_json, is_published, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(course_id, lesson_id) DO UPDATE SET
           storage = COALESCE(excluded.storage, course_lesson_overrides.storage),
           video_key = COALESCE(excluded.video_key, course_lesson_overrides.video_key),
           text_fa = COALESCE(excluded.text_fa, course_lesson_overrides.text_fa),
           text_en = COALESCE(excluded.text_en, course_lesson_overrides.text_en),
           attachments_json = COALESCE(excluded.attachments_json, course_lesson_overrides.attachments_json),
           interactive_json = COALESCE(excluded.interactive_json, course_lesson_overrides.interactive_json),
           is_published = excluded.is_published,
           updated_at = excluded.updated_at`
      )
        .bind(
          courseId,
          lessonId,
          storage,
          videoKey,
          textFa,
          textEn,
          attachmentsJson,
          interactiveJson,
          isPublished,
          nowSec
        )
        .run();

      return json({ ok: true, courseId, lessonId }, 200, cors);
    }

    return json({ ok: false, error: "NOT_FOUND" }, 404, cors);
  }

  // 5. Authenticated Student Routes
  const auth = await requireStudentSession(request, env, cors);
  if (!auth.ok) return auth.response;
  const studentEmail = auth.email;

  // GET /api/courses/me
  if (request.method === "GET" && pathname === "/api/courses/me") {
    const enrollments = await env.DB.prepare(
      `SELECT * FROM course_enrollments WHERE email = ? AND status = 'active' ORDER BY granted_at DESC`
    )
      .bind(studentEmail)
      .all<EnrollmentRow>();

    const active = (enrollments.results || []).filter((r) => isEnrollmentActive(r, nowSec));
    const progressRows = await env.DB.prepare(
      `SELECT course_id, lesson_id, completed FROM course_progress WHERE email = ?`
    )
      .bind(studentEmail)
      .all<{ course_id: string; lesson_id: string; completed: number }>();

    const completedByCourse = new Map<string, number>();
    for (const p of progressRows.results || []) {
      if (p.completed === 1) {
        completedByCourse.set(p.course_id, (completedByCourse.get(p.course_id) || 0) + 1);
      }
    }

    const courses = active
      .map((enr) => {
        const def = COURSE_CATALOG[enr.course_id];
        if (!def) return null;
        const totalLessons = def.lessons.length;
        const completedLessons = completedByCourse.get(def.id) || 0;
        return {
          id: def.id,
          title: def.title,
          subtitle: def.subtitle,
          coverImage: def.coverImage,
          totalLessons,
          completedLessons,
          percent: totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0,
          grantedAt: enr.granted_at,
          paymentRef: enr.payment_ref || "",
          zeegUrl: env.COURSE_ZEEG_URL || def.zeegUrl,
          loyaltyCouponHint: def.loyaltyCouponHint || null,
        };
      })
      .filter(Boolean);

    return json(
      {
        ok: true,
        student: {
          email: studentEmail,
          name: active[0]?.student_name || "",
        },
        courses,
      },
      200,
      cors
    );
  }

  // Match /api/courses/:courseId/...
  const subPath = pathname.slice("/api/courses/".length);
  const parts = subPath.split("/").filter(Boolean);
  if (parts.length === 0) {
    return json({ ok: false, error: "NOT_FOUND" }, 404, cors);
  }

  const courseId = decodeURIComponent(parts[0]).toLowerCase();
  const courseDef = getCourseDefinition(courseId);
  if (!courseDef) {
    return json({ ok: false, error: "COURSE_NOT_FOUND" }, 404, cors);
  }

  const enrollment = await env.DB.prepare(
    `SELECT * FROM course_enrollments WHERE email = ? AND course_id = ? AND status = 'active'`
  )
    .bind(studentEmail, courseDef.id)
    .first<EnrollmentRow>();

  if (!enrollment || !isEnrollmentActive(enrollment, nowSec)) {
    return json({ ok: false, error: "NOT_ENROLLED" }, 403, cors);
  }

  // GET /api/courses/:courseId
  if (request.method === "GET" && parts.length === 1) {
    const lessons = await getMergedCourseLessons(env.DB, courseDef.id);
    const progressRows = await env.DB.prepare(
      `SELECT lesson_id, completed, completed_at, state_json, updated_at FROM course_progress WHERE email = ? AND course_id = ?`
    )
      .bind(studentEmail, courseDef.id)
      .all<ProgressRow>();

    const progressMap: Record<
      string,
      { completed: boolean; completedAt: number | null; state: Record<string, unknown>; updatedAt: number }
    > = {};
    let completedCount = 0;

    for (const row of progressRows.results || []) {
      const done = row.completed === 1;
      if (done) completedCount++;
      progressMap[row.lesson_id] = {
        completed: done,
        completedAt: row.completed_at,
        state: parseJsonSafe<Record<string, unknown>>(row.state_json, {}),
        updatedAt: row.updated_at,
      };
    }

    const safeLessons = lessons.map((l) => ({
      id: l.id,
      number: l.number,
      module: l.module,
      title: l.title,
      summary: l.summary,
      type: l.type,
      durationMinutes: l.durationMinutes,
      storage: l.storage,
      hasVideo: Boolean(l.videoKey),
      textContent: l.textContent,
      attachments: l.attachments.map((att) => ({
        id: att.id,
        title: att.title,
        format: att.format,
        sizeStr: att.sizeStr,
      })),
      interactive: l.interactive || null,
    }));

    return json(
      {
        ok: true,
        course: {
          id: courseDef.id,
          title: courseDef.title,
          subtitle: courseDef.subtitle,
          description: courseDef.description,
          coverImage: courseDef.coverImage,
          zeegUrl: env.COURSE_ZEEG_URL || courseDef.zeegUrl,
          communityUrl: courseDef.communityUrl || null,
          loyaltyCouponHint: courseDef.loyaltyCouponHint || null,
        },
        lessons: safeLessons,
        progress: progressMap,
        summary: {
          totalLessons: safeLessons.length,
          completedLessons: completedCount,
          percent: safeLessons.length > 0 ? Math.round((completedCount / safeLessons.length) * 100) : 0,
        },
      },
      200,
      cors
    );
  }

  // POST /api/courses/:courseId/progress
  if (request.method === "POST" && parts.length === 2 && parts[1] === "progress") {
    let body: Record<string, unknown>;
    try {
      body = await readJsonBody(request);
    } catch {
      return json({ ok: false, error: "INVALID_JSON" }, 400, cors);
    }

    const lessonId = typeof body.lessonId === "string" ? body.lessonId.trim() : "";
    const lessons = await getMergedCourseLessons(env.DB, courseDef.id);
    if (!lessons.some((l) => l.id === lessonId)) {
      return json({ ok: false, error: "LESSON_NOT_FOUND" }, 404, cors);
    }

    const existing = await env.DB.prepare(
      `SELECT completed, completed_at, state_json FROM course_progress WHERE email = ? AND course_id = ? AND lesson_id = ?`
    )
      .bind(studentEmail, courseDef.id, lessonId)
      .first<{ completed: number; completed_at: number | null; state_json: string }>();

    const nextCompleted =
      typeof body.completed === "boolean" ? (body.completed ? 1 : 0) : existing?.completed ?? 0;
    const nextCompletedAt =
      typeof body.completed === "boolean"
        ? body.completed
          ? existing?.completed_at || nowSec
          : null
        : existing?.completed_at ?? null;

    let nextStateJson = existing?.state_json || "{}";
    if (body.state !== undefined) {
      if (!body.state || typeof body.state !== "object" || Array.isArray(body.state)) {
        return json({ ok: false, error: "INVALID_STATE" }, 400, cors);
      }
      const serialized = JSON.stringify(body.state);
      if (serialized.length > MAX_STATE_BYTES) {
        return json({ ok: false, error: "STATE_TOO_LARGE" }, 400, cors);
      }
      nextStateJson = serialized;
    }

    await env.DB.prepare(
      `INSERT INTO course_progress (email, course_id, lesson_id, completed, completed_at, state_json, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(email, course_id, lesson_id) DO UPDATE SET
         completed = excluded.completed,
         completed_at = excluded.completed_at,
         state_json = excluded.state_json,
         updated_at = excluded.updated_at`
    )
      .bind(studentEmail, courseDef.id, lessonId, nextCompleted, nextCompletedAt, nextStateJson, nowSec)
      .run();

    const countRow = await env.DB.prepare(
      `SELECT COUNT(*) AS cnt FROM course_progress WHERE email = ? AND course_id = ? AND completed = 1`
    )
      .bind(studentEmail, courseDef.id)
      .first<{ cnt: number }>();

    const completedLessons = Number(countRow?.cnt || 0);
    const totalLessons = lessons.length;

    return json(
      {
        ok: true,
        lessonId,
        completed: nextCompleted === 1,
        completedAt: nextCompletedAt,
        state: parseJsonSafe<Record<string, unknown>>(nextStateJson, {}),
        summary: {
          totalLessons,
          completedLessons,
          percent: totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0,
        },
      },
      200,
      cors
    );
  }

  // GET /api/courses/:courseId/lessons/:lessonId/media
  if (
    request.method === "GET" &&
    parts.length === 4 &&
    parts[1] === "lessons" &&
    parts[3] === "media"
  ) {
    const lessonId = decodeURIComponent(parts[2]);
    const lessons = await getMergedCourseLessons(env.DB, courseDef.id);
    const lesson = lessons.find((l) => l.id === lessonId);
    if (!lesson) {
      return json({ ok: false, error: "LESSON_NOT_FOUND" }, 404, cors);
    }

    let videoUrl: string | null = null;
    let videoUnavailableReason: string | undefined;
    if (lesson.videoKey) {
      const resolved = await resolveStorageUrl({
        env,
        storage: lesson.storage,
        key: lesson.videoKey,
        email: studentEmail,
        courseId: courseDef.id,
        lessonId: lesson.id,
        filename: `${courseDef.id}-${lesson.id}.mp4`,
        download: false,
        baseUrl,
      });
      videoUrl = resolved.url;
      videoUnavailableReason = resolved.reason;
    }

    let downloadVideoUrl: string | null = null;
    if (lesson.videoKey && videoUrl && lesson.storage !== "youtube") {
      const resolvedDl = await resolveStorageUrl({
        env,
        storage: lesson.storage,
        key: lesson.videoKey,
        email: studentEmail,
        courseId: courseDef.id,
        lessonId: lesson.id,
        filename: `${courseDef.id}-${lesson.id}.mp4`,
        download: true,
        baseUrl,
      });
      downloadVideoUrl = resolvedDl.url;
    }

    const attachments = await Promise.all(
      lesson.attachments.map(async (att) => {
        const storage = att.storage || lesson.storage;
        const filename = att.key.split("/").pop() || `${att.id}.${att.format.toLowerCase()}`;
        const resolved = await resolveStorageUrl({
          env,
          storage,
          key: att.key,
          email: studentEmail,
          courseId: courseDef.id,
          lessonId: lesson.id,
          filename,
          download: true,
          baseUrl,
        });
        return {
          id: att.id,
          title: att.title,
          format: att.format,
          sizeStr: att.sizeStr,
          url: resolved.url,
          reason: resolved.reason,
        };
      })
    );

    return json(
      {
        ok: true,
        lessonId: lesson.id,
        storage: lesson.storage,
        videoUrl,
        downloadVideoUrl,
        videoUnavailableReason,
        expiresInSeconds: MEDIA_TTL_SECONDS,
        attachments,
      },
      200,
      cors
    );
  }

  return json({ ok: false, error: "NOT_FOUND" }, 404, cors);
}
