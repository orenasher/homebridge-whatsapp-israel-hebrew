# Changelog

## 1.3.6 — 2026-12-30

### What's new
- 🔒 **The Green API token and the CallMeBot key stay out of the log** – with a typing mistake in the API address, the error message could show the token.

### מה חדש
- 🔒 **הטוקן של Green API והמפתח של CallMeBot לא מופיעים בלוג** – כשהייתה טעות הקלדה בכתובת ה-API, הודעת השגיאה יכלה להציג את הטוקן.

## 1.3.5 — 2026-12-29

### What's new
- 📢 **A bigger WhatsApp channel banner** – the **Apple Home Israel WhatsApp channel** is now big at the very top of the settings screen and the guide, and every link has its network's own logo: WhatsApp, Facebook, Telegram, Instagram and TikTok. Nothing changes in how the plugin works.

### מה חדש
- 📢 **באנר גדול לערוץ הוואטסאפ** – **ערוץ הוואטסאפ של בית חכם – Apple Home Israel** מופיע עכשיו בגדול בראש מסך ההגדרות והמדריך, וליד כל קישור יש את הסמל של הרשת: וואטסאפ, פייסבוק, טלגרם, אינסטגרם וטיקטוק. בפעולת הפלאגין לא השתנה כלום.

## 1.3.4 — 2026-12-12

### What's new
- 🏅 **Verified by Homebridge!** The plugin is now officially verified, with the badge in the README.
- 🔒 **More privacy in the log:** the recipient's phone number or chat ID is no longer shown in the normal log, only in debug logging.
- ⚠️ The guide now explains that Green API and CallMeBot are unofficial third‑party gateways, and why a separate "home" number is recommended.
- 📝 Release notes added for all earlier versions.

### מה חדש
- 🏅 **הפלאגין קיבל אימות רשמי של Homebridge (Verified)!** התג מופיע עכשיו במדריך.
- 🔒 **יותר פרטיות בלוג:** מספר הטלפון או מזהה הקבוצה של הנמען כבר לא מופיעים בלוג הרגיל, רק בלוג המפורט (debug).
- ⚠️ המדריך מסביר עכשיו ש‑Green API ו‑CallMeBot הם שירותי צד שלישי לא רשמיים, ולמה מומלץ מספר נפרד ל"בית".
- 📝 נוספו הערות "מה חדש" לכל הגרסאות הקודמות.

## 1.3.3 — 2026-12-11

### What's new
- 🛡️ **Ready for "Verified by Homebridge"** – the plugin now meets the automatic checks of the Homebridge verification program (required settings are declared the new way, and the plugin is marked as an Apple Home (HAP) plugin). Nothing changes in your settings or in how the plugin works.

### מה חדש
- 🛡️ **מוכן ל‑"Verified by Homebridge"** – הפלאגין עומד עכשיו בבדיקות האוטומטיות של תוכנית האימות של Homebridge (שדות החובה בהגדרות מוגדרים בדרך החדשה, והפלאגין מסומן כפלאגין של Apple Home ‏(HAP)). בהגדרות שלך ובפעולת הפלאגין לא השתנה כלום.

## 1.3.2 — 2026-12-11

### What's new
- 📢 **A new look for the community links** – a fresh banner at the top of the settings screen and in the guide, led by the **Apple Home Israel WhatsApp channel** (new plugins and updates are posted there first), plus the WhatsApp community, the Facebook group and page, and Telegram. Nothing changes in how the plugin works.

### מה חדש
- 📢 **עיצוב חדש לקישורי הקהילה** – באנר חדש בראש מסך ההגדרות ובמדריך, ובמרכזו **ערוץ הוואטסאפ של בית חכם – Apple Home Israel** (פלאגינים חדשים ועדכונים מתפרסמים שם קודם), ולצידו הקהילה בוואטסאפ, הקבוצה והדף בפייסבוק והטלגרם. בפעולת הפלאגין לא השתנה כלום.

## 1.3.1 — 2026-12-11

