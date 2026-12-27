# Debagz Games — Official Website

سایت رسمی **دباگز گیمز** — استودیوی مستقل بازی‌سازی — ساخته‌شده با HTML5، CSS3 و جاوااسکریپت خالص (بدون هیچ فریم‌ورک یا مرحلهٔ Build) برای انتشار روی **GitHub Pages**.

> **نسخهٔ آنلاین:** `https://debagzgames.github.io/Debagz-Gamaes/`
> **مخزن:** `DebagzGames/Debagz-Gamaes` (شاخهٔ `main`)

این پوشه (`Debagz-Games`) نسخهٔ کامل و اصلی پروژه است و همان چیزی است که باید در GitHub آپلود شود.

---

## ۱) صفحه‌ها / Pages

| فایل | توضیح |
| --- | --- |
| `index.html` | صفحهٔ اصلی: هیرو با آرت‌ورک EMBER، دربارهٔ استودیو، سه ستون، مرحلهٔ فعلی، **تازه‌ترین‌های اتاق خبر (جدید)** و CTA |
| `about.html` | دربارهٔ استودیو، اصول، نقشهٔ راه |
| `games.html` | جهان‌های در حال شکل‌گیری، **کتابخانهٔ بازی‌ها (`#library` — جدید)**، حوزه‌های تمرکز |
| `software.html` | **کتابخانهٔ نرم‌افزارها و ابزارها (جدید)** |
| `news.html` | **اتاق خبر: اخبار، بررسی‌ها و دفترچهٔ توسعه (جدید)** — با فیلتر دسته‌بندی و جست‌وجو |
| `article.html?slug=…` | **صفحهٔ اختصاصی هر مطلب (جدید)** — از روی `data/news.js` ساخته می‌شود |
| `project.html?kind=game\|software&slug=…` | **صفحهٔ اختصاصی هر بازی یا نرم‌افزار (جدید)** — گالری تصاویر، مشخصات، لینک‌ها |
| `contact.html` | ارتباط و همکاری (فرم بر پایهٔ `mailto`) |

صفحه‌های `article.html` و `project.html` قالب خالی هستند و محتوایشان را جاوااسکریپت از فایل‌های داده می‌سازد؛ کافی است داده‌ها را وارد کنید، بدون دست‌زدن به HTML.

---

## ۲) ساختار پوشه‌ها

```text
Debagz-Games/
├─ index.html, about.html, games.html, software.html,
│  news.html, article.html, project.html, contact.html
├─ css/
│  ├─ global.css         متغیرها، ریست، فونت‌ها، ابزارهای پایه
│  ├─ components.css     هدر، منو، دکمه‌ها، فوتر
│  ├─ home.css           استایل‌های صفحهٔ اصلی (شامل نوار اتاق خبر)
│  ├─ pages.css          صفحات داخلی، کارت‌ها، فیلترها، مقاله، پروژه، گالری، Lightbox
│  └─ responsive.css     همهٔ بریک‌پوینت‌ها (از ۱۹۲۰ تا ۳۵۰ پیکسل)
├─ js/
│  ├─ site.config.js     ایمیل، شبکه‌های اجتماعی، متن‌های کوچک
│  ├─ navigation.js      منوی موبایل، Escape، فوکوس‌ترپ، نوار پیشرفت اسکرول
│  ├─ animations.js      انیمیشن‌های ورود با IntersectionObserver + refresh()
│  ├─ collections.js     رندر داده‌محور اخبار/بازی‌ها/نرم‌افزارها، فیلتر، جست‌وجو، لایت‌باکس
│  └─ main.js            اتصال تنظیمات، کپی ایمیل، فرم تماس
├─ data/
│  ├─ news.js            ← مطالب اتاق خبر را اینجا اضافه کنید
│  ├─ games.js           ← بازی‌های ساخته‌شده را اینجا اضافه کنید
│  └─ software.js        ← نرم‌افزارهای ساخته‌شده را اینجا اضافه کنید
├─ assets/
│  ├─ logo/              لوگوی اصلی و نشان‌ها
│  ├─ images/            آرت‌ورک‌ها + پوشه‌های خبر/بازی/نرم‌افزار
│  │  ├─ news/           تصاویر اخبار (README دارد)
│  │  ├─ games/          تصاویر بازی‌ها (README دارد)
│  │  └─ software/       تصاویر نرم‌افزارها (README دارد)
│  ├─ fonts/             Bebas Neue، Space Grotesk، Space Mono، Vazirmatn
│  └─ icons/             فاوآیکون‌ها
├─ sitemap.xml, robots.txt, site.webmanifest, .nojekyll
└─ README.md
```

