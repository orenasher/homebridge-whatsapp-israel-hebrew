# Changelog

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
