# Changelog

## 1.1.2 — 2026-12-02

### מה חדש
- ✅ **תמיכה ב‑Node.js 26** – הפלאגין מסומן עכשיו כתואם ל‑Node 26 ב‑Homebridge UI. אין שינוי בקוד, והעדכון בטוח לחלוטין.
- ✅ **Node.js 26 support** – the plugin is now marked compatible with Node 26 in Homebridge UI. No code changes.

## 1.1.1 — 2026-12-01

### מה חדש
- 📖 **מדריך התקנה חדש וידידותי** בעברית ובאנגלית: 6 שלבים פשוטים עם כל הקישורים (WhatsApp Business, ‏Green API), חיבור עם קוד מהטלפון, טבלת "מה צריך לפני שמתחילים", טיפים ופתרון תקלות נפוצות.
- אין שינוי בקוד, והעדכון בטוח לחלוטין.

### What's new
- 📖 **New beginner-friendly install guide** in Hebrew and English: 6 simple steps with all the links, phone-code linking, a checklist, tips and troubleshooting.
- No code changes, so the update is completely safe.

## 1.1.0 — 2026-11-28

### מה חדש
- **שינוי שם מתג בלי לשבור אוטומציות:** שדה חדש "מזהה קבוע" (`id`) בכל הודעה. כשהוא מוגדר, אפשר לשנות את שם המתג וה‑Apple Home ישמור על אותו מתג ועל כל האוטומציות שלו.
- הגנת הכפילויות (זמן ההמתנה) עובדת לפי המזהה הקבוע.

### What's new
- **Rename switches without breaking automations:** new per-message "Stable ID" (`id`) field. When set, you can rename a switch and Apple Home keeps the same switch and all its automations.
- Duplicate protection (cooldown) now tracks the stable ID.

## 1.0.0 — 2026-11-27

### מה חדש
- גרסה ראשונה: הודעות וואטסאפ בעברית מתוך Apple Home — מתג לכל הודעה.
- שליחה לקבוצת וואטסאפ לפי **שם הקבוצה** (Green API), או לטלפון (CallMeBot).
- משתנים בתוך ההודעה: `{time}`, `{date}`, `{day}`, `{name}`, `{home}`.
- מתג ראשי להשתקת כל ההתראות, שעות שקט, הודעות דחופות, מניעת כפילויות.
- אפשרות לאחד את כל המתגים לאביזר אחד.

### What's new
- First release: Hebrew WhatsApp messages from Apple Home — one switch per message.
- Send to a WhatsApp group by **group name** (Green API), or to a phone (CallMeBot).
- Placeholders: `{time}`, `{date}`, `{day}`, `{name}`, `{home}`.
- Master mute switch, quiet hours, urgent messages, duplicate protection.
- Option to group all switches into one accessory.