### What's new
- 💬 **Join the Apple Home Israel community on WhatsApp** – links to the WhatsApp community and channel now appear at the top of the settings screen and in the guide. Get help with setup, ask questions and be the first to hear about new plugins and updates. Nothing changes in how the plugin works.

### מה חדש
- 💬 **הצטרפו לקהילת בית חכם – Apple Home Israel בוואטסאפ** – קישורים לקהילה ולערוץ בוואטסאפ מופיעים עכשיו בראש מסך ההגדרות ובמדריך. מקבלים עזרה בהתקנה, שואלים שאלות ושומעים ראשונים על פלאגינים חדשים ועדכונים. בפעולת הפלאגין לא השתנה כלום.

## 1.3.0 — 2026-12-08

### What's new
- 🎨 **New settings screen in WhatsApp colors**, much easier to use:
  - iPhone‑style switches and ✓ checkmarks for every finished step, plus a progress bar at the top.
  - **"Check connection"** button that shows if WhatsApp is linked, and explains what to fix if not.
  - **"Show my groups"** button: tap a group to choose it, so no more typing the exact name.
  - **"Send a test message"** button, and a test button on every message.
  - Every message shows a **WhatsApp‑style preview bubble**, with buttons to insert {time}, {date}, {day} and {home}.
  - Search box for long message lists.
  - Built‑in **quick setup guide** with all the links (WhatsApp Business, Green API).
  - **Renaming a switch is now safe**: the screen keeps its stable ID, so automations keep working.
  - Opens in Hebrew or English, with a switch at the top.
- 📖 The guide on GitHub now has English first and Hebrew after it.

### מה חדש
- 🎨 **מסך הגדרות חדש בצבעי וואטסאפ**, הרבה יותר קל לשימוש:
  - מתגים כמו באייפון וסימני ✓ לכל שלב שהושלם, ופס התקדמות למעלה.
  - כפתור **"בדיקת חיבור"** שמראה אם הוואטסאפ מקושר, ומסביר מה לתקן אם לא.
  - כפתור **"הצג את הקבוצות שלי"**: לוחצים על קבוצה כדי לבחור אותה, בלי להקליד את השם המדויק.
  - כפתור **"שלח הודעת בדיקה"**, וכפתור בדיקה בכל הודעה.
  - לכל הודעה יש **בועת תצוגה מקדימה בסגנון וואטסאפ**, עם כפתורים להוספת {time}, {date}, {day} ו‑{home}.
  - חיפוש ברשימת ההודעות.
  - **מדריך התקנה מהיר** מובנה עם כל הקישורים (WhatsApp Business, ‏Green API).
  - **שינוי שם של מתג בטוח**: המסך שומר על המזהה הקבוע, כך שהאוטומציות ממשיכות לעבוד.
  - נפתח בעברית או באנגלית, עם מתג החלפה למעלה.
- 📖 המדריך ב‑GitHub עכשיו באנגלית קודם, ואחריו בעברית.

## 1.2.1 — 2026-12-08

### What's new
- 🛡️ The security pack is now the **"Network security alerts pack"**, for any router. Use it with any security sensor or plugin in Apple Home. homebridge-linksys-velop is now given as an example, not as a requirement.
- The "router spoofing" message no longer mentions Linksys.
- Your switches and automations stay the same.

### מה חדש
- 🛡️ חבילת האבטחה נקראת עכשיו **"חבילת הודעות אבטחת רשת"** ומתאימה לכל ראוטר. אפשר להפעיל אותה מכל חיישן או פלאגין אבטחה ב‑Apple Home. ‏homebridge-linksys-velop מופיע עכשיו כדוגמה, ולא כדרישה.
- הודעת "מתחזה לראוטר" כבר לא מזכירה את Linksys.
- המתגים והאוטומציות נשארים כמו שהם.

## 1.2.0 — 2026-12-08

### What's new
- 🛡️ **Security alerts pack**: one tick in the settings ("4. Message packs") adds 9 "WhatsApp אבטחה" switches for the security sensors of homebridge-linksys-velop: router spoofing, trap port, router settings changed, rogue DHCP server, SSH logins, Homebridge UI logins, unknown device, router firmware update and dangerous website. The serious ones are urgent, so they arrive during quiet hours too.
- Your existing switches are never changed or re-created, so all automations keep working.
- **More than 95 messages?** HomeKit allows only about 100 switches in one accessory. New switches now go to a second "הודעות וואטסאפ 2" accessory, and existing switches stay where they are.