فایل‌های `data/*.js` در نسخهٔ تحویلی **خالی** هستند (فقط نمونه‌های کامنت‌شده دارند) تا هیچ محتوای ساختگی به‌عنوان محتوای واقعی منتشر نشود. صفحه‌ها در حالت خالی هم طراحی کامل و حرفه‌ای دارند (Empty State).

---

## ۳) افزودن مطلب به اتاق خبر (News / Review / Devlog)

۱. عکس کاور را با ابعاد پیشنهادی **۱۶۰۰×۹۰۰** در `assets/images/news/` بگذارید (مثلاً `my-story.webp`).
۲. فایل `data/news.js` را باز کنید. داخل `[ ... ]` نمونهٔ کامنت‌شده را کپی کنید، علائم `//` ابتدای خطوط را بردارید و مقادیر را عوض کنید.
۳. ذخیره کنید — مطلب خودکار در این بخش‌ها ظاهر می‌شود:
   - نوار «LATEST FROM THE STUDIO» در صفحهٔ اصلی (۳ مطلب تازه‌تر)
   - فهرست `news.html` با فیلتر دسته‌بندی و جست‌وجو
   - صفحهٔ اختصاصی `article.html?slug=your-slug`

### فیلدهای `data/news.js`

| فیلد | الزامی | توضیح |
| --- | --- | --- |
| `slug` | بله | شناسهٔ یکتا با حروف کوچک انگلیسی و خط تیره؛ در URL می‌آید |
| `category` | بله | `news` (اخبار) / `review` (بررسی و نقد) / `devlog` (دفترچهٔ توسعه). دستهٔ جدید هم مجاز است و چیپ فیلترش خودکار ساخته می‌شود |
| `title` | بله | تیتر انگلیسی (بزرگ، با فونت Bebas Neue) |
| `titleFa` | خیر | تیتر فارسی |
| `excerpt` | خیر | خلاصهٔ انگلیسی (۱ تا ۲ جمله) |
| `excerptFa` | خیر | خلاصهٔ فارسی |
| `date` | خیر | تاریخ انتشار به شکل `YYYY-MM-DD` — جدیدترین‌ها اول مرتب می‌شوند |
| `author` | خیر | نویسنده / استودیو |
| `readingTime` | خیر | زمان مطالعه به دقیقه؛ اگر ننویسید از روی متن حساب می‌شود |
| `cover` | خیر | مسیر کاور؛ اگر نباشد یا فایل پیدا نشود، تصویر جایگزین برند نمایش داده می‌شود |
| `coverAlt` | خیر | متن جایگزین تصویر (برای دسترس‌پذیری و سئو) |
| `tags` | خیر | آرایهٔ برچسب‌ها مثل `['Devlog', 'Art']` |
| `featured` | خیر | `true` → به‌عنوان کارت بزرگ Featured بالای فهرست (وقتی فیلتر روی ALL است) |
| `body` | خیر | متن کامل مطلب به‌صورت HTML. داخل آن می‌توانید از `h2`، `h3`، `p`، `ul`، `ol`، `figure`، `blockquote`، `strong`، `a` استفاده کنید |

**نکته‌های نگارش `body`:**

