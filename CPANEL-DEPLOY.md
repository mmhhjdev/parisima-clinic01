# راهنمای دیپلوی سایت کلینیک پری‌سیما روی هاست cPanel

سایت کلینیک به‌صورت **Static Pre-Rendered SEO** ساخته می‌شود؛ یعنی تمام صفحات خدمات، مقالات، سه‌زبان (`fa` / `ar` / `en`)، فایل‌های `sitemap.xml`، `robots.txt`، `404.html` و تنظیمات `.htaccess` داخل پوشه `dist/` خروجی گرفته می‌شوند و به Node.js یا دیتابیس MySQL روی هاست نیازی ندارند.

---

## ۱. پیش‌نیاز پیش از بیلد نهایی

در زمان اجرای دستور بیلد (`npm run build`)، متغیرهای عمومی Supabase باید در فایل `.env` (در کنار `package.json`) یا محیط CI تنظیم شده باشند تا فرم نوبت‌دهی، نظرات و پرسش‌وپاسخ متصل شوند:

```env
VITE_SUPABASE_URL=https://zrdyxgctmgaygtnxozpu.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
```

---

## ۲. مراحل آپلود روی cPanel (File Manager)

1. دستور `npm run build` را اجرا کنید (یا از فایل آماده `parisima-clinic-cpanel.zip` استفاده کنید).
2. وارد **cPanel → File Manager → `public_html`** شوید.
3. در تنظیمات File Manager (**Settings** در گوشه بالا راست)، گزینه **Show Hidden Files (dotfiles)** را فعال کنید تا فایل `.htaccess` قابل مشاهده باشد.
4. فایل‌های قدیمی داخل `public_html` را پاک یا بکاپ‌گیری کنید (مراقب پوشه‌های سیستمی مثل `.well-known` باشید).
5. محتویات پوشه `dist/` (یا فایل `parisima-clinic-cpanel.zip`) را در ریشه `public_html` آپلود و **Extract** کنید.
   - بررسی کنید فایل‌های `index.html`، `.htaccess`، `404.html`، `sitemap.xml`، `robots.txt` و پوشه‌های `assets/`، `images/`، `services/`، `articles/`، `ar/` و `en/` مستقیماً داخل `public_html/` قرار گرفته باشند (نه داخل یک زیرپوشه `dist/`).

---

## ۳. تنظیمات ضروری در cPanel پس از انتقال دامنه

1. **SSL / AutoSSL**: در بخش `SSL/TLS Status` گواهی SSL رایگان دامنه (`parisima-clinic.ir` و `www.parisima-clinic.ir`) را فعال کنید. فایل `.htaccess` به‌صورت خودکار تمام درخواست‌های `http` و `www` را با کد **301** به `https://parisima-clinic.ir` منتقل می‌کند.
2. **تست ریدایرکت‌ها و مسیرها پس از انتقال DNS**:
   - `https://parisima-clinic.ir/` → کد 200
   - `https://parisima-clinic.ir/services/prp/` → کد 200
   - `https://parisima-clinic.ir/services/prf/` → کد 200
   - `https://parisima-clinic.ir/services/melasma-treatment/` → کد 200
   - `https://parisima-clinic.ir/services/hair-loss-treatment/` → کد 200
   - `https://parisima-clinic.ir/articles/prp-vs-prf-difference/` → کد 200
   - `https://parisima-clinic.ir/articles/glp1-anesthesia-risk/` → ریدایرکت 301 به `/articles/`
   - `https://parisima-clinic.ir/services/faq/` → ریدایرکت 301 به `/faq/`
   - یک نشانی نامعتبر مثل `/test-not-found/` → کد 404 به همراه صفحه `/404.html`
3. **Google Search Console**: پس از انتقال دامنه و پایدار شدن DNS، نقشه سایت `https://parisima-clinic.ir/sitemap.xml` را دوباره در سرچ کنسول ثبت کنید.
