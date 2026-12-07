/**
 * Structured Course Catalog & Curriculum Definitions
 * Lesson media keys remain private in the Worker and are only signed/returned
 * after verifying an active enrollment in D1.
 */
export const COURSE_CATALOG = {
    "ai-for-pms": {
        id: "ai-for-pms",
        title: {
            fa: "هوش مصنوعی برای مدیران محصول",
            en: "AI for Product Managers",
        },
        subtitle: {
            fa: "۴ هفته • ۱۶ جلسه آموزشی، آزمایشگاه پرامپت و ۳ جلسه منتورشیپ اختصاصی",
            en: "4 Weeks • 16 Lessons, Prompt Labs & 3 Private 1-on-1 Sessions",
        },
        description: {
            fa: "مسیر گام‌به‌گام برای استفاده عملی از هوش مصنوعی در تحقیق بازار، تحلیل مصاحبه‌ها، نگارش PRD، اولویت‌بندی و طراحی فیچرهای هوشمند.",
            en: "A practical, step-by-step path to applying generative AI in market research, user interviews, PRD writing, prioritization, and intelligent feature design.",
        },
        coverImage: "/images/10910771-c7b7-40fb-90fb-213709bde742.jpeg",
        zeegUrl: "https://zeeg.me/amirhp/30min",
        loyaltyCouponHint: {
            fa: "برای دریافت کد تخفیف ۵۰٪ وفاداری روی دوره‌های بعدی، کافی است از طریق ایمیل پشتیبانی شماره پیگیری خود را ارسال کنید.",
            en: "Reply to support@theminiceo.ir with your order reference anytime to claim your 50% loyalty discount for future courses.",
        },
        lessons: [
            {
                id: "lesson-01",
                number: 1,
                module: {
                    fa: "هفته اول: مبانی هوش مصنوعی و تحقیق بازار هوشمند",
                    en: "Week 1: AI Foundations & Smart Market Research",
                },
                title: {
                    fa: "جلسه ۱: نقش هوش مصنوعی مولد در چرخه مدرن مدیریت محصول",
                    en: "Lesson 1: Generative AI Across the Product Management Lifecycle",
                },
                summary: {
                    fa: "کجا AI زمان مدیر محصول را آزاد می‌کند، کجا نباید به آن تکیه کرد و چطور میز کار هوشمند بسازیم.",
                    en: "Where AI saves PM hours, where human judgment remains critical, and how to set up your PM AI workspace.",
                },
                type: "hybrid",
                durationMinutes: 28,
                storage: "arvan",
                videoKey: "courses/ai-for-pms/lesson-01.mp4",
                textContent: {
                    fa: `### خلاصه کلیدی این جلسه

مدیریت محصول در دوره هوش مصنوعی به معنای واگذار کردن تصمیم‌ها به مدل نیست؛ بلکه **افزایش سرعت چرخهٔ یادگیری (Discovery → Synthesis → Spec → Validation)** است.

#### چهار نقطهٔ پربازده برای PM
1. **کشف و تحقیق (Discovery):** جمع‌بندی مصاحبه‌ها، دسته‌بندی تیکت‌ها و مقایسهٔ رقبا.
2. **شفاف‌سازی نیازمندی (Definition):** تبدیل یادداشت‌های پراکنده به PRD و یوزراستوری قابل نقد.
3. **اولویت‌بندی و تحلیل:** پیدا کردن فرضیه‌های پنهان، ریسک‌ها و سناریوهای مرزی (Edge Cases).
4. **ارتباط با ذی‌نفعان:** تنظیم خلاصه‌های مدیریتی و آماده‌سازی پاسخ به سوالات سخت.

> **قانون طلایی:** هوش مصنوعی **پیشنهاددهندهٔ پیش‌نویس (First-Draft Partner)** و **منتقد فرضیه (Devil's Advocate)** است، نه تصمیم‌گیر نهایی محصول.`,
                    en: `### Key Takeaways

AI-native product management is not about outsourcing product judgment—it is about compressing the **Discovery → Synthesis → Spec → Validation** loop.

#### Four High-Leverage PM Touchpoints
1. **Discovery:** Synthesizing interviews, clustering support tickets, and mapping competitors.
2. **Definition:** Turning messy notes into reviewable PRDs and user stories.
3. **Prioritization & Analysis:** Surfacing hidden assumptions, risks, and edge cases.
4. **Stakeholder Alignment:** Tailoring executive summaries and stress-testing proposals.

> **Golden Rule:** Treat AI as your **First-Draft Partner** and **Devil's Advocate**, never as the final decider.`,
                },
                attachments: [],
                interactive: {
                    kind: "checklist",
                    title: {
                        fa: "چک‌لیست عملی: آماده‌سازی میز کار AI مدیر محصول",
                        en: "Action Checklist: Set Up Your PM AI Workspace",
                    },
                    description: {
                        fa: "قبل از رفتن به جلسه ۲ این ۴ گام را انجام دهید و تیک بزنید (وضعیت در پروفایل شما ذخیره می‌شود).",
                        en: "Complete these 4 setup steps before Lesson 2 (saved automatically to your course profile).",
                    },
                    items: [
                        {
                            id: "ws-1",
                            label: {
                                fa: "انتخاب یک محصول واقعی یا پروژه کاری فعلی به‌عنوان کیس تمرینی ۱۶ جلسه",
                                en: "Pick one real product or project to serve as your 16-lesson capstone case",
                            },
                        },
                        {
                            id: "ws-2",
                            label: {
                                fa: "ساخت سند کوتاه «زمینه محصول» (پرسونا، ارزش پیشنهادی، مدل درآمدی و ۳ رقیب اصلی)",
                                en: "Draft a 1-page Product Context brief (persona, value prop, revenue model, top 3 competitors)",
                            },
                        },
                        {
                            id: "ws-3",
                            label: {
                                fa: "تنظیم یک پوشه یا فضای پروژه اختصاصی در ابزار AI دلخواه (Claude / ChatGPT / Gemini)",
                                en: "Create a dedicated Project/Workspace folder in your preferred AI tool",
                            },
                        },
                        {
                            id: "ws-4",
                            label: {
                                fa: "بررسی سیاست محرمانگی سازمان و حذف داده‌های حساس مشتریان پیش از ارسال به مدل‌های ابری",
                                en: "Verify data-privacy rules and redact PII before pasting customer records into cloud LLMs",
                            },
                        },
                    ],
                },
            },
            {
                id: "lesson-02",
                number: 2,
                module: {
                    fa: "هفته اول: مبانی هوش مصنوعی و تحقیق بازار هوشمند",
                    en: "Week 1: AI Foundations & Smart Market Research",
                },
                title: {
                    fa: "جلسه ۲: مهندسی پرامپت برای مدیران محصول (چارچوب CRISP-PM)",
                    en: "Lesson 2: Prompt Engineering for PMs (The CRISP-PM Framework)",
                },
                summary: {
                    fa: "چطور به جای خروجی‌های کلیشه‌ای، تحلیل‌های دقیق، مبتنی بر شواهد و قابل دفاع از LLM بگیریم.",
                    en: "How to eliminate generic LLM fluff and get structured, evidence-backed product thinking.",
                },
                type: "hybrid",
                durationMinutes: 34,
                storage: "arvan",
                videoKey: "courses/ai-for-pms/lesson-02.mp4",
                textContent: {
                    fa: `### چارچوب ۵ جزئی پرامپت حرفه‌ای برای PM

اگر پرامپت شما خروجی کلی و سطحی می‌دهد، معمولاً یکی از این ۵ بخش کم است:
1. **Context (زمینه):** محصول کیست، در چه مرحله‌ای است و چه محدودیتی دارد؟
2. **Role & Lens (زاویه دید):** با لنز چه نقشی تحلیل کند (مثلاً PM رشد B2B یا محقق UX)؟
3. **Input Evidence (داده ورودی):** مصاحبه، عدد یا متنی که باید بر اساس آن فکر کند.
4. **Structure & Constraints (ساختار و خط قرمز):** دقیقاً چه جدولی، چه فرضی‌هایی و چه چیزهایی را **نگوید**.
5. **Self-Critique (نقد خودش):** از مدل بخواهید در پایان، ضعف‌های تحلیل خودش را لیست کند.`,
                    en: `### The 5-Part PM Prompt Blueprint

When an LLM gives generic advice, one of these 5 elements is missing:
1. **Context:** Stage, market, constraints, and business model.
2. **Role & Lens:** What perspective should it apply (e.g., B2B Growth PM, skeptical UX researcher)?
3. **Input Evidence:** Raw interviews, metrics, or customer quotes to reason over.
4. **Structure & Constraints:** Exact output schema and explicit anti-patterns to avoid.
5. **Self-Critique:** Ask the model to list blind spots in its own output.`,
                },
                attachments: [],
                interactive: {
                    kind: "prompt-lab",
                    title: {
                        fa: "آزمایشگاه تعاملی: سازنده پرامپت CRISP-PM",
                        en: "Interactive Lab: CRISP-PM Prompt Builder",
                    },
                    description: {
                        fa: "مشخصات محصول خودتان را وارد کنید تا پرامپت مهندسی‌شدهٔ آمادهٔ کپی ساخته و در پروفایل ذخیره شود.",
                        en: "Fill in your product details to assemble a copy-ready prompt and save it to your progress.",
                    },
                    fields: [
                        {
                            id: "product",
                            label: { fa: "معرفی کوتاه محصول و مرحله فعلی", en: "Product & Stage" },
                            placeholder: {
                                fa: "مثلاً پلتفرم رزرو آنلاین خدمات کلینیکی در مرحله رشد اولیه (۳۰۰۰ کاربر فعال)",
                                en: "e.g., B2B SaaS clinic scheduling platform at early growth stage (3,000 MAU)",
                            },
                        },
                        {
                            id: "persona",
                            label: { fa: "مخاطب هدف و مسئله اصلی", en: "Target Persona & Core Problem" },
                            placeholder: {
                                fa: "مدیران کلینیک‌های کوچک که به دلیل نوبت‌دهی دستی ۲۰٪ کنسلی بدون اطلاع دارند",
                                en: "Small clinic owners losing 20% of bookings due to manual reminders",
                            },
                        },
                        {
                            id: "goal",
                            label: { fa: "کار یا تصمیمی که از AI می‌خواهید", en: "Task / Decision Needed" },
                            placeholder: {
                                fa: "طراحی ۳ فرضیه قابل تست برای افزایش تکمیل پروفایل و رزرو اول در ۴۸ ساعت اول",
                                en: "Propose 3 testable hypotheses to lift first-48h activation",
                            },
                            multiline: true,
                        },
                    ],
                    template: {
                        fa: `به عنوان یک مدیر محصول ارشد متخصص در رشد محصول، برای محصول زیر تحلیل ارائه بده:

- زمینه محصول: {{product}}
- پرسونای هدف و مسئله: {{persona}}
- هدف این تحلیل: {{goal}}

لطفاً خروجی را در ۳ بخش بده:
۱) ۳ فرضیه اولویت‌دار (برای هر فرضیه: رفتار مورد انتظار، ریسک اصلی و کم‌هزینه‌ترین تست ۵ روزه)
۲) ۵ سوالی که باید قبل از کدنویسی از کاربران بپرسم تا مطمئن شوم فرضیه درست است
۳) مهم‌ترین نقاط کور و داده‌هایی که الان در دسترس نداریم و ممکن است این تحلیل را باطل کند.

از کلی‌گویی پرهیز کن و دقیقاً روی همین محصول متمرکز بمان.`,
                        en: `Act as a Principal Product Manager specializing in product growth. Analyze the following product:

- Product Context: {{product}}
- Target Persona & Problem: {{persona}}
- Decision / Goal: {{goal}}

Provide your response in 3 structured sections:
1) Top 3 testable hypotheses (expected behavior shift, key risk, and cheapest 5-day experiment)
2) 5 customer discovery questions to validate before writing code
3) Biggest blind spots and missing evidence that could invalidate this analysis.

Avoid generic advice; stay grounded in this exact context.`,
                    },
                },
            },
            {
                id: "lesson-03",
                number: 3,
                module: {
                    fa: "هفته اول: مبانی هوش مصنوعی و تحقیق بازار هوشمند",
                    en: "Week 1: AI Foundations & Smart Market Research",
                },
                title: {
                    fa: "جلسه ۳: تحقیق بازار، نقشه رقبا و کشف شکاف‌های ارزشی با AI",
                    en: "Lesson 3: AI-Assisted Market Research & Competitive Mapping",
                },
                summary: {
                    fa: "استخراج نقاط قوت و ضعف رقبا از روی کامنت‌ها، لندینگ‌پیج‌ها و قیمت‌گذاری بدون توهم اطلاعاتی.",
                    en: "Extracting competitor gaps from reviews, pricing pages, and positioning without hallucinated stats.",
                },
                type: "hybrid",
                durationMinutes: 32,
                storage: "arvan",
                videoKey: "courses/ai-for-pms/lesson-03.mp4",
                textContent: {
                    fa: `### جلوگیری از توهم (Hallucination) در تحقیق بازار
وقتی از یک مدل می‌پرسید «سهم بازار رقیب X چقدر است؟»، ممکن است عدد بسازد! روش صحیح:
- **منبع را خودتان بدهید:** متن نظرات کاربران در اپ‌استور/گوگل‌پلی/توییتر یا متن صفحات قیمت‌گذاری رقبا را کپی و به مدل بدهید.
- **ماتریس مقایسه بسازید:** بخواهید بر اساس **شغل مشتری (JTBD)** نه فقط لیست فیچرها مقایسه کند.
- **شکاف‌های ناگفته را پیدا کنید:** روی شکایت‌های پرتکرار کاربرانِ رقبا تمرکز کنید.`,
                    en: `### Preventing Hallucinations in Market Research
Never ask an LLM for ungrounded market sizes from memory. Instead:
- **Supply raw artifacts:** Feed real app-store reviews, pricing pages, and customer complaints.
- **Compare via Jobs-to-be-Done:** Map competitors by customer progress, not just feature checklists.
- **Hunt recurring friction:** Cluster the top complaints of competitor power users.`,
                },
                attachments: [],
            },
            {
                id: "lesson-04",
                number: 4,
                module: {
                    fa: "هفته اول: مبانی هوش مصنوعی و تحقیق بازار هوشمند",
                    en: "Week 1: AI Foundations & Smart Market Research",
                },
                title: {
                    fa: "جلسه ۴: کارگاه جمع‌بندی هفته اول و ارزیابی تصمیم‌های محصولی",
                    en: "Lesson 4: Week 1 Synthesis Workshop & Decision Quiz",
                },
                summary: {
                    fa: "مرور یک کیس واقعی تحقیق بازار و سنجش تسلط بر پرامپت‌نویسی بدون توهم.",
                    en: "Walkthrough of a live market-research case plus a scenario check on grounded prompting.",
                },
                type: "hybrid",
                durationMinutes: 25,
                storage: "arvan",
                videoKey: "courses/ai-for-pms/lesson-04.mp4",
                textContent: {
                    fa: `### جمع‌بندی هفته اول
در پایان هفته اول باید برای کیس تمرینی خود یک **مستند خلاصه بازار و رقبا** داشته باشید که تمام ادعاهای آن به شواهد واقعی (لینک، نظر کاربر یا داده) متصل باشد.`,
                    en: `### Week 1 Wrap-Up
By the end of Week 1, you should have an evidence-backed market & competitor brief for your chosen product.`,
                },
                attachments: [],
                interactive: {
                    kind: "quiz",
                    title: {
                        fa: "آزمون سناریویی هفته اول",
                        en: "Week 1 Scenario Check",
                    },
                    description: {
                        fa: "گزینه درست را انتخاب کنید تا بازخورد تحلیلی را ببینید و پیشرفتتان ثبت شود.",
                        en: "Pick the strongest PM approach to see the rationale and record your progress.",
                    },
                    questions: [
                        {
                            id: "q-w1-1",
                            prompt: {
                                fa: "می‌خواهید فرصت ورود به یک بازار جدید را با AI بررسی کنید. کدام ورودی قابل‌اعتمادترین تحلیل را می‌دهد؟",
                                en: "You want AI to evaluate a new market opportunity. Which input yields the most reliable analysis?",
                            },
                            options: [
                                {
                                    id: "a",
                                    text: {
                                        fa: "پرسیدن «اندازه بازار نرم‌افزار کلینیک در ایران چقدر است و رقبای آن چه درآمدی دارند؟» بدون داده",
                                        en: "Asking for market size and competitor revenue from the LLM's memory alone",
                                    },
                                },
                                {
                                    id: "b",
                                    text: {
                                        fa: "دادن ۴۰ نظر واقعی کاربران رقبا + جداول قیمت‌گذاری + درخواست دسته‌بندی شکایت‌ها بر اساس JTBD",
                                        en: "Providing 40 real competitor user reviews + pricing tiers and asking to cluster complaints by JTBD",
                                    },
                                },
                                {
                                    id: "c",
                                    text: {
                                        fa: "درخواست نوشتن بیزینس‌پلن ۱۰ صفحه‌ای فقط با یک جمله توضیح ایده",
                                        en: "Asking for a 10-page business plan from a one-line idea description",
                                    },
                                },
                            ],
                            correctOptionId: "b",
                            explanation: {
                                fa: "دقیقاً! LLMها در تحلیل و الگویابی روی متون واقعی (نظرات، مصاحبه‌ها، قیمت‌گذاری) فوق‌العاده دقیق‌اند، اما برای آمارهای اختصاصی بدون منبع دچار توهم می‌شوند.",
                                en: "Spot on! LLMs excel at synthesizing real evidence you supply (reviews, pricing, interviews), whereas asking for ungrounded stats invites hallucinations.",
                            },
                        },
                    ],
                },
            },
            {
                id: "lesson-05",
                number: 5,
                module: {
                    fa: "هفته دوم: کشف محصول، مصاحبه و تحلیل رفتار مشتری",
                    en: "Week 2: Discovery, Customer Interviews & Behavioral Analysis",
                },
                title: {
                    fa: "جلسه ۵: طراحی سناریوی مصاحبه (Mom Test) و سنتز متن مصاحبه‌ها",
                    en: "Lesson 5: Designing Mom-Test Interview Guides & Synthesizing Transcripts",
                },
                summary: {
                    fa: "استخراج نیازهای پنهان، موانع تغییر و نقل‌قول‌های طلایی از متن خام مصاحبه با کمک AI.",
                    en: "Extracting hidden blockers, switching forces, and verbatim quotes from raw interview transcripts.",
                },
                type: "hybrid",
                durationMinutes: 35,
                storage: "arvan",
                videoKey: "courses/ai-for-pms/lesson-05.mp4",
                textContent: {
                    fa: `### نکته کلیدی سنتز مصاحبه با AI
هرگز نپرسید «کاربران چه فیچری می‌خواهند؟». از مدل بخواهید متن مصاحبه را بر اساس این ۴ ستون استخراج کند:
- **رفتار گذشته (Past Behavior):** کاربر واقعاً آخرین بار چکار کرده است؟
- **درد و هزینه فعلی (Workaround Cost):** الان برای دور زدن مشکل چقدر زمان/پول هدر می‌دهد؟
- **نیروهای بازدارنده (Anxiety & Habit):** چه چیزی جلوی تغییرش را می‌گیرد؟
- **نقل‌قول دقیق (Exact Quote):** جمله عینی مصاحبه‌شونده برای جلوگیری از تفسیر اشتباه.`,
                    en: `### Interview Synthesis Best Practice
Never ask AI "what features did users ask for?" Extract 4 columns from transcripts instead:
- **Past Behavior:** What did they actually do last time?
- **Workaround Cost:** Time/money wasted on current hacks.
- **Switching Friction:** Anxiety or habit holding them back.
- **Exact Verbatim Quote:** Preserves truth without analyst bias.`,
                },
                attachments: [],
                interactive: {
                    kind: "prompt-lab",
                    title: {
                        fa: "آزمایشگاه سنتز مصاحبه مشتری",
                        en: "Customer Interview Synthesis Prompt Lab",
                    },
                    description: {
                        fa: "متن خلاصه یا یادداشت یک مصاحبه (بدون نام و شماره تماس واقعی) را وارد کنید تا پرامپت استخراج شواهد ساخته شود.",
                        en: "Paste anonymized interview notes to build a rigorous evidence-extraction prompt.",
                    },
                    fields: [
                        {
                            id: "role",
                            label: { fa: "سمت یا نوع کاربر مصاحبه‌شده", en: "Interviewee Segment" },
                            placeholder: {
                                fa: "مثلاً مدیر عملیات یک فروشگاه آنلاین با ۵۰ سفارش روزانه",
                                en: "e.g., Operations lead at a 50-orders/day online store",
                            },
                        },
                        {
                            id: "transcript",
                            label: { fa: "یادداشت یا خلاصه مصاحبه", en: "Raw Notes / Excerpt" },
                            placeholder: {
                                fa: "گفت هر روز صبح ۲ ساعت اکسل سفارش‌ها را دستی چک می‌کند چون یک بار سیستم قبلی اشتباه فرستاده و جریمه شده‌اند...",
                                en: "Mentioned spending 2h every morning reconciling CSV orders because an old tool misrouted shipments once...",
                            },
                            multiline: true,
                        },
                    ],
                    template: {
                        fa: `به عنوان پژوهشگر UX و مدیر محصول، متن مصاحبه زیر با یک «{{role}}» را فقط بر اساس شواهد موجود تحلیل کن (هیچ فرضی از خودت اضافه نکن):

متن مصاحبه:
"""
{{transcript}}
"""

خروجی را در جدول زیر بده:
1. کار اصلی مشتری (Job to be Done)
2. راه‌حل فعلی و هزینه آن (Workaround & Cost)
3. ترس یا مانع تغییر (Anxiety / Friction)
4. نقل‌قول کلیدی از متن
5. کدام بخش هنوز مبهم است و باید در مصاحبه بعدی پرسیده شود؟`,
                        en: `Act as a senior UX researcher and PM. Analyze the following interview excerpt with a "{{role}}" strictly based on stated evidence (do not invent facts):

Transcript:
"""
{{transcript}}
"""

Extract:
1. Underlying Job-to-be-Done
2. Current workaround and measurable cost
3. Switching anxiety or habit friction
4. Exact supporting quote
5. Open gaps to probe in the next interview.`,
                    },
                },
            },
            {
                id: "lesson-06",
                number: 6,
                module: {
                    fa: "هفته دوم: کشف محصول، مصاحبه و تحلیل رفتار مشتری",
                    en: "Week 2: Discovery, Customer Interviews & Behavioral Analysis",
                },
                title: {
                    fa: "جلسه ۶: تحلیل دسته‌ای فیدبک‌ها، تیکت‌های پشتیبانی و نظرات کاربران",
                    en: "Lesson 6: Clustering Support Tickets, Reviews & Voice of Customer",
                },
                summary: {
                    fa: "تبدیل صدها تیکت و پیام پراکنده به دسته‌بندی موضوعی، شدت اثر و فرصت محصولی.",
                    en: "Turning hundreds of support tickets and user reviews into actionable themes and severity scores.",
                },
                type: "hybrid",
                durationMinutes: 30,
                storage: "arvan",
                videoKey: "courses/ai-for-pms/lesson-06.mp4",
                textContent: {
                    fa: `### پایپ‌لاین عملی VoC (صدای مشتری)
1. خروجی CSV تیکت‌ها یا نظرات ۳۰ روز اخیر را بگیرید و ستون‌های هویتی (تلفن، نام، ایمیل) را حذف کنید.
2. ابتدا ۵۰ نمونه را به مدل بدهید تا **تاکسونومی تگ‌ها (Tag Taxonomy)** را پیشنهاد دهد و خودتان تاییدش کنید.
3. سپس دسته‌های ۵۰تایی را با همان تگ‌های ثابت برچسب‌گذاری کنید تا درصد تکرار واقعی هر درد مشخص شود.`,
                    en: `### Practical VoC Pipeline
1. Export the last 30 days of tickets/reviews and strip all PII.
2. Sample 50 items first so the LLM proposes a fixed **Tag Taxonomy** that you approve.
3. Classify batches against that locked taxonomy to quantify real problem frequency.`,
                },
                attachments: [],
            },
            {
                id: "lesson-07",
                number: 7,
                module: {
                    fa: "هفته دوم: کشف محصول، مصاحبه و تحلیل رفتار مشتری",
                    en: "Week 2: Discovery, Customer Interviews & Behavioral Analysis",
                },
                title: {
                    fa: "جلسه ۷: تحلیل داده‌های قیف و کشف دلایل ریزش و نگهداشت (Retention)",
                    en: "Lesson 7: Funnel Diagnostics & AI-Assisted Retention Analysis",
                },
                summary: {
                    fa: "چطور آمارهای قیف و کوهورت را بدون اشتباه ریاضی با AI تفسیر کنیم و فرضیه نگهداشت بسازیم.",
                    en: "Interpreting funnel drop-offs and cohort curves with AI without math mistakes.",
                },
                type: "hybrid",
                durationMinutes: 36,
                storage: "arvan",
                videoKey: "courses/ai-for-pms/lesson-07.mp4",
                textContent: {
                    fa: `### اصل مهم در تحلیل داده با LLM
- محاسبات عددی و کوئری SQL/پایتون را با ابزار تحلیلی یا کد اجرا کنید، و از LLM برای **تولید کوئری** و **تفسیر الگوها** استفاده کنید.
- همیشه افت تبدیل را به **دو گروه کاربر** (کاربران برگشتی vs رهاکرده) تقسیم کنید و ببینید در ۴۸ ساعت اول چه تفاوتی دارند.`,
                    en: `### Data Analysis Principle with LLMs
- Let SQL/Python execute exact aggregations; use the LLM to **generate queries** and **formulate behavioral hypotheses**.
- Contrast retained vs. churned cohorts in their first 48 hours to spot the true Aha Moment.`,
                },
                attachments: [],
                interactive: {
                    kind: "worksheet",
                    title: {
                        fa: "کاربرگ تشخیص ریزش و لحظه ارزش (Aha Moment)",
                        en: "Retention & Aha-Moment Diagnostic Worksheet",
                    },
                    description: {
                        fa: "این بوم را برای محصول خودتان پر کنید و ذخیره نمایید تا در جلسه منتورشیپ بررسی کنیم.",
                        en: "Complete this diagnostic for your product and save it for your mentorship review.",
                    },
                    fields: [
                        {
                            id: "dropoff",
                            label: { fa: "بزرگ‌ترین نقطه ریزش فعلی در قیف کجاست؟ (با عدد)", en: "Biggest Funnel Drop-Off (with %)" },
                            placeholder: { fa: "مثلاً ۶۲٪ کاربران بعد از ثبت‌نام، اولین پروژه را نمی‌سازند", en: "e.g., 62% of signups never create their first project" },
                        },
                        {
                            id: "aha",
                            label: { fa: "کاربرانی که می‌مانند در ۲۴ ساعت اول چه کار مشترکی انجام داده‌اند؟", en: "Shared Action of Retained Users (first 24h)" },
                            placeholder: { fa: "مثلاً حداقل یک هم‌تیمی دعوت کرده و ۲ تسک ثبت کرده‌اند", en: "e.g., Invited at least 1 teammate and logged 2 tasks" },
                        },
                        {
                            id: "experiment",
                            label: { fa: "کم‌هزینه‌ترین آزمایش این هفته برای هدایت کاربر به آن نقطه", en: "Cheapest Experiment This Week" },
                            placeholder: { fa: "مثلاً جایگزینی صفحه خالی با یک تمپلیت آمادهٔ ۱-کلیکی هنگام ورود", en: "e.g., Replace empty state with a 1-click starter template" },
                            rows: 3,
                        },
                    ],
                },
            },
            {
                id: "lesson-08",
                number: 8,
                module: {
                    fa: "هفته دوم: کشف محصول، مصاحبه و تحلیل رفتار مشتری",
                    en: "Week 2: Discovery, Customer Interviews & Behavioral Analysis",
                },
                title: {
                    fa: "جلسه ۸: طراحی جریان کاربری هوشمند (AI UX) و شخصی‌سازی تجربه",
                    en: "Lesson 8: Designing AI-Native UX & Meaningful Personalization",
                },
                summary: {
                    fa: "چرا چت‌بات همیشه بهترین رابط کاربری نیست؟ الگوهای UX موفق مثل Copilot، Suggestion و Zero-State هوشمند.",
                    en: "Why a chatbot is rarely the best UI—proven AI UX patterns like inline suggestions and smart defaults.",
                },
                type: "hybrid",
                durationMinutes: 29,
                storage: "arvan",
                videoKey: "courses/ai-for-pms/lesson-08.mp4",
                textContent: {
                    fa: `### ۴ الگوی UX هوشمند که از چت‌بات بهتر کار می‌کنند
1. **Smart Defaults:** پر کردن خودکار فرم‌ها و پیشنهاد اولیه به جای صفحه سفید.
2. **Inline Copilot:** دکمه‌های زمینه-محور کنار کار واقعی کاربر (خلاصه‌سازی، اصلاح لحن، تشخیص خطا).
3. **Human-in-the-Loop Preview:** نمایش پیش‌نمایش شفاف با امکان تایید/ویرایش یک‌کلیکی.
4. **Graceful Degradation:** زمانی که مدل مطمئن نیست، نشان دادن میزان اطمینان یا بازگشت به حالت دستی.`,
                    en: `### 4 AI UX Patterns That Outperform Generic Chatbots
1. **Smart Defaults:** Pre-fill forms and eliminate blank-canvas paralysis.
2. **Inline Copilot:** Contextual actions right inside the user's workflow.
3. **Human-in-the-Loop Preview:** Easy accept / edit / reject controls.
4. **Graceful Degradation:** Clear uncertainty cues and fast manual fallback.`,
                },
                attachments: [],
            },
            {
                id: "lesson-09",
                number: 9,
                module: {
                    fa: "هفته سوم: نگارش PRD، یوزراستوری و اتوماسیون فرآیندها",
                    en: "Week 3: PRD Authoring, User Stories & PM Workflow Automation",
                },
                title: {
                    fa: "جلسه ۹: تبدیل ایده و شواهد کشف به PRD استاندارد در کمتر از ۱ ساعت",
                    en: "Lesson 9: Turning Discovery Evidence into a Crisp PRD in Under 1 Hour",
                },
                summary: {
                    fa: "ساخت پیش‌نویس PRD که مشکل، اهداف، خط قرمزهای اسکوپ (Non-Goals) و سنجه‌های موفقیت را شفاف کند.",
                    en: "Drafting a complete PRD covering problem framing, non-goals, edge cases, and success metrics.",
                },
                type: "hybrid",
                durationMinutes: 38,
                storage: "arvan",
                videoKey: "courses/ai-for-pms/lesson-09.mp4",
                textContent: {
                    fa: `### راز PRD خوب با کمک AI
بزرگ‌ترین اشتباه این است که از AI بخواهید «یک PRD بنویسد» بدون اینکه **Out of Scope (آنچه نمی‌سازیم)** و **Success Metrics (سنجه شکست و موفقیت)** را تعیین کنید. همیشه از مدل بخواهید در انتهای PRD، **۱۰ سناریوی خرابی و لبهٔ مرزی (Edge Cases)** را خودش استخراج کند.`,
                    en: `### Secret to High-Signal AI-Drafted PRDs
Never generate a PRD without defining **Non-Goals (Out of Scope)** and **Measurable Success Criteria**. Always ask the model to propose **10 failure modes & edge cases** before engineering review.`,
                },
                attachments: [],
                interactive: {
                    kind: "prompt-lab",
                    title: {
                        fa: "آزمایشگاه نگارش سریع PRD",
                        en: "Rapid PRD Generator Prompt Lab",
                    },
                    description: {
                        fa: "ورودی‌های فیچر جدید خود را وارد کنید تا پرامپت ساخت PRD همراه با Edge Caseها آماده شود.",
                        en: "Enter your feature brief to generate an engineering-ready PRD prompt with edge cases.",
                    },
                    fields: [
                        {
                            id: "problem",
                            label: { fa: "مسئله کاربر و شواهد کشف", en: "User Problem & Discovery Evidence" },
                            placeholder: { fa: "کاربران هنگام پرداخت اقساطی نمی‌دانند سقف اعتبارشان چقدر است...", en: "Buyers at checkout drop off when installment eligibility isn't visible..." },
                            multiline: true,
                        },
                        {
                            id: "metric",
                            label: { fa: "سنجه هدف (Success Metric)", en: "Target Success Metric" },
                            placeholder: { fa: "افزایش نرخ تکمیل پرداخت سبد از ۴۸٪ به ۵۸٪ طی ۴ هفته", en: "Increase checkout completion from 48% to 58% within 4 weeks" },
                        },
                        {
                            id: "nongoals",
                            label: { fa: "موارد خارج از اسکوپ نسخه اول (Non-Goals)", en: "Explicit Non-Goals for V1" },
                            placeholder: { fa: "عدم تغییر طراحی سبد خرید و عدم اتصال به اعتبارسنجی بانک جدید در V1", en: "No full cart redesign and no new credit-bureau integration in V1" },
                        },
                    ],
                    template: {
                        fa: `به عنوان مدیر محصول ارشد، بر اساس اطلاعات زیر یک PRD فشرده و اجرایی (حداکثر ۲ صفحه) بنویس:

- مسئله و شواهد: {{problem}}
- سنجه موفقیت: {{metric}}
- خارج از محدوده نسخه اول (Non-Goals): {{nongoals}}

ساختار خروجی:
1. Problem Statement & Why Now
2. Target User & Core Flow (قدم به قدم)
3. Functional Requirements (با اولویت Must / Should)
4. Non-Goals (تاکید مجدد روی آنچه فعلاً ساخته نمی‌شود)
5. Edge Cases & Failure States (حداقل ۸ سناریوی خطا، اینترنت کند، داده ناقص و...)
6. Analytics Events (دقیقاً چه ایونت‌هایی باید لاگ شوند)`,
                        en: `Act as a Staff Product Manager. Draft a concise, execution-ready PRD (max 2 pages) from:

- Problem & Evidence: {{problem}}
- Success Metric: {{metric}}
- Explicit Non-Goals (V1): {{nongoals}}

Include:
1. Problem Statement & Why Now
2. Core User Flow (step-by-step)
3. Functional Requirements (Must vs Should)
4. Non-Goals
5. Edge Cases & Failure Modes (at least 8 scenarios)
6. Exact Tracking Events needed to measure the target metric.`,
                    },
                },
            },
            {
                id: "lesson-10",
                number: 10,
                module: {
                    fa: "هفته سوم: نگارش PRD، یوزراستوری و اتوماسیون فرآیندها",
                    en: "Week 3: PRD Authoring, User Stories & PM Workflow Automation",
                },
                title: {
                    fa: "جلسه ۱۰: شکستن PRD به اپیک، یوزراستوری و Acceptance Criteria دقیق",
                    en: "Lesson 10: Breaking PRDs into Epics, User Stories & Acceptance Criteria",
                },
                summary: {
                    fa: "تولید تسک‌های قابل تحویل برای تیم فنی و QA با فرمت Given / When / Then.",
                    en: "Generating developer- and QA-ready tickets using Given / When / Then acceptance criteria.",
                },
                type: "hybrid",
                durationMinutes: 31,
                storage: "arvan",
                videoKey: "courses/ai-for-pms/lesson-10.mp4",
                textContent: {
                    fa: `### تبدیل PRD به تسک‌های قابل توسعه
از هوش مصنوعی بخواهید هر یوزراستوری را این‌گونه بنویسد:
- **Vertical Slice:** هر تیکت ارزش مستقل قابل تست تحویل دهد (نه «تیکت دیتابیس» و «تیکت UI» جداگانه بدون خروجی).
- **Acceptance Criteria (Given / When / Then):** سناریوی موفق، سناریوی خطا و دسترسی کاربری را شفاف کند.`,
                    en: `### Slicing PRDs into Deliverable Tickets
Instruct AI to structure stories as **vertical slices** with explicit **Given / When / Then** acceptance criteria covering happy paths, error states, and permissions.`,
                },
                attachments: [],
            },
            {
                id: "lesson-11",
                number: 11,
                module: {
                    fa: "هفته سوم: نگارش PRD، یوزراستوری و اتوماسیون فرآیندها",
                    en: "Week 3: PRD Authoring, User Stories & PM Workflow Automation",
                },
                title: {
                    fa: "جلسه ۱۱: اولویت‌بندی بک‌لاگ و بهینه‌سازی امتیازدهی RICE با AI",
                    en: "Lesson 11: Backlog Prioritization & AI-Assisted RICE Scoring",
                },
                summary: {
                    fa: "استفاده از AI برای تخمین فرض‌های Reach/Impact و به چالش کشیدن امتیازهای خوش‌بینانه.",
                    en: "Using AI to stress-test optimistic Reach/Impact estimates and combine them with the RICE calculator.",
                },
                type: "hybrid",
                durationMinutes: 27,
                storage: "arvan",
                videoKey: "courses/ai-for-pms/lesson-11.mp4",
                textContent: {
                    fa: `### ترکیب AI با ماشین‌حساب RICE
هوش مصنوعی نباید جای فرمول تصمیم‌گیری شما را بگیرد؛ بلکه باید **Confidence (میزان اطمینان)** امتیازهای شما را به چالش بکشد!
برای هر آیتم بک‌لاگ از مدل بپرسید: «اگر فرض Impact ما غلط از آب دربیاید، دلیلش چیست؟» و سپس اعداد واقعی را داخل ابزار تعاملی RICE سایت وارد کنید.`,
                    en: `### Combining AI with the RICE Calculator
Use AI to stress-test your **Confidence** score by asking "what evidence would invalidate this Impact rating?", then score your items in the interactive RICE tool.`,
                },
                attachments: [],
                interactive: {
                    kind: "custom-embed",
                    widgetId: "rice-bridge",
                    title: {
                        fa: "تمرین عملی با ابزار تعاملی RICE مدیرعامل کوچک",
                        en: "Hands-On Practice with TheMiniCEO RICE Calculator",
                    },
                    description: {
                        fa: "۵ آیتم بک‌لاگ محصول خود را در ماشین‌حساب تعاملی RICE رتبه‌بندی کنید و سپس چک‌لیست زیر را تیک بزنید.",
                        en: "Score 5 backlog items in the interactive RICE tool, then check off your audit steps below.",
                    },
                    actionUrl: {
                        fa: "/frameworks/rice-scoring/",
                        en: "/en/frameworks/rice-scoring/",
                    },
                    actionLabel: {
                        fa: "باز کردن ماشین‌حساب تعاملی RICE ↗",
                        en: "Open Interactive RICE Calculator ↗",
                    },
                },
            },
            {
                id: "lesson-12",
                number: 12,
                module: {
                    fa: "هفته سوم: نگارش PRD، یوزراستوری و اتوماسیون فرآیندها",
                    en: "Week 3: PRD Authoring, User Stories & PM Workflow Automation",
                },
                title: {
                    fa: "جلسه ۱۲: ساخت پروتوتایپ تعاملی توسط مدیر محصول (AI Prototyping)",
                    en: "Lesson 12: Rapid Interactive Prototyping for Product Managers",
                },
                summary: {
                    fa: "تست جریان کاربری و دریافت بازخورد واقعی از ذی‌نفعان و مشتریان قبل از ورود به اسپرینت مهندسی.",
                    en: "Validating flows with clickable HTML/UI prototypes before committing engineering sprint capacity.",
                },
                type: "hybrid",
                durationMinutes: 35,
                storage: "arvan",
                videoKey: "courses/ai-for-pms/lesson-12.mp4",
                textContent: {
                    fa: `### پروتوتایپ به جای توضیح صدکلمه‌ای
وقتی با کمک ابزارهای تولید UI یک پیش‌نمایش تعاملی از صفحه جدید می‌سازید، ابهام تیم طراحی و فنی به یک‌دهم کاهش می‌یابد و در جلسه تست کاربردپذیری، کاربر روی دکمه‌های واقعی کلیک می‌کند نه تصور ذهنی.`,
                    en: `### Show, Don't Just Spec
An interactive clickable prototype eliminates 90% of alignment ambiguity with engineering and gives usability test users something real to react to.`,
                },
                attachments: [],
                interactive: {
                    kind: "checklist",
                    title: {
                        fa: "چک‌لیست پروتوتایپ قبل از تحویل به تیم فنی",
                        en: "Pre-Handoff Prototype Checklist",
                    },
                    description: {
                        fa: "این ۴ وضعیت را در پروتوتایپ خود حتماً بسازید تا در توسعه غافلگیر نشوید.",
                        en: "Verify your prototype covers all 4 real-world UI states before sprint handoff.",
                    },
                    items: [
                        {
                            id: "pt-empty",
                            label: { fa: "حالت خالی (Empty State) برای کاربر جدید", en: "Empty state for first-time users" },
                        },
                        {
                            id: "pt-loading",
                            label: { fa: "حالت در حال بارگذاری / پردازش مدل AI", en: "Loading / AI processing state" },
                        },
                        {
                            id: "pt-error",
                            label: { fa: "حالت خطا و راه بازگشت کاربر (Retry / Fallback)", en: "Error state & user recovery fallback" },
                        },
                        {
                            id: "pt-mobile",
                            label: { fa: "نمایش تمیز در موبایل و RTL/LTR", en: "Clean mobile & RTL/LTR layout" },
                        },
                    ],
                },
            },
            {
                id: "lesson-13",
                number: 13,
                module: {
                    fa: "هفته چهارم: استراتژی، اخلاق، حکمرانی داده و پروژه نهایی",
                    en: "Week 4: AI Product Strategy, Governance & Capstone",
                },
                title: {
                    fa: "جلسه ۱۳: طراحی فیچرهای هوشمند در محصول و سنجش ROI واقعی",
                    en: "Lesson 13: Designing AI Product Features & Measuring True ROI",
                },
                summary: {
                    fa: "هزینه توکن، تاخیر (Latency)، دقت مورد نیاز و تصمیم‌گیری بین قوانین ساده vs مدل زبانی.",
                    en: "Token economics, latency budgets, accuracy thresholds, and deciding between heuristics vs. LLMs.",
                },
                type: "hybrid",
                durationMinutes: 34,
                storage: "arvan",
                videoKey: "courses/ai-for-pms/lesson-13.mp4",
                textContent: {
                    fa: `### هر مسئله‌ای را با LLM حل نکنید!
قبل از افزودن فیچر AI به محصولتان این معادله را بررسی کنید:
- آیا یک **قانون قطعی (Heuristic / Regex)** ۹۰٪ کار را با هزینه صفر و تاخیر ۵ میلی‌ثانیه حل می‌کند؟
- هزینه هر ۱۰۰۰ درخواست کاربر چقدر روی حاشیه سود (Unit Economics) تاثیر می‌گذارد؟
- اگر مدل ۱۰٪ خطا کند، هزینه اعتماد کاربر چقدر است؟`,
                    en: `### Don't Put an LLM Where a Rule Belongs
Evaluate unit economics before shipping AI features:
- Could simple deterministic logic solve 90% of the case at zero token cost?
- What is the per-user token cost at 10x scale?
- What happens to user trust when the model is wrong 10% of the time?`,
                },
                attachments: [],
                interactive: {
                    kind: "worksheet",
                    title: {
                        fa: "بوم ارزیابی توجیه فیچر هوشمند (AI Feature Canvas)",
                        en: "AI Feature Viability & ROI Canvas",
                    },
                    description: {
                        fa: "برای یک فیچر هوشمندی که قصد اضافه‌کردنش به محصول خود را دارید، این ۳ فیلد را تکمیل کنید.",
                        en: "Evaluate one AI capability you plan to ship in your product.",
                    },
                    fields: [
                        {
                            id: "value",
                            label: { fa: "چه کاری از کاربر حذف یا ۱۰ برابر سریع‌تر می‌شود؟", en: "Core User Value / 10x Speedup" },
                            placeholder: { fa: "مثلاً خلاصه‌سازی خودکار پرونده بیمار پیش از ویزیت در ۵ ثانیه", en: "e.g., Summarize patient intake notes in 5 seconds before consultation" },
                        },
                        {
                            id: "cost_latency",
                            label: { fa: "سقف مجاز تاخیر و هزینه به ازای هر کاربر ماهانه", en: "Latency & Monthly Cost Ceiling per User" },
                            placeholder: { fa: "مثلاً تاخیر زیر ۳ ثانیه و هزینه زیر ۱۵ سنت برای هر کاربر فعال", en: "e.g., < 3s latency and < $0.15 per active user/month" },
                        },
                        {
                            id: "eval",
                            label: { fa: "چگونه کیفیت خروجی مدل را قبل و بعد از لانچ می‌سنجید؟ (Eval)", en: "How Will You Evaluate Accuracy (Evals)?" },
                            placeholder: { fa: "مثلاً تست ۳۰ کیس طلایی توسط متخصص + دکمه فیدبک مثبت/منفی کاربر", en: "e.g., 30-case golden test set reviewed by SMEs + inline thumbs feedback" },
                            rows: 3,
                        },
                    ],
                },
            },
            {
                id: "lesson-14",
                number: 14,
                module: {
                    fa: "هفته چهارم: استراتژی، اخلاق، حکمرانی داده و پروژه نهایی",
                    en: "Week 4: AI Product Strategy, Governance & Capstone",
                },
                title: {
                    fa: "جلسه ۱۴: حریم خصوصی، امنیت پرامپت، Hallucination و حکمرانی داده",
                    en: "Lesson 14: Data Privacy, Prompt Security, Hallucinations & Governance",
                },
                summary: {
                    fa: "حفاظت از داده‌های حساس، جلوگیری از Prompt Injection و تعریف گاردریل‌های محصولی.",
                    en: "Protecting PII, mitigating prompt injection, and building product-level guardrails.",
                },
                type: "hybrid",
                durationMinutes: 30,
                storage: "arvan",
                videoKey: "courses/ai-for-pms/lesson-14.mp4",
                textContent: {
                    fa: `### گاردریل‌های ضروری مدیر محصول در محصولات AI
1. **عدم ارسال داده هویتی (PII Redaction):** شماره ملی، موبایل و توکن‌ها قبل از ارسال ماسک شوند.
2. **استناد اجباری (Grounded Citations):** هرجا پاسخ به مستندات شرکت وابسته است، مدل فقط از روی کانتکست بازیابی‌شده (RAG) پاسخ دهد و منبع نشان دهد.
3. **لاگ و پایش خطا:** نرخ رد پیشنهادهای AI توسط کاربر مهم‌ترین سنجه کیفیت عملیاتی است.`,
                    en: `### Essential Product Guardrails
1. **PII Redaction:** Mask personal identifiers before calling external model APIs.
2. **Grounded Citations:** Require RAG answers to cite retrieved source chunks or admit "not found."
3. **Human Override Telemetry:** Track edit/reject rates as your primary live quality signal.`,
                },
                attachments: [],
                interactive: {
                    kind: "quiz",
                    title: {
                        fa: "سناریوی تصمیم‌گیری حکمرانی داده",
                        en: "Data Governance Decision Scenario",
                    },
                    description: {
                        fa: "در این سناریوی واقعی، بهترین تصمیم محصولی را انتخاب کنید.",
                        en: "Choose the safest, highest-trust product decision for this scenario.",
                    },
                    questions: [
                        {
                            id: "q-w4-1",
                            prompt: {
                                fa: "در دستیار پشتیبانی هوشمند محصول شما، مدل گاهی درباره قوانین بازگشت وجه جواب مطمئن اما اشتباه (Hallucination) می‌دهد. بهترین راه‌حل لایه محصول چیست؟",
                                en: "Your AI support assistant occasionally hallucinates confident but wrong refund policies. What is the best product-layer fix?",
                            },
                            options: [
                                {
                                    id: "a",
                                    text: {
                                        fa: "فقط در فوتر بنویسیم «هوش مصنوعی ممکن است اشتباه کند» و باقی را رها کنیم",
                                        en: "Add a small 'AI can make mistakes' disclaimer in the footer and keep everything else identical",
                                    },
                                },
                                {
                                    id: "b",
                                    text: {
                                        fa: "اتصال به RAG اسناد رسمی سیاست‌گذاری + الزام نمایش لینک قانون مرتبط + ارجاع به پشتیبان انسانی در موارد کم‌اطمینان",
                                        en: "Ground responses via RAG on official policy docs, require policy citations, and escalate low-confidence queries to humans",
                                    },
                                },
                                {
                                    id: "c",
                                    text: {
                                        fa: "افزایش Temperature مدل به ۱.۵ تا پاسخ‌ها خلاقانه‌تر شوند",
                                        en: "Increase model temperature to 1.5 for more creative answers",
                                    },
                                },
                            ],
                            correctOptionId: "b",
                            explanation: {
                                fa: "کاملاً درست است! در مسائل مالی و سیاست‌گذاری، ترکیب بازیابی اسناد رسمی (RAG)، نمایش استناد و مسیر ارجاع انسانی (Escalation) هم خطا را کم می‌کند و هم اعتماد را حفظ می‌کند.",
                                en: "Exactly right! Policy and financial answers need grounded retrieval (RAG), explicit citations, and a clean human-handoff path.",
                            },
                        },
                    ],
                },
            },
            {
                id: "lesson-15",
                number: 15,
                module: {
                    fa: "هفته چهارم: استراتژی، اخلاق، حکمرانی داده و پروژه نهایی",
                    en: "Week 4: AI Product Strategy, Governance & Capstone",
                },
                title: {
                    fa: "جلسه ۱۵: نقشه راه محصول در عصر ایجنت‌ها (AI Agents) و اتوماسیون چندمرحله‌ای",
                    en: "Lesson 15: Product Roadmaps for the AI Agent Era",
                },
                summary: {
                    fa: "تفاوت دستیار تک‌پاسخه با ایجنت‌های ابزار-محور (Tool-Using Agents) و مزیت رقابتی پایدار (Moat) در بازار AI.",
                    en: "Moving from single-turn assistants to tool-using workflows—and building defensible product moats.",
                },
                type: "hybrid",
                durationMinutes: 33,
                storage: "arvan",
                videoKey: "courses/ai-for-pms/lesson-15.mp4",
                textContent: {
                    fa: `### مزیت رقابتی پایدار در عصر هوش مصنوعی چیست؟
دسترسی به مدل‌های قدرتمند امروز برای همه رقبا یکسان است. مزیت رقابتی واقعی محصول شما در این ۳ چیز شکل می‌گیرد:
1. **جریان داده اختصاصی (Proprietary Feedback Loop):** داده‌ای که از کار واقعی کاربران در محصول شما جمع می‌شود.
2. **ادغام عمیق با جریان کار (Workflow Integration):** جایی که ایجنت شما مستقیم روی ابزار کار روزانه اقدام انجام می‌دهد.
3. **اعتماد و دقت تاییدشده (Domain Evals):** کیفیت تضمین‌شده در یک حوزه تخصصی.`,
                    en: `### Where Defensible Moats Live in the AI Era
Everyone has access to the same foundation models. Durable product moats come from:
1. **Proprietary Workflow Loops:** Real user outcome data nobody else sees.
2. **Deep Action Integration:** Agents executing verified steps inside daily workflows.
3. **Domain Evals & Trust:** Reliability tuned specifically to your vertical.`,
                },
                attachments: [],
            },
            {
                id: "lesson-16",
                number: 16,
                module: {
                    fa: "هفته چهارم: استراتژی، اخلاق، حکمرانی داده و پروژه نهایی",
                    en: "Week 4: AI Product Strategy, Governance & Capstone",
                },
                title: {
                    fa: "جلسه ۱۶: پروژه نهایی، چک‌لیست اجرا و آماده‌سازی ۳ جلسه منتورشیپ اختصاصی",
                    en: "Lesson 16: Final Capstone & Preparing Your 3 Private Mentorship Sessions",
                },
                summary: {
                    fa: "جمع‌بندی خروجی‌های ۱۶ جلسه و رزرو جلسات آنلاین ۱-به-۱ برای بررسی نقشه راه و چالش‌های محصول واقعی شما.",
                    en: "Packaging your course deliverables and booking your 1-on-1 mentorship calls via Zeeg.",
                },
                type: "hybrid",
                durationMinutes: 26,
                storage: "arvan",
                videoKey: "courses/ai-for-pms/lesson-16.mp4",
                textContent: {
                    fa: `### تبریک! شما به پایان ۱۶ جلسه دوره رسیدید 🎉

برای گرفتن حداکثر بازدهی از **۳ جلسه آنلاین اختصاصی (۳۰ دقیقه‌ای)**، موارد چک‌لیست زیر را آماده کنید و سپس از دکمهٔ «رزرو جلسه ۱-به-۱» در سایدبار (Zeeg) اولین زمان خودتان را انتخاب کنید.

> در ایمیل تایید رزرو، بنویسید که از دانشجویان دوره **هوش مصنوعی برای مدیران محصول** هستید و روی کدام خروجی (تحقیق بازار، PRD، فیچر هوشمند یا نقشه راه) می‌خواهید تمرکز کنیم.`,
                    en: `### Congratulations on Reaching Lesson 16! 🎉

To get the most out of your **3 private 30-minute mentorship sessions**, complete the capstone checklist below and book your slot via the **Book 1-on-1 Session (Zeeg)** button in the sidebar.`,
                },
                attachments: [],
                interactive: {
                    kind: "checklist",
                    title: {
                        fa: "چک‌لیست خروجی نهایی دوره برای جلسه منتورشیپ",
                        en: "Capstone Deliverable Checklist for 1-on-1 Review",
                    },
                    description: {
                        fa: "پس از تکمیل این ۴ مورد، آماده برگزاری جلسه اول منتورشیپ روی پروژه واقعی خود هستید.",
                        en: "Check off these 4 deliverables before booking your first 1-on-1 review call.",
                    },
                    items: [
                        {
                            id: "cap-1",
                            label: { fa: "سند تحلیل بازار و رقبا مبتنی بر شواهد واقعی", en: "Evidence-backed market & competitor brief" },
                        },
                        {
                            id: "cap-2",
                            label: { fa: "حداقل ۲ سنتز مصاحبه یا خوشه‌بندی فیدبک کاربران", en: "At least 2 synthesized interviews or VoC clusters" },
                        },
                        {
                            id: "cap-3",
                            label: { fa: "یک PRD کامل همراه با Edge Caseها و امتیازدهی RICE", en: "Complete PRD with edge cases & RICE prioritization" },
                        },
                        {
                            id: "cap-4",
                            label: { fa: "بوم ارزیابی ROI و ریسک‌های یک فیچر هوشمند", en: "AI Feature ROI & Governance canvas" },
                        },
                    ],
                },
            },
        ],
    },
};
export function getCourseDefinition(courseId) {
    const normalized = courseId.trim().toLowerCase();
    return COURSE_CATALOG[normalized];
}
export function getCourseLesson(courseId, lessonId) {
    const course = getCourseDefinition(courseId);
    if (!course)
        return undefined;
    return course.lessons.find((l) => l.id === lessonId.trim());
}