- برای پاراگراف فارسی داخل متن انگلیسی، صفت‌ها را بگذارید:
  `<p lang="fa" dir="rtl">متن فارسی…</p>`
  همین طور برای تیتر: `<h2 lang="fa" dir="rtl">تیتر فارسی</h2>` — استایل راست‌به‌چپ و فونت وزیرمتن خودکار اعمال می‌شود.
- برای تصویر داخل متن:
  `<figure><img src="assets/images/news/pic.webp" alt="…" width="1600" height="900" loading="lazy" decoding="async"><figcaption>توضیح</figcaption></figure>`
- فیلدهای ساده (مثل `title` و `excerpt`) به‌صورت امن Escape می‌شوند و نباید در آن‌ها HTML بنویسید؛ فقط `body` به‌صورت HTML خام رندر می‌شود.

---

## ۴) افزودن بازی (Games)

۱. کاور (۱۶۰۰×۹۰۰) و اسکرین‌شات‌ها را در `assets/images/games/` بگذارید.
۲. در `data/games.js` نمونهٔ کامنت‌شده را از کامنت خارج کرده و ویرایش کنید.
۳. نتیجه: کارت بازی در بخش **«GAMES WE'VE BUILT»** در `games.html#library` ظاهر می‌شود و صفحهٔ آن در `project.html?kind=game&slug=your-slug` ساخته می‌شود.

### فیلدهای `data/games.js`

| فیلد | توضیح |
| --- | --- |
| `slug` | شناسهٔ یکتا (حروف کوچک انگلیسی و خط تیره) |
| `title` / `titleFa` | نام بازی (انگلیسی / فارسی اختیاری) |
| `tagline` / `taglineFa` | یک جمله معرفی (انگلیسی / فارسی اختیاری) |
| `status` | `released` (منتشر شده) / `demo` / `beta` / `in-development` (در حال توسعه) / `in-planning` (در حال برنامه‌ریزی) |
| `genre` | ژانر (مثلاً `Action RPG`) |
| `platforms` | آرایهٔ پلتفرم‌ها مثل `['PC', 'PlayStation 5']` |
| `year` | سال یا `TBA` |
| `version` | نسخه (اختیاری) |
| `cover` / `coverAlt` | تصویر کاور و متن جایگزین (اختیاری؛ جایگزین خودکار در صورت نبودن) |
| `description` / `descriptionFa` | معرفی کامل‌تر (پاراگراف ابتدای صفحهٔ پروژه) |
| `tags` | آرایهٔ برچسب‌ها |
| `featured` | `true` → کارت بزرگ Featured در بالای کتابخانه |
| `order` | ترتیب نمایش (عدد کوچک‌تر اول) |
| `links` | دکمه‌های صفحهٔ پروژه: `[{ label: 'WISHLIST ON STORE', url: 'https://…' }, { label: 'PRESS KIT', url: 'https://…' }]` — لینک اول قرمز، بقیه شیشه‌ای؛ لینک‌های خارجی در تب جدید باز می‌شوند. اگر خالی باشد، دکمهٔ «ASK ABOUT THIS PROJECT» نمایش داده می‌شود |
| `media` | گالری تصاویر: `[{ src: 'assets/images/games/shot-01.webp', alt: '…', caption: '…' }]` — کلیک روی تصویر آن را در Lightbox بزرگ نشان می‌دهد |
| `body` | متن تکمیلی HTML (مثل بخش‌های DESIGN PILLARS / PROJECT STATUS) با پشتیبانی از `lang="fa" dir="rtl"` |

> بخش «RESERVED FOR WHAT'S NEXT» و متن‌های ثابت بالای `games.html` دست‌نخورده باقی مانده‌اند. بازی‌های واقعی که می‌سازید در بخش کتابخانه (`#library`) قرار می‌گیرند؛ اگر خواستید روزی جای نمایش‌های رزروشده را عوض کنید، فقط HTML همان بخش را در `games.html` ویرایش کنید.