### מה חדש
- 🛡️ **חבילת הודעות אבטחה**: סימון אחד בהגדרות ("4. חבילות הודעות") מוסיף 9 מתגי "WhatsApp אבטחה" לחיישני האבטחה של homebridge-linksys-velop: מתחזה לראוטר, פורט מלכודת, הגדרות ראוטר שונו, שרת DHCP זר, כניסות SSH, כניסות Homebridge UI, מכשיר לא מוכר, עדכון קושחה לראוטר ואתר מסוכן. ההודעות החמורות דחופות, ולכן מגיעות גם בשעות השקט.
- המתגים הקיימים לא משתנים ולא נוצרים מחדש, כך שכל האוטומציות ממשיכות לעבוד.
- **יותר מ‑95 הודעות?** HomeKit מאפשר רק כ‑100 מתגים באביזר אחד. מתגים חדשים עוברים עכשיו לאביזר שני, "הודעות וואטסאפ 2", והמתגים הקיימים נשארים במקומם.

## 1.1.2 — 2026-12-02

### What's new
- ✅ **Node.js 26 support**: the plugin is now marked compatible with Node 26 in Homebridge UI. No code changes.

### מה חדש
- ✅ **תמיכה ב‑Node.js 26**: הפלאגין מסומן עכשיו כתואם ל‑Node 26 ב‑Homebridge UI. אין שינוי בקוד, והעדכון בטוח לחלוטין.

## 1.1.1 — 2026-12-01

### What's new
- 📖 **New beginner-friendly install guide** in Hebrew and English: 6 simple steps with all the links, phone-code linking, a checklist, tips and troubleshooting.
- No code changes, so the update is completely safe.

### מה חדש
- 📖 **מדריך התקנה חדש וידידותי** בעברית ובאנגלית: 6 שלבים פשוטים עם כל הקישורים (WhatsApp Business, ‏Green API), חיבור עם קוד מהטלפון, טבלת "מה צריך לפני שמתחילים", טיפים ופתרון תקלות נפוצות.
- אין שינוי בקוד, והעדכון בטוח לחלוטין.

## 1.1.0 — 2026-11-28

### What's new
- **Rename switches without breaking automations:** new per-message "Stable ID" (`id`) field. When set, you can rename a switch and Apple Home keeps the same switch and all its automations.
- Duplicate protection (cooldown) now tracks the stable ID.

### מה חדש
- **שינוי שם מתג בלי לשבור אוטומציות:** שדה חדש "מזהה קבוע" (`id`) בכל הודעה. כשהוא מוגדר, אפשר לשנות את שם המתג וה‑Apple Home ישמור על אותו מתג ועל כל האוטומציות שלו.
- הגנת הכפילויות (זמן ההמתנה) עובדת לפי המזהה הקבוע.

## 1.0.0 — 2026-11-27

### What's new
- First release: Hebrew WhatsApp messages from Apple Home — one switch per message.
- Send to a WhatsApp group by **group name** (Green API), or to a phone (CallMeBot).
- Placeholders: `{time}`, `{date}`, `{day}`, `{name}`, `{home}`.
- Master mute switch, quiet hours, urgent messages, duplicate protection.
- Option to group all switches into one accessory.

### מה חדש
- גרסה ראשונה: הודעות וואטסאפ בעברית מתוך Apple Home — מתג לכל הודעה.
- שליחה לקבוצת וואטסאפ לפי **שם הקבוצה** (Green API), או לטלפון (CallMeBot).
- משתנים בתוך ההודעה: `{time}`, `{date}`, `{day}`, `{name}`, `{home}`.
- מתג ראשי להשתקת כל ההתראות, שעות שקט, הודעות דחופות, מניעת כפילויות.
- אפשרות לאחד את כל המתגים לאביזר אחד.
