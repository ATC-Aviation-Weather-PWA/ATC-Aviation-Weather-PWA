# AeroMET Telegram Bot

ربات تلگرام برای همان داده‌های ATC Aviation Weather PWA.

## اجرا

```bash
cd telegram-bot
# توکن را در .env بگذارید
echo "TELEGRAM_BOT_TOKEN=123:ABC" > .env
python3 bot.py
```

## دستورات
- `/metar OIIE`
- `/taf OIMM`
- `/board`
- `/site`
- کد ۴ حرفی مثل `OIII`

## امنیت
توکن را در GitHub Pages یا فایل‌های فرانت قرار ندهید.
اگر توکن لو رفت، از @BotFather دستور /revoke بدهید.

## استقرار
روی VPS / Railway / Render با `python3 bot.py` و متغیر محیطی `TELEGRAM_BOT_TOKEN`.