---

## ۵) افزودن نرم‌افزار (Software)

۱. تصاویر را در `assets/images/software/` بگذارید.
۲. در `data/software.js` نمونهٔ کامنت‌شده را از کامنت خارج و ویرایش کنید.
۳. نتیجه: کارت در `software.html#library` و صفحهٔ اختصاصی در `project.html?kind=software&slug=your-slug`.

فیلدها دقیقاً مثل `data/games.js` هستند، با این تفاوت‌ها:

- به‌جای `genre` از **`type`** استفاده کنید (مثلاً `Desktop app · Windows` یا `Web app`).
- صفحهٔ پروژه به‌جای ژانر، `TYPE` را در مشخصات نشان می‌دهد و ناوبری فعال روی **SOFTWARE** قرار می‌گیرد.
- وضعیت‌ها همان `released` / `demo` / `beta` / `in-development` / `in-planning` هستند.

نمونهٔ کوتاه:

```js
{
  slug: 'my-tool',
  title: 'MY TOOL',
  titleFa: 'ابزار من',
  tagline: 'One line about what it does.',
  taglineFa: 'یک جمله دربارهٔ کاربرد آن.',
  status: 'released',
  type: 'Desktop app · Windows',
  platforms: ['Windows 10 / 11'],
  year: '2026',
  version: 'v1.0.0',
  cover: 'assets/images/software/my-tool-cover.webp',
  coverAlt: 'My Tool cover',
  description: 'A short paragraph about the app.',
  descriptionFa: 'یک پاراگراف کوتاه دربارهٔ برنامه.',
  tags: ['Tool', 'Windows'],
  featured: true,
  order: 1,
  links: [
    { label: 'DOWNLOAD', url: 'https://example.com/download' }
  ],
  media: [
    { src: 'assets/images/software/my-tool-01.webp', alt: 'Main window', caption: 'Main workspace' }
  ],
  body: '<h2>FEATURES</h2><ul><li>Feature one</li></ul>'
}
```

---

## ۶) تنظیمات سایت (`js/site.config.js`)

- **`email`**: ایمیل رسمی که در همهٔ لینک‌های `mailto`، دکمهٔ کپی ایمیل و فرم تماس استفاده می‌شود.
  مقدار فعلی `debagzgames@gmail.com` است (بر اساس اطلاعات اولیه؛ اگر ایمیل رسمی چیز دیگری است فقط همین یک خط را عوض کنید).
- **`socials`**: برای هر شبکه یا `url: ''` بگذارید تا به‌صورت «به‌زودی» نمایش داده شود، یا لینک کامل `https://…` را وارد کنید تا خودکار به دکمهٔ فعال تبدیل شود. (در فوتر و صفحهٔ تماس اعمال می‌شود.)
- **`siteUrl`**: آدرس سایت روی GitHub Pages؛ در صورت تغییر نام مخزن یا دامنه، این مقدار و تگ‌های `canonical` / `og:url` در HTMLها را به‌روز کنید.
- **`labels`**: متن‌های فارسی پیام‌های کپی ایمیل و فرم تماس.

> فرم تماس یک بک‌اند ندارد: با اعتبارسنجی سمت کاربر، یک ایمیل آماده (`mailto:`) می‌سازد و برنامهٔ ایمیل کاربر را باز می‌کند؛ لینک جایگزین هم نمایش داده می‌شود.

---

## ۷) تصاویر و آرت‌ورک

