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
            fa: "۴ هفته • ۱۶ جلسه ویدیویی HD، آزمایشگاه‌های تعاملی و ۳ جلسه منتورشیپ اختصاصی",
            en: "4 Weeks • 16 HD Video Lessons, Interactive Labs & 3 Private 1-on-1 Sessions",
        },
        description: {
            fa: "مسیر جامع و عملی برای مدیران محصول؛ از درک مدل‌های احتمالی، RAG و عامل‌های خودمختار تا پرامپت‌نویسی، تحقیقات کاربری، PRD، اولویت‌بندی ICE/RICE، تست درِ جعلی، معماری ایمن و هوش مصنوعی مسئولانه.",
            en: "A practical, end-to-end curriculum for AI Product Managers: from probabilistic models, RAG vs. agents, and prompt engineering to market research, PRDs, ICE/RICE prioritization, Fake Door tests, smart UI safety nets, and responsible AI.",
        },
        coverImage: "/images/10910771-c7b7-40fb-90fb-213709bde742.jpeg",
        zeegUrl: "https://calendar.app.google/qQxuGGbvHCY1DmpP8",
        loyaltyCouponHint: {
            fa: "برای دریافت کد تخفیف ۵۰٪ وفاداری روی دوره‌های بعدی، کافی است از طریق ایمیل پشتیبانی شماره پیگیری خود را ارسال کنید.",
            en: "Reply to support@theminiceo.ir with your order reference anytime to claim your 50% loyalty discount for future courses.",
        },
        lessons: [
            {
                id: "lesson-01",
                number: 1,
                module: {
                    fa: "هفته اول: مبانی مدیریت محصول در عصر هوش مصنوعی و مهندسی پرامپت",
                    en: "Week 1: AI Product Foundations & Prompt Engineering",
                },
                title: {
                    fa: "جلسه ۱: ابهام‌زدایی از هوش مصنوعی و مدل‌های احتمالی",
                    en: "Lesson 1: Demystifying AI & Probabilistic Product Thinking",
                },
                summary: {
                    fa: "درک ماهیت احتمالی مدل‌های زبانی در برابر نرم‌افزارهای قطعی و سه اقدام ضروری مدیران برای جلوگیری از خطا و توهم.",
                    en: "Why LLMs behave probabilistically rather than deterministically, and 3 essential manager safeguards against hallucinations.",
                },
                type: "hybrid",
                durationMinutes: 10,
                storage: "arvan",
                videoKey: "courses/ai-for-pms/lesson-01.mp4",
                textContent: {
                    fa: `### خلاصه کلیدی این جلسه

نرم‌افزارهای سنتی **قطعی (Deterministic)** هستند؛ یعنی با ورودی یکسان همیشه خروجی یکسان می‌دهند. اما مدل‌های زبانی و یادگیری ماشین **احتمالی (Probabilistic)** کار می‌کنند و خروجی را بر اساس توزیع احتمال تولید می‌کنند.

#### ۳ اقدام ضروری برای مدیران محصول
1. **عدم تکیه بر مدل‌های زبانی برای حقایق بدون تأیید مستقل:** آمار، قوانین و اطلاعات حساس همیشه باید منبع تاییدشده داشته باشند.
2. **پیاده‌سازی مکانیزم‌های دقیق بررسی صحت اطلاعات:** تعریف معیارهای ارزیابی (Verification / Eval) پیش از نمایش پاسخ به کاربر.
3. **ایجاد روش‌های ردیابی قوی برای حفظ زمینه کاربر در طولانی‌مدت:** مدیریت Context و حافظهٔ نشست‌ها تا مدل دچار انحراف نشود.`,
                    en: `### Key Takeaways

Traditional software is **deterministic**, whereas modern AI models are **probabilistic**—generating outputs over probability distributions rather than fixed rules.

#### 3 Essential Safeguards for Product Managers
1. **Never trust raw LLM output for unverified facts:** Always ground sensitive stats or policy statements against trusted sources.
2. **Build verification mechanisms:** Validate correctness before surfacing outputs to users.
3. **Design strong context tracking:** Preserve user state and long-term context across interactions.`,
                },
                attachments: [],
                interactive: {
                    kind: "checklist",
                    title: {
                        fa: "چک‌لیست عملی: آماده‌سازی میز کار و گاردریل‌های جلسه اول",
                        en: "Action Checklist: Set Up Your AI PM Safeguards",
                    },
                    description: {
                        fa: "پیش از جلسه دوم این ۴ گام را برای محصول واقعی خودتان انجام دهید و تیک بزنید (در پروفایل دوره ذخیره می‌شود).",
                        en: "Complete these 4 baseline steps for your real product before Lesson 2 (saved to your course profile).",
                    },
                    items: [
                        {
                            id: "ws-1",
                            label: {
                                fa: "انتخاب یک محصول واقعی به‌عنوان پروژهٔ تمرینی ۱۶ جلسه",
                                en: "Pick one real product or initiative as your 16-lesson capstone case",
                            },
                        },
                        {
                            id: "ws-2",
                            label: {
                                fa: "نوشتن خلاصهٔ ۱ صفحه‌ای «زمینه محصول» (پرسونا، ارزش پیشنهادی و رقبای اصلی)",
                                en: "Draft a 1-page Product Context brief (persona, value prop, key competitors)",
                            },
                        },
                        {
                            id: "ws-3",
                            label: {
                                fa: "مشخص کردن بخش‌هایی از محصول که خروجی قطعی (غیرقابل‌خطا) می‌خواهند vs بخش‌های احتمالی",
                                en: "Separate flows requiring 100% deterministic logic from areas suited for probabilistic AI",
                            },
                        },
                        {
                            id: "ws-4",
                            label: {
                                fa: "تعیین خط قرمز محرمانگی داده‌ها پیش از ارسال هر متن به مدل‌های ابری",
                                en: "Set data-privacy boundaries before pasting customer data into cloud LLMs",
                            },
                        },
                    ],
                },
            },
            {
                id: "lesson-02",
                number: 2,
                module: {
                    fa: "هفته اول: مبانی مدیریت محصول در عصر هوش مصنوعی و مهندسی پرامپت",
                    en: "Week 1: AI Product Foundations & Prompt Engineering",
                },
                title: {
                    fa: "جلسه ۲: مدیریت محصول در عصر هوش مصنوعی (از چت‌بات و RAG تا عامل‌های خودمختار)",
                    en: "Lesson 2: Product Management in the AI Era (RAG vs. Autonomous Agents)",
                },
                summary: {
                    fa: "سه‌گام عملیاتی ساخت محصول هوشمند و مقایسه دقیق «چت‌بات / RAG» در برابر «عامل خودمختار (Autonomous Agent)».",
                    en: "The 3-step AI operating model and a crisp trade-off comparison between Chatbots/RAG and Autonomous Agents.",
                },
                type: "hybrid",
                durationMinutes: 8,
                storage: "arvan",
                videoKey: "courses/ai-for-pms/lesson-02.mp4",
                textContent: {
                    fa: `### مدل سه‌گامی توسعه در عصر هوش مصنوعی
1. **گام ۱:** تعریف محصول و مشارکت مداوم ذی‌نفعان کسب‌وکار.
2. **گام ۲:** توسعه و ساخت مدل‌های هوش مصنوعی توسط تیم‌های خودمختار.
3. **گام ۳:** عملیات و استقرار مداوم (**CI/CD**) برای بهبود پیوستهٔ عملکرد.

#### مقایسه چت‌بات / RAG با عامل خودمختار (Agent)
| ویژگی | چت‌بات / RAG | عامل خودمختار (Autonomous Agent) |
|---|---|---|
| **عملکرد** | قطعی‌تر و متمرکز بر بازیابی | متغیر و پویا |
| **جریان کار** | پرسش و پاسخ (A → B) | چندمرحله‌ای و تصمیم‌گیر |
| **هزینه و نگهداری** | نگهداری کمتر و قابل پیش‌بینی | نیازمند سرمایه‌گذاری و پایش بیشتر |`,
                    en: `### 3-Step AI Product Operating Model
1. **Step 1:** Product definition with continuous business stakeholder collaboration.
2. **Step 2:** Model development & iteration by autonomous cross-functional teams.
3. **Step 3:** Continuous deployment (**CI/CD**) and live performance improvement.

#### Chatbot / RAG vs. Autonomous Agents
- **Chatbot / RAG:** More predictable, Q&A-driven (A → B), lower maintenance cost.
- **Autonomous Agent:** Dynamic behavior, multi-step planning/execution, higher engineering & eval investment.`,
                },
                attachments: [],
                interactive: {
                    kind: "quiz",
                    title: {
                        fa: "آزمون تصمیم‌گیری: RAG یا عامل خودمختار؟",
                        en: "Architecture Trade-Off Check: RAG vs. Agent",
                    },
                    description: {
                        fa: "بر اساس جدول مقایسه این جلسه، مناسب‌ترین معماری را انتخاب کنید.",
                        en: "Pick the most cost-effective and reliable architecture based on this lesson.",
                    },
                    questions: [
                        {
                            id: "q-l2-1",
                            prompt: {
                                fa: "می‌خواهید یک دستیار برای پاسخ‌گویی سریع کارمندان به مستندات منابع انسانی و آیین‌نامه‌های شرکت بسازید که کمترین هزینه نگهداری و خطای جریان کار را داشته باشد. کدام رویکرد بهتر است؟",
                                en: "You want an internal assistant answering employee HR policy questions with minimal maintenance overhead and predictable behavior. Which approach fits best?",
                            },
                            options: [
                                {
                                    id: "a",
                                    text: {
                                        fa: "عامل خودمختار چندمرحله‌ای با دسترسی تغییر مستقیم در سیستم حقوق و دستمزد",
                                        en: "A multi-step autonomous agent with write access to payroll systems",
                                    },
                                },
                                {
                                    id: "b",
                                    text: {
                                        fa: "معماری چت‌بات / RAG روی مستندات رسمی با جریان پرسش و پاسخ شفاف",
                                        en: "A Chatbot / RAG architecture grounded on official HR documents",
                                    },
                                },
                                {
                                    id: "c",
                                    text: {
                                        fa: "مدل بدون هیچ منبع بازیابی (Zero-Context Prompting)",
                                        en: "Un-grounded prompting with no retrieval source",
                                    },
                                },
                            ],
                            correctOptionId: "b",
                            explanation: {
                                fa: "دقیقاً! برای سناریوهای پرسش و پاسخ متکی به دانش سازمانی، RAG هم پایدارتر است و هم هزینه نگهداری بسیار کمتری نسبت به Agentهای چندمرحله‌ای دارد.",
                                en: "Exactly right! For grounded Q&A flows, RAG delivers higher predictability and far lower maintenance overhead than autonomous multi-step agents.",
                            },
                        },
                    ],
                },
            },
            {
                id: "lesson-03",
                number: 3,
                module: {
                    fa: "هفته اول: مبانی مدیریت محصول در عصر هوش مصنوعی و مهندسی پرامپت",
                    en: "Week 1: AI Product Foundations & Prompt Engineering",
                },
                title: {
                    fa: "جلسه ۳: چرخه توسعه محصول هوشمند و تعامل با تیم‌های تجاری",
                    en: "Lesson 3: The AI Product Lifecycle & Commercial Team Alignment",
                },
                summary: {
                    fa: "۵ مرحلهٔ کلیدی ساخت محصول AI از تطبیق درد کاربر با قابلیت مدل تا همکاری نزدیک با تیم‌های فروش و بازاریابی.",
                    en: "The 5-stage AI PM loop—matching user pain points with AI capabilities—plus aligning sales and marketing around real value.",
                },
                type: "hybrid",
                durationMinutes: 6,
                storage: "arvan",
                videoKey: "courses/ai-for-pms/lesson-03.mp4",
                textContent: {
                    fa: `### ۵ مرحلهٔ ساخت محصول مبتنی بر AI
1. **ایده‌پردازی:** تطبیق دقیق قابلیت واقعی AI با درد کاربر (User Pain Point ↔ AI Capability).
2. **فرصت‌سنجی:** بررسی تناسب ایده با نیاز بازار و ارزش اقتصادی.
3. **نمونه اولیه:** ساخت و توسعهٔ طرح اولیه محصول.
4. **تست و تحلیل:** دریافت بازخورد واقعی برای اعتبارسنجی.
5. **عرضه نهایی:** آماده‌سازی محصول برای دسترسی و استفادهٔ پایدار کاربر.

#### تعامل مدیر محصول با تیم‌های تجاری (فروش و مارکتینگ)
- آموزش قابلیت‌ها و **محدودیت‌های واقعی AI** به تیم فروش (تا قول‌های غیرواقعی داده نشود).
- هم‌سوسازی بازاریابی برای نمایش ارزش واقعی به‌جای هایپ تبلیغاتی.
- جمع‌آوری درخواست‌های مشتریان از خط مقدم فروش برای ارتقای پلتفرم AI.`,
                    en: `### 5-Stage AI Product Cycle
1. **Ideation:** Map User Pain Point ↔ AI Capability.
2. **Opportunity Assessment:** Validate market fit and economic viability.
3. **Prototyping:** Build an initial testable version.
4. **Test & Analyze:** Gather real feedback to validate assumptions.
5. **Launch:** Harden and roll out to end users.

#### Aligning Commercial Teams
- Educate Sales on both AI capabilities and concrete limits.
- Align Marketing around real user value rather than AI hype.
- Channel frontline customer requests back into platform improvements.`,
                },
                attachments: [],
                interactive: {
                    kind: "worksheet",
                    title: {
                        fa: "کاربرگ تطبیق درد کاربر با قابلیت AI و پیام تیم فروش",
                        en: "Pain-to-AI Capability & Sales Alignment Canvas",
                    },
                    description: {
                        fa: "این ۳ خانه را برای محصول خود پر و ذخیره کنید تا مرز ارزش و محدودیت AI برای تیم تجاری شفاف شود.",
                        en: "Define the pain point, AI capability, and realistic boundary for your commercial team.",
                    },
                    fields: [
                        {
                            id: "pain",
                            label: { fa: "درد مشخص کاربر (User Pain Point)", en: "Specific User Pain Point" },
                            placeholder: { fa: "مثلاً کارشناسان فروش روزی ۹۰ دقیقه صرف خلاصه کردن تماس‌های مشتری در CRM می‌کنند", en: "e.g., Sales reps spend 90 min/day summarizing call notes into CRM" },
                        },
                        {
                            id: "capability",
                            label: { fa: "قابلیت متناظر AI", en: "Matching AI Capability" },
                            placeholder: { fa: "مثلاً تبدیل صوت تماس به خلاصه ساختاریافته + استخراج تسک پیگیری برای تایید کارشناس", en: "e.g., Call transcription + structured CRM summary for 1-click rep approval" },
                        },
                        {
                            id: "limit",
                            label: { fa: "محدودیتی که تیم فروش/مارکتینگ نباید قول اشتباه بدهد", en: "Boundary Sales/Marketing Must Not Overpromise" },
                            placeholder: { fa: "مثلاً سیستم جایگزین تایید نهایی کارشناس در مبالغ قرارداد نمی‌شود", en: "e.g., AI drafts notes but reps must verify pricing/contract numbers before saving" },
                            rows: 3,
                        },
                    ],
                },
            },
            {
                id: "lesson-04",
                number: 4,
                module: {
                    fa: "هفته اول: مبانی مدیریت محصول در عصر هوش مصنوعی و مهندسی پرامپت",
                    en: "Week 1: AI Product Foundations & Prompt Engineering",
                },
                title: {
                    fa: "جلسه ۴: راهنمای عملی پرامپت‌نویسی برای مدیران محصول",
                    en: "Lesson 4: Practical Prompt Engineering Guide for Product Managers",
                },
                summary: {
                    fa: "تبدیل پرامپت‌های ضعیف و مبهم به دستورهای دقیق، استفاده از تفکر زنجیره‌ای (Chain-of-Thought) و بررسی الگوهای موفق محصولی.",
                    en: "Upgrading weak prompts with tight constraints, using Chain-of-Thought reasoning, and analyzing real AI product patterns (Gmail, Netflix, Grammarly).",
                },
                type: "hybrid",
                durationMinutes: 8,
                storage: "arvan",
                videoKey: "courses/ai-for-pms/lesson-04.mp4",
                textContent: {
                    fa: `### تفاوت پرامپت ضعیف و پرامپت مهندسی‌شده
- ❌ **پرامپت ضعیف:** «چیزی درباره بازاریابی بنویس.» (بدون مخاطب، طول، زاویه دید و فرمت)
- ✅ **پرامپت بهتر:** «یک مقدمه ۲۰۰ کلمه‌ای درباره مزایای اتوماسیون بازاریابی AI برای مدیران فروشگاه‌های آنلاین بنویس.»

#### مکانیزم تفکر زنجیره‌ای (Chain-of-Thought)
در مسائل تحلیلی و مقایسه‌ای (مانند معمای کلاسیک «وزن یک پوند سرب بیشتر است یا یک کیلوگرم پر؟»)، اگر از مدل بخواهید **گام‌به‌گام استدلال و تبدیل واحد کند**، احتمال خطا به‌شدت کاهش می‌یابد.

#### الگوهای واقعی محصول AI
- **Gmail (Smart Compose):** تولید متن کوتاه هنگام تایپ برای پیشنهاد پاسخ سریع.
- **Netflix:** سیستم توصیه‌گر شخصی‌سازی‌شده برای کشف محتوای هم‌سلیقه.
- **Grammarly:** تشخیص خطا و بهبود نگارش در لحظه.`,
                    en: `### Weak vs. Engineered Prompts
- ❌ **Weak:** "Write something about marketing."
- ✅ **Better:** "Write a 200-word introduction on AI marketing automation benefits tailored for e-commerce founders."

#### Chain-of-Thought Reasoning
For analytical or multi-step comparisons, explicitly prompting step-by-step reasoning prevents hasty intuitive mistakes.

#### Real Product Benchmarks
- **Gmail Smart Compose** (inline text generation), **Netflix** (recommendations), **Grammarly** (real-time error detection).`,
                },
                attachments: [],
                interactive: {
                    kind: "prompt-lab",
                    title: {
                        fa: "آزمایشگاه تعاملی: سازنده پرامپت ساختاریافته و زنجیره‌ای (CoT)",
                        en: "Interactive Lab: Constrained & Chain-of-Thought Prompt Builder",
                    },
                    description: {
                        fa: "مشخصات محصول و سوال تحلیلی خود را وارد کنید تا پرامپت دقیق همراه با قید استدلال گام‌به‌گام ساخته و ذخیره شود.",
                        en: "Fill in your context and analytical task to generate a copy-ready constrained CoT prompt.",
                    },
                    fields: [
                        {
                            id: "product",
                            label: { fa: "معرفی محصول و مخاطب هدف", en: "Product & Target Audience" },
                            placeholder: {
                                fa: "مثلاً اپلیکیشن مدیریت مالی شخصی برای فریلنسرها با ۵۰۰۰ کاربر فعال",
                                en: "e.g., Personal finance app for freelancers with 5,000 MAU",
                            },
                        },
                        {
                            id: "constraints",
                            label: { fa: "محدودیت و فرمت خروجی (طول، لحن، جدول)", en: "Constraints & Output Format" },
                            placeholder: {
                                fa: "حداکثر ۳۰۰ کلمه، لحن تحلیلی، در قالب جدول با ستون‌های فرضیه / ریسک / تست ۵ روزه",
                                en: "Max 300 words, analytical tone, table with Hypothesis / Risk / 5-day Test",
                            },
                        },
                        {
                            id: "goal",
                            label: { fa: "مسئله‌ای که مدل باید گام‌به‌گام تحلیل کند", en: "Problem for Step-by-Step Reasoning" },
                            placeholder: {
                                fa: "چرا ۶۰٪ کاربران هفته اول پس از اتصال حساب، بودجه ماهانه نمی‌سازند؟",
                                en: "Why do 60% of Week-1 signups drop off before creating their first budget?",
                            },
                            multiline: true,
                        },
                    ],
                    template: {
                        fa: `به عنوان مدیر محصول ارشد، برای محصول زیر تحلیل ارائه بده:
- محصول و مخاطب: {{product}}
- مسئله مورد بررسی: {{goal}}

پیش از نتیجه‌گیری، با تفکر زنجیره‌ای (گام‌به‌گام) فرضیه‌های مختلف را بررسی کن و دلیل رد یا اولویت هرکدام را توضیح بده.

محدودیت‌های خروجی:
{{constraints}}

در انتها، ۳ سوالی که هنوز برای تصمیم قطعی به داده‌شان نیاز داریم را لیست کن.`,
                        en: `Act as a Principal Product Manager. Analyze:
- Product & Audience: {{product}}
- Problem: {{goal}}

Think step-by-step before concluding, comparing alternative causes explicitly.

Output constraints:
{{constraints}}

End with 3 missing data points we must verify before acting.`,
                    },
                },
            },
            {
                id: "lesson-05",
                number: 5,
                module: {
                    fa: "هفته دوم: بازار، تحقیقات کاربری و پیش‌بینی رفتار مشتری",
                    en: "Week 2: Market Intelligence, User Research & Predictive ML",
                },
                title: {
                    fa: "جلسه ۵: تحلیل بازار و پایش رقبا با هوش مصنوعی (و پرامپت‌نویسی خصمانه)",
                    en: "Lesson 5: AI Market Intelligence & Adversarial Prompting",
                },
                summary: {
                    fa: "منابع پایش خودکار رقبا، تحلیل سناریوهای واکنش بازار و تکنیک «پرامپت‌نویسی خصمانه» برای کشف خطاهای ظریف.",
                    en: "Monitoring market signals with AI, simulating competitive pricing shifts, and using Adversarial Prompting to expose model blind spots.",
                },
                type: "hybrid",
                durationMinutes: 7,
                storage: "arvan",
                videoKey: "courses/ai-for-pms/lesson-05.mp4",
                textContent: {
                    fa: `### ۴ منبع اصلی پایش بازار با هوش مصنوعی
- **بیانیه‌های مطبوعاتی (Press Releases)** و تغییرات رسمی محصول
- **سایت‌های نقد و بررسی** کاربران واقعی رقبا
- **منشن‌های شبکه‌های اجتماعی** و گفتگوهای جامعهٔ هدف
- **مقالات خبری و گزارش‌های صنعت**

#### تحلیل سناریو و پرامپت‌نویسی خصمانه (Adversarial Prompting)
به جای پرسیدن سوالات تک‌جوابی، سناریوهای «چه می‌شود اگر...» بسازید (مثلاً: *اگر قیمت رقیب اصلی افزایش یابد، چه بخشی از مشتریان به سمت جایگزین می‌روند؟*) و با **پرامپت‌نویسی خصمانه** — یعنی تغذیهٔ عمدی اطلاعات متناقض به مدل — مقاومت استدلال و خطاهای ظریف تحلیل را کشف کنید.`,
                    en: `### 4 AI Market-Monitoring Feeds
- Press releases, customer review sites, social mentions, and industry news.

#### Scenario Simulation & Adversarial Prompting
Run competitive "what-if" scenarios (pricing shifts, feature launches) and apply **Adversarial Prompting**—feeding deliberately conflicting evidence to test robustness and uncover hidden edge cases.`,
                },
                attachments: [],
                interactive: {
                    kind: "prompt-lab",
                    title: {
                        fa: "آزمایشگاه تحلیل بازار و پرامپت خصمانه (Adversarial)",
                        en: "Competitive & Adversarial Prompting Lab",
                    },
                    description: {
                        fa: "دادهٔ دو رقیب یا فرضیهٔ متناقض را وارد کنید تا مدل نقاط ضعف تحلیل بازار شما را به چالش بکشد.",
                        en: "Stress-test your competitive thesis by feeding counter-evidence into an adversarial prompt.",
                    },
                    fields: [
                        {
                            id: "competitor",
                            label: { fa: "نام رقیب و حرکت اخیر یا تغییر قیمت", en: "Competitor & Strategic Move" },
                            placeholder: { fa: "مثلاً رقیب X پلن پایه را ۳۰٪ گران کرده اما فیچر گزارش‌گیری پیشرفته اضافه کرده است", en: "e.g., Competitor X raised base tier prices 30% while bundling advanced analytics" },
                        },
                        {
                            id: "evidence",
                            label: { fa: "شواهد یا نظرات متناقض کاربران", en: "Conflicting Market Signals / Reviews" },
                            placeholder: { fa: "از طرفی برخی کاربران در توییتر از قیمت شاکی‌اند، اما نرخ ریزش سازمانی آن‌ها پایین مانده است", en: "Social users complain about pricing, yet enterprise churn stayed flat" },
                            multiline: true,
                        },
                    ],
                    template: {
                        fa: `با رویکرد «پرامپت‌نویسی خصمانه (Adversarial Review)»، سناریوی رقابتی زیر را تحلیل کن:

- حرکت رقیب: {{competitor}}
- شواهد متناقض بازار: {{evidence}}

وظیفه تو:
1. استدلال کن چرا این حرکت ممکن است به نفع ما باشد (فرصت جذب کاربران ناراضی).
2. برعکس، به عنوان منتقد سخت‌گیر توضیح بده چرا ممکن است تحلیل خوش‌بینانه ما غلط باشد و رقیب برنده شود.
3. بر اساس این دو نگاه متضاد، ۳ دادهٔ عینی معرفی کن که باید همین هفته از بازار جمع کنیم تا واقعیت مشخص شود.`,
                        en: `Run an Adversarial Market Review on this competitive scenario:

- Competitor Move: {{competitor}}
- Conflicting Signals: {{evidence}}

1. Argue the bull case for why this opens an opportunity for us.
2. Argue the strict counter-case for why our optimistic thesis could be wrong.
3. Identify 3 concrete market signals we must measure this week to resolve the contradiction.`,
                    },
                },
            },
            {
                id: "lesson-06",
                number: 6,
                module: {
                    fa: "هفته دوم: بازار، تحقیقات کاربری و پیش‌بینی رفتار مشتری",
                    en: "Week 2: Market Intelligence, User Research & Predictive ML",
                },
                title: {
                    fa: "جلسه ۶: تحقیقات کاربری با هوش مصنوعی و سنتز داده‌های کیفی",
                    en: "Lesson 6: AI-Powered User Research & Qualitative Synthesis",
                },
                summary: {
                    fa: "حل مشکل سرعت و مقیاس در تحقیقات کیفی مشتری با AI، بدون جایگزین کردن مصاحبهٔ مستقیم با کاربران واقعی.",
                    en: "Accelerating qualitative synthesis with AI while keeping real human user interviews at the core of discovery.",
                },
                type: "hybrid",
                durationMinutes: 6,
                storage: "arvan",
                videoKey: "courses/ai-for-pms/lesson-06.mp4",
                textContent: {
                    fa: `### چرا مدیران محصول در تحقیقات سریع مشتری گیر می‌کنند؟
جمع‌آوری نقطه‌داده‌های کیفی (یادداشت‌های مصاحبه، بازخوردها، تست‌های کاربری) زمان‌بر است و معمولاً به خاطر فشار اسپرینت‌ها نصفه‌کاره می‌ماند.

#### قانون طلایی این جلسه
- هوش مصنوعی برای **خوشه‌بندی سریع، کشف الگوها و استخراج نقل‌قول‌های پرتکرار** فوق‌العاده است.
- اما هوش مصنوعی **هرگز جایگزین «مصاحبه با کاربران واقعی» نمی‌شود**؛ داده‌های مصنوعی (Synthetic Users) فقط مکمل آماده شدن راهنمای مصاحبه هستند، نه جایگزین حقیقت رفتار مشتری.`,
                    en: `### Breaking the Qualitative Research Bottleneck
PMs often skip synthesis under sprint pressure. AI turns raw qualitative notes into structured themes in minutes—yet it must **complement, never replace, interviews with real users**.`,
                },
                attachments: [],
                interactive: {
                    kind: "prompt-lab",
                    title: {
                        fa: "آزمایشگاه سنتز یادداشت‌های مصاحبه واقعی",
                        en: "Real User Interview Synthesis Lab",
                    },
                    description: {
                        fa: "یادداشت خام یک یا چند مصاحبهٔ واقعی (بدون اطلاعات هویتی) را وارد کنید تا شواهد رفتاری و موانع استخراج شوند.",
                        en: "Paste anonymized interview notes to extract behaviors, workarounds, and verbatim quotes.",
                    },
                    fields: [
                        {
                            id: "segment",
                            label: { fa: "گروه کاربر مصاحبه‌شده", en: "User Segment" },
                            placeholder: { fa: "مثلاً مدیران منابع انسانی شرکت‌های ۲۰ تا ۵۰ نفره", en: "e.g., HR leads at 20-50 person companies" },
                        },
                        {
                            id: "notes",
                            label: { fa: "خلاصه یا متن خام مصاحبه", en: "Anonymized Transcript / Notes" },
                            placeholder: { fa: "گفت هر ماه موقع محاسبه اضافه‌کاری، ۲ روز کامل اکسل‌ها را دستی تطبیق می‌دهد چون از خطای فرمول سیستم قبلی می‌ترسد...", en: "Spends 2 days every month manually auditing overtime spreadsheets due to distrust of prior software..." },
                            multiline: true,
                        },
                    ],
                    template: {
                        fa: `به عنوان پژوهشگر UX، متن مصاحبه با «{{segment}}» را فقط بر اساس شواهد زیر تحلیل کن و هیچ حدس غیرمستندی اضافه نکن:

"""
{{notes}}
"""

خروجی را در ۴ بخش دقیق بده:
1. رفتار واقعی گذشته (نه قول آینده)
2. راه‌حل دستی فعلی (Workaround) و هزینهٔ زمان/پول آن
3. ترس یا مانع تغییر به ابزار جدید
4. سوالی که اگر دوباره با این کاربر صحبت کنیم حتماً باید بپرسیم.`,
                        en: `As a UX researcher, synthesize this interview with "{{segment}}" strictly from the text below (no invented claims):

"""
{{notes}}
"""

Return:
1. Observed past behavior
2. Current manual workaround & time/cost
3. Switching anxiety or trust blocker
4. Follow-up question to probe in the next real user call.`,
                    },
                },
            },
            {
                id: "lesson-07",
                number: 7,
                module: {
                    fa: "هفته دوم: بازار، تحقیقات کاربری و پیش‌بینی رفتار مشتری",
                    en: "Week 2: Market Intelligence, User Research & Predictive ML",
                },
                title: {
                    fa: "جلسه ۷: پیش‌بینی رفتار مشتری و ریزش کاربران با یادگیری ماشین (ML)",
                    en: "Lesson 7: Predicting Customer Behavior & Churn with Machine Learning",
                },
                summary: {
                    fa: "خروج از بن‌بست مدیریت واکنشی، مطالعهٔ موردی IMVU در پیش‌بینی لحظه‌ای ریزش و هم‌راستایی تیم‌های فروش و مهندسی با نقشه راه داده-محور.",
                    en: "Escaping reactive management, the IMVU live-data churn prediction case study, and aligning Sales, Engineering, and Marketing around predictive insights.",
                },
                type: "hybrid",
                durationMinutes: 7,
                storage: "arvan",
                videoKey: "courses/ai-for-pms/lesson-07.mp4",
                textContent: {
                    fa: `### خروج از «بن‌بست مدیریت واکنشی»
صبر کردن تا وقتی کاربر اشتراکش را لغو کند یعنی **خیلی دیر شده است**. با استفاده از مدل‌های یادگیری ماشین روی داده‌های زندهٔ رفتار کاربر (مانند مطالعهٔ موردی شبکهٔ **IMVU**)، می‌توان سیگنال‌های اولیهٔ ریزش را قبل از خروج کامل شناسایی کرد.

#### اشتراک‌گذاری نقشه راه با ذی‌نفعان داخلی
نتایج پیش‌بینی ML زمانی ارزش تجاری می‌سازند که مدیر محصول آن را به زبان قابل اقدام با **فروش (Sales)**، **مهندسی (Engineering)** و **بازاریابی (Marketing)** به اشتراک بگذارد.`,
                    en: `### Escaping Reactive Management
Waiting until a user cancels is too late. As illustrated by **IMVU's live ML churn prediction**, behavioral signals can trigger proactive retention before churn occurs—provided PMs align Sales, Engineering, and Marketing on the action plan.`,
                },
                attachments: [],
                interactive: {
                    kind: "worksheet",
                    title: {
                        fa: "کاربرگ پیش‌بینی پیش‌دستانهٔ ریزش (Proactive Churn Canvas)",
                        en: "Proactive Churn Prediction & Alignment Worksheet",
                    },
                    description: {
                        fa: "سیگنال زودهنگام ریزش و اقدام مشترک تیم‌ها را برای محصول خود تعریف و ذخیره کنید.",
                        en: "Map early churn signals and cross-functional interventions for your product.",
                    },
                    fields: [
                        {
                            id: "early_signal",
                            label: { fa: "سیگنال پیش‌نگر ریزش (قبل از لغو اشتراک)", en: "Leading Churn Signal (before cancellation)" },
                            placeholder: { fa: "مثلاً افت ۵۰٪ ساخت پروژه در هفته دوم یا عدم دعوت هم‌تیمی در ۷ روز اول", en: "e.g., 50% drop in project creation in Week 2 or zero teammate invites in 7 days" },
                        },
                        {
                            id: "intervention",
                            label: { fa: "اقدام پیش‌دستانه محصول/مارکتینگ هنگام مشاهده این سیگنال", en: "Proactive Product / Marketing Intervention" },
                            placeholder: { fa: "مثلاً نمایش راهنمای آماده در محصول + ایمیل/پیام شخصی تیم موفقیت مشتری", en: "e.g., Trigger in-app quick-start template + proactive Customer Success check-in" },
                        },
                        {
                            id: "stakeholders",
                            label: { fa: "نقش مهندسی، فروش و بازاریابی در این جریان", en: "How Engineering, Sales & Marketing Align" },
                            placeholder: { fa: "مهندسی ایونت‌ها را می‌سازد، مارکتینگ ایمیل رفتاری می‌فرستد و فروش اکانت‌های سازمانی را پیگیری می‌کند", en: "Engineering emits behavioral events, Marketing triggers lifecycle nudges, Sales contacts enterprise accounts" },
                            rows: 3,
                        },
                    ],
                },
            },
            {
                id: "lesson-08",
                number: 8,
                module: {
                    fa: "هفته دوم: بازار، تحقیقات کاربری و پیش‌بینی رفتار مشتری",
                    en: "Week 2: Market Intelligence, User Research & Predictive ML",
                },
                title: {
                    fa: "جلسه ۸: قیف فرصت‌های هوش مصنوعی و استراتژی توقف پروژه‌های ناموفق",
                    en: "Lesson 8: The AI Opportunity Funnel & Portfolio Stop-Loss Strategy",
                },
                summary: {
                    fa: "حرکت فراتر از بهینه‌سازی‌های جزئی، رهایی از تعهدات بوروکراتیک، تخصیص نخبگان به نوآوری و هنر متوقف کردن پروژه‌های بی‌بازده.",
                    en: "Moving beyond local optimization, freeing resources from legacy commitments, and rewarding fast stops on failing AI bets.",
                },
                type: "hybrid",
                durationMinutes: 10,
                storage: "arvan",
                videoKey: "courses/ai-for-pms/lesson-08.mp4",
                textContent: {
                    fa: `### فراتر از بهینه‌سازی جزئی
مقاومت در برابر وضع موجود نیازمند یک **قیف فرصت ساختاریافته** است. سه اهرم برای اینکه ابتکارهای واقعی AI زیر کارهای روزمره له نشوند:
1. **حذف تعهدات (Kill Legacy Commitments):** رهایی تیم از بوروکراسی و پروژه‌های کم‌ارزش سنتی.
2. **تخصیص نخبگان:** قرار دادن بهترین استعدادها روی فرصت‌های نوآورانه به‌جای نگهداری صرف.
3. **تامین منابع صبورانه:** بودجهٔ کافی برای کشف بدون فشار بازگشت سرمایهٔ فوری (ROI روز اول).

> **استراتژی اقتصادی برتر:** پاداش دادن به **توقف به موقع پروژه‌های ناامیدکننده** بسیار سودآورتر از ادامهٔ مصنوعی پروژه‌های شکست‌خورده است.`,
                    en: `### Beyond Incremental Optimization
Build an AI opportunity funnel using 3 levers:
1. **Eliminate legacy commitments** that trap teams in bureaucracy.
2. **Assign top talent** to breakthrough discovery.
3. **Ring-fence exploration budget** without premature short-term ROI pressure.

> **Superior Economic Strategy:** Reward teams for shutting down unpromising AI experiments early.`,
                },
                attachments: [],
                interactive: {
                    kind: "checklist",
                    title: {
                        fa: "چک‌لیست بازبینی قیف فرصت‌های هوش مصنوعی سازمان",
                        en: "AI Opportunity Funnel Audit Checklist",
                    },
                    description: {
                        fa: "این ۴ معیار را روی ایده‌ها و پروژه‌های فعلی تیم خود بررسی کنید.",
                        en: "Audit your current AI backlog against these 4 portfolio discipline gates.",
                    },
                    items: [
                        {
                            id: "opp-1",
                            label: { fa: "حداقل یک کار کم‌بازده یا تعهد قدیمی برای آزادسازی زمان تیم متوقف شده است", en: "At least one low-value legacy task/commitment was retired to free capacity" },
                        },
                        {
                            id: "opp-2",
                            label: { fa: "برای پروژهٔ جدید AI معیار «توقف زودهنگام (Kill Criteria)» قبل از شروع نوشته شده است", en: "Clear early Kill Criteria are defined before scaling the experiment" },
                        },
                        {
                            id: "opp-3",
                            label: { fa: "بین «بهینه‌سازی وضع موجود» و «ایجاد ارزش جدید با AI» تفکیک شفاف وجود دارد", en: "Distinction made between incremental optimization and net-new AI value" },
                        },
                        {
                            id: "opp-4",
                            label: { fa: "تیم کشف بدون فشار فروش فوری در هفته اول، فضای تست فرضیه دارد", en: "Discovery team has protected runway to test hypotheses cleanly" },
                        },
                    ],
                },
            },
            {
                id: "lesson-09",
                number: 9,
                module: {
                    fa: "هفته سوم: مستندسازی، اولویت‌بندی و کاهش ریسک",
                    en: "Week 3: Feature Specs, PRD Masterclass, Prioritization & De-Risking",
                },
                title: {
                    fa: "جلسه ۹: سفر یک ویژگی محصول؛ از چشم‌انداز تا معیارهای پذیرش",
                    en: "Lesson 9: The Journey of a Product Feature & Acceptance Criteria",
                },
                summary: {
                    fa: "چگونه یک ایده از قیف چشم‌انداز عبور می‌کند، به معیارهای پذیرش قابل آزمایش (Accept/Reject) تبدیل می‌شود و وارد چرخهٔ رشد می‌گردد.",
                    en: "Moving a feature from high-level vision through measurable pass/fail Acceptance Criteria into post-launch iteration.",
                },
                type: "hybrid",
                durationMinutes: 7,
                storage: "arvan",
                videoKey: "courses/ai-for-pms/lesson-09.mp4",
                textContent: {
                    fa: `### معیارهای پذیرش (Acceptance Criteria) چه ویژگی‌ای دارند؟
معیارهای پذیرش یعنی **حداقل الزامات قابل اندازه‌گیری و آزمایش** که به صورت شفاف به شکل **قبول یا رد (Pass / Fail)** بیان می‌شوند.

#### چرخه کامل سفر ویژگی
1. **چشم‌انداز و فیلتر اولیه:** آیا ایده واقعاً به هدف محصول می‌خورد؟
2. **طراحی جریان و رفع ابهام:** مشخص کردن رفتار دقیق در حالت عادی و خطا.
3. **نوشتن معیار پذیرش قابل تست:** شرط‌هایی که تیم فنی و QA بدون حدس و گمان تست کنند.
4. **رشد و یادگیری پس از عرضه:** رصد رفتار واقعی و بهبود مستمر.`,
                    en: `### Writing Testable Acceptance Criteria
Acceptance criteria define the **minimum measurable, verifiable requirements** expressed strictly as **Pass / Fail** conditions—turning vague vision into clean execution and continuous post-launch learning.`,
                },
                attachments: [],
                interactive: {
                    kind: "worksheet",
                    title: {
                        fa: "کاربرگ تعریف سفر ویژگی و معیارهای پذیرش (Pass/Fail)",
                        en: "Feature Journey & Testable Acceptance Criteria Builder",
                    },
                    description: {
                        fa: "یک ویژگی جدید را با معیارهای پذیرش عینی (قابل قبول/رد) مستند و ذخیره کنید.",
                        en: "Draft measurable Pass/Fail acceptance criteria for one upcoming feature.",
                    },
                    fields: [
                        {
                            id: "feature_goal",
                            label: { fa: "نام ویژگی و نتیجهٔ مورد انتظار برای کاربر", en: "Feature Name & Expected User Outcome" },
                            placeholder: { fa: "مثلاً خلاصه‌سازی هوشمند کامنت‌های محصول برای تصمیم‌گیری سریع‌تر خریدار", en: "e.g., AI review summary helping shoppers decide faster" },
                        },
                        {
                            id: "ac_pass",
                            label: { fa: "۲ شرط پذیرش قابل تست (Given / When / Then)", en: "2 Testable Acceptance Criteria (Pass/Fail)" },
                            placeholder: { fa: "۱) اگر محصول بالای ۱۰ نظر دارد، خلاصه زیر ۲ ثانیه نمایش داده شود. ۲) اگر خطای API رخ داد، صفحه نظرات عادی بدون اخلال باز بماند.", en: "1) Given >=10 reviews, summary renders in <2s. 2) On AI failure, standard reviews remain accessible with zero error block." },
                            rows: 3,
                        },
                        {
                            id: "growth_loop",
                            label: { fa: "سنجهٔ رصد پس از عرضه", en: "Post-Launch Learning Metric" },
                            placeholder: { fa: "مثلاً مقایسهٔ نرخ افزودن به سبد بین صفحاتی که خلاصه دیده‌اند با گروه کنترل", en: "e.g., Add-to-cart conversion lift vs. control group" },
                        },
                    ],
                },
            },
            {
                id: "lesson-10",
                number: 10,
                module: {
                    fa: "هفته سوم: مستندسازی، اولویت‌بندی و کاهش ریسک",
                    en: "Week 3: Feature Specs, PRD Masterclass, Prioritization & De-Risking",
                },
                title: {
                    fa: "جلسه ۱۰: مسترکلاس PRD هوش مصنوعی و معیارهای نیابتی (Proxy Metrics)",
                    en: "Lesson 10: AI PRD Masterclass & Proxy Evaluation Metrics",
                },
                summary: {
                    fa: "نقش PRD در هم‌راستایی ذی‌نفعان، تعریف معیارهای نیابتی AI (دقت، صحت، بازیابی) و تقسیم کار هوشمند بین مدل زبانی و مدیر محصول.",
                    en: "Aligning stakeholders via PRDs, defining AI proxy metrics (Accuracy, Precision, Recall), and splitting drafting vs. critical judgment between AI and the PM.",
                },
                type: "hybrid",
                durationMinutes: 8,
                storage: "arvan",
                videoKey: "courses/ai-for-pms/lesson-10.mp4",
                textContent: {
                    fa: `### تقسیم کار حرفه‌ای در نگارش PRD
- **سهم هوش مصنوعی:** تولید پیش‌نویس، ایده‌پردازی اولیه و قالب‌بندی مستندات.
- **سهم مدیر محصول:** **ارزیابی انتقادی، هم‌راستایی استراتژیک با KPIها و صیقل نهایی**.

#### معیارهای نیابتی هوش مصنوعی (AI Proxy Metrics)
در PRD محصولات هوشمند، علاوه بر KPI کسب‌وکار، شاخص‌های پایه الگوریتم مثل **دقت (Accuracy)**، **صحت (Precision)** و **بازیابی (Recall)** نیز باید مشخص شوند و نقشه راه برای هم‌راستایی ذی‌نفعان به اشتراک گذاشته شود.`,
                    en: `### Smart Division of Labor in PRD Writing
- **AI owns:** First drafts, brainstorming edge cases, formatting structure.
- **PM owns:** Critical evaluation, strategic alignment with KPIs, and final sign-off.

#### AI Proxy Metrics in Your PRD
Pair business KPIs with model-level evaluation metrics (**Accuracy, Precision, Recall**) so Engineering and Product align on what "good" looks like.`,
                },
                attachments: [],
                interactive: {
                    kind: "prompt-lab",
                    title: {
                        fa: "آزمایشگاه مسترکلاس PRD هوش مصنوعی (همراه با Proxy Metrics)",
                        en: "AI PRD & Proxy Metrics Generator Lab",
                    },
                    description: {
                        fa: "اطلاعات فیچر هوشمند خود را وارد کنید تا پرامپت ساخت PRD همراه با معیارهای نیابتی و خط قرمزها آماده شود.",
                        en: "Generate a tailored AI PRD prompt combining business KPIs with Accuracy/Precision/Recall targets.",
                    },
                    fields: [
                        {
                            id: "feature",
                            label: { fa: "توضیح فیچر و مسئله کاربر", en: "Feature Scope & User Problem" },
                            placeholder: { fa: "تشخیص خودکار فاکتورهای تکراری یا مشکوک در پنل حسابداری شرکت‌ها", en: "Automated duplicate/suspicious invoice flagging in B2B accounting dashboard" },
                            multiline: true,
                        },
                        {
                            id: "kpi",
                            label: { fa: "KPI تجاری و معیار نیابتی AI (Precision / Recall)", en: "Business KPI & AI Proxy Metric Target" },
                            placeholder: { fa: "کاهش ۴۰٪ زمان بررسی حسابدار؛ اولویت با Recall بالای ۹۸٪ تا فاکتور مشکوک جا نماند", en: "Cut auditor review time 40%; prioritize >98% Recall so risky invoices aren't missed" },
                        },
                        {
                            id: "nongoals",
                            label: { fa: "موارد خارج از اسکوپ (Non-Goals)", en: "Explicit Non-Goals" },
                            placeholder: { fa: "پرداخت خودکار یا رد کردن فاکتور بدون تایید حسابدار انجام نشود", en: "No automated rejection or payout without human accountant approval" },
                        },
                    ],
                    template: {
                        fa: `به عنوان مدیر محصول ارشد، یک پیش‌نویس PRD ساختاریافته برای هم‌راستایی تیم فنی، طراحی و ذی‌نفعان بنویس:

- فیچر و مسئله: {{feature}}
- KPI تجاری و معیار نیابتی AI: {{kpi}}
- خارج از محدوده (Non-Goals): {{nongoals}}

بخش‌های خروجی:
1. Problem & Strategic Alignment
2. User Flow & Human-in-the-Loop Control
3. Business KPI vs. AI Proxy Metrics (Accuracy / Precision / Recall)
4. Acceptance Criteria (Pass/Fail) & Edge Cases
5. نکاتی که مدیر محصول باید شخصاً قبل از تایید نهایی نقد و بررسی کند.`,
                        en: `Act as a Staff PM. Draft an alignment-ready AI PRD from:

- Feature & Problem: {{feature}}
- Business KPI & AI Proxy Targets: {{kpi}}
- Non-Goals: {{nongoals}}

Include:
1. Problem & Strategic Alignment
2. User Flow & Human-in-the-Loop Controls
3. Business KPI vs. AI Proxy Metrics (Accuracy / Precision / Recall)
4. Pass/Fail Acceptance Criteria & Failure Modes
5. Critical Review Questions for the PM to validate before engineering kickoff.`,
                    },
                },
            },
            {
                id: "lesson-11",
                number: 11,
                module: {
                    fa: "هفته سوم: مستندسازی، اولویت‌بندی و کاهش ریسک",
                    en: "Week 3: Feature Specs, PRD Masterclass, Prioritization & De-Risking",
                },
                title: {
                    fa: "جلسه ۱۱: اولویت‌بندی (ICE و RICE) و هم‌راستایی نقشه راه با AI",
                    en: "Lesson 11: AI Product Prioritization (ICE & RICE) & Roadmap Alignment",
                },
                summary: {
                    fa: "محاسبهٔ عملی جدول ICE و فرمول استاندارد RICE، تحلیل سناریو و تنظیم لحظه‌ای اولویت‌ها بر اساس داده‌های واقعی.",
                    en: "Scoring initiatives with ICE and standard RICE `(R × I × C) / E`, plus dynamic AI-assisted prioritization across user insights.",
                },
                type: "hybrid",
                durationMinutes: 9,
                storage: "arvan",
                videoKey: "courses/ai-for-pms/lesson-11.mp4",
                textContent: {
                    fa: `### مدل‌های اولویت‌بندی در این جلسه
1. **مدل سریع ICE (Impact × Confidence × Ease):** مانند مقایسهٔ سه ایدهٔ ویدیو (تب جامعه با امتیاز ۱۱۲، جریان ثبت ۷۵ و پی‌پال ۴۰) برای انتخاب منطقی‌ترین نقطهٔ شروع.
2. **فرمول استاندارد RICE:**
   (Reach × Impact × Confidence) / Effort
3. **قابلیت‌های هم‌راستایی با کمک AI:** تحلیل سناریو برای چالش‌ها، یکپارچه‌سازی بینش کاربران و تنظیم لحظه‌ای اولویت‌ها بر اساس داده.`,
                    en: `### Prioritization Frameworks Covered
1. **ICE (Impact × Confidence × Ease):** Quick triage across competing ideas (e.g., Community Tab 112 vs. Onboarding Flow 75 vs. PayPal 40).
2. **Standard RICE:** (Reach × Impact × Confidence) / Effort.
3. **AI Alignment Capabilities:** Scenario stress-testing, unifying qualitative user insights, and updating priorities dynamically as new telemetry arrives.`,
                },
                attachments: [],
                interactive: {
                    kind: "custom-embed",
                    widgetId: "ice-rice-lab",
                    title: {
                        fa: "آزمایشگاه کدزده‌شده و تعاملی: ماشین‌حساب ICE و RICE",
                        en: "Custom Interactive Lab: Dual ICE & RICE Prioritizer",
                    },
                    description: {
                        fa: "ایده‌های نقشه راه خودتان را مستقیم اینجا وارد کنید تا امتیازهای ICE و RICE هم‌زمان محاسبه و مرتب شوند و در پروفایل شما ذخیره گردند.",
                        en: "Score and rank your roadmap candidates right here using both ICE and RICE, saved directly to your course profile.",
                    },
                    actionUrl: {
                        fa: "/frameworks/rice-scoring/",
                        en: "/en/frameworks/rice-scoring/",
                    },
                    actionLabel: {
                        fa: "ماشین‌حساب مستقل RICE سایت ↗",
                        en: "Standalone Site RICE Calculator ↗",
                    },
                },
            },
            {
                id: "lesson-12",
                number: 12,
                module: {
                    fa: "هفته سوم: مستندسازی، اولویت‌بندی و کاهش ریسک",
                    en: "Week 3: Feature Specs, PRD Masterclass, Prioritization & De-Risking",
                },
                title: {
                    fa: "جلسه ۱۲: کاهش ریسک توسعه محصول، تست درِ جعلی و ارزیابی ویژگی‌های احتمالی",
                    en: "Lesson 12: De-Risking Product Development & Fake Door Testing",
                },
                summary: {
                    fa: "اجرای تست درِ جعلی (Fake Door) پیش از ساخت کامل محصول، چالش ارزیابی ویژگی‌های احتمالی AI و مدیریت لیست کاندیداها و ایده‌های پارک‌شده.",
                    en: "Validating real demand with Fake Door tests before building, evaluating probabilistic AI features, and promoting/demoting Candidates vs. Parked ideas.",
                },
                type: "hybrid",
                durationMinutes: 8,
                storage: "arvan",
                videoKey: "courses/ai-for-pms/lesson-12.mp4",
                textContent: {
                    fa: `### تکنیک‌های کم‌هزینه برای کاهش ریسک
- **تست درِ جعلی (Fake Door Testing):** ارائهٔ یک ویژگی یا دکمه در رابط کاربری (مثلاً *Join Waitlist*) برای سنجش علاقهٔ واقعی مشتری **پیش از صرف هزینهٔ ساخت واقعی**.
- **ارزیابی ویژگی‌های احتمالی AI:** برخلاف A/B تست کلاسیک با رابط کاربری ثابت، خروجی‌های احتمالی هوش مصنوعی نیازمند سنجهٔ کیفیت و ارزیابی رفتار در سناریوهای متنوع هستند.
- **مدیریت کاندیداها (Candidates vs. Parked):** ارتقا (Promote) و تنزل (Demote) پویای ایده‌ها بر اساس شواهد جدید.`,
                    en: `### Low-Cost De-Risking Techniques
- **Fake Door Testing:** Surface a lightweight CTA/waitlist entry to measure real intent before writing backend AI pipelines.
- **Evaluating Probabilistic Features:** Standard deterministic A/B splits aren't enough—track output quality distributions and recovery rates.
- **Candidates vs. Parked Backlog:** Continuously promote or demote bets as real evidence arrives.`,
                },
                attachments: [],
                interactive: {
                    kind: "quiz",
                    title: {
                        fa: "آزمون کاهش ریسک: تست درِ جعلی (Fake Door)",
                        en: "De-Risking Check: Fake Door Experimentation",
                    },
                    description: {
                        fa: "کدام سناریو بهترین کاربرد «تست درِ جعلی» را قبل از سرمایه‌گذاری سنگین روی مدل AI نشان می‌دهد؟",
                        en: "Identify the cleanest Fake Door validation design before committing heavy ML/AI engineering effort.",
                    },
                    questions: [
                        {
                            id: "q-l12-1",
                            prompt: {
                                fa: "تیم قصد دارد یک دستیار صوتی AI گران‌قیمت برای ساخت گزارش در اپلیکیشن پیاده‌سازی کند، اما مطمئن نیست کاربران واقعاً از آن استفاده می‌کنند یا نه. بهترین اقدام اول چیست؟",
                                en: "Your team wants to build an expensive voice-to-report AI pipeline, but isn't sure users want it. What is the smartest first move?",
                            },
                            options: [
                                {
                                    id: "a",
                                    text: {
                                        fa: "۲ ماه صرف آموزش مدل و زیرساخت صوتی کنیم و بعد ببینیم چند نفر کلیک می‌کنند",
                                        en: "Spend 2 months building the full audio pipeline first and see who clicks later",
                                    },
                                },
                                {
                                    id: "b",
                                    text: {
                                        fa: "قرار دادن دکمهٔ «گزارش صوتی هوشمند (نسخه آزمایشی)» در منو + ثبت کلیک واقعی و هدایت به فرم لیست انتظار با یک پیام صادقانه",
                                        en: "Place a clean 'Voice Report (Beta)' entry in the UI, measure real click intent, and invite interested users to a transparent waitlist",
                                    },
                                },
                                {
                                    id: "c",
                                    text: {
                                        fa: "ارسال یک نظرسنجی عمومی که «آیا ویژگی صوتی را دوست دارید؟»",
                                        en: "Send an email poll asking 'Would you like a voice feature?'",
                                    },
                                },
                            ],
                            correctOptionId: "b",
                            explanation: {
                                fa: "دقیقاً! تست درِ جعلی رفتار واقعی کاربر (کلیک در لحظه نیاز) را به‌جای حدس یا نظرسنجی کلی با کمترین هزینه می‌سنجد و اگر تقاضا کم بود ایده به لیست Parked منتقل می‌شود.",
                                en: "Spot on! A Fake Door test measures real behavioral intent inside the workflow at near-zero cost, letting you promote or park the idea cleanly.",
                            },
                        },
                    ],
                },
            },
            {
                id: "lesson-13",
                number: 13,
                module: {
                    fa: "هفته چهارم: معماری هوشمند، پارادوکس ۹۹٪، مدل درآمدی و اخلاق",
                    en: "Week 4: Smart Architecture, Accuracy Paradox, Business Model & Ethics",
                },
                title: {
                    fa: "جلسه ۱۳: معماری اپلیکیشن‌های هوشمند و شبکه‌های ایمنی رابط کاربری",
                    en: "Lesson 13: Intelligent App Architecture & Vital Frontend Safety Nets",
                },
                summary: {
                    fa: "آشنایی با معماری کلان سیستم هوشمند (UI، جمع‌آوری داده، سرویس مدل و تحلیل محتوا) و ۴ شبکه ایمنی حیاتی در تجربه کاربری فرانت‌اند.",
                    en: "High-level AI system architecture (UI, telemetry, modeling/recommendation services) and 4 vital frontend UX safety nets.",
                },
                type: "hybrid",
                durationMinutes: 7,
                storage: "arvan",
                videoKey: "courses/ai-for-pms/lesson-13.mp4",
                textContent: {
                    fa: `### معماری سطح بالای یک اپلیکیشن هوشمند
یک محصول AI صرفاً یک درخواست API ساده نیست؛ شامل تعامل هماهنگ میان **رابط کاربری (Clean UI)**، **جمع‌آوری داده و بازخورد (Data Collection & Feedback)**، **سرویس مدل‌سازی/توصیه‌گر** و **تحلیل‌گر محتوا** است.

#### ۴ شبکه ایمنی حیاتی در طراحی رابط کاربری هوشمند (Frontend)
1. **حفظ وضعیت و پیشگیری از شروع مجدد کاربر:** اگر AI خطا داد، ورودی‌ها و زحمت کاربر پاک نشوند.
2. **استفاده از زبان همدلانه هنگام عذرخواهی:** توضیح انسانی و شفاف به‌جای پیام‌های سرد فنی.
3. **فراهم کردن امکان کنترل دستی:** کاربر همیشه بتواند خروجی AI را ویرایش یا رد کند.
4. **پیش‌فرض‌های امن و راهکارهای جایگزین:** بازگشت روان به مسیر دستی هنگام اختلال مدل.`,
                    en: `### High-Level Intelligent System Architecture
Beyond a raw LLM call, production AI apps connect a **Clean UI**, **Data & Feedback Collection**, **Modeling / Recommendation Services**, and **Content Analyzers**.

#### 4 Vital UX Safety Nets in the Frontend
1. **Preserve user state**—never wipe user work on AI errors.
2. **Use empathetic error copy** instead of cryptic system codes.
3. **Offer manual override controls** so users can always edit or reject AI outputs.
4. **Provide safe defaults and fallbacks** so workflows keep moving even if the model degrades.`,
                },
                attachments: [],
                interactive: {
                    kind: "checklist",
                    title: {
                        fa: "چک‌لیست شبکه‌های ایمنی حیاتی رابط کاربری AI",
                        en: "Vital AI Frontend Safety-Nets Checklist",
                    },
                    description: {
                        fa: "پیش از عرضهٔ هر قابلیت هوشمند در محصول خودتان، هر ۴ شبکه ایمنی را تایید کنید.",
                        en: "Verify all 4 UX safety nets before shipping any AI-powered UI flow.",
                    },
                    items: [
                        {
                            id: "sn-1",
                            label: { fa: "حفظ وضعیت: در صورت تایم‌اوت یا خطای مدل، متن و تنظیمات کاربر از بین نمی‌رود", en: "State preserved: model errors or timeouts never erase user input" },
                        },
                        {
                            id: "sn-2",
                            label: { fa: "زبان همدلانه: پیام خطای شفاف با راهنمای گام بعدی نمایش داده می‌شود", en: "Empathetic copy: clear, helpful recovery guidance on failure" },
                        },
                        {
                            id: "sn-3",
                            label: { fa: "کنترل دستی: کاربر بدون مانع می‌تواند خروجی AI را ویرایش یا نادیده بگیرد", en: "Manual control: users can edit, override, or bypass AI suggestions freely" },
                        },
                        {
                            id: "sn-4",
                            label: { fa: "مسیر جایگزین امن: در قطعی سرویس AI، کار اصلی کاربر همچنان قابل انجام است", en: "Safe fallback: core user workflow remains usable when AI is unavailable" },
                        },
                    ],
                },
            },
            {
                id: "lesson-14",
                number: 14,
                module: {
                    fa: "هفته چهارم: معماری هوشمند، پارادوکس ۹۹٪، مدل درآمدی و اخلاق",
                    en: "Week 4: Smart Architecture, Accuracy Paradox, Business Model & Ethics",
                },
                title: {
                    fa: "جلسه ۱۴: چرا مدل‌های با دقت ۹۹٪ شکست می‌خورند؟ پایش مداوم و بازآموزی",
                    en: "Lesson 14: Why 99%-Accurate AI Products Fail (Precision, Recall & Retraining)",
                },
                summary: {
                    fa: "پارادوکس دقت ۹۹٪، تفاوت Precision و Recall، مثال متریک کلیدی نتفلیکس و چرخهٔ «باغبان مراقب» (Monitor → Detect → Retrain).",
                    en: "The 99% accuracy trap, Precision vs. Recall trade-offs, Netflix's early retention metric, and the continuous Monitor → Detect → Retrain loop.",
                },
                type: "hybrid",
                durationMinutes: 11,
                storage: "arvan",
                videoKey: "courses/ai-for-pms/lesson-14.mp4",
                textContent: {
                    fa: `### چرا محصولات هوشمند با دقت ۹۹٪ هم شکست می‌خورند؟
در داده‌های نامتوازن (مثلاً کشف تقلب که ۹۹٪ تراکنش‌ها سالم‌اند)، مدلی که همه چیز را «سالم» اعلام کند **دقت کلی ۹۹٪** می‌گیرد اما **۱۰۰٪ تقلب‌ها را از دست می‌دهد**!

- **دقت (Precision):** تضمین صحت پیش‌بینی‌های مثبت و جلوگیری از مثبت کاذب (False Positive).
- **یادآوری (Recall):** تضمین شناسایی تمام موارد واقعی و جلوگیری از منفی کاذب (False Negative).

#### پیوند به نتیجهٔ تجاری و چرخهٔ «باغبان مراقب»
- **مثال نتفلیکس:** تمرکز بر شاخصی که واقعاً نگهداشت و درآمد را می‌ساخت (*مشتریانی که در اولین جلسه ۳ دی‌وی‌دی یا بیشتر اضافه می‌کردند*).
- **چرخهٔ پیوستهٔ پس از لانچ:** **پایش مداوم سنجه‌ها (Monitor) → تشخیص واگرایی/دریفت معنادار (Detect) → بازآموزی با داده‌های واقعی (Retrain)**.`,
                    en: `### Why 99% Accuracy Can Still Fail Users
On imbalanced data (e.g., 1% fraud), predicting "no fraud" every time gives **99% accuracy** while missing **every actual fraud case**!

- **Precision:** Avoid false alarms (false positives).
- **Recall:** Catch every real target event (avoid false negatives).

#### Business Outcomes & The Gardener Loop
Anchor model tuning to real business metrics (like **Netflix's 3+ DVDs in the first session** driving retention), and run a continuous **Monitor → Detect Drift → Retrain** loop post-launch.`,
                },
                attachments: [],
                interactive: {
                    kind: "custom-embed",
                    widgetId: "precision-recall-sim",
                    title: {
                        fa: "آزمایشگاه کدزده‌شده: شبیه‌ساز پارادوکس دقت ۹۹٪ (Precision در برابر Recall)",
                        en: "Custom Interactive Simulator: The 99% Accuracy Paradox (Precision vs. Recall)",
                    },
                    description: {
                        fa: "در سناریوهای واقعی (کشف تقلب مالی یا فیلتر اسپم)، آستانه حساسیت مدل را جابه‌جا کنید و اثر آن را روی Precision، Recall و هزینهٔ واقعی کسب‌وکار ببینید.",
                        en: "Adjust the model confidence threshold across real scenarios (Fraud Detection vs. Spam Filter) to observe live Precision, Recall, and business impact.",
                    },
                },
            },
            {
                id: "lesson-15",
                number: 15,
                module: {
                    fa: "هفته چهارم: معماری هوشمند، پارادوکس ۹۹٪، مدل درآمدی و اخلاق",
                    en: "Week 4: Smart Architecture, Accuracy Paradox, Business Model & Ethics",
                },
                title: {
                    fa: "جلسه ۱۵: راهنمای جامع مدیر محصول AI؛ مدل درآمدی، مقیاس‌پذیری و همگرایی تیم‌ها",
                    en: "Lesson 15: The AI PM Playbook: Pricing Models, Scaling & Cross-Team Hub",
                },
                summary: {
                    fa: "مقایسهٔ رویکرد بوم خالی با مقیاس‌پذیری ویژگی‌های تثبیت‌شده، روش‌های پرداخت مشتریان برای AI و نقش محوری مدیر محصول در اتصال تیم‌ها.",
                    en: "Blank-canvas exploration vs. scaling proven capabilities, how customers pay for AI value, and the PM's central role connecting all teams.",
                },
                type: "hybrid",
                durationMinutes: 8,
                storage: "arvan",
                videoKey: "courses/ai-for-pms/lesson-15.mp4",
                textContent: {
                    fa: `### مشتریان چگونه هزینهٔ محصولات AI را پرداخت می‌کنند؟
در قیمت‌گذاری محصولات هوشمند باید تعادل میان **ارزش خلق‌شده برای کاربر (زمان صرفه‌جویی‌شده و افزایش کارایی)** و **محرک‌های هزینه (حجم داده و پردازش مدل)** را حفظ کنید.

#### جایگاه محوری مدیر محصول AI
- تشخیص تفاوت میان فاز **بوم خالی** (اکتشاف پرریسک) و فاز **مقیاس‌پذیری ویژگی‌های تثبیت‌شده** (زیرساخت محکم و پایدار).
- مدیر محصول در مرکز قرار دارد و تیم‌های فنی، طراحی، داده و کسب‌وکار را به هم متصل نگه می‌دارد.`,
                    en: `### How Customers Pay for AI Products
Connect pricing models to measurable **User Value** (time saved, efficiency lifted) while bounding unit-cost drivers (token/data volume & model tier). Know when you are exploring a blank canvas vs. hardening proven features for scale—with the PM acting as the central connector across teams.`,
                },
                attachments: [],
                interactive: {
                    kind: "worksheet",
                    title: {
                        fa: "بوم مدل درآمدی و اقتصاد واحد (Unit Economics) محصول AI",
                        en: "AI Monetization & Unit Economics Canvas",
                    },
                    description: {
                        fa: "مدل پرداخت، ارزش زمانی/کیفی کاربر و سقف هزینه پردازش محصولتان را ثبت و ذخیره کنید.",
                        en: "Define how customers pay, the value delivered, and your per-user inference cost ceiling.",
                    },
                    fields: [
                        {
                            id: "value_metric",
                            label: { fa: "مشتری دقیقاً بابت چه نتیجه‌ای پول می‌دهد؟ (زمان، دقت، حجم کار)", en: "What Value Outcome Does the Customer Pay For?" },
                            placeholder: { fa: "مثلاً صرفه‌جویی ۱۰ ساعت در هفته برای هر تحلیل‌گر + اشتراک تیمی ماهانه", en: "e.g., Saving 10 hours/week per analyst billed as a per-seat monthly SaaS tier" },
                        },
                        {
                            id: "cost_driver",
                            label: { fa: "بزرگ‌ترین محرک هزینه مدل و راه مهار آن", en: "Primary AI Cost Driver & Mitigation" },
                            placeholder: { fa: "مثلاً خلاصه‌سازی اسناد طولانی؛ استفاده از کش و مدل سبک‌تر برای پیش‌پردازش", en: "e.g., Long-document summarization; mitigated via caching and smaller triage models" },
                        },
                        {
                            id: "scale_gate",
                            label: { fa: "آیا الان در فاز «بوم خالی» هستید یا «مقیاس‌پذیری ویژگی تثبیت‌شده»؟", en: "Current Phase: Blank Canvas vs. Scaling Proven Feature?" },
                            placeholder: { fa: "فاز اعتبارسنجی با ۲۰ مشتری اولیه قبل از بهینه‌سازی معماری مقیاس", en: "Blank-canvas validation with 20 design partners before full infra hardening" },
                        },
                    ],
                },
            },
            {
                id: "lesson-16",
                number: 16,
                module: {
                    fa: "هفته چهارم: معماری هوشمند، پارادوکس ۹۹٪، مدل درآمدی و اخلاق",
                    en: "Week 4: Smart Architecture, Accuracy Paradox, Business Model & Ethics",
                },
                title: {
                    fa: "جلسه ۱۶: ساخت هوش مصنوعی مسئولانه، مقررات و آماده‌سازی جلسات منتورشیپ",
                    en: "Lesson 16: Building Responsible AI, Regulations & 1-on-1 Capstone Prep",
                },
                summary: {
                    fa: "طراحی هوش مصنوعی مسئولانه از روز اول، آشنایی با GDPR / EU AI Act / CCPA، اعتماد و رضایت کاربر، پاسخگویی طراحان و رزرو ۳ جلسه منتورشیپ.",
                    en: "Responsible AI from Day One, navigating GDPR / EU AI Act / CCPA, Consent & Trust, builder accountability, and preparing your 3 private mentorship sessions.",
                },
                type: "hybrid",
                durationMinutes: 6,
                storage: "arvan",
                videoKey: "courses/ai-for-pms/lesson-16.mp4",
                textContent: {
                    fa: `### هوش مصنوعی مسئولانه از ابتدا (تغییر طرز فکر از روز اول)
اخلاق، حریم خصوصی و اعتماد کاربر را نمی‌شود در پایان پروژه به محصول «اضافه» کرد؛ باید از روز اول در طراحی محصول و همکاری مدیر محصول با تیم توسعه حضور داشته باشند.

#### چهارچوب مقررات و پاسخگویی
- **GDPR (اروپا):** حفاظت از داده‌ها و حقوق شفافیت کاربر.
- **EU AI Act (اروپا):** سطح‌بندی ریسک و نظارت بر سیستم‌های پرریسک.
- **CCPA (کالیفرنیا):** کنترل داده‌های شخصی توسط کاربر.
- **اصل پاسخگویی:** «طراحان سیستم هوش مصنوعی باید در قبال نحوهٔ عملکرد آن کاملاً پاسخگو باشند.»

---

### 🎉 تبریک! آمادهٔ ۳ جلسه منتورشیپ اختصاصی خود هستید
پس از تیک زدن چک‌لیست زیر، از دکمهٔ **«رزرو جلسه ۱-به-۱ منتورشیپ (تقویم گوگل)»** در سایدبار استفاده کنید و خروجی‌های ذخیره‌شدهٔ خود در دوره را در جلسه با هم بررسی می‌کنیم.`,
                    en: `### Responsible AI From Day One
Ethics, consent, and user trust cannot be bolted on after launch. Understand global guardrails (**GDPR**, **EU AI Act**, **CCPA**) and uphold builder **Accountability** from Day One.

---

### 🎉 Ready for Your 3 Private 1-on-1 Sessions
Complete the capstone checklist below and click **Book 1-on-1 Mentorship (Google Calendar)** in the sidebar to review your real product deliverables together.`,
                },
                attachments: [],
                interactive: {
                    kind: "checklist",
                    title: {
                        fa: "چک‌لیست نهایی مسئولیت‌پذیری و آماده‌سازی جلسه منتورشیپ",
                        en: "Final Responsible AI & 1-on-1 Mentorship Readiness Checklist",
                    },
                    description: {
                        fa: "پیش از رزرو جلسه اول منتورشیپ در تقویم گوگل، این ۴ مورد نهایی را تیک بزنید.",
                        en: "Check off these 4 final items before booking your first 1-on-1 call via Google Calendar.",
                    },
                    items: [
                        {
                            id: "cap-1",
                            label: { fa: "رضایت آگاهانه و شفافیت (Consent & Trust) برای داده‌های ورودی کاربر تعریف شده است", en: "User consent & transparency boundaries defined for AI data flows" },
                        },
                        {
                            id: "cap-2",
                            label: { fa: "طرح محصول (PRD، اولویت‌های ICE/RICE و شبکه‌های ایمنی UI) آماده ارائه است", en: "Product brief (PRD, ICE/RICE priorities & UI safety nets) ready to review" },
                        },
                        {
                            id: "cap-3",
                            label: { fa: "معیار نیابتی (Precision/Recall) و طرح پایش پس از لانچ مشخص شده است", en: "AI proxy metrics (Precision/Recall) and post-launch monitor loop defined" },
                        },
                        {
                            id: "cap-4",
                            label: { fa: "رزرو اولین جلسه ۳۰ دقیقه‌ای اختصاصی از طریق تقویم گوگل انجام شد", en: "First 30-minute private mentorship session booked on Google Calendar" },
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
