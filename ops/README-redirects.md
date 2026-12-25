# راهنمای فعال‌سازی ریدایرکت‌های HTTP 301 روی Cloudflare

فایل [`cloudflare-bulk-redirects.csv`](./cloudflare-bulk-redirects.csv) از تمام `aliases` فعال سایت (صفحات `meta http-equiv="refresh"` تولیدشده توسط Hugo) استخراج و پس از یکسان‌سازی و حذف تکراری‌ها با فرمت رسمی **Cloudflare Bulk Redirects** (بدون ردیف هدر) تولید شده است.

## مراحل فعال‌سازی در داشبورد Cloudflare (حدود ۲ دقیقه)

1. وارد داشبورد Cloudflare شوید و روی **Manage Account → Bulk Redirects** بروید (یا در سطح اکانت: **Rules → Redirect Rules → Bulk Redirect Lists**).
2. روی **Create Bulk Redirect List** کلیک کنید و نامی مثل `theminiceo-legacy-301` انتخاب کنید.
3. فایل `ops/cloudflare-bulk-redirects.csv` را آپلود کنید.
   * ستون‌ها به ترتیب رسمی Cloudflare هستند: `source_url,target_url,status_code,preserve_query_string,include_subdomains,subpath_matching,preserve_path_suffix`
   * همه ریدایرکت‌ها `301` با `preserve_query_string = TRUE` هستند.
   * ردیف هدر ندارد (مطابق مستندات رسمی Cloudflare).
4. پس از ساخت لیست، روی **Create Bulk Redirect Rule** کلیک کنید، لیست `theminiceo-legacy-301` را متصل کرده و **Deploy** بزنید.

## نکته برای تست بعد از Deploy

برای نمونه روی این URLهای پرکلیک باید کد `301` و هدر `Location` به مسیر جدید برگردد:

* `https://theminiceo.ir/product-skills/workplace-politics/` → `https://theminiceo.ir/docs/archive/workplace-politics/`
* `https://theminiceo.ir/product-articles/prd/` → `https://theminiceo.ir/docs/archive/prd/`
* `https://theminiceo.ir/teamwork/who-is-cofounder/` → `https://theminiceo.ir/docs/archive/who-is-cofounder/`
* `https://theminiceo.ir/downloads/storytelling-with-data/` → `https://theminiceo.ir/docs/books/storytelling-with-data/`
* `https://theminiceo.ir/downloads/%DA%A9%D8%AA%D8%A7%D8%A8-inspired/` → `https://theminiceo.ir/docs/books/%DA%A9%D8%AA%D8%A7%D8%A8-inspired/`

## نکته تکمیلی درباره `dl.theminiceo.ir`

فایل‌های PDF خام روی `dl.theminiceo.ir` در حال حاضر مستقیماً در گوگل ایندکس شده‌اند. بعد از بستن دسترسی عمومی یا سرو پشت Worker، حتماً هدر `X-Robots-Tag: noindex` را در Cloudflare **Transform Rules → Modify Response Header** برای هاست `dl.theminiceo.ir` تنظیم کنید تا گوگل فایل‌های PDF خام را به جای صفحات کتاب نمایش ندهد.