- آرت‌ورک هیرو (Concept C — EMBER) در چند اندازه: `hero-ember-4k.webp` (۳۸۴۰×۲۵۶۰)، `hero-ember.webp` (۲۸۸۰×۱۹۲۰)، `hero-ember-1440.webp`، `hero-ember-mobile.webp` (مخصوص موبایل)، `visual-portal.webp`، `game-placeholder.webp`، `study-gate.webp`، `study-ridge.webp`، `og-cover.jpg` (۱۲۰۰×۶۳۰).
- تصویر جایگزین کارت‌ها: `assets/images/game-placeholder.webp` — اگر `cover` خالی باشد یا فایل پیدا نشود، خودکار جایگزین می‌شود.
- برای بهترین نتیجه، تصاویر را `.webp` با حجم بهینه (زیر حدود ۲۵۰ کیلوبایت برای کاور) آپلود کنید.
- **لوگو:** نسخهٔ اصلی بدون تغییر در `assets/logo/debagz-logo-original.png` نگه داشته شده است.
- **فونت‌ها:** Bebas Neue، Space Grotesk، Space Mono و Vazirmatn (همگی متن‌باز/OFL) به‌صورت محلی در `assets/fonts/` سرو می‌شوند و به CDN وابسته نیستند.

---

## ۸) اجرای محلی

بدون نیاز به نصب چیزی؛ کافی است `index.html` را در مرورگر باز کنید. برای تجربهٔ دقیق‌تر (مثل رفتار سرور واقعی):

```powershell
python -m http.server 8770 --bind 127.0.0.1 --directory C:\Users\pishro\Debagz-Games
# سپس در مرورگر: http://127.0.0.1:8770/
```

---

## ۹) آپلود روی GitHub Pages

مخزن مقصد: **`DebagzGames/Debagz-Gamaes`** — سایت باید در **ریشهٔ (root)** مخزن قرار بگیرد؛ چون همهٔ مسیرها نسبی هستند، تفاوتی بین ریشه یا زیرپوشه ندارد، اما ریشه ساده‌ترین حالت است.

### روش الف — از طریق وب‌سایت GitHub (بدون نصب ابزار)

۱. وارد مخزن `DebagzGames/Debagz-Gamaes` شوید.
۲. اگر مخزن خالی است: **Add file → Upload files**؛ همهٔ فایل‌ها و پوشه‌های **داخل** پوشهٔ `Debagz-Games` را انتخاب و رها کنید (نه خودِ پوشه را). اگر مخزن قبلاً فایل دارد، آن‌ها را جایگزین/ادغام کنید.
۳. پیام Commit بنویسید (مثلاً `Add News, Software and Games library`) و **Commit changes** را بزنید. صبر کنید تا آپلود همهٔ فایل‌ها (از جمله پوشه‌های خالی‌نما که با `README.md` نگه داشته شده‌اند و فایل `.nojekyll`) کامل شود.
۴. به **Settings → Pages** بروید: Source = **Deploy from a branch**، Branch = **main**، Folder = **/(root)** و Save.
۵. چند دقیقه صبر کنید؛ سایت روی `https://debagzgames.github.io/Debagz-Gamaes/` بالا می‌آید. اگر تغییرات را نمی‌بینید یک بار Hard Refresh کنید (`Ctrl+F5`).

### روش ب — با Git روی سیستم خودتان (برای آپدیت‌های بعدی راحت‌تر)

```powershell
cd C:\Users\pishro\Debagz-Games
git init
git branch -M main
git remote add origin https://github.com/DebagzGames/Debagz-Gamaes.git
git add .
git commit -m "Add News, Software and Games library"
git push -u origin main
```

اگر مخزن روی GitHub از قبل چند فایل اولیه دارد، اول با `git pull --rebase origin main` آن‌ها را ادغام کنید. برای ورود، GitHub Credential Manager یا Personal Access Token لازم است.

### نگه‌داشتن نسخهٔ محلی و نسخهٔ آنلاین هم‌زمان

