/**
 * TheMiniCEO Course Admin Web Console (/learn/admin/)
 * Strictly authenticates using the operator's COURSE_ADMIN_SECRET entered at runtime.
 */
(function () {
  "use strict";

  var ADMIN_KEY_STORAGE = "tmc_course_admin_secret_v1";

  var COPY = {
    fa: {
      badge: "پنل مدیریت دوره‌ها (ادمین)",
      authTitle: "ورود به پنل مدیریت دانشجویان",
      authSub: "کلید COURSE_ADMIN_SECRET خود را وارد کنید تا بتوانید خریداران جدید را ثبت، پیشرفت آن‌ها را بررسی یا متن جلسات را به‌روزرسانی کنید.",
      secretLabel: "کلید مدیریت (COURSE_ADMIN_SECRET)",
      unlockBtn: "ورود به پنل مدیریت",
      logout: "خروج ادمین",
      enrollTitle: "ثبت دسترسی خریدار جدید",
      emailLabel: "ایمیل خریدار",
      courseLabel: "دوره خریداری‌شده",
      nameLabel: "نام خریدار (اختیاری)",
      refLabel: "کد پیگیری زرین‌پال (اختیاری)",
      sendEmailLabel: "ارسال ایمیل خوش‌آمد و لینک ورود یک‌کلیکی",
      enrollBtn: "ثبت دسترسی و تولید لینک ورود",
      saving: "در حال ثبت…",
      enrolledOk: "دسترسی با موفقیت ثبت شد!",
      copyLink: "کپی لینک مستقیم ورود",
      copied: "کپی شد ✓",
      emailSentYes: "ایمیل خوش‌آمد ارسال شد.",
      emailSentNo: "دسترسی فعال شد، اما ایمیل خودکار ارسال نشد (برای ارسال به ایمیل‌های خارجی باید DNS دامنه در Resend تایید شود). لینک مستقیم ورود زیر را کپی و برای خریدار بفرستید:",
      studentsTitle: "لیست دانشجویان ثبت‌نام‌شده",
      refreshBtn: "بروزرسانی لیست",
      lessonEditorTitle: "ویرایش سریع متن یا فضای ذخیره جلسه",
      lessonLabel: "انتخاب جلسه",
      storageLabel: "محل میزبانی فایل (Storage)",
      textFaLabel: "متن/جزوه تکمیلی فارسی (Markdown)",
      updateLessonBtn: "ذخیره تغییرات جلسه",
      updatedLessonOk: "تغییرات جلسه ذخیره شد ✓",
      colEmail: "ایمیل / نام",
      colCourse: "دوره / کد پیگیری",
      colProgress: "پیشرفت",
      colStatus: "وضعیت",
      colActions: "عملیات",
      resendLinkBtn: "تولید لینک / ایمیل",
      revokeBtn: "لغو دسترسی",
      active: "فعال",
      revoked: "لغو شده",
      badSecret: "کلید ادمین اشتباه است یا دسترسی تایید نشد.",
      noStudents: "هنوز دانشجویی ثبت نشده است.",
    },
    en: {
      badge: "Course Admin Console",
      authTitle: "Sign In to Course Admin",
      authSub: "Enter your COURSE_ADMIN_SECRET to enroll buyers, inspect student progress, or update lesson notes/storage.",
      secretLabel: "Admin Secret (COURSE_ADMIN_SECRET)",
      unlockBtn: "Unlock Admin Console",
      logout: "Lock Admin",
      enrollTitle: "Grant Student Course Access",
      emailLabel: "Buyer Email",
      courseLabel: "Course",
      nameLabel: "Student Name (optional)",
      refLabel: "ZarinPal Payment Ref (optional)",
      sendEmailLabel: "Send welcome email with 1-click Magic Link",
      enrollBtn: "Enroll Student & Generate Link",
      saving: "Saving…",
      enrolledOk: "Student enrolled successfully!",
      copyLink: "Copy Direct Login Link",
      copied: "Copied ✓",
      emailSentYes: "Welcome email dispatched.",
      emailSentNo: "Access activated, but automated email failed (verify Resend DNS to email external buyers). Copy and share the direct login link below:",
      studentsTitle: "Enrolled Students",
      refreshBtn: "Refresh",
      lessonEditorTitle: "Quick Lesson Notes & Storage Switcher",
      lessonLabel: "Select Lesson",
      storageLabel: "Storage Backend",
      textFaLabel: "Updated Persian Study Notes (Markdown)",
      updateLessonBtn: "Save Lesson Update",
      updatedLessonOk: "Lesson updated ✓",
      colEmail: "Email / Name",
      colCourse: "Course / Ref",
      colProgress: "Progress",
      colStatus: "Status",
      colActions: "Actions",
      resendLinkBtn: "Magic Link",
      revokeBtn: "Revoke",
      active: "Active",
      revoked: "Revoked",
      badSecret: "Invalid admin secret or unauthorized.",
      noStudents: "No enrollments found yet.",
    },
  };

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === undefined || v === null || v === false) return;
        if (k === "className") node.className = v;
        else if (k === "text") node.textContent = String(v);
        else if (k.indexOf("on") === 0 && typeof v === "function") node.addEventListener(k.slice(2).toLowerCase(), v);
        else if (k === "checked" || k === "disabled" || k === "selected") node[k] = Boolean(v);
        else node.setAttribute(k, String(v));
      });
    }
    if (Array.isArray(children)) {
      children.forEach(function (c) {
        if (!c && c !== 0) return;
        node.appendChild(typeof c === "string" || typeof c === "number" ? document.createTextNode(String(c)) : c);
      });
    }
    return node;
  }

  function initAdmin(rootEl) {
    if (rootEl.dataset.cpAdminInit === "true") return;
    rootEl.dataset.cpAdminInit = "true";

    var lang = rootEl.dataset.lang === "en" ? "en" : "fa";
    var t = COPY[lang];
    var apiBase = (window.COURSE_API_URL || rootEl.dataset.apiBase || "").replace(/\/+$/, "");

    var secret = "";
    try {
      secret = window.sessionStorage.getItem(ADMIN_KEY_STORAGE) || "";
    } catch {}

    var state = {
      courses: [],
      enrollments: [],
      lastLoginUrl: "",
      lastEnrollNotice: "",
      lastEnrollOk: false,
    };

    async function adminFetch(path, opts) {
      opts = opts || {};
      var headers = Object.assign(
        {
          Accept: "application/json",
          Authorization: "Bearer " + secret,
        },
        opts.headers || {}
      );
      if (opts.body && !headers["Content-Type"]) {
        headers["Content-Type"] = "application/json";
      }
      var res = await fetch(apiBase + path, Object.assign({}, opts, { headers: headers }));
      var data = await res.json().catch(function () { return {}; });
      if (res.status === 401 || res.status === 503) {
        secret = "";
        try { window.sessionStorage.removeItem(ADMIN_KEY_STORAGE); } catch {}
        var authErr = new Error(data.error || "UNAUTHORIZED");
        authErr.isAuth = true;
        throw authErr;
      }
      if (!res.ok) {
        throw new Error(data.error || "HTTP_" + res.status);
      }
      return data;
    }

    function renderAuth(errMsg) {
      rootEl.textContent = "";
      var card = el("div", { className: "cp-auth-card" });
      card.appendChild(el("span", { className: "cp-badge", text: t.badge }));
      card.appendChild(el("h2", { className: "cp-auth-title", text: t.authTitle }));
      card.appendChild(el("p", { className: "cp-auth-sub", text: t.authSub }));

      var secInp = el("input", { type: "password", className: "cp-input cp-input-ltr", required: true });
      var btn = el("button", { type: "submit", className: "cp-btn cp-btn-primary cp-btn-full", text: t.unlockBtn });

      card.appendChild(
        el(
          "form",
          {
            onSubmit: async function (ev) {
              ev.preventDefault();
              secret = secInp.value.trim();
              if (!secret) return;
              btn.disabled = true;
              try {
                await loadData();
                try { window.sessionStorage.setItem(ADMIN_KEY_STORAGE, secret); } catch {}
                renderDashboard();
              } catch (e) {
                renderAuth(e.isAuth ? t.badSecret : e.message);
              }
            },
          },
          [
            el("div", { className: "cp-field-group" }, [
              el("label", { className: "cp-label", text: t.secretLabel }),
              secInp,
            ]),
            btn,
          ]
        )
      );

      if (errMsg) {
        card.appendChild(el("div", { className: "cp-alert cp-alert-error", text: errMsg }));
      }
      rootEl.appendChild(card);
    }

    async function loadData() {
      var res = await Promise.all([
        adminFetch("/api/courses/admin/courses"),
        adminFetch("/api/courses/admin/enrollments"),
      ]);
      state.courses = res[0].courses || [];
      state.enrollments = res[1].enrollments || [];
    }

    function renderDashboard() {
      rootEl.textContent = "";
      rootEl.appendChild(
        el("div", { className: "cp-topbar" }, [
          el("div", null, [
            el("span", { className: "cp-badge", text: t.badge }),
            el("div", { className: "cp-topbar-title", style: "margin-top:0.35rem;", text: t.studentsTitle }),
          ]),
          el("div", { style: "display:flex;gap:0.5rem;" }, [
            el("button", {
              type: "button",
              className: "cp-btn cp-btn-secondary",
              text: t.refreshBtn,
              onClick: async function () {
                await loadData();
                renderDashboard();
              },
            }),
            el("button", {
              type: "button",
              className: "cp-btn cp-btn-secondary",
              text: t.logout,
              onClick: function () {
                secret = "";
                try { window.sessionStorage.removeItem(ADMIN_KEY_STORAGE); } catch {}
                renderAuth();
              },
            }),
          ]),
        ])
      );

      var grid = el("div", { className: "cp-admin-grid" });

      // Left column: Enroll form + quick lesson editor
      var leftCol = el("div", { style: "display:flex;flex-direction:column;gap:1.25rem;" });

      // 1. Enroll Card
      var enrollCard = el("div", { className: "cp-card" });
      enrollCard.appendChild(el("h3", { style: "font-weight:800;font-size:1.05rem;margin:0 0 0.85rem;", text: t.enrollTitle }));

      var emailInp = el("input", { type: "email", className: "cp-input cp-input-ltr", placeholder: "buyer@gmail.com", required: true });
      var courseSel = el(
        "select",
        { className: "cp-input" },
        state.courses.map(function (c) {
          return el("option", { value: c.id, text: (c.title[lang] || c.title.fa) + " (" + c.id + ")" });
        })
      );
      var nameInp = el("input", { type: "text", className: "cp-input" });
      var refInp = el("input", { type: "text", className: "cp-input cp-input-ltr", placeholder: "ZP-123456" });
      var sendCb = el("input", { type: "checkbox", checked: true });
      var submitBtn = el("button", { type: "submit", className: "cp-btn cp-btn-primary cp-btn-full", text: t.enrollBtn });

      enrollCard.appendChild(
        el(
          "form",
          {
            onSubmit: async function (ev) {
              ev.preventDefault();
              submitBtn.disabled = true;
              submitBtn.textContent = t.saving;
              try {
                var out = await adminFetch("/api/courses/admin/enroll", {
                  method: "POST",
                  body: JSON.stringify({
                    email: emailInp.value.trim(),
                    courseId: courseSel.value,
                    studentName: nameInp.value.trim(),
                    paymentRef: refInp.value.trim(),
                    sendWelcomeEmail: sendCb.checked,
                    lang: lang,
                  }),
                });
                state.lastLoginUrl = out.loginUrl || "";
                state.lastEnrollOk = true;
                state.lastEnrollNotice = out.emailed
                  ? t.enrolledOk + " " + t.emailSentYes
                  : t.emailSentNo;
                await loadData();
                renderDashboard();
              } catch (e) {
                state.lastEnrollOk = false;
                state.lastEnrollNotice = e.message;
                renderDashboard();
              }
            },
          },
          [
            el("div", { className: "cp-field-group" }, [el("label", { className: "cp-label", text: t.emailLabel }), emailInp]),
            el("div", { className: "cp-field-group" }, [el("label", { className: "cp-label", text: t.courseLabel }), courseSel]),
            el("div", { className: "cp-field-group" }, [el("label", { className: "cp-label", text: t.nameLabel }), nameInp]),
            el("div", { className: "cp-field-group" }, [el("label", { className: "cp-label", text: t.refLabel }), refInp]),
            el("label", { className: "cp-check-item", style: "margin-bottom:0.9rem;" }, [sendCb, el("span", { text: t.sendEmailLabel })]),
            submitBtn,
          ]
        )
      );

      if (state.lastEnrollNotice) {
        var alertBox = el("div", { className: "cp-alert " + (state.lastEnrollOk ? "cp-alert-success" : "cp-alert-error") }, [
          el("div", { text: state.lastEnrollNotice }),
        ]);
        if (state.lastLoginUrl) {
          var urlBox = el("input", {
            type: "text",
            className: "cp-input cp-input-ltr",
            style: "margin-top:0.5rem;font-size:0.78rem;",
            value: state.lastLoginUrl,
          });
          urlBox.readOnly = true;
          var copyBtn = el("button", {
            type: "button",
            className: "cp-btn cp-btn-secondary cp-btn-full",
            style: "margin-top:0.45rem;",
            text: t.copyLink,
            onClick: function () {
              if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(state.lastLoginUrl).then(function () {
                  copyBtn.textContent = t.copied;
                });
              }
            },
          });
          alertBox.appendChild(urlBox);
          alertBox.appendChild(copyBtn);
        }
        enrollCard.appendChild(alertBox);
      }
      leftCol.appendChild(enrollCard);

      // 2. Quick Lesson Editor Card
      if (state.courses.length > 0) {
        var firstCourse = state.courses[0];
        var lessonCard = el("div", { className: "cp-card" });
        lessonCard.appendChild(el("h3", { style: "font-weight:800;font-size:1.05rem;margin:0 0 0.85rem;", text: t.lessonEditorTitle }));

        var lessonSel = el(
          "select",
          { className: "cp-input" },
          (firstCourse.lessons || []).map(function (l) {
            return el("option", { value: l.id, text: l.number + ". " + (l.title[lang] || l.title.fa) });
          })
        );
        var storageSel = el("select", { className: "cp-input" }, [
          el("option", { value: "arvan", text: "ArvanCloud S3" }),
          el("option", { value: "r2", text: "Cloudflare R2" }),
        ]);
        var textTa = el("textarea", { className: "cp-textarea", rows: "4", placeholder: "### نکات تکمیلی..." });
        var lessonStatus = el("div");

        lessonCard.appendChild(
          el(
            "form",
            {
              onSubmit: async function (ev) {
                ev.preventDefault();
                lessonStatus.textContent = "";
                var payload = {
                  courseId: firstCourse.id,
                  lessonId: lessonSel.value,
                  storage: storageSel.value,
                };
                if (textTa.value.trim()) payload.textFa = textTa.value.trim();
                await adminFetch("/api/courses/admin/lesson", {
                  method: "POST",
                  body: JSON.stringify(payload),
                });
                lessonStatus.appendChild(el("div", { className: "cp-alert cp-alert-success", text: t.updatedLessonOk }));
              },
            },
            [
              el("div", { className: "cp-field-group" }, [el("label", { className: "cp-label", text: t.lessonLabel }), lessonSel]),
              el("div", { className: "cp-field-group" }, [el("label", { className: "cp-label", text: t.storageLabel }), storageSel]),
              el("div", { className: "cp-field-group" }, [el("label", { className: "cp-label", text: t.textFaLabel }), textTa]),
              el("button", { type: "submit", className: "cp-btn cp-btn-secondary cp-btn-full", text: t.updateLessonBtn }),
              lessonStatus,
            ]
          )
        );
        leftCol.appendChild(lessonCard);
      }

      // Right column: Enrolled Students Table
      var rightCard = el("div", { className: "cp-card", style: "overflow-x:auto;" });
      if (state.lastEnrollNotice) {
        var topAlert = el("div", {
          className: "cp-notice " + (state.lastEnrollOk ? "cp-notice-ok" : "cp-notice-err"),
          style: "margin-bottom:1rem;",
        });
        topAlert.appendChild(el("div", { style: "font-weight:700;font-size:0.86rem;", text: state.lastEnrollNotice }));
        if (state.lastLoginUrl) {
          var topUrlBox = el("div", {
            style: "display:flex;gap:0.5rem;align-items:center;margin-top:0.55rem;flex-wrap:wrap;",
          });
          var topUrlInput = el("input", {
            type: "text",
            readOnly: true,
            value: state.lastLoginUrl,
            className: "cp-input",
            style: "flex:1;min-width:180px;font-size:0.75rem;padding:0.35rem 0.55rem;direction:ltr;",
            onClick: function () {
              topUrlInput.select();
            },
          });
          var topCopyBtn = el("button", {
            type: "button",
            className: "cp-btn cp-btn-secondary",
            style: "padding:0.35rem 0.65rem;font-size:0.75rem;",
            text: lang === "en" ? "Copy Link" : "کپی لینک",
            onClick: function () {
              if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(state.lastLoginUrl).catch(function () {});
              } else {
                topUrlInput.select();
                try {
                  document.execCommand("copy");
                } catch (_e) {}
              }
              topCopyBtn.textContent = lang === "en" ? "Copied ✓" : "کپی شد ✓";
            },
          });
          topUrlBox.appendChild(topUrlInput);
          topUrlBox.appendChild(topCopyBtn);
          topAlert.appendChild(topUrlBox);
        }
        rightCard.appendChild(topAlert);
      }
      if (!state.enrollments || state.enrollments.length === 0) {
        rightCard.appendChild(el("div", { text: t.noStudents }));
      } else {
        var table = el("table", { className: "cp-table" });
        var thead = el("thead");
        var hr = el("tr");
        [t.colEmail, t.colCourse, t.colProgress, lang === "en" ? "Emails" : "ایمیل ارسالی", t.colStatus, t.colActions].forEach(function (h) {
          hr.appendChild(el("th", { text: h }));
        });
        thead.appendChild(hr);
        table.appendChild(thead);

        var tbody = el("tbody");
        state.enrollments.forEach(function (row) {
          var tr = el("tr");
          tr.appendChild(
            el("td", null, [
              el("div", { style: "font-weight:700;direction:ltr;text-align:start;", text: row.email }),
              row.student_name ? el("div", { style: "font-size:0.76rem;color:#64748b;", text: row.student_name }) : null,
            ])
          );
          tr.appendChild(
            el("td", null, [
              el("div", { style: "font-weight:700;", text: row.course_id }),
              row.payment_ref ? el("div", { style: "font-size:0.75rem;color:#64748b;", text: row.payment_ref }) : null,
            ])
          );
          tr.appendChild(el("td", { text: String(row.completed_lessons || 0) }));
          var sentCount = Number(row.email_sent_count || 0);
          var lastEmailLabel = "";
          if (row.last_emailed_at) {
            try {
              lastEmailLabel = new Date(Number(row.last_emailed_at) * 1000).toLocaleString(lang === "en" ? "en-US" : "fa-IR", {
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              });
            } catch (_e) {}
          }
          tr.appendChild(
            el("td", null, [
              el("div", {
                style: "font-weight:700;color:" + (sentCount > 0 ? "#059669" : "#64748b") + ";",
                text: String(sentCount) + (lang === "en" ? " sent" : " بار"),
              }),
              lastEmailLabel
                ? el("div", { style: "font-size:0.72rem;color:#64748b;white-space:nowrap;", text: lastEmailLabel })
                : null,
            ])
          );
          tr.appendChild(
            el("td", null, [
              el("span", {
                className: "cp-badge" + (row.status === "active" ? "" : " cp-badge-blue"),
                text: row.status === "active" ? t.active : t.revoked,
              }),
            ])
          );
          tr.appendChild(
            el("td", null, [
              el("div", { style: "display:flex;gap:0.35rem;flex-wrap:wrap;" }, [
                el("button", {
                  type: "button",
                  className: "cp-btn cp-btn-secondary",
                  style: "padding:0.3rem 0.55rem;font-size:0.74rem;",
                  text: t.resendLinkBtn,
                  onClick: async function (ev) {
                    var btn = ev.currentTarget;
                    var originalText = btn.textContent;
                    btn.disabled = true;
                    btn.textContent = lang === "en" ? "Sending…" : "در حال ارسال…";
                    try {
                      var out = await adminFetch("/api/courses/admin/enroll", {
                        method: "POST",
                        body: JSON.stringify({
                          email: row.email,
                          courseId: row.course_id,
                          studentName: row.student_name || undefined,
                          paymentRef: row.payment_ref || undefined,
                          sendWelcomeEmail: true,
                          lang: lang,
                        }),
                      });
                      state.lastLoginUrl = out.loginUrl || "";
                      state.lastEnrollOk = !!out.emailed;
                      if (out.emailed) {
                        state.lastEnrollNotice =
                          (lang === "en" ? "Email sent to " : "ایمیل مجدد ارسال شد به ") +
                          row.email +
                          " — " +
                          t.emailSentYes;
                      } else {
                        state.lastEnrollNotice =
                          (lang === "en" ? "Link generated for " : "لینک ساخته شد برای ") +
                          row.email +
                          " — " +
                          t.emailSentNo +
                          (out.emailError ? " (" + out.emailError + ")" : "");
                      }
                      await loadData();
                      renderDashboard();
                    } catch (err) {
                      state.lastLoginUrl = "";
                      state.lastEnrollOk = false;
                      state.lastEnrollNotice =
                        (lang === "en" ? "Failed for " : "خطا در ارسال برای ") +
                        row.email +
                        ": " +
                        (err && (err.message || err.code) ? err.message || err.code : "NETWORK_ERROR");
                      btn.disabled = false;
                      btn.textContent = originalText;
                      await loadData();
                      renderDashboard();
                    }
                  },
                }),
                row.status === "active"
                  ? el("button", {
                      type: "button",
                      className: "cp-btn cp-btn-secondary",
                      style: "padding:0.3rem 0.55rem;font-size:0.74rem;color:#dc2626;",
                      text: t.revokeBtn,
                      onClick: async function () {
                        await adminFetch("/api/courses/admin/revoke", {
                          method: "POST",
                          body: JSON.stringify({ email: row.email, courseId: row.course_id }),
                        });
                        await loadData();
                        await loadData();
                      renderDashboard();
                      },
                    })
                  : null,
              ]),
            ])
          );
          tbody.appendChild(tr);
        });
        table.appendChild(tbody);
        rightCard.appendChild(table);
      }

      grid.appendChild(leftCol);
      grid.appendChild(rightCard);
      rootEl.appendChild(grid);
    }

    if (secret) {
      loadData()
        .then(renderDashboard)
        .catch(function (e) { renderAuth(e.isAuth ? t.badSecret : e.message); });
    } else {
      renderAuth();
    }
  }

  function mountAll() {
    document.querySelectorAll('[data-course-admin="true"]').forEach(initAdmin);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountAll);
  } else {
    mountAll();
  }
})();
