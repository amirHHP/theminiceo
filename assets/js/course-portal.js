/**
 * TheMiniCEO Interactive Course Learning Hub
 * Passwordless auth (OTP + Magic Link), step-by-step curriculum workspace,
 * Arvan S3 / R2 video streaming, markdown notes, and interactive coded labs.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }
  if (typeof window !== "undefined") {
    window.CoursePortal = api;
    api.mountAll();
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", api.mountAll);
    }
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var SESSION_STORAGE_KEY = "tmc_course_session_v1";

  var COPY = {
    fa: {
      portalBadge: "پورتال اختصاصی دانشجویان",
      loginTitle: "ورود به دوره‌های آموزشی شما",
      loginSub: "ایمیل خود را (همان ایمیلی که هنگام خرید در زرین‌پال ثبت کرده‌اید) وارد کنید تا کد ۶ رقمی و لینک ورود برایتان ارسال شود.",
      emailLabel: "ایمیل ثبت‌نامی",
      emailPh: "name@example.com",
      sendCode: "ارسال کد و لینک ورود",
      sending: "در حال ارسال…",
      otpLabel: "کد ۶ رقمی ارسال‌شده به ایمیل",
      otpSentNotice: "اگر با این ایمیل دسترسی فعالی داشته باشید، کد ۶ رقمی و لینک ورود یک‌کلیکی به ایمیلتان ارسال شد. (پوشه Spam/Promotions را هم چک کنید)",
      verifyBtn: "تایید کد و ورود به دوره",
      verifying: "در حال تایید…",
      changeEmail: "تغییر ایمیل",
      logout: "خروج",
      myCourses: "👤 پروفایل و دوره‌های من",
      profileTitle: "پروفایل دانشجو و دوره‌های من",
      activeCoursesCount: "دوره فعال",
      totalCompletedLbl: "جلسه تکمیل‌شده",
      purchasedCoursesTitle: "دوره‌های خریداری‌شده شما",
      orderRefLbl: "کد پیگیری:",
      enrolledOnLbl: "تاریخ دسترسی:",
      exploreMore: "مشاهده سایر دوره‌های آموزشی",
      openCourse: "ورود به کلاس ←",
      progressLabel: "پیشرفت دوره",
      sessionsDone: "جلسه تکمیل شده",
      lessonOf: "جلسه {n} از {total}",
      minutesUnit: "دقیقه",
      markComplete: "تکمیل این جلسه ✓",
      completedBadge: "تکمیل شد ✓",
      completeAndNext: "تکمیل و رفتن به جلسه بعدی ←",
      prevLesson: "→ جلسه قبلی",
      nextLesson: "جلسه بعدی ←",
      loadingMedia: "در حال دریافت لینک امن پخش از آروان…",
      downloadVideo: "دانلود فایل ویدیو",
      videoUnavailable: "ویدیوی این جلسه هنوز آپلود نشده است؛ می‌توانید متن آموزشی و بخش تعاملی پایین را همین الان مطالعه و تکمیل کنید.",
      attachmentsTitle: "فایل‌ها و منابع ضمیمه",
      downloadFile: "دانلود فایل",
      interactiveBadge: "تمرین و ابزار تعاملی",
      copyPrompt: "کپی پرامپت",
      copied: "کپی شد ✓",
      saveWork: "ذخیره در پروفایل دوره",
      saving: "در حال ذخیره…",
      saved: "ذخیره شد ✓",
      checkAnswer: "بررسی پاسخ",
      correct: "پاسخ درست است!",
      wrong: "پاسخ دقیق‌تر را ببینید:",
      bookMentorship: "رزرو جلسه ۱-به-۱ منتورشیپ (تقویم گوگل)",
      supportNote: "نیاز به راهنمایی دارید؟ با support@theminiceo.ir در تماس باشید.",
      noCoursesTitle: "هنوز دوره‌ای روی این ایمیل فعال نیست",
      noCoursesSub: "اگر اخیراً از زرین‌پال خرید کرده‌اید، ایمیل و کد پیگیری خود را به support@theminiceo.ir بفرستید تا بلافاصله فعال شود.",
      browseCourses: "مشاهده دوره‌های آموزشی",
      errors: {
        INVALID_EMAIL: "لطفاً یک آدرس ایمیل معتبر وارد کنید.",
        INVALID_CODE_FORMAT: "کد ورود باید ۶ رقم عددی باشد.",
        INVALID_CODE: "کد واردشده صحیح نیست. دوباره تلاش کنید.",
        CODE_EXPIRED: "اعتبار این کد تمام شده است. کد جدید درخواست دهید.",
        TOO_MANY_ATTEMPTS: "تعداد تلاش‌های اشتباه بیش از حد بود. لطفاً کد جدید بگیرید.",
        RATE_LIMIT_EXCEEDED: "تعداد درخواست‌ها زیاد بوده است. چند دقیقه بعد دوباره امتحان کنید.",
        NO_ACTIVE_ENROLLMENT: "برای این ایمیل هنوز دسترسی فعالی ثبت نشده است.",
        TOKEN_EXPIRED: "نشست شما منقضی شده است. دوباره وارد شوید.",
        NETWORK: "ارتباط با سرور دوره برقرار نشد. اگر بدون فیلترشکن به workers.dev متصل نمی‌شوید، با VPN امتحان کنید یا از ادمین بخواهید دامنه api.theminiceo.ir را متصل کند.",
      },
    },
    en: {
      portalBadge: "Student Learning Portal",
      loginTitle: "Sign In to Your Courses",
      loginSub: "Enter the email address used during checkout to receive a 6-digit verification code and 1-click sign-in link.",
      emailLabel: "Registered Email",
      emailPh: "name@example.com",
      sendCode: "Send Sign-In Code & Link",
      sending: "Sending…",
      otpLabel: "6-Digit Code from Email",
      otpSentNotice: "If an active enrollment exists for this email, a 6-digit code and magic link were sent. Please also check your Spam/Promotions folder.",
      verifyBtn: "Verify & Open Course",
      verifying: "Verifying…",
      changeEmail: "Change email",
      logout: "Sign out",
      myCourses: "👤 Profile & My Courses",
      profileTitle: "Student Profile & My Courses",
      activeCoursesCount: "Active Courses",
      totalCompletedLbl: "Lessons Completed",
      purchasedCoursesTitle: "Your Enrolled Courses",
      orderRefLbl: "Order Ref:",
      enrolledOnLbl: "Enrolled:",
      exploreMore: "Browse More Courses",
      openCourse: "Continue Learning →",
      progressLabel: "Course Progress",
      sessionsDone: "lessons completed",
      lessonOf: "Lesson {n} of {total}",
      minutesUnit: "min",
      markComplete: "Mark Lesson Complete ✓",
      completedBadge: "Completed ✓",
      completeAndNext: "Complete & Continue →",
      prevLesson: "← Previous",
      nextLesson: "Next →",
      loadingMedia: "Fetching secure stream link…",
      downloadVideo: "Download Video",
      videoUnavailable: "The video for this lesson is not uploaded yet. You can read the lesson guide and complete the interactive lab below right now.",
      attachmentsTitle: "Lesson Attachments & Resources",
      downloadFile: "Download",
      interactiveBadge: "Interactive Lab",
      copyPrompt: "Copy Prompt",
      copied: "Copied ✓",
      saveWork: "Save to Course Profile",
      saving: "Saving…",
      saved: "Saved ✓",
      checkAnswer: "Check Answer",
      correct: "Correct!",
      wrong: "Review the stronger approach:",
      bookMentorship: "Book 1-on-1 Mentorship (Google Calendar)",
      supportNote: "Need help? Email support@theminiceo.ir with your order reference.",
      noCoursesTitle: "No Active Courses on This Email",
      noCoursesSub: "If you recently purchased via ZarinPal, email your receipt to support@theminiceo.ir for instant activation.",
      browseCourses: "Browse Courses",
      errors: {
        INVALID_EMAIL: "Please enter a valid email address.",
        INVALID_CODE_FORMAT: "Verification code must be 6 digits.",
        INVALID_CODE: "That code is incorrect. Please check and try again.",
        CODE_EXPIRED: "This code has expired. Please request a new one.",
        TOO_MANY_ATTEMPTS: "Too many incorrect attempts. Please request a new code.",
        RATE_LIMIT_EXCEEDED: "Too many requests. Please wait a few minutes.",
        NO_ACTIVE_ENROLLMENT: "No active enrollment was found for this email.",
        TOKEN_EXPIRED: "Your session expired. Please sign in again.",
        NETWORK: "Could not reach the course server. Please check your connection and try again.",
      },
    },
  };

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === undefined || v === null || v === false) return;
        if (k === "className") {
          node.className = v;
        } else if (k === "text") {
          node.textContent = String(v);
        } else if (k.indexOf("on") === 0 && typeof v === "function") {
          node.addEventListener(k.slice(2).toLowerCase(), v);
        } else if (k === "checked" || k === "disabled" || k === "controls" || k === "playsInline") {
          node[k] = Boolean(v);
        } else {
          node.setAttribute(k, String(v));
        }
      });
    }
    if (Array.isArray(children)) {
      children.forEach(function (c) {
        if (c === null || c === undefined || c === false) return;
        if (typeof c === "string" || typeof c === "number") {
          node.appendChild(document.createTextNode(String(c)));
        } else {
          node.appendChild(c);
        }
      });
    }
    return node;
  }

  function pickLoc(val, lang) {
    if (!val) return "";
    if (typeof val === "string") return val;
    return val[lang] || val.fa || val.en || "";
  }

  /**
   * Pure helper: interpolates {{field}} placeholders in interactive Prompt Labs.
   */
  function interpolatePrompt(template, values) {
    return String(template || "").replace(/\{\{\s*([a-zA-Z0-9_-]+)\s*\}\}/g, function (_, key) {
      var v = values && values[key];
      return v && String(v).trim() ? String(v).trim() : "[" + key + "]";
    });
  }

  /**
   * Pure helper: groups ordered lessons by their localized module title.
   */
  function groupLessonsByModule(lessons, lang) {
    var groups = [];
    var index = {};
    (lessons || []).forEach(function (lesson) {
      var modTitle = pickLoc(lesson.module, lang) || "";
      if (!Object.prototype.hasOwnProperty.call(index, modTitle)) {
        index[modTitle] = groups.length;
        groups.push({ title: modTitle, lessons: [] });
      }
      groups[index[modTitle]].lessons.push(lesson);
    });
    return groups;
  }

  /**
   * Pure helper: chooses the initial lesson (last opened, else first incomplete, else first).
   */
  function pickInitialLessonId(lessons, progressMap, preferredId) {
    if (!lessons || lessons.length === 0) return "";
    if (preferredId && lessons.some(function (l) { return l.id === preferredId; })) {
      return preferredId;
    }
    var firstIncomplete = lessons.find(function (l) {
      return !(progressMap && progressMap[l.id] && progressMap[l.id].completed);
    });
    return firstIncomplete ? firstIncomplete.id : lessons[0].id;
  }

  /**
   * XSS-safe inline Markdown parser (supports **bold**, `code`, and [label](safeUrl)).
   */
  function appendInlineMarkdown(parent, text) {
    var tokenRe = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
    var lastIndex = 0;
    var match;
    while ((match = tokenRe.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parent.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
      }
      var tok = match[0];
      if (tok.startsWith("**") && tok.endsWith("**")) {
        parent.appendChild(el("strong", { text: tok.slice(2, -2) }));
      } else if (tok.startsWith("`") && tok.endsWith("`")) {
        parent.appendChild(el("code", { text: tok.slice(1, -1) }));
      } else {
        var linkMatch = tok.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (linkMatch) {
          var href = linkMatch[2].trim();
          var safe = /^(https?:\/\/|\/)/i.test(href);
          if (safe) {
            parent.appendChild(
              el("a", {
                href: href,
                target: href.startsWith("/") ? null : "_blank",
                rel: href.startsWith("/") ? null : "noopener noreferrer",
                text: linkMatch[1],
              })
            );
          } else {
            parent.appendChild(document.createTextNode(linkMatch[1]));
          }
        }
      }
      lastIndex = tokenRe.lastIndex;
    }
    if (lastIndex < text.length) {
      parent.appendChild(document.createTextNode(text.slice(lastIndex)));
    }
  }

  /**
   * XSS-safe block Markdown renderer for lesson text notes.
   */
  function renderMarkdownSafe(container, rawMarkdown) {
    container.textContent = "";
    var lines = String(rawMarkdown || "").replace(/\r\n/g, "\n").split("\n");
    var i = 0;

    while (i < lines.length) {
      var line = lines[i];

      if (line.trim().startsWith("```")) {
        var codeLines = [];
        i++;
        while (i < lines.length && !lines[i].trim().startsWith("```")) {
          codeLines.push(lines[i]);
          i++;
        }
        container.appendChild(el("pre", { className: "cp-code-block", text: codeLines.join("\n") }));
        i++;
        continue;
      }

      if (!line.trim()) {
        i++;
        continue;
      }

      var hMatch = line.match(/^(#{3,4})\s+(.+)$/);
      if (hMatch) {
        var tag = hMatch[1].length === 3 ? "h3" : "h4";
        var hEl = el(tag);
        appendInlineMarkdown(hEl, hMatch[2].trim());
        container.appendChild(hEl);
        i++;
        continue;
      }

      if (line.trim().startsWith(">")) {
        var bqLines = [];
        while (i < lines.length && lines[i].trim().startsWith(">")) {
          bqLines.push(lines[i].trim().replace(/^>\s?/, ""));
          i++;
        }
        var bq = el("blockquote");
        appendInlineMarkdown(bq, bqLines.join(" "));
        container.appendChild(bq);
        continue;
      }

      if (/^[-*]\s+/.test(line.trim())) {
        var ul = el("ul");
        while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
          var li = el("li");
          appendInlineMarkdown(li, lines[i].trim().replace(/^[-*]\s+/, ""));
          ul.appendChild(li);
          i++;
        }
        container.appendChild(ul);
        continue;
      }

      if (/^\d+[.)]\s+/.test(line.trim())) {
        var ol = el("ol");
        while (i < lines.length && /^\d+[.)]\s+/.test(lines[i].trim())) {
          var oli = el("li");
          appendInlineMarkdown(oli, lines[i].trim().replace(/^\d+[.)]\s+/, ""));
          ol.appendChild(oli);
          i++;
        }
        container.appendChild(ol);
        continue;
      }

      var pLines = [line.trim()];
      i++;
      while (
        i < lines.length &&
        lines[i].trim() &&
        !/^(#{3,4}\s+|>\s?|[-*]\s+|\d+[.)]\s+|```)/.test(lines[i].trim())
      ) {
        pLines.push(lines[i].trim());
        i++;
      }
      var p = el("p");
      appendInlineMarkdown(p, pLines.join(" "));
      container.appendChild(p);
    }
  }

  function loadStoredSession() {
    try {
      var raw = window.localStorage.getItem(SESSION_STORAGE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || !parsed.sessionToken) return null;
      if (parsed.expiresAt && parsed.expiresAt < Math.floor(Date.now() / 1000)) {
        window.localStorage.removeItem(SESSION_STORAGE_KEY);
        return null;
      }
      return parsed;
    } catch {
      return null;
    }
  }

  function saveStoredSession(session) {
    try {
      if (!session) {
        window.localStorage.removeItem(SESSION_STORAGE_KEY);
      } else {
        window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
      }
    } catch {
      // Ignore storage quota / private mode failures
    }
  }

  function initPortal(rootEl) {
    if (rootEl.dataset.cpInitialized === "true") return;
    rootEl.dataset.cpInitialized = "true";

    var lang = rootEl.dataset.lang === "en" ? "en" : "fa";
    var t = COPY[lang];
    var apiBase = (window.COURSE_API_URL || rootEl.dataset.apiBase || "").replace(/\/+$/, "");

    var ssrEmailEl = rootEl.querySelector(".js-cp-ssr-email");
    var state = {
      session: loadStoredSession(),
      emailInput: ssrEmailEl && ssrEmailEl.value ? ssrEmailEl.value.trim() : "",
      otpSent: false,
      courses: [],
      activeCourseId: rootEl.dataset.defaultCourse || "",
      courseData: null,
      activeLessonId: "",
      mediaCache: {},
    };

    function formatErr(code) {
      return (t.errors && t.errors[code]) || code || t.errors.NETWORK;
    }

    async function apiFetch(path, opts) {
      opts = opts || {};
      var headers = Object.assign({ Accept: "application/json" }, opts.headers || {});
      if (opts.body && !headers["Content-Type"]) {
        headers["Content-Type"] = "application/json";
      }
      if (state.session && state.session.sessionToken && !headers.Authorization) {
        headers.Authorization = "Bearer " + state.session.sessionToken;
      }
      var res = await fetch(apiBase + path, Object.assign({}, opts, { headers: headers }));
      var data = await res.json().catch(function () {
        return {};
      });
      if (res.status === 401 && state.session) {
        state.session = null;
        state.courseData = null;
        saveStoredSession(null);
      }
      if (!res.ok) {
        var err = new Error(data.error || "HTTP_" + res.status);
        err.code = data.error || "HTTP_" + res.status;
        err.status = res.status;
        throw err;
      }
      return data;
    }

    function renderLogin(errorMsg) {
      rootEl.textContent = "";
      var card = el("div", { className: "cp-auth-card" });
      card.appendChild(el("span", { className: "cp-badge", text: t.portalBadge }));
      card.appendChild(el("h2", { className: "cp-auth-title", text: t.loginTitle }));
      card.appendChild(el("p", { className: "cp-auth-sub", text: t.loginSub }));

      var noticeArea = el("div");
      if (errorMsg) {
        noticeArea.appendChild(el("div", { className: "cp-alert cp-alert-error", text: errorMsg }));
      } else if (state.otpSent) {
        noticeArea.appendChild(el("div", { className: "cp-alert cp-alert-info", text: t.otpSentNotice }));
      }

      if (!state.otpSent) {
        var emailField = el("input", {
          type: "email",
          className: "cp-input cp-input-ltr",
          placeholder: t.emailPh,
          value: state.emailInput,
          required: true,
        });
        var sendBtn = el("button", { type: "submit", className: "cp-btn cp-btn-primary cp-btn-full", text: t.sendCode });

        var form = el(
          "form",
          {
            onSubmit: async function (ev) {
              ev.preventDefault();
              var email = emailField.value.trim().toLowerCase();
              state.emailInput = email;
              sendBtn.disabled = true;
              sendBtn.textContent = t.sending;
              try {
                await apiFetch("/api/courses/auth/request-code", {
                  method: "POST",
                  body: JSON.stringify({ email: email, lang: lang }),
                });
                state.otpSent = true;
                renderLogin();
              } catch (err) {
                renderLogin(formatErr(err.code || "NETWORK"));
              }
            },
          },
          [
            el("div", { className: "cp-field-group" }, [
              el("label", { className: "cp-label", text: t.emailLabel }),
              emailField,
            ]),
            sendBtn,
          ]
        );
        card.appendChild(form);
      } else {
        var otpField = el("input", {
          type: "text",
          inputmode: "numeric",
          maxlength: "6",
          className: "cp-input cp-input-otp",
          placeholder: "123456",
          required: true,
        });
        var verifyBtn = el("button", { type: "submit", className: "cp-btn cp-btn-primary cp-btn-full", text: t.verifyBtn });
        var backBtn = el("button", {
          type: "button",
          className: "cp-btn cp-btn-secondary cp-btn-full",
          text: t.changeEmail,
          onClick: function () {
            state.otpSent = false;
            renderLogin();
          },
        });

        var otpForm = el(
          "form",
          {
            onSubmit: async function (ev) {
              ev.preventDefault();
              verifyBtn.disabled = true;
              verifyBtn.textContent = t.verifying;
              try {
                var data = await apiFetch("/api/courses/auth/verify", {
                  method: "POST",
                  body: JSON.stringify({
                    email: state.emailInput,
                    code: otpField.value.trim(),
                  }),
                });
                state.session = {
                  sessionToken: data.sessionToken,
                  expiresAt: data.expiresAt,
                  student: data.student,
                };
                saveStoredSession(state.session);
                await loadDashboard();
              } catch (err) {
                renderLogin(formatErr(err.code || "NETWORK"));
              }
            },
          },
          [
            el("div", { className: "cp-field-group" }, [
              el("label", { className: "cp-label", text: t.otpLabel + " (" + state.emailInput + ")" }),
              otpField,
            ]),
            el("div", { style: "display:flex;flex-direction:column;gap:0.55rem;" }, [verifyBtn, backBtn]),
          ]
        );
        card.appendChild(otpForm);
      }

      card.appendChild(noticeArea);
      rootEl.appendChild(card);
    }

    function renderTopBar(titleText) {
      var switcherSelect = null;
      if (state.courseData && state.courses && state.courses.length > 1) {
        switcherSelect = el(
          "select",
          {
            className: "cp-course-select",
            "aria-label": t.myCourses,
            onChange: function (ev) {
              if (ev.target.value && ev.target.value !== state.courseData.course.id) {
                openCourse(ev.target.value);
              }
            },
          },
          state.courses.map(function (c) {
            var opt = el("option", { value: c.id, text: pickLoc(c.title, lang) });
            if (c.id === state.courseData.course.id) opt.selected = true;
            return opt;
          })
        );
      }

      var backToCoursesBtn = state.courseData
        ? el("button", {
            type: "button",
            className: "cp-btn cp-btn-secondary",
            text: t.myCourses,
            onClick: function () {
              state.courseData = null;
              renderCourseList();
            },
          })
        : null;

      var logoutBtn = el("button", {
        type: "button",
        className: "cp-btn cp-btn-secondary",
        text: t.logout,
        onClick: function () {
          state.session = null;
          state.courseData = null;
          state.courses = [];
          state.otpSent = false;
          saveStoredSession(null);
          renderLogin();
        },
      });

      var studentLabel = "";
      if (state.session && state.session.student) {
        studentLabel = state.session.student.name
          ? state.session.student.name + " • " + state.session.student.email
          : state.session.student.email;
      }

      return el("div", { className: "cp-topbar" }, [
        el("div", null, [
          el("div", { className: "cp-topbar-title", text: titleText }),
          el("div", { className: "cp-topbar-meta", text: studentLabel }),
        ]),
        el("div", { style: "display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center;" }, [
          switcherSelect,
          backToCoursesBtn,
          logoutBtn,
        ]),
      ]);
    }

    function formatEnrolledDate(epochSec) {
      if (!epochSec) return "";
      try {
        return new Date(epochSec * 1000).toLocaleDateString(lang === "en" ? "en-US" : "fa-IR");
      } catch {
        return "";
      }
    }

    function renderCourseList() {
      rootEl.textContent = "";
      rootEl.appendChild(renderTopBar(t.profileTitle));

      var student = (state.session && state.session.student) || { email: "", name: "" };
      var initial = (student.name || student.email || "U").trim().charAt(0);
      var totalDone = 0;
      var totalAll = 0;
      var zeegLink = "";
      (state.courses || []).forEach(function (c) {
        totalDone += Number(c.completedLessons || 0);
        totalAll += Number(c.totalLessons || 0);
        if (!zeegLink && c.zeegUrl) zeegLink = c.zeegUrl;
      });

      var profileCard = el("div", { className: "cp-profile-card" }, [
        el("div", { className: "cp-profile-identity" }, [
          el("div", { className: "cp-avatar", text: initial }),
          el("div", null, [
            el("div", { style: "font-weight:800;font-size:1.08rem;", text: student.name || student.email }),
            student.name
              ? el("div", { style: "font-size:0.84rem;color:#64748b;direction:ltr;text-align:start;", text: student.email })
              : null,
            zeegLink
              ? el("div", { style: "margin-top:0.45rem;" }, [
                  el("a", {
                    href: zeegLink,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "cp-btn cp-btn-outline-green",
                    style: "padding:0.35rem 0.85rem;font-size:0.78rem;",
                    text: t.bookMentorship,
                  }),
                ])
              : null,
          ]),
        ]),
        el("div", { className: "cp-profile-stats" }, [
          el("div", { className: "cp-stat-pill" }, [
            el("div", { className: "cp-stat-num", text: String((state.courses || []).length) }),
            el("div", { className: "cp-stat-lbl", text: t.activeCoursesCount }),
          ]),
          el("div", { className: "cp-stat-pill" }, [
            el("div", { className: "cp-stat-num", text: totalDone + " / " + totalAll }),
            el("div", { className: "cp-stat-lbl", text: t.totalCompletedLbl }),
          ]),
        ]),
      ]);
      rootEl.appendChild(profileCard);

      if (!state.courses || state.courses.length === 0) {
        var empty = el("div", { className: "cp-auth-card" }, [
          el("h3", { className: "cp-auth-title", text: t.noCoursesTitle }),
          el("p", { className: "cp-auth-sub", text: t.noCoursesSub }),
          el("a", {
            href: lang === "en" ? "/en/course/" : "/course/",
            className: "cp-btn cp-btn-primary",
            text: t.browseCourses,
          }),
        ]);
        rootEl.appendChild(empty);
        return;
      }

      rootEl.appendChild(
        el("h3", { style: "font-size:1.1rem;font-weight:800;margin:0 0 0.85rem;", text: t.purchasedCoursesTitle })
      );

      var grid = el("div", { className: "cp-courses-grid" });
      state.courses.forEach(function (c) {
        var metaBits = [];
        if (c.grantedAt) metaBits.push(t.enrolledOnLbl + " " + formatEnrolledDate(c.grantedAt));
        if (c.paymentRef) metaBits.push(t.orderRefLbl + " " + c.paymentRef);

        var card = el("div", { className: "cp-course-card" }, [
          c.coverImage
            ? el("img", { src: c.coverImage, alt: pickLoc(c.title, lang), className: "cp-course-card-img" })
            : null,
          el("div", { className: "cp-course-card-body" }, [
            el("div", { style: "font-weight:800;font-size:1.05rem;", text: pickLoc(c.title, lang) }),
            el("div", { style: "font-size:0.82rem;color:#64748b;", text: pickLoc(c.subtitle, lang) }),
            metaBits.length > 0
              ? el("div", { style: "font-size:0.75rem;color:#64748b;", text: metaBits.join(" • ") })
              : null,
            el("div", { className: "cp-progress-box", style: "margin-bottom:0;" }, [
              el("div", { className: "cp-progress-row" }, [
                el("span", { text: c.completedLessons + " / " + c.totalLessons + " " + t.sessionsDone }),
                el("span", { text: c.percent + "%" }),
              ]),
              el("div", { className: "cp-progress-track" }, [
                el("div", { className: "cp-progress-fill", style: "width:" + c.percent + "%" }),
              ]),
            ]),
            el("button", {
              type: "button",
              className: "cp-btn cp-btn-primary cp-btn-full",
              text: t.openCourse,
              onClick: function () {
                openCourse(c.id);
              },
            }),
          ]),
        ]);
        grid.appendChild(card);
      });
      rootEl.appendChild(grid);

      rootEl.appendChild(
        el("div", { style: "margin-top:1.25rem;text-align:center;" }, [
          el("a", {
            href: lang === "en" ? "/en/course/" : "/course/",
            className: "cp-btn cp-btn-secondary",
            text: t.exploreMore,
          }),
        ])
      );
    }

    async function saveLessonProgress(lessonId, patch) {
      var cid = state.courseData.course.id;
      var data = await apiFetch("/api/courses/" + encodeURIComponent(cid) + "/progress", {
        method: "POST",
        body: JSON.stringify(Object.assign({ lessonId: lessonId }, patch)),
      });
      state.courseData.progress[lessonId] = {
        completed: data.completed,
        completedAt: data.completedAt,
        state: data.state || {},
      };
      state.courseData.summary = data.summary;
      if (state.courses) {
        state.courses.forEach(function (c) {
          if (c.id === cid && data.summary) {
            c.completedLessons = data.summary.completedLessons;
            c.percent = data.summary.percent;
          }
        });
      }
      return data;
    }

    function renderInteractiveModule(lesson, progressEntry) {
      var widget = lesson.interactive;
      if (!widget) return null;

      var savedState = (progressEntry && progressEntry.state) || {};
      var box = el("div", { className: "cp-interactive-card" });
      var statusHint = el("span", { className: "cp-saved-hint" });

      box.appendChild(
        el("div", { className: "cp-interactive-header" }, [
          el("span", { className: "cp-badge", text: t.interactiveBadge }),
          statusHint,
        ])
      );
      box.appendChild(el("h4", { className: "cp-interactive-title", text: pickLoc(widget.title, lang) }));
      box.appendChild(el("p", { className: "cp-interactive-desc", text: pickLoc(widget.description, lang) }));

      function notifySaved() {
        statusHint.textContent = t.saved;
        setTimeout(function () {
          if (statusHint.textContent === t.saved) statusHint.textContent = "";
        }, 2500);
      }

      if (widget.kind === "checklist") {
        var checkedMap = Object.assign({}, savedState.checked || {});
        widget.items.forEach(function (item) {
          var cb = el("input", {
            type: "checkbox",
            checked: Boolean(checkedMap[item.id]),
            onChange: async function () {
              checkedMap[item.id] = cb.checked;
              statusHint.textContent = t.saving;
              await saveLessonProgress(lesson.id, { state: Object.assign({}, savedState, { checked: checkedMap }) });
              savedState.checked = checkedMap;
              notifySaved();
            },
          });
          box.appendChild(
            el("label", { className: "cp-check-item" }, [
              cb,
              el("span", { text: pickLoc(item.label, lang) }),
            ])
          );
        });
      } else if (widget.kind === "prompt-lab") {
        var fieldValues = Object.assign({}, savedState.fields || {});
        var previewBox = el("div", { className: "cp-prompt-preview" });
        var tmpl = pickLoc(widget.template, lang);

        function refreshPreview() {
          previewBox.textContent = interpolatePrompt(tmpl, fieldValues);
        }

        widget.fields.forEach(function (f) {
          var inputEl = el(f.multiline ? "textarea" : "input", {
            className: f.multiline ? "cp-textarea" : "cp-input",
            rows: f.multiline ? "3" : null,
            placeholder: pickLoc(f.placeholder, lang),
            value: fieldValues[f.id] || "",
            onInput: function (ev) {
              fieldValues[f.id] = ev.target.value;
              refreshPreview();
            },
          });
          if (f.multiline) inputEl.value = fieldValues[f.id] || "";
          box.appendChild(
            el("div", { className: "cp-field-group", style: "margin-bottom:0.25rem;" }, [
              el("label", { className: "cp-label", text: pickLoc(f.label, lang) }),
              inputEl,
            ])
          );
        });

        refreshPreview();
        box.appendChild(previewBox);

        var copyBtn = el("button", {
          type: "button",
          className: "cp-btn cp-btn-secondary",
          text: t.copyPrompt,
          onClick: function () {
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(previewBox.textContent).then(function () {
                copyBtn.textContent = t.copied;
                setTimeout(function () {
                  copyBtn.textContent = t.copyPrompt;
                }, 2000);
              });
            }
          },
        });
        var saveBtn = el("button", {
          type: "button",
          className: "cp-btn cp-btn-primary",
          text: t.saveWork,
          onClick: async function () {
            saveBtn.disabled = true;
            statusHint.textContent = t.saving;
            await saveLessonProgress(lesson.id, { state: Object.assign({}, savedState, { fields: fieldValues }) });
            savedState.fields = fieldValues;
            saveBtn.disabled = false;
            notifySaved();
          },
        });

        box.appendChild(el("div", { style: "display:flex;gap:0.6rem;flex-wrap:wrap;" }, [copyBtn, saveBtn]));
      } else if (widget.kind === "quiz") {
        var answers = Object.assign({}, savedState.answers || {});
        widget.questions.forEach(function (q) {
          var qWrap = el("div", { style: "display:flex;flex-direction:column;gap:0.55rem;" });
          qWrap.appendChild(el("div", { style: "font-weight:700;font-size:0.95rem;", text: pickLoc(q.prompt, lang) }));
          var feedbackEl = el("div");
          var optionNodes = {};

          function showFeedback(selectedId) {
            feedbackEl.textContent = "";
            if (!selectedId) return;
            var isRight = selectedId === q.correctOptionId;
            Object.keys(optionNodes).forEach(function (oid) {
              optionNodes[oid].classList.remove("is-selected", "is-correct", "is-wrong");
              if (oid === selectedId) {
                optionNodes[oid].classList.add(isRight ? "is-correct" : "is-wrong");
              } else if (!isRight && oid === q.correctOptionId) {
                optionNodes[oid].classList.add("is-correct");
              }
            });
            feedbackEl.appendChild(
              el("div", {
                className: "cp-alert " + (isRight ? "cp-alert-success" : "cp-alert-info"),
                text: (isRight ? t.correct : t.wrong) + " " + pickLoc(q.explanation, lang),
              })
            );
          }

          q.options.forEach(function (opt) {
            var radio = el("input", {
              type: "radio",
              name: "quiz_" + q.id,
              checked: answers[q.id] === opt.id,
              onChange: async function () {
                answers[q.id] = opt.id;
                showFeedback(opt.id);
                statusHint.textContent = t.saving;
                await saveLessonProgress(lesson.id, { state: Object.assign({}, savedState, { answers: answers }) });
                savedState.answers = answers;
                notifySaved();
              },
            });
            var optLabel = el("label", { className: "cp-quiz-option" }, [
              radio,
              el("span", { text: pickLoc(opt.text, lang) }),
            ]);
            optionNodes[opt.id] = optLabel;
            qWrap.appendChild(optLabel);
          });

          if (answers[q.id]) {
            showFeedback(answers[q.id]);
          }
          qWrap.appendChild(feedbackEl);
          box.appendChild(qWrap);
        });
      } else if (widget.kind === "worksheet") {
        var wsValues = Object.assign({}, savedState.worksheet || {});
        widget.fields.forEach(function (f) {
          var ta = el("textarea", {
            className: "cp-textarea",
            rows: String(f.rows || 2),
            placeholder: pickLoc(f.placeholder, lang),
            onInput: function (ev) {
              wsValues[f.id] = ev.target.value;
            },
          });
          ta.value = wsValues[f.id] || "";
          box.appendChild(
            el("div", { className: "cp-field-group", style: "margin-bottom:0.25rem;" }, [
              el("label", { className: "cp-label", text: pickLoc(f.label, lang) }),
              ta,
            ])
          );
        });
        var saveWsBtn = el("button", {
          type: "button",
          className: "cp-btn cp-btn-primary",
          text: t.saveWork,
          onClick: async function () {
            saveWsBtn.disabled = true;
            statusHint.textContent = t.saving;
            await saveLessonProgress(lesson.id, { state: Object.assign({}, savedState, { worksheet: wsValues }) });
            savedState.worksheet = wsValues;
            saveWsBtn.disabled = false;
            notifySaved();
          },
        });
        box.appendChild(el("div", null, [saveWsBtn]));
      } else if (widget.kind === "custom-embed") {
        var customMount = el("div");
        var customFn =
          (window.CourseWidgets && window.CourseWidgets[widget.widgetId]) ||
          BUILTIN_WIDGETS[widget.widgetId];
        if (typeof customFn === "function") {
          customFn(customMount, {
            lesson: lesson,
            widget: widget,
            lang: lang,
            t: t,
            state: savedState,
            saveState: async function (nextState) {
              statusHint.textContent = t.saving;
              var res = await saveLessonProgress(lesson.id, { state: nextState });
              savedState = nextState;
              notifySaved();
              return res;
            },
          });
        }
        if (widget.actionUrl) {
          customMount.appendChild(
            el("div", { style: "margin-top:0.85rem;" }, [
              el("a", {
                href: pickLoc(widget.actionUrl, lang),
                target: "_blank",
                rel: "noopener noreferrer",
                className: "cp-btn cp-btn-secondary",
                text: pickLoc(widget.actionLabel, lang) || t.openCourse,
              }),
            ])
          );
        }
        box.appendChild(customMount);
      }

      return box;
    }

    async function loadLessonMedia(courseId, lessonId, container, attachmentsContainer) {
      var cacheKey = courseId + ":" + lessonId;
      var media = state.mediaCache[cacheKey];
      if (!media) {
        media = await apiFetch(
          "/api/courses/" + encodeURIComponent(courseId) + "/lessons/" + encodeURIComponent(lessonId) + "/media"
        );
        state.mediaCache[cacheKey] = media;
      }

      container.textContent = "";
      if (media.videoUrl) {
        if (media.storage === "youtube") {
          var iframeWrap = el("div", {
            style: "position:relative;width:100%;aspect-ratio:16/9;background:#0f172a;border-radius:0.75rem;overflow:hidden;",
          });
          var iframeEl = el("iframe", {
            src: media.videoUrl,
            title: "Course Video",
            allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
            allowfullscreen: "true",
            loading: "lazy",
            referrerpolicy: "strict-origin-when-cross-origin",
            style: "position:absolute;inset:0;width:100%;height:100%;border:0;",
          });
          iframeWrap.appendChild(iframeEl);
          container.appendChild(iframeWrap);
          container.appendChild(
            el("div", { className: "cp-video-footer" }, [
              el("span", { text: "YouTube HD Stream" }),
            ])
          );
        } else {
          var videoEl = el("video", {
            className: "cp-video-player",
            controls: true,
            controlsList: "nodownload",
            disablePictureInPicture: true,
            playsInline: true,
            preload: "metadata",
            src: media.videoUrl,
          });
          videoEl.addEventListener("contextmenu", function (e) {
            e.preventDefault();
          });
          var fallbackEl = el("div", {
            className: "cp-video-placeholder",
            style: "display:none;",
            text: t.videoUnavailable,
          });
          videoEl.addEventListener("error", function () {
            videoEl.style.display = "none";
            fallbackEl.style.display = "block";
          });
          container.appendChild(videoEl);
          container.appendChild(fallbackEl);
          container.appendChild(
            el("div", { className: "cp-video-footer" }, [
              el("span", { text: media.storage === "r2" ? "Cloudflare R2" : "ArvanCloud High-Speed Stream" }),
            ])
          );
        }
      } else {
        container.appendChild(el("div", { className: "cp-video-placeholder", text: t.videoUnavailable }));
      }

      if (attachmentsContainer && media.attachments && media.attachments.length > 0) {
        attachmentsContainer.textContent = "";
        attachmentsContainer.appendChild(el("h4", { style: "font-weight:800;margin:0 0 0.6rem;", text: t.attachmentsTitle }));
        var grid = el("div", { className: "cp-attachments-grid" });
        media.attachments.forEach(function (att) {
          grid.appendChild(
            el("div", { className: "cp-attachment-card" }, [
              el("div", null, [
                el("div", { style: "font-weight:700;font-size:0.85rem;", text: pickLoc(att.title, lang) }),
                el("div", {
                  style: "font-size:0.75rem;color:#64748b;",
                  text: [att.format, att.sizeStr].filter(Boolean).join(" • "),
                }),
              ]),
              att.url
                ? el("a", {
                    href: att.url,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "cp-btn cp-btn-primary",
                    style: "padding:0.4rem 0.75rem;font-size:0.78rem;",
                    text: t.downloadFile,
                  })
                : null,
            ])
          );
        });
        attachmentsContainer.appendChild(grid);
      }
    }

    function renderWorkspace() {
      var data = state.courseData;
      var course = data.course;
      var lessons = data.lessons;
      var progress = data.progress || {};
      var summary = data.summary || { totalLessons: lessons.length, completedLessons: 0, percent: 0 };

      var currentIdx = lessons.findIndex(function (l) {
        return l.id === state.activeLessonId;
      });
      if (currentIdx < 0) currentIdx = 0;
      var lesson = lessons[currentIdx];
      var lessonProg = progress[lesson.id] || { completed: false, state: {} };

      try {
        window.localStorage.setItem("tmc_course_last_" + course.id, lesson.id);
      } catch {}

      rootEl.textContent = "";
      rootEl.appendChild(renderTopBar(pickLoc(course.title, lang)));

      var workspace = el("div", { className: "cp-workspace" });

      // Sidebar
      var sidebar = el("aside", { className: "cp-sidebar" });
      sidebar.appendChild(
        el("div", { className: "cp-progress-box" }, [
          el("div", { className: "cp-progress-row" }, [
            el("span", { text: summary.completedLessons + " / " + summary.totalLessons + " " + t.sessionsDone }),
            el("span", { text: summary.percent + "%" }),
          ]),
          el("div", { className: "cp-progress-track" }, [
            el("div", { className: "cp-progress-fill", style: "width:" + summary.percent + "%" }),
          ]),
        ])
      );

      var groups = groupLessonsByModule(lessons, lang);
      groups.forEach(function (grp) {
        var modEl = el("div", { className: "cp-module-group" });
        if (grp.title) {
          modEl.appendChild(el("div", { className: "cp-module-title", text: grp.title }));
        }
        grp.lessons.forEach(function (item) {
          var isDone = Boolean(progress[item.id] && progress[item.id].completed);
          var isActive = item.id === lesson.id;
          var cls = "cp-lesson-nav-btn" + (isActive ? " is-active" : "") + (isDone ? " is-done" : "");
          modEl.appendChild(
            el(
              "button",
              {
                type: "button",
                className: cls,
                onClick: function () {
                  state.activeLessonId = item.id;
                  renderWorkspace();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                },
              },
              [
                el("span", { className: "cp-lesson-num", text: isDone ? "✓" : String(item.number) }),
                el("div", null, [
                  el("div", { className: "cp-lesson-nav-title", text: pickLoc(item.title, lang) }),
                  item.durationMinutes
                    ? el("div", { className: "cp-lesson-nav-meta", text: item.durationMinutes + " " + t.minutesUnit })
                    : null,
                ]),
              ]
            )
          );
        });
        sidebar.appendChild(modEl);
      });

      var supportBox = el("div", { className: "cp-support-box" }, [
        course.zeegUrl
          ? el("a", {
              href: course.zeegUrl,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "cp-btn cp-btn-primary cp-btn-full",
              text: t.bookMentorship,
            })
          : null,
        course.loyaltyCouponHint
          ? el("div", { style: "color:#475569;line-height:1.6;", text: pickLoc(course.loyaltyCouponHint, lang) })
          : null,
        el("div", { style: "color:#64748b;font-size:0.75rem;", text: t.supportNote }),
      ]);
      sidebar.appendChild(supportBox);

      // Main Stage
      var stage = el("section", { className: "cp-stage" });

      var toggleCompleteBtn = el("button", {
        type: "button",
        className: "cp-btn " + (lessonProg.completed ? "cp-btn-primary" : "cp-btn-outline-green"),
        text: lessonProg.completed ? t.completedBadge : t.markComplete,
        onClick: async function () {
          toggleCompleteBtn.disabled = true;
          await saveLessonProgress(lesson.id, { completed: !lessonProg.completed });
          renderWorkspace();
        },
      });

      var lessonCounter = t.lessonOf
        .replace("{n}", String(lesson.number))
        .replace("{total}", String(lessons.length));

      stage.appendChild(
        el("div", { className: "cp-stage-header" }, [
          el("div", null, [
            el("div", { style: "display:flex;gap:0.45rem;flex-wrap:wrap;align-items:center;" }, [
              el("span", { className: "cp-badge cp-badge-blue", text: lessonCounter }),
              el("span", { className: "cp-badge", text: pickLoc(lesson.module, lang) }),
            ]),
            el("h2", { className: "cp-stage-title", text: pickLoc(lesson.title, lang) }),
            el("p", { className: "cp-stage-summary", text: pickLoc(lesson.summary, lang) }),
          ]),
          toggleCompleteBtn,
        ])
      );

      if (lesson.hasVideo) {
        var videoContainer = el("div", { className: "cp-video-box" }, [
          el("div", { className: "cp-video-placeholder", text: t.loadingMedia }),
        ]);
        var attachmentsWrap = el("div");
        stage.appendChild(videoContainer);
        stage.appendChild(attachmentsWrap);
        loadLessonMedia(course.id, lesson.id, videoContainer, attachmentsWrap).catch(function () {
          videoContainer.textContent = "";
          videoContainer.appendChild(el("div", { className: "cp-video-placeholder", text: t.videoUnavailable }));
        });
      } else if (lesson.attachments && lesson.attachments.length > 0) {
        var attOnlyWrap = el("div");
        stage.appendChild(attOnlyWrap);
        loadLessonMedia(course.id, lesson.id, el("div"), attOnlyWrap).catch(function () {});
      }

      var textBody = pickLoc(lesson.textContent, lang);
      if (textBody) {
        var proseEl = el("div", { className: "cp-prose" });
        renderMarkdownSafe(proseEl, textBody);
        stage.appendChild(proseEl);
      }

      var interactiveEl = renderInteractiveModule(lesson, lessonProg);
      if (interactiveEl) {
        stage.appendChild(interactiveEl);
      }

      // Bottom Stepper
      var prevLesson = currentIdx > 0 ? lessons[currentIdx - 1] : null;
      var nextLesson = currentIdx < lessons.length - 1 ? lessons[currentIdx + 1] : null;

      var stepper = el("div", { className: "cp-stepper" }, [
        prevLesson
          ? el("button", {
              type: "button",
              className: "cp-btn cp-btn-secondary",
              text: t.prevLesson,
              onClick: function () {
                state.activeLessonId = prevLesson.id;
                renderWorkspace();
                window.scrollTo({ top: 0, behavior: "smooth" });
              },
            })
          : el("span"),
        nextLesson
          ? el("button", {
              type: "button",
              className: "cp-btn cp-btn-primary",
              text: lessonProg.completed ? t.nextLesson : t.completeAndNext,
              onClick: async function () {
                if (!lessonProg.completed) {
                  await saveLessonProgress(lesson.id, { completed: true });
                }
                state.activeLessonId = nextLesson.id;
                renderWorkspace();
                window.scrollTo({ top: 0, behavior: "smooth" });
              },
            })
          : null,
      ]);
      stage.appendChild(stepper);

      workspace.appendChild(sidebar);
      workspace.appendChild(stage);
      rootEl.appendChild(workspace);
    }

    function hydrateCourseData(courseId, data) {
      state.activeCourseId = courseId;
      state.courseData = data;
      try {
        window.localStorage.setItem("tmc_course_last_course", courseId);
      } catch {}
      var lastId = "";
      try {
        lastId = window.localStorage.getItem("tmc_course_last_" + courseId) || "";
      } catch {}
      state.activeLessonId = pickInitialLessonId(data.lessons, data.progress, lastId);
      renderWorkspace();
    }

    async function openCourse(courseId) {
      var data = await apiFetch("/api/courses/" + encodeURIComponent(courseId));
      hydrateCourseData(courseId, data);
    }

    async function loadDashboard() {
      var hintedCourseId = state.activeCourseId;
      if (!hintedCourseId) {
        try {
          hintedCourseId = window.localStorage.getItem("tmc_course_last_course") || "";
        } catch {}
      }

      if (hintedCourseId) {
        var results = await Promise.all([
          apiFetch("/api/courses/me"),
          apiFetch("/api/courses/" + encodeURIComponent(hintedCourseId)).catch(function () { return null; }),
        ]);
        var me = results[0];
        var preloaded = results[1];
        state.courses = me.courses || [];
        if (me.student && state.session) state.session.student = me.student;
        if (preloaded && state.courses.some(function (c) { return c.id === hintedCourseId; })) {
          hydrateCourseData(hintedCourseId, preloaded);
          return;
        }
      } else {
        var meOnly = await apiFetch("/api/courses/me");
        state.courses = meOnly.courses || [];
        if (meOnly.student && state.session) state.session.student = meOnly.student;
      }

      if (state.courses.length === 1) {
        await openCourse(state.courses[0].id);
        return;
      }
      renderCourseList();
    }

    async function bootstrap() {
      try {
        var params = new URLSearchParams(window.location.search);
        var magicToken = params.get("token");
        if (magicToken) {
          params.delete("token");
          var cleanUrl = window.location.pathname + (params.toString() ? "?" + params.toString() : "") + window.location.hash;
          window.history.replaceState({}, "", cleanUrl);

          var data = await apiFetch("/api/courses/auth/verify", {
            method: "POST",
            body: JSON.stringify({ magicToken: magicToken }),
          });
          state.session = {
            sessionToken: data.sessionToken,
            expiresAt: data.expiresAt,
            student: data.student,
          };
          saveStoredSession(state.session);
        }

        if (state.session) {
          await loadDashboard();
        } else {
          renderLogin();
        }
      } catch (err) {
        renderLogin(formatErr(err.code || "NETWORK"));
      }
    }

    bootstrap();
  }

  function computeIceScore(impact, confidence, ease) {
    return Math.round((Number(impact) || 0) * (Number(confidence) || 0) * (Number(ease) || 0) * 100) / 100;
  }

  function computeRiceScore(reach, impact, confidencePct, effort) {
    var eff = Number(effort) || 0;
    if (eff <= 0) return 0;
    var score = ((Number(reach) || 0) * (Number(impact) || 0) * ((Number(confidencePct) || 0) / 100)) / eff;
    return Math.round(score * 10) / 10;
  }

  function simulateConfusionMatrix(scenarioId, threshold) {
    var th = Math.min(Math.max(Number(threshold) || 0.5, 0.05), 0.99);
    var isFraud = scenarioId !== "spam";
    var total = 1000;
    var actualPos = isFraud ? 10 : 200;
    var actualNeg = total - actualPos;
    var tp;
    var fp;

    if (th >= 0.9) {
      tp = 0;
      fp = 0;
    } else {
      // Smooth deterministic response curves reflecting imbalanced vs balanced classification
      var posRatio = Math.max(0, Math.min(1, 1 - Math.pow((th - 0.05) / 0.85, 1.35)));
      var negRatio = isFraud
        ? Math.max(0, Math.min(1, Math.pow(Math.max(0, 0.82 - th) / 0.77, 2.5) * 0.28))
        : Math.max(0, Math.min(1, Math.pow(Math.max(0, 0.85 - th) / 0.8, 2.1) * 0.35));
      tp = Math.round(actualPos * posRatio);
      fp = Math.round(actualNeg * negRatio);
    }

    var fn = actualPos - tp;
    var tn = actualNeg - fp;
    var accuracy = Math.round(((tp + tn) / total) * 1000) / 10;
    var precision = tp + fp > 0 ? Math.round((tp / (tp + fp)) * 1000) / 10 : 0;
    var recall = actualPos > 0 ? Math.round((tp / actualPos) * 1000) / 10 : 0;

    return {
      total: total,
      tp: tp,
      fp: fp,
      fn: fn,
      tn: tn,
      accuracy: accuracy,
      precision: precision,
      recall: recall,
    };
  }

  var BUILTIN_WIDGETS = {
    "ice-rice-lab": function (container, ctx) {
      var fa = ctx.lang !== "en";
      var defaultItems = [
        { name: fa ? "تب جامعه (Community Tab)" : "Community Tab", impact: 7, confidence: 2, ease: 8, reach: 1200, effort: 2 },
        { name: fa ? "بهبود جریان ثبت‌نام" : "Onboarding Flow", impact: 5, confidence: 5, ease: 3, reach: 3000, effort: 2 },
        { name: fa ? "درگاه پرداخت جدید" : "New Payment Gateway", impact: 8, confidence: 1, ease: 5, reach: 800, effort: 3 },
      ];
      var items = Array.isArray(ctx.state && ctx.state.items) && ctx.state.items.length > 0
        ? ctx.state.items.map(function (it) { return Object.assign({}, it); })
        : defaultItems;
      var mode = (ctx.state && ctx.state.mode) === "rice" ? "rice" : "ice";

      function render() {
        container.textContent = "";
        var modeRow = el("div", { style: "display:flex;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.75rem;" }, [
          el("button", {
            type: "button",
            className: "cp-btn " + (mode === "ice" ? "cp-btn-primary" : "cp-btn-secondary"),
            style: "padding:0.45rem 0.9rem;font-size:0.82rem;",
            text: fa ? "حالت ICE (تأثیر × اطمینان × سهولت)" : "ICE Mode (I × C × E)",
            onClick: function () { mode = "ice"; render(); },
          }),
          el("button", {
            type: "button",
            className: "cp-btn " + (mode === "rice" ? "cp-btn-primary" : "cp-btn-secondary"),
            style: "padding:0.45rem 0.9rem;font-size:0.82rem;",
            text: fa ? "حالت RICE ((گستره × تأثیر × اطمینان٪) / تلاش)" : "RICE Mode ((R × I × C%) / E)",
            onClick: function () { mode = "rice"; render(); },
          }),
        ]);
        container.appendChild(modeRow);

        var tableWrap = el("div", { style: "overflow-x:auto;" });
        var table = el("table", { className: "cp-table" });
        var thead = el("thead");
        var cols = mode === "ice"
          ? [fa ? "ایده" : "Idea", fa ? "تأثیر (I)" : "Impact", fa ? "اطمینان (C)" : "Confidence", fa ? "سهولت (E)" : "Ease", "ICE", ""]
          : [fa ? "ایده" : "Idea", fa ? "گستره (R)" : "Reach", fa ? "تأثیر (I)" : "Impact", fa ? "اطمینان٪" : "Conf %", fa ? "تلاش (E)" : "Effort", "RICE", ""];
        var trHead = el("tr");
        cols.forEach(function (c) { trHead.appendChild(el("th", { text: c })); });
        thead.appendChild(trHead);
        table.appendChild(thead);

        var tbody = el("tbody");
        var scored = items.map(function (it, idx) {
          var score = mode === "ice"
            ? computeIceScore(it.impact, it.confidence, it.ease)
            : computeRiceScore(it.reach, it.impact, Math.min(100, (Number(it.confidence) || 5) * 10), it.effort);
          return { item: it, idx: idx, score: score };
        }).sort(function (a, b) { return b.score - a.score; });

        scored.forEach(function (entry) {
          var it = entry.item;
          function numCell(field, min, max, step) {
            var inp = el("input", {
              type: "number",
              className: "cp-input cp-input-ltr",
              style: "padding:0.35rem 0.5rem;min-width:64px;font-size:0.82rem;",
              value: String(it[field] ?? 1),
              min: String(min),
              max: String(max),
              step: String(step || 1),
              onChange: function (ev) {
                it[field] = Number(ev.target.value) || 0;
                render();
              },
            });
            return el("td", null, [inp]);
          }

          var nameInp = el("input", {
            type: "text",
            className: "cp-input",
            style: "padding:0.35rem 0.55rem;min-width:140px;font-size:0.82rem;",
            value: it.name || "",
            onChange: function (ev) { it.name = ev.target.value; },
          });

          var delBtn = el("button", {
            type: "button",
            className: "cp-btn cp-btn-secondary",
            style: "padding:0.3rem 0.55rem;font-size:0.75rem;",
            text: "×",
            onClick: function () {
              items.splice(entry.idx, 1);
              render();
            },
          });

          var row = el("tr");
          row.appendChild(el("td", null, [nameInp]));
          if (mode === "ice") {
            row.appendChild(numCell("impact", 1, 10, 1));
            row.appendChild(numCell("confidence", 1, 10, 1));
            row.appendChild(numCell("ease", 1, 10, 1));
          } else {
            row.appendChild(numCell("reach", 1, 1000000, 50));
            row.appendChild(numCell("impact", 0.25, 10, 0.25));
            row.appendChild(el("td", { text: String(Math.min(100, (Number(it.confidence) || 5) * 10)) + "%" }));
            row.appendChild(numCell("effort", 0.5, 50, 0.5));
          }
          row.appendChild(el("td", null, [el("span", { className: "cp-badge", text: String(entry.score) })]));
          row.appendChild(el("td", null, [delBtn]));
          tbody.appendChild(row);
        });

        table.appendChild(tbody);
        tableWrap.appendChild(table);
        container.appendChild(tableWrap);

        var actions = el("div", { style: "display:flex;gap:0.6rem;flex-wrap:wrap;margin-top:0.8rem;" }, [
          el("button", {
            type: "button",
            className: "cp-btn cp-btn-secondary",
            text: fa ? "+ افزودن ایده جدید" : "+ Add Idea",
            onClick: function () {
              items.push({
                name: fa ? "ایده جدید" : "New Idea",
                impact: 5,
                confidence: 6,
                ease: 5,
                reach: 1000,
                effort: 2,
              });
              render();
            },
          }),
          el("button", {
            type: "button",
            className: "cp-btn cp-btn-primary",
            text: ctx.t.saveWork,
            onClick: function () {
              ctx.saveState(Object.assign({}, ctx.state, { mode: mode, items: items }));
            },
          }),
        ]);
        container.appendChild(actions);
      }

      render();
    },

    "precision-recall-sim": function (container, ctx) {
      var fa = ctx.lang !== "en";
      var scenarioId = (ctx.state && ctx.state.scenarioId) || "fraud";
      var threshold = typeof (ctx.state && ctx.state.threshold) === "number" ? ctx.state.threshold : 0.92;
      var note = (ctx.state && ctx.state.note) || "";

      function render() {
        container.textContent = "";
        var sim = simulateConfusionMatrix(scenarioId, threshold);

        var scenarioBtns = el("div", { style: "display:flex;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.85rem;" }, [
          el("button", {
            type: "button",
            className: "cp-btn " + (scenarioId === "fraud" ? "cp-btn-primary" : "cp-btn-secondary"),
            style: "padding:0.45rem 0.85rem;font-size:0.82rem;",
            text: fa ? "سناریوی تقلب مالی (۱٪ تقلب در ۱۰۰۰ تراکنش)" : "Fraud Detection (1% fraud in 1,000 txns)",
            onClick: function () { scenarioId = "fraud"; render(); },
          }),
          el("button", {
            type: "button",
            className: "cp-btn " + (scenarioId === "spam" ? "cp-btn-primary" : "cp-btn-secondary"),
            style: "padding:0.45rem 0.85rem;font-size:0.82rem;",
            text: fa ? "فیلتر اسپم (۲۰٪ اسپم در ۱۰۰۰ ایمیل)" : "Spam Filter (20% spam in 1,000 emails)",
            onClick: function () { scenarioId = "spam"; render(); },
          }),
          el("button", {
            type: "button",
            className: "cp-btn cp-btn-secondary",
            style: "padding:0.45rem 0.85rem;font-size:0.82rem;",
            text: fa ? "تست تلهٔ دقت ۹۹٪" : "Test 99% Accuracy Trap",
            onClick: function () { scenarioId = "fraud"; threshold = 0.92; render(); },
          }),
        ]);
        container.appendChild(scenarioBtns);

        var sliderEl = el("input", {
          type: "range",
          className: "cp-range",
          min: "0.10",
          max: "0.95",
          step: "0.05",
          value: String(threshold),
          onInput: function (ev) {
            threshold = Number(ev.target.value);
            render();
          },
        });
        container.appendChild(
          el("div", { className: "cp-field-group" }, [
            el("label", {
              className: "cp-label",
              text: (fa ? "آستانه حساسیت مدل (Threshold): " : "Model Confidence Threshold: ") + threshold.toFixed(2),
            }),
            sliderEl,
          ])
        );

        var metricsGrid = el("div", { className: "cp-sim-grid" }, [
          el("div", { className: "cp-metric-card" }, [
            el("div", { className: "cp-metric-label", text: fa ? "دقت کل (Accuracy)" : "Accuracy" }),
            el("div", { className: "cp-metric-val", text: sim.accuracy + "%" }),
          ]),
          el("div", { className: "cp-metric-card" }, [
            el("div", { className: "cp-metric-label", text: fa ? "صحت (Precision)" : "Precision" }),
            el("div", { className: "cp-metric-val", text: sim.precision + "%" }),
          ]),
          el("div", { className: "cp-metric-card" }, [
            el("div", { className: "cp-metric-label", text: fa ? "یادآوری (Recall)" : "Recall" }),
            el("div", { className: "cp-metric-val", text: sim.recall + "%" }),
          ]),
        ]);
        container.appendChild(metricsGrid);

        var matrixSummary = el("div", { className: "cp-alert " + (sim.recall === 0 ? "cp-alert-error" : "cp-alert-info") }, [
          el("div", {
            text: fa
              ? "کشف‌شده درست (TP): " + sim.tp + " | خطای هشدار الکی (FP): " + sim.fp + " | موارد واقعی از دست‌رفته (FN): " + sim.fn + " | سالم تاییدشده (TN): " + sim.tn
              : "True Positives: " + sim.tp + " | False Positives: " + sim.fp + " | Missed Positives (FN): " + sim.fn + " | True Negatives: " + sim.tn,
          }),
          sim.recall === 0
            ? el("div", {
                style: "font-weight:700;margin-top:0.35rem;",
                text: fa
                  ? "هشدار محصولی: دقت کلی ۹۹٪ است، اما مدل ۱۰۰٪ موارد تقلب واقعی را از دست داده است! آستانه را پایین‌تر بیاورید تا Recall بالا برود."
                  : "Product Trap: Overall accuracy is 99%, yet 100% of real fraud slipped through! Lower the threshold to raise Recall.",
              })
            : null,
        ]);
        container.appendChild(matrixSummary);

        var noteTa = el("textarea", {
          className: "cp-textarea",
          rows: "2",
          placeholder: fa
            ? "یادداشت محصولی شما: در محصول من کدام خطا پرهزینه‌تر است — False Positive یا False Negative؟"
            : "Your takeaway: in your product, which error costs more—False Positives or False Negatives?",
          onInput: function (ev) { note = ev.target.value; },
        });
        noteTa.value = note;
        container.appendChild(el("div", { className: "cp-field-group", style: "margin-top:0.8rem;" }, [noteTa]));

        container.appendChild(
          el("button", {
            type: "button",
            className: "cp-btn cp-btn-primary",
            text: ctx.t.saveWork,
            onClick: function () {
              ctx.saveState(Object.assign({}, ctx.state, { scenarioId: scenarioId, threshold: threshold, note: note }));
            },
          })
        );
      }

      render();
    },
  };

  function mountAll() {
    if (typeof document === "undefined") return;
    document.querySelectorAll('[data-course-portal="true"]').forEach(initPortal);
  }

  return {
    mountAll: mountAll,
    interpolatePrompt: interpolatePrompt,
    groupLessonsByModule: groupLessonsByModule,
    pickInitialLessonId: pickInitialLessonId,
    computeIceScore: computeIceScore,
    computeRiceScore: computeRiceScore,
    simulateConfusionMatrix: simulateConfusionMatrix,
  };
});