- همین پوشه `C:\Users\pishro\Debagz-Games` نسخهٔ محلی کامل شماست؛ همهٔ تغییرات آینده را اول همین‌جا انجام دهید.
- اگر از روش الف (وب) آپلود کردید، بعد از هر آپلود می‌توانید از صفحهٔ مخزن **Code → Download ZIP** بگیرید یا از Git استفاده کنید تا نسخهٔ محلی و آنلاین یکی بمانند.
- با روش ب، کافی است بعد از هر تغییر `git add . && git commit -m "..." && git push` بزنید؛ نسخهٔ محلی و GitHub همیشه هم‌گام می‌مانند.
- پیشنهاد می‌شود پوشهٔ `Debagz-Games` را در یک مکان امن (یا در همان مخزن Git) نگه دارید؛ تمام محتوای سایت در آن مستقل است.

---

## ۱۰) نکات فنی و کیفیت

- **دسترس‌پذیری:** ساختار معنایی (`header`, `main`, `nav`, `article`, `aside`, `footer`)، لینک پرش به محتوا، `aria-current`، `aria-expanded`، `aria-hidden`، مدیریت فوکوس در منوی موبایل، بستن با `Escape`، احترام به `prefers-reduced-motion`.
- **سئو:** عنوان و توضیح اختصاصی هر صفحه، Open Graph و Twitter Card، JSON-LD در صفحهٔ اصلی، `sitemap.xml`، `robots.txt`، `site.webmanifest`، فاوآیکون‌ها. صفحه‌های `article.html` و `project.html` عنوان، توضیح، canonical و تصویر OG را هنگام باز شدن به‌صورت داینامیک به‌روز می‌کنند.
- **کارایی:** بدون کتابخانهٔ خارجی، تصاویر WebP، `loading="lazy"` برای تصاویر غیرحیاتی، فونت‌های محلی با `preload`، اسکریپت‌ها با `defer`.
- **زبان:** `html lang="fa" dir="ltr"` عمدی است (چیدمان اصلی چپ‌به‌راست و انگلیسی؛ متن‌های فارسی با `lang="fa" dir="rtl"` مشخص شده‌اند).
- **نبود محتوای ساختگی:** در نسخهٔ تحویلی، آرایه‌های `data/*.js` خالی‌اند؛ هیچ بازی، نرم‌افزار، خبر، تاریخ انتشار، جایزه یا شریک ساختگی روی سایت وجود ندارد. نمونه‌های موجود در کامنت‌ها فقط راهنما هستند.

### چک‌لیست پس از افزودن محتوا

- [ ] `slug` تکراری نباشد.
- [ ] تاریخ‌ها به شکل `YYYY-MM-DD` باشند.
- [ ] مسیر تصاویر با `assets/images/...` شروع شود و فایل واقعاً در همان مسیر باشد (حساس به بزرگی/کوچکی حروف در GitHub Pages).
- [ ] `data/*.js` بدون خطای سینتکس باشد (ویرگول بین آیتم‌ها، کوتیشن‌ها).
- [ ] صفحه را با `Ctrl+F5` تازه‌سازی کنید و کارت‌ها، فیلترها و صفحهٔ جزئیات را ببینید.
- [ ] در صورت افزودن صفحهٔ HTML جدید (نه مطلب جدید)، لینک‌های هدر/منوی موبایل/فوتر را در همهٔ صفحات هم به‌روز کنید.

---

## ۱۱) فرض‌ها و موارد قابل ویرایش

- **ایمیل:** `debagzgames@gmail.com` یک فرض اولیه است (از `js/site.config.js` قابل تغییر).
- **شبکه‌های اجتماعی:** فعلاً همه «به‌زودی» هستند؛ لینک‌ها در `js/site.config.js` وارد شوند.
- **مخزن/آدرس:** `https://debagzgames.github.io/Debagz-Gamaes/` (نام مخزن با همین املا `Debagz-Gamaes` در نظر گرفته شده است).
- **مفاهیم بازی‌ها/نرم‌افزارها:** تا زمان انتشار رسمی، بخش‌های کتابخانه خالی و آمادهٔ افزودن محتوا هستند؛ بخش «RESERVED FOR WHAT'S NEXT» در صفحهٔ بازی‌ها دست‌نخورده مانده است.
