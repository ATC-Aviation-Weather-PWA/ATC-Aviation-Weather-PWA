# ATC Aviation Weather PWA

سامانهٔ هواشناسی عملیاتی مراقبت پرواز (Progressive Web App) برای نمایش METAR، TAF، باد فوقانی، پوشش ابر و تابلوی چندفرودگاهی.

## ویژگی‌ها

- رابط فارسی راست‌به‌چپ (RTL)
- جستجو و انتخاب سریع فرودگاه‌های داخلی و خارجی
- دریافت زنده METAR و TAF از [AviationWeather.gov](https://aviationweather.gov)
- باد و دمای سطوح فوقانی از [Open-Meteo GFS](https://open-meteo.com)
- تخمین تراز بالای ابر و پیشنهاد پرواز روی ابر
- تابلوی مانیتورینگ همزمان چند فرودگاه کلیدی ایران
- تفسیر ساده فارسی METAR
- قابل نصب به‌عنوان PWA (آفلاین برای پوستهٔ برنامه)
- مناسب استقرار روی **GitHub Pages**

## فایل‌ها

| فایل | توضیح |
|------|--------|
| `index.html` | رابط اصلی |
| `app.js` | منطق برنامه و فراخوانی APIها |
| `style.css` | استایل |
| `manifest.json` | مانیفست PWA |
| `sw.js` | Service Worker برای کش آفلاین |
| `icon-192.png` / `icon-512.png` | آیکون‌ها |

## استقرار روی GitHub Pages

1. یک ریپازیتوری جدید بسازید (مثلاً `ATC-Aviation-Weather-PWA`).
2. محتویات این پوشه را در ریشهٔ ریپازیتوری آپلود کنید.
3. در GitHub: **Settings → Pages**.
4. Source را روی branch `main` و پوشه `/ (root)` بگذارید و Save کنید.
5. پس از چند دقیقه آدرس `https://USERNAME.github.io/REPO-NAME/` فعال می‌شود.

### نصب روی موبایل

- **Android:** منوی مرورگر → Install app / Add to Home screen  
- **iPhone:** Safari → Share → Add to Home Screen  
- **دسکتاپ:** آیکون Install در Chrome / Edge

## منابع داده

- METAR / TAF: NOAA/NWS Aviation Weather Center API  
- باد فوقانی و ابر: Open-Meteo  

این برنامه صرفاً **کمک اطلاعاتی** است. تصمیم‌های عملیاتی ATC و پرواز باید بر اساس منابع و رویه‌های رسمی انجام شود.

## مجوز

کد این پروژه برای استفادهٔ آزاد و آموزشی ارائه شده است. داده‌های هواشناسی متعلق به منابع اصلی هستند.
