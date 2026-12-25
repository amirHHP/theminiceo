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
    "survival-guide-for-pm": {
        id: "survival-guide-for-pm",
        title: {
            fa: "دوره جامع مدیریت محصول (Survival Guide)",
            en: "PM Survival Guide Course",
        },
        subtitle: {
            fa: "۲۳ جلسه ویدیویی شامل فصل‌های اصلی کتاب، تجربه‌های عملی و کارگاه‌های ضبط‌شده",
            en: "23 video lessons covering core book chapters, real-world notes & recorded workshops",
        },
        description: {
            fa: "دوره کاربردی ۶ هفته‌ای مدیریت محصول مبتنی بر کتاب The Product Manager's Survival Guide اثر استیون هینز.",
            en: "A practical 6-week product management course built on Steven Haines's The Product Manager's Survival Guide.",
        },
        coverImage: "/images/ff378077-316b-47a1-a2e9-241ad2ce9c76.jpeg",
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
                    fa: "بخش اول: فصل‌های اصلی کتاب راهنمای بقای مدیر محصول",
                    en: "Part 1: Core Book Chapters (PM Survival Guide)",
                },
                title: {
                    fa: "فصل اول: محصول چیست و مدیر محصول کیست؟",
                    en: "Chapter 1: What Is a Product & Who Is a Product Manager?",
                },
                summary: {
                    fa: "تعریف دقیق محصول، مدیریت محصول و نقش میان‌رشته‌ای مدیر محصول در اتصال کسب‌وکار، فناوری و تجربه کاربری.",
                    en: "A clear definition of a product, product management, and the interdisciplinary PM role linking business, technology, and UX.",
                },
                type: "hybrid",
                durationMinutes: 18,
                storage: "youtube",
                videoKey: "EDP3kKOTqsI",
                textContent: {
                    fa: `### نکات کلیدی این جلسه
در اولین فصل از دوره مبتنی بر کتاب **The Product Manager's Survival Guide** اثر استیون هینز، پایه‌های نقش مدیریت محصول بررسی می‌شود:
- **محصول چیست؟** هر راه‌حل، خدمت یا دارایی که ارزشی مشخص برای کاربر خلق می‌کند و در برابر آن ارزشی برای کسب‌وکار برمی‌گرداند.
- **مدیریت محصول چیست؟** هماهنگی مستمر میان کشف نیاز واقعی بازار، طراحی راه‌حل، اجرای فنی و تجاری‌سازی محصول در طول چرخه عمر آن.
- **مدیر محصول کیست؟** نقطه اتصال میان سه حوزه کسب‌وکار، فنی و تجربه کاربری که مسئول موفقیت نهایی محصول است، نه صرفاً تحویل فیچرها.

### تمرین عملی
یک محصول دیجیتال یا فیزیکی که روزانه استفاده می‌کنید انتخاب کنید و در سه خط بنویسید: (۱) چه مشکلی را حل می‌کند، (۲) چه ارزشی برای کسب‌وکار می‌سازد، و (۳) تصمیم‌گیر اصلی موفقیت آن کیست.`,
                    en: `### Key Takeaways
In the opening chapter based on Steven Haines's **The Product Manager's Survival Guide**, we establish the foundations of the PM role:
- **What is a product?** Any solution, service, or offering that creates measurable value for customers while returning sustainable value to the business.
- **What is product management?** The ongoing orchestration of market discovery, solution design, delivery, and commercialization across the entire product lifecycle.
- **Who is a product manager?** The hub connecting business, engineering, and UX — accountable for product outcomes rather than just shipping features.

### Practical Exercise
Pick one digital or physical product you use daily and write three concise lines covering: (1) the user problem it solves, (2) the business value it generates, and (3) what outcome defines its success.`,
                },
                attachments: [],
            },
            {
                id: "lesson-02",
                number: 2,
                module: {
                    fa: "بخش اول: فصل‌های اصلی کتاب راهنمای بقای مدیر محصول",
                    en: "Part 1: Core Book Chapters (PM Survival Guide)",
                },
                title: {
                    fa: "فصل دوم: برای مدیر محصول شدن چه مهارت‌هایی لازم است؟",
                    en: "Chapter 2: Essential Skills for Becoming a Product Manager",
                },
                summary: {
                    fa: "شناخت مهارت‌های تحلیلی، ارتباطی، تجاری و فنی مورد نیاز مدیران محصول و نحوه اولویت‌بندی مسیر رشد فردی.",
                    en: "Understanding the analytical, communication, business, and technical skills required for product managers and how to prioritize your growth.",
                },
                type: "hybrid",
                durationMinutes: 22,
                storage: "youtube",
                videoKey: "71ofza3bGcA",
                textContent: {
                    fa: `### نکات کلیدی این جلسه
مدیر محصول نیازی ندارد در همه حوزه‌ها متخصص سطح اول باشد، اما باید تعادلی کاربردی از مهارت‌های زیر بسازد:
- **مهارت‌های کسب‌وکار و تحلیل:** درک مدل درآمدی، اقتصاد واحد، تحلیل داده و اولویت‌بندی بر اساس اثرگذاری.
- **مهارت‌های ارتباطی و رهبری:** گوش دادن فعال، تسهیل جلسات، نوشتن شفاف نیازمندی‌ها و هم‌راستا کردن تیم‌ها.
- **آشنایی فنی و تجربه کاربری:** توانایی گفت‌وگوی موثر با تیم‌های مهندسی و طراحی بدون ورود به جزئیات پیاده‌سازی.

### تمرین عملی
یک ماتریس ساده بسازید و مهارت‌های خود را در ۴ حوزه (تحلیل، ارتباطات، کسب‌وکار، فناوری) از ۱ تا ۵ امتیاز دهید. روی یک مهارت که بیشترین گلوگاه نقش فعلی شماست برنامه ۳۰ روزه تعریف کنید.`,
                    en: `### Key Takeaways
A product manager does not need to be the deepest specialist in every domain, but must build a practical balance across core skill areas:
- **Business & analytical acumen:** Understanding revenue models, unit economics, metrics, and impact-based prioritization.
- **Communication & leadership:** Active listening, facilitating trade-offs, writing crisp specs, and aligning stakeholders.
- **Technical & UX literacy:** Holding productive conversations with engineering and design without micromanaging implementation.

### Practical Exercise
Rate yourself from 1 to 5 across four pillars (analysis, communication, business, tech/UX) and design a focused 30-day learning habit for the single biggest gap in your current role.`,
                },
                attachments: [],
            },
            {
                id: "lesson-03",
                number: 3,
                module: {
                    fa: "بخش اول: فصل‌های اصلی کتاب راهنمای بقای مدیر محصول",
                    en: "Part 1: Core Book Chapters (PM Survival Guide)",
                },
                title: {
                    fa: "فصل سوم: سازمان چیست و ارتباط مدیر محصول با آن چطور باید باشد؟",
                    en: "Chapter 3: Understanding the Organization & Stakeholder Map",
                },
                summary: {
                    fa: "شناخت ساختار سازمانی، تیم‌های فروش، بازاریابی، فنی و پشتیبانی و نحوه تعامل موثر مدیر محصول با آن‌ها.",
                    en: "Navigating organizational structure across sales, marketing, engineering, and support — and building effective cross-functional relationships.",
                },
                type: "hybrid",
                durationMinutes: 17,
                storage: "youtube",
                videoKey: "KRGG7gbozoQ",
                textContent: {
                    fa: `### نکات کلیدی این جلسه
بسیاری از مدیران محصول به‌دلیل ناآشنایی با ساختار و انگیزه‌های درون‌سازمانی دچار اصطکاک می‌شوند:
- **نقشه ذی‌نفعان:** شناخت اهداف واقعی تیم‌های فروش، بازاریابی، فنی، عملیات و پشتیبانی.
- **هم‌راستایی پیش از تصمیم‌گیری:** مشارکت دادن واحدهای درگیر در مرحله تعریف مسئله، نه صرفاً هنگام تحویل محصول.
- **زبان مشترک:** بیان ارزش و اولویت‌ها با شاخص‌هایی که برای هر دپارتمان معنادار است.

### تمرین عملی
پنج ذی‌نفع کلیدی محصول خود را لیست کنید و کنار هر نام بنویسید: (۱) دغدغه اصلی او چیست؟ (۲) موفقیت محصول چطور به هدف او کمک می‌کند؟`,
                    en: `### Key Takeaways
Many PMs run into friction not because of weak product ideas, but because they underestimate organizational dynamics:
- **Stakeholder mapping:** Understanding the real incentives and constraints of sales, marketing, engineering, operations, and support.
- **Early alignment:** Involving partner teams during problem framing rather than surprising them at delivery.
- **Shared language:** Translating product priorities into metrics that matter to each department.

### Practical Exercise
List your top five internal stakeholders and note: (1) their primary pressure/KPI, and (2) how your product roadmap directly helps them succeed.`,
                },
                attachments: [],
            },
            {
                id: "lesson-04",
                number: 4,
                module: {
                    fa: "بخش اول: فصل‌های اصلی کتاب راهنمای بقای مدیر محصول",
                    en: "Part 1: Core Book Chapters (PM Survival Guide)",
                },
                title: {
                    fa: "فصل چهارم: مدیریت محصول و هنر تاثیرگذاری",
                    en: "Chapter 4: Product Management & the Art of Influence",
                },
                summary: {
                    fa: "رهبری بدون اختیار رسمی (Authority)، ساختن اعتماد و متقاعدسازی ذی‌نفعان با داده و روایت‌گری شفاف.",
                    en: "Leading without formal authority, building credibility and trust, and persuading stakeholders through evidence and clear storytelling.",
                },
                type: "hybrid",
                durationMinutes: 16,
                storage: "youtube",
                videoKey: "5JRYYkkDg9c",
                textContent: {
                    fa: `### نکات کلیدی این جلسه
مدیر محصول معمولاً مدیر مستقیم مهندسان، طراحان یا تیم فروش نیست، اما باید همه را حول یک هدف مشترک هدایت کند:
- **اعتبار و اعتماد:** پایه تاثیرگذاری، شناخت عمیق مشتری و شفافیت در گفت‌وگوهاست.
- **تصمیم‌سازی داده‌محور:** جایگزین کردن سلایق شخصی با شواهد کاربر، داده‌های واقعی و مقایسه گزینه‌ها.
- **مدیریت تعارض:** تبدیل بحث‌های احساسی به گفت‌وگو درباره فرضیات و ریسک‌ها.

### تمرین عملی
آخرین باری که روی یک تصمیم محصولی اختلاف‌نظر داشتید مرور کنید: کدام داده یا نقل‌قول واقعی از مشتری می‌توانست گفت‌وگو را سریع‌تر به جمع‌بندی برساند؟`,
                    en: `### Key Takeaways
PMs rarely manage engineers, designers, or sales reps directly, yet must align them around shared outcomes:
- **Credibility first:** Influence rests on deep customer knowledge and consistent transparency.
- **Evidence over opinion:** Replacing personal preferences with user research, metrics, and clear trade-offs.
- **Constructive conflict:** Turning emotional debates into structured conversations about assumptions and risk.

### Practical Exercise
Review your most recent roadmap disagreement and identify one user insight or metric that could have shifted the discussion from opinion to evidence.`,
                },
                attachments: [],
            },
            {
                id: "lesson-05",
                number: 5,
                module: {
                    fa: "بخش اول: فصل‌های اصلی کتاب راهنمای بقای مدیر محصول",
                    en: "Part 1: Core Book Chapters (PM Survival Guide)",
                },
                title: {
                    fa: "فصل پنجم: شناخت مشتری محصول و مدیریت ارتباط با او",
                    en: "Chapter 5: Knowing Your Customers & Managing Discovery",
                },
                summary: {
                    fa: "روش‌های شناسایی مشتری واقعی، بخش‌بندی بازار، انجام مصاحبه‌های موثر و تبدیل نیازها به بینش عملی.",
                    en: "Identifying your real customer, segmenting markets, running effective discovery interviews, and turning raw needs into actionable insights.",
                },
                type: "hybrid",
                durationMinutes: 29,
                storage: "youtube",
                videoKey: "82UZPBvyUP8",
                textContent: {
                    fa: `### نکات کلیدی این جلسه
شناخت سطحی کاربر منجر به ساخت فیچرهای کم‌مصرف می‌شود. در این فصل به این موارد می‌پردازیم:
- **تفاوت کاربر و خریدار:** به‌خصوص در محصولات B2B، شخصی که پول می‌دهد همیشه همان کسی نیست که هر روز با محصول کار می‌کند.
- **مصاحبه عمیق:** پرسیدن درباره رفتار واقعی گذشته به‌جای سوال‌های فرضی درباره آینده.
- **مستندسازی بینش‌ها:** ایجاد مخزن مشترک از مشاهدات میدانی برای کل تیم محصول.

### تمرین عملی
سه مشتری واقعی یا کاربر فعال انتخاب کنید و سه سوال باز درباره آخرین باری که با مشکل اصلی محصول شما روبه‌رو شدند بپرسید.`,
                    en: `### Key Takeaways
Shallow user understanding leads to bloated, low-adoption features. This chapter focuses on disciplined discovery:
- **User vs. buyer:** Especially in B2B products, the economic buyer and the daily user often have different needs.
- **Behavior-based interviews:** Asking about real past experiences instead of hypothetical future wishes.
- **Shared insight log:** Capturing qualitative findings centrally so engineering and design share the same context.

### Practical Exercise
Speak with three active users this week and ask open-ended questions about the last time they encountered the core problem your product solves.`,
                },
                attachments: [],
            },
            {
                id: "lesson-06",
                number: 6,
                module: {
                    fa: "بخش اول: فصل‌های اصلی کتاب راهنمای بقای مدیر محصول",
                    en: "Part 1: Core Book Chapters (PM Survival Guide)",
                },
                title: {
                    fa: "فصل ششم: جمع‌آوری بینش از صنعت و رقبا",
                    en: "Chapter 6: Gathering Industry & Competitive Intelligence",
                },
                summary: {
                    fa: "تحلیل روندهای بازار، بررسی هوشمندانه رقبا و تبدیل مشاهدات محیطی به مزیت رقابتی پایدار.",
                    en: "Monitoring industry trends, analyzing competitors systematically, and turning market intelligence into durable differentiation.",
                },
                type: "hybrid",
                durationMinutes: 19,
                storage: "youtube",
                videoKey: "TY2U4ZQcqfE",
                textContent: {
                    fa: `### نکات کلیدی این جلسه
تحلیل رقبا به معنای کپی‌برداری از فیچرهای آن‌ها نیست، بلکه برای شناخت بهتر فضای تصمیم‌گیری مشتری است:
- **پایش روندهای صنعت:** رصد تغییرات رفتار کاربر، تکنولوژی‌های جدید و مقررات بازار.
- **تحلیل رقبا و جایگزین‌ها:** شناخت رقیب مستقیم، رقیب غیرمستقیم و حتی روش‌های دستی فعلی کاربر.
- **تمرکز بر تمایز:** انتخاب آگاهانه اینکه در چه حوزه‌هایی «هم‌سطح بازار» باشیم و در کجا «متمایز».

### تمرین عملی
یک جدول ساده برای دو رقیب اصلی و یک جایگزین غیرمستقیم بکشید و نقطه ضعف کلیدی هر کدام را از زاویه دید مشتری بنویسید.`,
                    en: `### Key Takeaways
Competitive analysis is not about copying feature checklists — it is about understanding the choices your customers actually evaluate:
- **Macro trend tracking:** Watching shifts in customer habits, emerging technologies, and regulations.
- **Direct & indirect alternatives:** Comparing direct rivals alongside manual workarounds and status-quo habits.
- **Deliberate differentiation:** Deciding where to match table stakes and where to stand apart.

### Practical Exercise
Create a brief comparison matrix of two direct competitors and one indirect alternative, highlighting each option's biggest customer-facing weakness.`,
                },
                attachments: [],
            },
            {
                id: "lesson-07",
                number: 7,
                module: {
                    fa: "بخش اول: فصل‌های اصلی کتاب راهنمای بقای مدیر محصول",
                    en: "Part 1: Core Book Chapters (PM Survival Guide)",
                },
                title: {
                    fa: "فصل هفتم (قسمت اول): استراتژی و نقشه راه محصول",
                    en: "Chapter 7 (Part 1): Product Strategy & Roadmapping",
                },
                summary: {
                    fa: "مبانی تدوین استراتژی محصول، تعیین اهداف کلان، انتخاب مخاطب هدف و پیوند چشم‌انداز با تصمیم‌های کوتاه‌مدت.",
                    en: "Core principles of product strategy, setting clear objectives, defining target segments, and linking vision to near-term choices.",
                },
                type: "hybrid",
                durationMinutes: 22,
                storage: "youtube",
                videoKey: "0MHUpDc2ffs",
                textContent: {
                    fa: `### نکات کلیدی این جلسه
استراتژی محصول یعنی تصمیم شفاف درباره اینکه **چه کاری انجام می‌دهیم** و مهم‌تر از آن **چه کاری انجام نمی‌دهیم**:
- **چشم‌انداز و اهداف کسب‌وکار:** تعریف جایگاه مطلوب محصول در افق میان‌مدت.
- **انتخاب‌های استراتژیک:** تمرکز منابع محدود روی بخش‌هایی از بازار که بیشترین ارزش را می‌سازند.
- **نقش نقشه راه:** نقشه راه ابزار روایت استراتژی است، نه فهرست قطعی از تاریخ تحویل فیچرها.

### تمرین عملی
در یک پاراگراف بنویسید: «ما برای [مخاطب مشخص] این [مشکل مهم] را با [رویکرد متمایز] حل می‌کنیم و فعلاً آگاهانه وارد [محدوده خارج از اسکوپ] نمی‌شویم.»`,
                    en: `### Key Takeaways
Product strategy is a deliberate set of choices about **what to do** — and even more importantly, **what not to do**:
- **Vision & business goals:** Defining where the product must win over the medium term.
- **Strategic focus:** Concentrating limited team capacity on high-leverage market segments.
- **Strategy-first roadmaps:** Using the roadmap to communicate direction and priorities rather than rigid feature deadlines.

### Practical Exercise
Draft a one-paragraph strategy statement specifying your target customer, core problem, differentiating bet, and one explicit non-goal.`,
                },
                attachments: [],
            },
            {
                id: "lesson-08",
                number: 8,
                module: {
                    fa: "بخش اول: فصل‌های اصلی کتاب راهنمای بقای مدیر محصول",
                    en: "Part 1: Core Book Chapters (PM Survival Guide)",
                },
                title: {
                    fa: "فصل هفتم (قسمت دوم): اجرا و هم‌راستاسازی نقشه راه محصول",
                    en: "Chapter 7 (Part 2): Building & Aligning the Product Roadmap",
                },
                summary: {
                    fa: "ساختاردهی عملی نقشه راه (Now / Next / Later)، اولویت‌بندی و ارائه شفاف به مدیران ارشد و تیم‌های اجرایی.",
                    en: "Structuring practical roadmaps (Now / Next / Later), prioritizing initiatives, and communicating clearly to executives and delivery teams.",
                },
                type: "hybrid",
                durationMinutes: 28,
                storage: "youtube",
                videoKey: "AWQPvXqc56c",
                textContent: {
                    fa: `### نکات کلیدی این جلسه
در ادامه فصل هفتم، به ساخت عملی نقشه راه و نحوه مدیریت تغییرات آن می‌پردازیم:
- **قالب Now / Next / Later:** تفکیک تعهدات قطعی کوتاه‌مدت از فرضیات و جهت‌گیری‌های میان‌مدت.
- **توجیه اولویت‌ها:** اتصال هر آیتم نقشه راه به یک خروجی (Outcome) یا فرضیه مشخص.
- **به‌روزرسانی منظم:** بازبینی دوره‌ای نقشه راه همزمان با دریافت داده‌های جدید از بازار.

### تمرین عملی
بک‌لاگ فعلی خود را به سه ستون «اکنون»، «بعدی» و «آینده» تقسیم کنید و برای هر مورد در ستون «اکنون» یک معیار موفقیت بنویسید.`,
                    en: `### Key Takeaways
Continuing Chapter 7, we turn strategy into an executable roadmap that stays adaptable:
- **Now / Next / Later format:** Separating committed near-term work from emerging bets.
- **Outcome-linked items:** Tying every roadmap theme to a measurable business or user outcome.
- **Living cadence:** Revisiting the roadmap regularly as new market evidence arrives.

### Practical Exercise
Sort your current initiatives into Now, Next, and Later columns, and attach one success metric to every item in Now.`,
                },
                attachments: [],
            },
            {
                id: "lesson-09",
                number: 9,
                module: {
                    fa: "بخش اول: فصل‌های اصلی کتاب راهنمای بقای مدیر محصول",
                    en: "Part 1: Core Book Chapters (PM Survival Guide)",
                },
                title: {
                    fa: "فصل هشتم: بعد از استراتژی چه اتفاقی می‌افتد؟",
                    en: "Chapter 8: After Strategy — Moving to Execution",
                },
                summary: {
                    fa: "تبدیل استراتژی به طرح کسب‌وکار، تعیین نیازمندی‌های بازار و آماده‌سازی محصول برای ورود به چرخه توسعه.",
                    en: "Translating product strategy into business cases, market requirements, and readiness criteria before entering development.",
                },
                type: "hybrid",
                durationMinutes: 18,
                storage: "youtube",
                videoKey: "REL1kdry8y4",
                textContent: {
                    fa: `### نکات کلیدی این جلسه
داشتن استراتژی خوب کافی نیست؛ پل میان استراتژی و کد زدن، تعریف شفاف فرصت و نیازمندی‌هاست:
- **طرح کسب‌وکار (Business Case):** بررسی هزینه، درآمد مورد انتظار، ریسک‌ها و فرضیات کلیدی پیش از سرمایه‌گذاری سنگین.
- **نیازمندی‌های مبتنی بر مسئله:** تمرکز بر «چه چیزی و چرا» پیش از قفل کردن جزئیات «چگونه».
- **آمادگی بین‌تیمی:** اطمینان از اینکه تیم‌های فنی، طراحی و عملیات درک مشترکی از هدف دارند.

### تمرین عملی
برای مهم‌ترین قابلیت پیش‌رو، یک صفحه خلاصه (One-Pager) شامل مسئله، مخاطب، فرضیه ارزش و ریسک اصلی بنویسید.`,
                    en: `### Key Takeaways
A clear strategy only pays off when bridged cleanly into execution before heavy engineering investment begins:
- **Lightweight business cases:** Sizing expected impact, costs, risks, and key assumptions up front.
- **Problem-first requirements:** Clarifying the "what" and "why" before locking into the "how."
- **Cross-functional readiness:** Confirming engineering, design, and operations share the same definition of done.

### Practical Exercise
Write a one-page brief for your top upcoming initiative covering the problem, target user, value hypothesis, and biggest risk.`,
                },
                attachments: [],
            },
            {
                id: "lesson-10",
                number: 10,
                module: {
                    fa: "بخش اول: فصل‌های اصلی کتاب راهنمای بقای مدیر محصول",
                    en: "Part 1: Core Book Chapters (PM Survival Guide)",
                },
                title: {
                    fa: "فصل نهم: توسعه و پرتاب محصول (Launch)",
                    en: "Chapter 9: Product Development & Successful Launch",
                },
                summary: {
                    fa: "همکاری نزدیک با تیم فنی در طول توسعه، برنامه‌ریزی پرتاب محصول (GTM) و هماهنگی واحدهای فروش و پشتیبانی.",
                    en: "Partnering effectively with engineering during build, designing your Go-To-Market launch plan, and preparing sales and support.",
                },
                type: "hybrid",
                durationMinutes: 39,
                storage: "youtube",
                videoKey: "WrNLI4Sh4nc",
                textContent: {
                    fa: `### نکات کلیدی این جلسه
پرتاب محصول صرفاً دکمه Deploy نیست؛ یک عملیات هماهنگ میان محصول، بازاریابی، فروش و پشتیبانی است:
- **همکاری در طول توسعه:** پاسخگویی سریع به ابهامات فنی و مدیریت تغییرات اسکوپ بدون افت کیفیت.
- **برنامه ورود به بازار (GTM):** تعریف پیام محصول، آموزش تیم فروش و آماده‌سازی راهنمای پشتیبانی.
- **لانچ مرحله‌ای:** استفاده از تست بتا و انتشار تدریجی برای کاهش ریسک و گرفتن بازخورد سریع.

### تمرین عملی
برای نسخه بعدی محصول خود یک چک‌لیست ساده ۵ موردی از کارهای پیش از پرتاب (فنی، محتوا، پشتیبانی، فروش و مانیتورینگ) آماده کنید.`,
                    en: `### Key Takeaways
Launching a product is far more than pushing code to production — it is a coordinated cross-functional rollout:
- **Build-phase partnership:** Resolving edge cases quickly and managing scope trade-offs transparently with engineering.
- **Go-To-Market readiness:** Aligning messaging, sales enablement, documentation, and support playbooks.
- **Phased rollouts:** Leveraging beta cohorts and staged releases to validate quality and reduce blast radius.

### Practical Exercise
Draft a concise 5-item launch checklist for your next release spanning engineering, messaging, support, sales, and monitoring.`,
                },
                attachments: [],
            },
            {
                id: "lesson-11",
                number: 11,
                module: {
                    fa: "بخش اول: فصل‌های اصلی کتاب راهنمای بقای مدیر محصول",
                    en: "Part 1: Core Book Chapters (PM Survival Guide)",
                },
                title: {
                    fa: "فصل دهم: بهره‌برداری از داده‌ها و اجرای تجاری محصول",
                    en: "Chapter 10: Leveraging Data & Commercial Execution",
                },
                summary: {
                    fa: "پایش عملکرد پس از لانچ، تحلیل شاخص‌های کلیدی (KPI)، بهینه‌سازی نرخ تبدیل و مدیریت چرخه عمر تجاری محصول.",
                    en: "Tracking post-launch performance, analyzing KPIs, optimizing commercial execution, and steering the product lifecycle with data.",
                },
                type: "hybrid",
                durationMinutes: 28,
                storage: "youtube",
                videoKey: "5BE0cwH8A04",
                textContent: {
                    fa: `### نکات کلیدی این جلسه
پس از پرتاب محصول، کار واقعی مدیر محصول با اندازه‌گیری و بهینه‌سازی مداوم آغاز می‌شود:
- **شاخص‌های پیشرو و پسرو:** تفکیک سیگنال‌های اولیه رفتار کاربر از نتایج نهایی مالی.
- **حلقه بازخورد داده:** ترکیب داده‌های کمی (قیف تبدیل، ریزش) با بازخورد کیفی پشتیبانی و فروش.
- **تصمیم درباره ادامه، اصلاح یا توقف:** استفاده از شواهد تجاری برای تخصیص بهینه منابع.

### تمرین عملی
سه شاخص کلیدی محصول خود (یک شاخص جذب/فعال‌سازی، یک شاخص نگه‌داشت و یک شاخص درآمدی) را مشخص و روند یک ماه اخیر آن‌ها را بررسی کنید.`,
                    en: `### Key Takeaways
After launch, the real product management work begins with rigorous measurement and iteration:
- **Leading vs. lagging indicators:** Pairing early behavioral signals with lagging revenue metrics.
- **Quantitative + qualitative loops:** Combining funnel/retention analytics with sales and support feedback.
- **Lifecycle decisions:** Using commercial data to double down, iterate, or sunset underperforming capabilities.

### Practical Exercise
Choose one activation, one retention, and one revenue metric for your product and review their last 30-day trend.`,
                },
                attachments: [],
            },
            {
                id: "lesson-12",
                number: 12,
                module: {
                    fa: "بخش اول: فصل‌های اصلی کتاب راهنمای بقای مدیر محصول",
                    en: "Part 1: Core Book Chapters (PM Survival Guide)",
                },
                title: {
                    fa: "فصل یازدهم: جمع‌بندی و مسیر رشد مدیر محصول",
                    en: "Chapter 11: Course Wrap-Up & PM Career Growth",
                },
                summary: {
                    fa: "جمع‌بندی چارچوب Survival Guide و نکات پایانی برای به‌کارگیری آموخته‌ها در محیط واقعی کار.",
                    en: "Final synthesis of the PM Survival Guide framework and practical advice for applying these habits in your day-to-day role.",
                },
                type: "hybrid",
                durationMinutes: 9,
                storage: "arvan",
                textContent: {
                    fa: `### نکات کلیدی این جلسه
این جلسه جمع‌بندی کل مسیر کتاب راهنمای بقای مدیر محصول است و روی سه عادت ماندگار تمرکز دارد:
- **مشتری‌محوری مداوم:** هر هفته زمان ثابتی برای گفت‌وگو با کاربران واقعی نگه دارید.
- **تفکر سیستمی در سازمان:** موفقیت محصول حاصل هم‌راستایی همه واحدهای کسب‌وکار است.
- **یادگیری پیوسته و بازخورد:** از هر چرخه پرتاب محصول برای بهبود فرآیند تصمیم‌گیری تیم استفاده کنید.

*(فایل ویدیویی این جلسه با نام \`Course 11.mp4\` در پوشه Mega دوره قرار دارد.)*`,
                    en: `### Key Takeaways
This closing chapter synthesizes the entire PM Survival Guide into three durable habits:
- **Continuous customer closeness:** Protecting weekly time on your calendar for real user conversations.
- **Systems thinking:** Remembering that product success depends on aligning every function in the company.
- **Iterative learning:** Using post-launch reviews to sharpen how your team makes decisions over time.

*(The video file for this lesson, \`Course 11.mp4\`, is available in the course Mega folder.)*`,
                },
                attachments: [],
            },
            {
                id: "lesson-13",
                number: 13,
                module: {
                    fa: "بخش دوم: تجربه‌های عملی مدیریت محصول",
                    en: "Part 2: Real-World PM Experience Notes",
                },
                title: {
                    fa: "تجربه عملی ۱: یک مدیر محصول در طول روز چه کاری انجام می‌دهد؟",
                    en: "Practical Note 1: What Does a PM Actually Do All Day?",
                },
                summary: {
                    fa: "مرور واقعی برنامه روزانه یک مدیر محصول؛ از جلسات هماهنگی و اولویت‌بندی تا کشف مشتری و تصمیم‌سازی.",
                    en: "A realistic walkthrough of a product manager's daily rhythm — from alignment meetings and triage to discovery and decision-making.",
                },
                type: "hybrid",
                durationMinutes: 12,
                storage: "youtube",
                videoKey: "9riOsLfRGcY",
                textContent: {
                    fa: `### نکات کلیدی این تجربه عملی
در فضای واقعی، روز یک مدیر محصول معمولاً پر از وقفه‌ها، سوالات بین‌تیمی و تصمیم‌های کوچک و بزرگ است:
- **مدیریت زمان و تمرکز:** تفکیک زمان کار عمیق (تحلیل و نوشتن) از زمان جلسات و پاسخگویی.
- **اولویت‌بندی روزانه:** نه گفتن محترمانه و مبتنی بر اولویت به درخواست‌های متفرقه.
- **ارتباط با واقعیت:** حفظ ارتباط روزمره با تیم پشتیبانی، داده‌های محصول و کاربران.

### تمرین عملی
تقویم هفته گذشته خود را مرور کنید و درصد زمانی را که صرف «کار استراتژیک» در برابر «آتش‌نشانی روزمره» کرده‌اید محاسبه کنید.`,
                    en: `### Key Takeaways
In real organizations, a PM's day is often fragmented by interruptions, cross-team questions, and rapid trade-offs:
- **Protecting focus:** Separating deep work blocks (writing, analysis, strategy) from reactive meetings.
- **Daily triage:** Saying no clearly and respectfully to low-leverage ad-hoc requests.
- **Staying grounded:** Checking live metrics, support queues, and customer feedback every week.

### Practical Exercise
Audit last week's calendar and estimate what percentage of your hours went to proactive discovery/strategy versus reactive firefighting.`,
                },
                attachments: [],
            },
            {
                id: "lesson-14",
                number: 14,
                module: {
                    fa: "بخش دوم: تجربه‌های عملی مدیریت محصول",
                    en: "Part 2: Real-World PM Experience Notes",
                },
                title: {
                    fa: "تجربه عملی ۲: یک ماه اول یک مدیر محصول",
                    en: "Practical Note 2: Surviving Your First Month as a PM",
                },
                summary: {
                    fa: "اقدامات کلیدی در ۳۰ روز اول ورود به یک تیم یا شرکت جدید؛ گوش دادن، شناخت محصول و ساختن اعتماد اولیه.",
                    en: "High-leverage moves during your first 30 days in a new PM role: listening deeply, learning the product, and earning early trust.",
                },
                type: "hybrid",
                durationMinutes: 13,
                storage: "youtube",
                videoKey: "AT6BLipsw8E",
                textContent: {
                    fa: `### نکات کلیدی این تجربه عملی
بزرگ‌ترین اشتباه در ماه اول، تلاش برای ایجاد تغییرات بزرگ قبل از درک کامل محیط است:
- **اول گوش دهید، بعد نسخه بپیچید:** گفت‌وگوی یک‌به‌یک با اعضای تیم، ذی‌نفعان و مشتریان.
- **استفاده واقعی از محصول:** تجربه تمام مسیرهای کاربری مثل یک مشتری تازه.
- **برد کوچک و سریع:** حل یک مشکل کوچک ولی ملموس برای ساختن اعتماد اولیه.

### تمرین عملی
اگر به تیم تازه‌ای پیوسته‌اید (یا محصول جدیدی گرفته‌اید)، فهرست ۵ سوال کلیدی خود را برای جلسات آشنایی با تیم آماده کنید.`,
                    en: `### Key Takeaways
The most common first-month mistake is proposing sweeping changes before understanding the context:
- **Listen before prescribing:** Running 1-on-1 listening tours across your team, stakeholders, and customers.
- **Dogfood the product:** Walking through key user journeys firsthand as a new customer.
- **Early small win:** Delivering one visible, low-risk improvement to build momentum and credibility.

### Practical Exercise
Write five focused listening questions to ask engineering, design, sales, and support leads when taking ownership of a product.`,
                },
                attachments: [],
            },
            {
                id: "lesson-15",
                number: 15,
                module: {
                    fa: "بخش دوم: تجربه‌های عملی مدیریت محصول",
                    en: "Part 2: Real-World PM Experience Notes",
                },
                title: {
                    fa: "تجربه عملی ۳: ترفندهایی برای سریع‌تر جا افتادن در نقش مدیر محصول",
                    en: "Practical Note 3: Practical Shortcuts to Ramp Up Faster as a PM",
                },
                summary: {
                    fa: "عادت‌های کاربردی برای شناخت سریع کسب‌وکار، هم‌راستایی با تیم و افزایش اثرگذاری در هفته‌های نخست.",
                    en: "Practical habits to understand the business faster, align with teammates, and increase your impact early on.",
                },
                type: "hybrid",
                durationMinutes: 9,
                storage: "youtube",
                videoKey: "pXpR2Ywi3iM",
                textContent: {
                    fa: `### نکات کلیدی این تجربه عملی
- **مستندسازی شفاف:** نوشتن خلاصه جلسات و تصمیم‌های کلیدی باعث می‌شود مرجع قابل اعتماد تیم شوید.
- **خواندن گزارش‌های قدیمی:** مرور تصمیم‌های قبلی و دلیل شکست یا موفقیت آن‌ها از تکرار اشتباه جلوگیری می‌کند.
- **درخواست بازخورد سریع:** پرسیدن منظم از همکاران درباره نحوه همکاری و نقاط قابل بهبود.

### تمرین عملی
در جلسه بعدی تیم، یک خلاصه ۳ خطی از «تصمیم، دلیل، و گام بعدی» را بلافاصله بعد از جلسه برای اعضا ارسال کنید.`,
                    en: `### Key Takeaways
- **Crisp written summaries:** Capturing decisions and rationale quickly turns you into a trusted source of clarity.
- **Learning from history:** Reading past specs and postmortems prevents repeating old mistakes.
- **Fast feedback loops:** Asking peers early what helps them work best with you.

### Practical Exercise
After your next cross-functional meeting, send a three-line recap stating the decision, rationale, and owner of the next step.`,
                },
                attachments: [],
            },
            {
                id: "lesson-16",
                number: 16,
                module: {
                    fa: "بخش دوم: تجربه‌های عملی مدیریت محصول",
                    en: "Part 2: Real-World PM Experience Notes",
                },
                title: {
                    fa: "تجربه عملی ۴: کار کردن با تیم محصول بدون داشتن آتوریتی رسمی",
                    en: "Practical Note 4: Working With Product Teams Without Authority",
                },
                summary: {
                    fa: "تجربه‌های واقعی از همکاری سازنده با مهندسان و طراحان وقتی هیچ اختیار دستوری مستقیم ندارید.",
                    en: "Real-world lessons on earning respect and driving execution with engineers and designers without formal reporting lines.",
                },
                type: "hybrid",
                durationMinutes: 7,
                storage: "youtube",
                videoKey: "bhLpISyu7ss",
                textContent: {
                    fa: `### نکات کلیدی این تجربه عملی
- **توضیح «چرا» به جای دستور «چگونه»:** وقتی تیم مسئله کاربر را عمیق بفهمد، راه‌حل‌های خلاقانه‌تری پیدا می‌کند.
- **حذف موانع تیم:** بخشی از ارزش مدیر محصول، برداشتن ابهامات و مدیریت فشارهای بیرونی است.
- **احترام به تخصص اعضا:** شریک کردن تیم فنی و طراحی در کشف و برآورد واقعی کارها.

### تمرین عملی
در تعریف تسک یا فیچر بعدی، قبل از نوشتن راه‌حل پیشنهادی، یک بند واضح درباره «مسئله کاربر و اثر مورد انتظار» بنویسید.`,
                    en: `### Key Takeaways
- **Lead with "why", not "how":** Teams build far better solutions when they deeply understand the customer problem.
- **Remove blockers:** Earning trust by clearing ambiguity and shielding the team from unnecessary churn.
- **Respect craft:** Treating engineers and designers as co-creators during discovery, not just ticket executors.

### Practical Exercise
Before writing a solution spec for your next feature, write one clear paragraph explaining the user pain and expected outcome.`,
                },
                attachments: [],
            },
            {
                id: "lesson-17",
                number: 17,
                module: {
                    fa: "بخش دوم: تجربه‌های عملی مدیریت محصول",
                    en: "Part 2: Real-World PM Experience Notes",
                },
                title: {
                    fa: "تجربه عملی ۵: نقش مشتری در مدیریت محصول",
                    en: "Practical Note 5: The Role of the Customer in Product Management",
                },
                summary: {
                    fa: "چالش‌های واقعی شنیدن صدای مشتری در ایران و توازن میان درخواست‌های مستقیم کاربر با استراتژی بلندمدت.",
                    en: "Real lessons on listening to customers closely while balancing direct feature requests against long-term product strategy.",
                },
                type: "hybrid",
                durationMinutes: 11,
                storage: "youtube",
                videoKey: "6pMd6eBObgs",
                textContent: {
                    fa: `### نکات کلیدی این تجربه عملی
- **همه درخواست‌های مشتری، نیاز واقعی نیستند:** پشت هر پیشنهاد فیچر، یک مشکل ریشه‌ای پنهان است که باید کشف شود.
- **مشتری‌های پرسروصدا در برابر اکثریت خاموش:** تصمیم‌گیری بر اساس الگوهای تکرارشونده، نه فقط یک ایمیل یا تیکت عصبانی.
- **بستن حلقه بازخورد:** اطلاع دادن به کاربر وقتی مشکلی که گزارش کرده برطرف می‌شود.

### تمرین عملی
سه درخواست اخیر مشتریان را بررسی کنید و به‌جای خود فیچر، «مسئله ریشه‌ای» پشت هر درخواست را در یک جمله بنویسید.`,
                    en: `### Key Takeaways
- **Requests vs. real needs:** Behind every requested feature sits an underlying problem waiting to be uncovered.
- **Vocal minority vs. silent majority:** Prioritizing recurring patterns rather than reacting to the loudest ticket.
- **Closing the feedback loop:** Following up with users when their reported issue is solved.

### Practical Exercise
Take three recent customer requests and rewrite each one as the underlying problem it is trying to solve.`,
                },
                attachments: [],
            },
            {
                id: "lesson-18",
                number: 18,
                module: {
                    fa: "بخش دوم: تجربه‌های عملی مدیریت محصول",
                    en: "Part 2: Real-World PM Experience Notes",
                },
                title: {
                    fa: "تجربه عملی ۶: فرآیند توسعه محصول در دنیای واقعی",
                    en: "Practical Note 6: Product Development Process in Practice",
                },
                summary: {
                    fa: "نگاهی عملی به چرخه توسعه محصول از کشف و طراحی تا تحویل، تست و بهبود پس از انتشار.",
                    en: "A practical look at the product development flow from discovery and design through delivery, QA, and post-launch iteration.",
                },
                type: "hybrid",
                durationMinutes: 8,
                storage: "youtube",
                videoKey: "DtrUJ4LxDyQ",
                textContent: {
                    fa: `### نکات کلیدی این تجربه عملی
- **فرآیند در خدمت خروجی است:** هیچ متدولوژی آماده (Scrum / Kanban) به‌تنهایی تضمین‌کننده محصول خوب نیست.
- **کشف و تحویل همزمان:** جلو بردن کارهای تحقیق و طراحی یک قدم جلوتر از اسپرینت مهندسی.
- **تحویل کوچک و مداوم:** کاهش ریسک و دریافت بازخورد واقعی از بازار با نسخه‌های کوچک‌تر.

### تمرین عملی
یک گلوگاه تکرارشونده در مسیر تبدیل ایده به فیچر زنده در تیم خود پیدا کنید و یک تغییر ساده برای کاهش آن پیشنهاد دهید.`,
                    en: `### Key Takeaways
- **Process serves outcomes:** No framework (Scrum, Kanban, etc.) guarantees good products on its own.
- **Dual-track flow:** Keeping discovery and design one step ahead of engineering execution.
- **Smaller, faster releases:** Reducing risk and accelerating real market feedback through smaller slices.

### Practical Exercise
Identify one recurring bottleneck in your team's idea-to-production flow and propose one lightweight experiment to remove it.`,
                },
                attachments: [],
            },
            {
                id: "lesson-19",
                number: 19,
                module: {
                    fa: "بخش سوم: کارگاه‌ها و وبینارهای ضبط‌شده",
                    en: "Part 3: Recorded Workshops & Webinars",
                },
                title: {
                    fa: "کارگاه نقشه راه برای مدیران محصول (قسمت اول)",
                    en: "Workshop: Product Roadmapping for PMs (Part 1)",
                },
                summary: {
                    fa: "بخش اول کارگاه عملی طراحی نقشه راه محصول شامل مبانی استراتژیک، انتخاب اهداف و بررسی مثال‌های واقعی.",
                    en: "Part 1 of the hands-on product roadmapping workshop covering strategic foundations, goal setting, and real-world examples.",
                },
                type: "hybrid",
                durationMinutes: 120,
                storage: "youtube",
                videoKey: "5VBjyIHqNa8",
                textContent: {
                    fa: `### درباره این کارگاه
در قسمت اول کارگاه عملی **نقشه راه محصول**، با تمرکز بر تجربه‌های واقعی تیم‌های ایرانی، ساختار طراحی یک نقشه راه شفاف و قابل دفاع در برابر ذی‌نفعان مرور می‌شود.

### سرفصل‌ها
- تفاوت نقشه راه محصول با گانت‌چارت پروژه
- پیوند استراتژی و اولویت‌های فصلی
- پاسخ به پرسش‌های عملی شرکت‌کنندگان`,
                    en: `### About This Workshop
In Part 1 of the hands-on **Product Roadmapping** workshop, we walk through how to design clear, stakeholder-ready roadmaps grounded in real team dynamics.

### Topics Covered
- Product roadmaps vs. project Gantt charts
- Connecting strategy to quarterly priorities
- Live Q&A and practical examples`,
                },
                attachments: [],
            },
            {
                id: "lesson-20",
                number: 20,
                module: {
                    fa: "بخش سوم: کارگاه‌ها و وبینارهای ضبط‌شده",
                    en: "Part 3: Recorded Workshops & Webinars",
                },
                title: {
                    fa: "کارگاه نقشه راه برای مدیران محصول (قسمت دوم)",
                    en: "Workshop: Product Roadmapping for PMs (Part 2)",
                },
                summary: {
                    fa: "بخش دوم کارگاه عملی نقشه راه محصول با تمرکز بر اولویت‌بندی، مدیریت تغییرات و پرسش و پاسخ.",
                    en: "Part 2 of the hands-on product roadmapping workshop focusing on prioritization, handling changes, and live Q&A.",
                },
                type: "hybrid",
                durationMinutes: 56,
                storage: "youtube",
                videoKey: "2WQIUZ0qBqA",
                textContent: {
                    fa: `### درباره این کارگاه
در ادامه قسمت اول، روی چالش‌های اجرایی نگه‌داری نقشه راه و مدیریت درخواست‌های پیش‌بینی‌نشده کار می‌شود.

### سرفصل‌ها
- روش‌های عملی اولویت‌بندی در شرایط کمبود منابع
- هم‌راستا کردن تیم‌های فنی و تجاری هنگام تغییر برنامه
- جمع‌بندی و پاسخ به سوالات شرکت‌کنندگان`,
                    en: `### About This Workshop
Continuing Part 1, this session tackles the operational reality of maintaining a roadmap amid changing priorities.

### Topics Covered
- Practical prioritization under constrained resources
- Aligning technical and business teams during shifts
- Wrap-up and participant Q&A`,
                },
                attachments: [],
            },
            {
                id: "lesson-21",
                number: 21,
                module: {
                    fa: "بخش سوم: کارگاه‌ها و وبینارهای ضبط‌شده",
                    en: "Part 3: Recorded Workshops & Webinars",
                },
                title: {
                    fa: "کارگاه گوش دادن برای مدیران محصول (قسمت اول)",
                    en: "Workshop: Active Listening for Product Managers (Part 1)",
                },
                summary: {
                    fa: "بخش اول وبینار مهارت گوش دادن موثر در کشف نیاز مشتری، مصاحبه و جلسات هم‌راستاسازی تیمی.",
                    en: "Part 1 of the webinar on active listening skills for customer discovery, interviews, and cross-functional alignment.",
                },
                type: "hybrid",
                durationMinutes: 70,
                storage: "youtube",
                videoKey: "bWsAf1ZBbFU",
                textContent: {
                    fa: `### درباره این کارگاه
گوش دادن فعال یکی از تعیین‌کننده‌ترین مهارت‌های مدیر محصول برای کشف نیازهای ناگفته کاربر و کاهش اصطکاک سازمانی است.

### سرفصل‌ها
- خطاهای رایج شنیدن در جلسات مصاحبه و تیمی
- پرسیدن سوالات باز و عمیق بدون جهت‌دهی
- تمرین‌های عملی گوش دادن فعال`,
                    en: `### About This Workshop
Active listening is one of the highest-leverage PM skills for surfacing unspoken customer needs and reducing team friction.

### Topics Covered
- Common listening traps in interviews and meetings
- Asking open, non-leading follow-up questions
- Practical listening exercises`,
                },
                attachments: [],
            },
            {
                id: "lesson-22",
                number: 22,
                module: {
                    fa: "بخش سوم: کارگاه‌ها و وبینارهای ضبط‌شده",
                    en: "Part 3: Recorded Workshops & Webinars",
                },
                title: {
                    fa: "کارگاه گوش دادن برای مدیران محصول (قسمت دوم)",
                    en: "Workshop: Active Listening for Product Managers (Part 2)",
                },
                summary: {
                    fa: "بخش دوم وبینار گوش دادن فعال با بررسی مثال‌های عملی و پاسخ به چالش‌های شرکت‌کنندگان.",
                    en: "Part 2 of the active listening webinar featuring practical examples and live discussion of real PM challenges.",
                },
                type: "hybrid",
                durationMinutes: 43,
                storage: "youtube",
                videoKey: "U3lkvVHQ3yo",
                textContent: {
                    fa: `### درباره این کارگاه
در قسمت دوم وبینار گوش دادن، نحوه تبدیل اطلاعات شنیده‌شده به تصمیم‌های شفاف محصولی بررسی می‌شود.

### سرفصل‌ها
- جمع‌بندی و بازتاب صحیح (Paraphrasing) در جلسات حساس
- کشف تعارض‌های پنهان میان ذی‌نفعان
- پرسش و پاسخ عملی`,
                    en: `### About This Workshop
Part 2 turns listening into clear product alignment and sharper decision-making.

### Topics Covered
- Summarizing and paraphrasing effectively in high-stakes meetings
- Surfacing hidden stakeholder conflicts early
- Live Q&A`,
                },
                attachments: [],
            },
            {
                id: "lesson-23",
                number: 23,
                module: {
                    fa: "بخش سوم: کارگاه‌ها و وبینارهای ضبط‌شده",
                    en: "Part 3: Recorded Workshops & Webinars",
                },
                title: {
                    fa: "وبینار: مدیر محصول یا مدیر پروژه؟ بررسی تجربه‌های عملی در ایران",
                    en: "Webinar: Product Manager vs. Project Manager (Real Experiences)",
                },
                summary: {
                    fa: "مقایسه عملی مسئولیت‌ها، دغدغه‌ها و تفاوت‌های مدیر محصول و مدیر پروژه در شرکت‌ها و استارتاپ‌های واقعی.",
                    en: "A practical comparison of responsibilities, mindset, and day-to-day differences between product managers and project managers.",
                },
                type: "hybrid",
                durationMinutes: 93,
                storage: "youtube",
                videoKey: "X6nj-fRDOfY",
                textContent: {
                    fa: `### درباره این وبینار
در بسیاری از سازمان‌ها مرز میان مدیریت محصول و مدیریت پروژه مبهم است. این وبینار با تکیه بر تجربه‌های عملی این دو نقش را شفاف می‌کند.

### سرفصل‌ها
- تفاوت تمرکز بر خروجی (Outcome) در برابر تحویل به موقع (Output)
- هم‌پوشانی‌ها و همکاری سازنده PM و PjM
- تجربه‌های واقعی و پاسخ به سوالات شرکت‌کنندگان`,
                    en: `### About This Webinar
In many organizations the line between product management and project management blurs. This session clarifies both roles using real-world examples.

### Topics Covered
- Focusing on outcomes vs. on-time outputs
- How PMs and project managers collaborate effectively
- Real experiences and live Q&A`,
                },
                attachments: [],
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
