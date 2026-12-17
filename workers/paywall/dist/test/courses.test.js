import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { createS3PresignedGetUrl, encodeS3Key } from "../src/s3-presign.js";
import { handleRequest } from "../src/index.js";
function createCourseMockDb() {
    const enrollments = new Map();
    const loginCodes = [];
    const progress = new Map();
    const overrides = new Map();
    let enrollmentSeq = 1;
    let codeSeq = 1;
    return {
        enrollments,
        loginCodes,
        progress,
        overrides,
        prepare(query) {
            const q = query.replace(/\s+/g, " ").trim();
            let params = [];
            const stmt = {
                bind(...next) {
                    params = next;
                    return stmt;
                },
                async run() {
                    if (q.startsWith("CREATE TABLE") || q.startsWith("CREATE INDEX")) {
                        return { success: true };
                    }
                    if (q.startsWith("INSERT INTO course_enrollments")) {
                        const [email, courseId, studentName, paymentRef, source, grantedAt] = params;
                        const key = `${email}|${courseId}`;
                        const prev = enrollments.get(key);
                        enrollments.set(key, {
                            id: prev?.id ?? enrollmentSeq++,
                            email,
                            course_id: courseId,
                            student_name: studentName || prev?.student_name || "",
                            payment_ref: paymentRef || prev?.payment_ref || "",
                            source,
                            status: "active",
                            granted_at: grantedAt,
                            expires_at: null,
                        });
                        return { success: true };
                    }
                    if (q.startsWith("UPDATE course_enrollments SET status = 'revoked'")) {
                        const [email, courseId] = params;
                        const row = enrollments.get(`${email}|${courseId}`);
                        if (row)
                            row.status = "revoked";
                        return { success: true };
                    }
                    if (q.startsWith("INSERT INTO course_login_codes")) {
                        const [email, codeHash, expiresAt, createdAt] = params;
                        loginCodes.push({
                            id: codeSeq++,
                            email,
                            code_hash: codeHash,
                            expires_at: expiresAt,
                            attempts: 0,
                            used_at: null,
                            created_at: createdAt,
                        });
                        return { success: true };
                    }
                    if (q.startsWith("UPDATE course_login_codes SET attempts = attempts + 1")) {
                        const [id] = params;
                        const row = loginCodes.find((r) => r.id === id);
                        if (row)
                            row.attempts += 1;
                        return { success: true };
                    }
                    if (q.startsWith("UPDATE course_login_codes SET used_at")) {
                        const [usedAt, id] = params;
                        const row = loginCodes.find((r) => r.id === id);
                        if (row)
                            row.used_at = usedAt;
                        return { success: true };
                    }
                    if (q.startsWith("INSERT INTO course_progress")) {
                        const [email, courseId, lessonId, completed, completedAt, stateJson, updatedAt] = params;
                        progress.set(`${email}|${courseId}|${lessonId}`, {
                            email,
                            course_id: courseId,
                            lesson_id: lessonId,
                            completed,
                            completed_at: completedAt,
                            state_json: stateJson,
                            updated_at: updatedAt,
                        });
                        return { success: true };
                    }
                    if (q.startsWith("INSERT INTO course_lesson_overrides")) {
                        const [courseId, lessonId, storage, videoKey, textFa, textEn, attachmentsJson, interactiveJson, isPublished, updatedAt,] = params;
                        const k = `${courseId}|${lessonId}`;
                        const prev = overrides.get(k);
                        overrides.set(k, {
                            course_id: courseId,
                            lesson_id: lessonId,
                            storage: storage ?? prev?.storage ?? null,
                            video_key: videoKey ?? prev?.video_key ?? null,
                            text_fa: textFa ?? prev?.text_fa ?? null,
                            text_en: textEn ?? prev?.text_en ?? null,
                            attachments_json: attachmentsJson ?? prev?.attachments_json ?? null,
                            interactive_json: interactiveJson ?? prev?.interactive_json ?? null,
                            is_published: isPublished,
                            updated_at: updatedAt,
                        });
                        return { success: true };
                    }
                    return { success: true };
                },
                async first() {
                    if (q.startsWith("SELECT COUNT(*) AS cnt FROM course_login_codes")) {
                        const [email, since] = params;
                        const cnt = loginCodes.filter((r) => r.email === email && r.created_at > since).length;
                        return { cnt };
                    }
                    if (q.startsWith("SELECT * FROM course_login_codes")) {
                        const [email] = params;
                        const matches = loginCodes.filter((r) => r.email === email && r.used_at === null);
                        return (matches[matches.length - 1] ?? null);
                    }
                    if (q.startsWith("SELECT * FROM course_enrollments WHERE email = ? AND course_id = ?")) {
                        const [email, courseId] = params;
                        const row = enrollments.get(`${email}|${courseId}`);
                        if (row && row.status === "active")
                            return row;
                        return null;
                    }
                    if (q.startsWith("SELECT completed, completed_at, state_json FROM course_progress")) {
                        const [email, courseId, lessonId] = params;
                        return (progress.get(`${email}|${courseId}|${lessonId}`) ?? null);
                    }
                    if (q.startsWith("SELECT COUNT(*) AS cnt FROM course_progress")) {
                        const [email, courseId] = params;
                        let cnt = 0;
                        for (const row of progress.values()) {
                            if (row.email === email && row.course_id === courseId && row.completed === 1)
                                cnt++;
                        }
                        return { cnt };
                    }
                    return null;
                },
                async all() {
                    if (q.startsWith("SELECT * FROM course_enrollments WHERE email = ?")) {
                        const [email] = params;
                        const results = Array.from(enrollments.values()).filter((r) => r.email === email && r.status === "active");
                        return { results: results };
                    }
                    if (q.startsWith("SELECT * FROM course_lesson_overrides WHERE course_id = ?")) {
                        const [courseId] = params;
                        const results = Array.from(overrides.values()).filter((r) => r.course_id === courseId);
                        return { results: results };
                    }
                    if (q.startsWith("SELECT course_id, lesson_id, completed FROM course_progress")) {
                        const [email] = params;
                        const results = Array.from(progress.values()).filter((r) => r.email === email);
                        return { results: results };
                    }
                    if (q.startsWith("SELECT lesson_id, completed, completed_at, state_json, updated_at FROM course_progress")) {
                        const [email, courseId] = params;
                        const results = Array.from(progress.values()).filter((r) => r.email === email && r.course_id === courseId);
                        return { results: results };
                    }
                    if (q.includes("FROM course_enrollments e")) {
                        const courseId = params[0];
                        const results = Array.from(enrollments.values())
                            .filter((e) => (!courseId ? true : e.course_id === courseId))
                            .map((e) => {
                            let completed = 0;
                            for (const p of progress.values()) {
                                if (p.email === e.email && p.course_id === e.course_id && p.completed === 1) {
                                    completed++;
                                }
                            }
                            return { ...e, completed_lessons: completed };
                        });
                        return { results: results };
                    }
                    return { results: [] };
                },
            };
            return stmt;
        },
    };
}
function createMockR2(files) {
    return {
        async get(key, options) {
            const data = files[key];
            if (!data)
                return null;
            let slice = data;
            if (options && "range" in options && options.range && typeof options.range === "object") {
                const range = options.range;
                if (typeof range.offset === "number") {
                    const end = typeof range.length === "number" ? range.offset + range.length : data.length;
                    slice = data.slice(range.offset, end);
                }
                else if (typeof range.suffix === "number") {
                    slice = data.slice(Math.max(0, data.length - range.suffix));
                }
            }
            return {
                size: data.length,
                etag: "mock-etag",
                body: new ReadableStream({
                    start(controller) {
                        controller.enqueue(slice);
                        controller.close();
                    },
                }),
            };
        },
    };
}
describe("Arvan S3 SigV4 Presigner", () => {
    test("encodeS3Key encodes spaces and Persian characters per segment while keeping slashes", () => {
        const encoded = encodeS3Key("courses/ai-for-pms/جلسه اول 01.mp4");
        assert.ok(encoded.startsWith("courses/ai-for-pms/"));
        assert.ok(!encoded.includes(" "));
        assert.ok(encoded.includes("%20"));
    });
    test("createS3PresignedGetUrl builds deterministic path-style SigV4 URL", async () => {
        const urlStr = await createS3PresignedGetUrl({
            endpoint: "https://s3.ir-thr-at1.arvanstorage.ir",
            bucket: "tmc-pdfs",
            key: "courses/ai-for-pms/lesson-01.mp4",
            accessKeyId: "AKIAEXAMPLE",
            secretAccessKey: "secret-key-example",
            region: "us-east-1",
            expiresSeconds: 7200,
            addressingStyle: "path",
            responseContentDisposition: 'attachment; filename="lesson-01.mp4"',
            now: new Date("2026-12-07T08:00:00.000Z"),
        });
        const parsed = new URL(urlStr);
        assert.equal(parsed.origin, "https://s3.ir-thr-at1.arvanstorage.ir");
        assert.equal(parsed.pathname, "/tmc-pdfs/courses/ai-for-pms/lesson-01.mp4");
        assert.equal(parsed.searchParams.get("X-Amz-Algorithm"), "AWS4-HMAC-SHA256");
        assert.equal(parsed.searchParams.get("X-Amz-Date"), "20261207T080000Z");
        assert.equal(parsed.searchParams.get("X-Amz-Expires"), "7200");
        assert.equal(parsed.searchParams.get("X-Amz-Credential"), "AKIAEXAMPLE/20261207/us-east-1/s3/aws4_request");
        assert.equal(parsed.searchParams.get("response-content-disposition"), 'attachment; filename="lesson-01.mp4"');
        const sig = parsed.searchParams.get("X-Amz-Signature") || "";
        assert.match(sig, /^[0-9a-f]{64}$/);
    });
    test("createS3PresignedGetUrl supports virtual-hosted addressing style", async () => {
        const urlStr = await createS3PresignedGetUrl({
            endpoint: "https://s3.ir-thr-at1.arvanstorage.ir",
            bucket: "tmc-courses",
            key: "lesson-02.mp4",
            accessKeyId: "AKIAEXAMPLE",
            secretAccessKey: "secret-key-example",
            addressingStyle: "virtual",
            now: new Date("2026-12-07T08:00:00.000Z"),
        });
        const parsed = new URL(urlStr);
        assert.equal(parsed.origin, "https://tmc-courses.s3.ir-thr-at1.arvanstorage.ir");
        assert.equal(parsed.pathname, "/lesson-02.mp4");
    });
});
describe("Course Learning Hub API", () => {
    function makeEnv(db, extra) {
        return {
            DB: db,
            BASE_URL: "https://theminiceo.ir",
            DOWNLOAD_HMAC_SECRET: "unit-test-hmac-secret",
            COURSE_ADMIN_SECRET: "unit-test-admin-secret",
            ARVAN_ENDPOINT: "https://s3.ir-thr-at1.arvanstorage.ir",
            ARVAN_COURSES_BUCKET: "tmc-pdfs",
            ARVAN_ACCESS_KEY: "arvan-ak",
            ARVAN_SECRET_KEY: "arvan-sk",
            ...extra,
        };
    }
    test("Admin endpoints enforce COURSE_ADMIN_SECRET and enroll buyer with welcome email", async () => {
        const db = createCourseMockDb();
        const sentEmails = [];
        const env = makeEnv(db, {
            RESEND_API_KEY: "re_mock_key",
        });
        // Reject unauthorized admin request
        const unauthRes = await handleRequest(new Request("https://theminiceo.ir/api/courses/admin/enroll", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: "pm@example.com", courseId: "ai-for-pms" }),
        }), env);
        assert.equal(unauthRes.status, 401);
        const origFetch = globalThis.fetch;
        globalThis.fetch = async (_input, init) => {
            const payload = JSON.parse(String(init?.body || "{}"));
            sentEmails.push({
                to: payload.to[0],
                subject: payload.subject,
                html: payload.html,
                text: payload.text,
            });
            return new Response(JSON.stringify({ id: "email_1" }), { status: 200 });
        };
        try {
            const enrollRes = await handleRequest(new Request("https://theminiceo.ir/api/courses/admin/enroll", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: "Bearer unit-test-admin-secret",
                },
                body: JSON.stringify({
                    email: "Buyer@Example.com",
                    courseId: "ai-for-pms",
                    studentName: "سارا",
                    paymentRef: "ZP-998877",
                }),
            }), env);
            assert.equal(enrollRes.status, 200);
            const enrollJson = (await enrollRes.json());
            assert.equal(enrollJson.ok, true);
            assert.equal(enrollJson.email, "buyer@example.com");
            assert.equal(enrollJson.emailed, true);
            assert.equal(sentEmails.length, 1);
            assert.ok(sentEmails[0].text.includes("https://theminiceo.ir/learn/?token="));
        }
        finally {
            globalThis.fetch = origFetch;
        }
    });
    test("Full student flow: OTP + Magic Link auth, 16 lessons, Arvan presigned media, interactive progress, and R2 fallback", async () => {
        const db = createCourseMockDb();
        const videoBytes = new TextEncoder().encode("0123456789ABCDEF_MOCK_MP4_STREAM");
        const env = makeEnv(db, {
            RESEND_API_KEY: "re_mock_key",
            BOOKS_BUCKET: createMockR2({ "courses/ai-for-pms/lesson-02.mp4": videoBytes }),
        });
        let lastOtp = "";
        let lastMagicToken = "";
        const origFetch = globalThis.fetch;
        globalThis.fetch = async (_input, init) => {
            const payload = JSON.parse(String(init?.body || "{}"));
            const text = String(payload.text || "");
            const otpMatch = text.match(/(\d{6})/);
            if (otpMatch)
                lastOtp = otpMatch[1];
            const tokenMatch = text.match(/token=([^\s&]+)/);
            if (tokenMatch)
                lastMagicToken = decodeURIComponent(tokenMatch[1]);
            return new Response(JSON.stringify({ id: "email_2" }), { status: 200 });
        };
        try {
            // 1. Enroll buyer (without welcome email first)
            await handleRequest(new Request("https://theminiceo.ir/api/courses/admin/enroll", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: "Bearer unit-test-admin-secret",
                },
                body: JSON.stringify({
                    email: "student@example.com",
                    courseId: "ai-for-pms",
                    sendWelcomeEmail: false,
                }),
            }), env);
            // 2. Unenrolled email gets uniform 200 ok without sending email
            const unknownReq = await handleRequest(new Request("https://theminiceo.ir/api/courses/auth/request-code", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: "stranger@example.com" }),
            }), env);
            assert.equal(unknownReq.status, 200);
            assert.equal(lastOtp, "");
            // 3. Enrolled email receives OTP + Magic Link
            const otpReq = await handleRequest(new Request("https://theminiceo.ir/api/courses/auth/request-code", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: "student@example.com", lang: "fa" }),
            }), env);
            assert.equal(otpReq.status, 200);
            assert.match(lastOtp, /^\d{6}$/);
            assert.ok(lastMagicToken.includes("."));
            // 4. Wrong OTP attempt is rejected
            const badVerify = await handleRequest(new Request("https://theminiceo.ir/api/courses/auth/verify", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: "student@example.com", code: "000000" }),
            }), env);
            assert.equal(badVerify.status, 401);
            // 5. Valid OTP returns sessionToken
            const goodVerify = await handleRequest(new Request("https://theminiceo.ir/api/courses/auth/verify", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: "student@example.com", code: lastOtp }),
            }), env);
            assert.equal(goodVerify.status, 200);
            const authData = (await goodVerify.json());
            assert.equal(authData.ok, true);
            const sessionToken = authData.sessionToken;
            assert.ok(sessionToken);
            // 6. GET /api/courses/me lists ai-for-pms with 16 lessons
            const meRes = await handleRequest(new Request("https://theminiceo.ir/api/courses/me", {
                headers: { Authorization: `Bearer ${sessionToken}` },
            }), env);
            assert.equal(meRes.status, 200);
            const meJson = (await meRes.json());
            assert.equal(meJson.courses.length, 1);
            assert.equal(meJson.courses[0].id, "ai-for-pms");
            assert.equal(meJson.courses[0].totalLessons, 16);
            // 7. GET /api/courses/ai-for-pms returns 16 lessons & interactive widgets
            const courseRes = await handleRequest(new Request("https://theminiceo.ir/api/courses/ai-for-pms", {
                headers: { Authorization: `Bearer ${sessionToken}` },
            }), env);
            assert.equal(courseRes.status, 200);
            const courseJson = (await courseRes.json());
            assert.equal(courseJson.lessons.length, 16);
            assert.equal(courseJson.lessons[1].interactive.kind, "quiz");
            assert.equal(courseJson.lessons[3].interactive.kind, "prompt-lab");
            assert.equal(courseJson.lessons[10].interactive.widgetId, "ice-rice-lab");
            assert.equal(courseJson.lessons[13].interactive.widgetId, "precision-recall-sim");
            // 8. Lesson 1 media resolves to Arvan S3 presigned URL
            const mediaRes = await handleRequest(new Request("https://theminiceo.ir/api/courses/ai-for-pms/lessons/lesson-01/media", {
                headers: { Authorization: `Bearer ${sessionToken}` },
            }), env);
            assert.equal(mediaRes.status, 200);
            const mediaJson = (await mediaRes.json());
            assert.equal(mediaJson.storage, "arvan");
            assert.ok(mediaJson.videoUrl.startsWith("https://s3.ir-thr-at1.arvanstorage.ir/tmc-pdfs/courses/ai-for-pms/lesson-01.mp4"));
            assert.ok(mediaJson.videoUrl.includes("X-Amz-Signature="));
            // 9. Save interactive state and mark completion without overwriting state
            const stateRes = await handleRequest(new Request("https://theminiceo.ir/api/courses/ai-for-pms/progress", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${sessionToken}`,
                },
                body: JSON.stringify({
                    lessonId: "lesson-01",
                    state: { checked: { "ws-1": true, "ws-2": true } },
                }),
            }), env);
            assert.equal(stateRes.status, 200);
            const completeRes = await handleRequest(new Request("https://theminiceo.ir/api/courses/ai-for-pms/progress", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${sessionToken}`,
                },
                body: JSON.stringify({
                    lessonId: "lesson-01",
                    completed: true,
                }),
            }), env);
            assert.equal(completeRes.status, 200);
            const completeJson = (await completeRes.json());
            assert.equal(completeJson.completed, true);
            assert.deepEqual(completeJson.state, { checked: { "ws-1": true, "ws-2": true } });
            assert.equal(completeJson.summary.completedLessons, 1);
            // 10. Admin switches lesson-02 to R2 and updates textFa; R2 Range streaming works
            const overrideRes = await handleRequest(new Request("https://theminiceo.ir/api/courses/admin/lesson", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: "Bearer unit-test-admin-secret",
                },
                body: JSON.stringify({
                    courseId: "ai-for-pms",
                    lessonId: "lesson-02",
                    storage: "r2",
                    textFa: "متن به‌روزشده جلسه دوم",
                }),
            }), env);
            assert.equal(overrideRes.status, 200);
            const media2Res = await handleRequest(new Request("https://theminiceo.ir/api/courses/ai-for-pms/lessons/lesson-02/media", {
                headers: { Authorization: `Bearer ${sessionToken}` },
            }), env);
            const media2Json = (await media2Res.json());
            assert.equal(media2Json.storage, "r2");
            assert.ok(media2Json.videoUrl.includes("/api/courses/r2-media?token="));
            const streamRes = await handleRequest(new Request(media2Json.videoUrl, {
                headers: { Range: "bytes=0-9" },
            }), env);
            assert.equal(streamRes.status, 206);
            assert.equal(streamRes.headers.get("Content-Type"), "video/mp4");
            assert.equal(await streamRes.text(), "0123456789");
            const dlRes = await handleRequest(new Request(media2Json.downloadVideoUrl), env);
            assert.equal(dlRes.status, 200);
            assert.ok(dlRes.headers.get("Content-Disposition")?.includes('filename="ai-for-pms-lesson-02.mp4"'), `Expected .mp4 extension preserved in Content-Disposition, got: ${dlRes.headers.get("Content-Disposition")}`);
            // 11. Magic link verification also works seamlessly
            const magicVerify = await handleRequest(new Request("https://theminiceo.ir/api/courses/auth/verify", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ magicToken: lastMagicToken }),
            }), env);
            assert.equal(magicVerify.status, 200);
            // 12. Revoking enrollment blocks subsequent course access
            await handleRequest(new Request("https://theminiceo.ir/api/courses/admin/revoke", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: "Bearer unit-test-admin-secret",
                },
                body: JSON.stringify({ email: "student@example.com", courseId: "ai-for-pms" }),
            }), env);
            const deniedRes = await handleRequest(new Request("https://theminiceo.ir/api/courses/ai-for-pms", {
                headers: { Authorization: `Bearer ${sessionToken}` },
            }), env);
            assert.equal(deniedRes.status, 403);
        }
        finally {
            globalThis.fetch = origFetch;
        }
    });
});
