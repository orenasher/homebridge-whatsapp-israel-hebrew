<p align="center">
  <b>WhatsApp Israel Hebrew</b><br>
  הודעות וואטסאפ בעברית מתוך Apple Home · Hebrew WhatsApp messages from Apple Home
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/homebridge-whatsapp-israel-hebrew"><img src="https://img.shields.io/npm/v/homebridge-whatsapp-israel-hebrew" alt="npm"></a>
  <a href="https://paypal.me/orenasher"><img src="https://img.shields.io/badge/donate-PayPal-red" alt="donate"></a>
</p>

[עברית](#עברית) · [English](#english)

---

<div dir="rtl">

## עברית

### מה הפלאגין עושה?
אתם כותבים את ההודעות בעברית, ולכל הודעה נוצר **מתג** ב‑Apple Home.
כשהמתג נדלק (בדרך כלל מתוך אוטומציה), ההודעה נשלחת לקבוצת וואטסאפ שבחרתם. אחרי שנייה המתג נכבה לבד.

דוגמאות:
- "🚪 דלת הכניסה נפתחה ב‑{time}"
- "🧺 הכביסה הסתיימה"
- "🚨 האזעקה הופעלה!" (דחופה, נשלחת גם בלילה)

### ⚠️ חשוב לדעת לפני שמתחילים
וואטסאפ **לא מצלצל לכם על הודעות שאתם שלחתם בעצמכם**.
אם תחברו את המספר הרגיל שלכם, ההודעות יופיעו בקבוצה אבל בלי התראה בטלפון שלכם.
**הפתרון המומלץ:** לחבר מספר נפרד בשביל "הבית", למשל סים זול או מספר ישן, עם WhatsApp Business. אחר כך מוסיפים את המספר הזה לקבוצה שבה אתם ובני המשפחה.

### שלב 1 – פתיחת חשבון Green API (חינם)
1. נכנסים ל‑[green-api.com](https://green-api.com) ונרשמים.
2. לוחצים **Create instance** ובוחרים את התוכנית החינמית (Developer).
3. במסך ה‑Instance מופיע קוד QR. בטלפון של "מספר הבית": וואטסאפ ← הגדרות ← **מכשירים מקושרים** ← קישור מכשיר ← סורקים.
4. מעתיקים מהמסך שלושה ערכים: **idInstance**, **apiTokenInstance** ו‑**apiUrl**.

> בתוכנית החינמית יש מגבלה על מספר הצ'אטים (נכון לכתיבת המדריך: 3). לקבוצה אחת זה מספיק.

### שלב 2 – יצירת הקבוצה
1. יוצרים בוואטסאפ קבוצה, למשל "התראות הבית".
2. מוסיפים אליה את "מספר הבית" ואת כל מי שצריך לקבל את ההודעות.

### שלב 3 – התקנה
ב‑Homebridge UI ← Plugins ← מחפשים **WhatsApp Israel Hebrew** ← Install.

### שלב 4 – הגדרות
1. **חיבור לוואטסאפ:** בוחרים Green API ומדביקים את שלושת הערכים.
2. **לאן לשלוח:** כותבים את שם הקבוצה **בדיוק** כמו שהוא מופיע בוואטסאפ, כולל אימוג'ים אם יש.
   לא בטוחים איך השם מופיע? מסמנים "להציג בלוג את רשימת הקבוצות שלי", מפעילים מחדש ומסתכלים בלוג.
3. **ההודעות שלי:** לוחצים "➕ הוספת הודעה". שם המתג הוא מה שיופיע ב‑Apple Home, והטקסט הוא מה שיישלח.
4. שומרים ומפעילים מחדש את Homebridge.

### שלב 5 – אוטומציה ב‑Apple Home
אפליקציית הבית ← אוטומציה ← **+** ← בוחרים טריגר (למשל "דלת הכניסה נפתחת") ← בוחרים את המתג של ההודעה ← **הפעלה**.
זהו. מעכשיו בכל פעם שהדלת נפתחת, ההודעה מגיעה לקבוצה.

### משתנים בתוך ההודעה
| כותבים | מקבלים |
|---|---|
| `{time}` | 14:32 |
| `{date}` | 27/11/2026 |
| `{day}` | שישי |
| `{name}` | שם ההודעה |
| `{home}` | שם הבית מההגדרות |

### איך בוחרים אילו הודעות לקבל?
- **פעילה:** מבטלים את הסימון כדי להפסיק לקבל הודעה מסוימת, בלי למחוק אותה.
- **מתג ראשי "התראות וואטסאפ":** מכבים אותו כדי להשתיק הכול, למשל בחופשה. אפשר גם להפעיל ולכבות אותו מאוטומציה.
- **שעות שקט:** בשעות האלה לא נשלחות הודעות, חוץ מהודעות שסומנו **דחופה**.
- **לא לשלוח שוב תוך X שניות:** מונע הצפה כשחיישן קופץ כמה פעמים ברצף.
- **קבוצה אחרת להודעה:** אפשר לשלוח הודעה מסוימת לקבוצה או לאדם אחר.

### אפשרות ב׳ – CallMeBot (בלי קבוצות)
אם מספיק לכם לקבל את ההודעות רק לטלפון שלכם: שולחים את ההודעה `I allow callmebot to send me messages` למספר שמופיע ב‑[callmebot.com](https://www.callmebot.com/blog/free-api-whatsapp-messages/). מקבלים API key, ובוחרים CallMeBot בהגדרות.

### תקלות נפוצות
- **"group not found"**: השם לא זהה. מסמנים את "רשימת הקבוצות" בלוג ומעתיקים משם, או מדביקים את מזהה הקבוצה (`...@g.us`).
- **"state is notAuthorized"**: צריך לסרוק שוב את קוד ה‑QR באתר Green API.
- **ההודעה הגיעה אבל בלי צלצול**: ראו את הסעיף "חשוב לדעת" למעלה.

</div>

---

## English

### What it does
You write your messages (in Hebrew or any language). Each message becomes a **switch** in Apple Home.
When the switch turns on (usually from an automation), the message is sent to your WhatsApp group, and the switch turns itself off after a second.

### ⚠️ Before you start
WhatsApp **does not notify you about messages you sent yourself**. Link a separate "home" number (a cheap SIM or an old number with WhatsApp Business) and add it to a group with your family.

### Step 1 – Green API account (free)
1. Sign up at [green-api.com](https://green-api.com).
2. **Create instance** → free Developer plan.
3. On the home number's phone: WhatsApp → Settings → **Linked devices** → Link a device → scan the QR code.
4. Copy **idInstance**, **apiTokenInstance** and **apiUrl**.

> The free plan limits the number of chats (3 at the time of writing). That's enough for one group.

### Step 2 – Create the group
Create a WhatsApp group (e.g. "Home alerts") and add the home number and everyone who should get the alerts.

### Step 3 – Install
Homebridge UI → Plugins → search **WhatsApp Israel Hebrew** → Install.

### Step 4 – Configure
1. **WhatsApp connection:** choose Green API and paste the three values.
2. **Destination:** type the group name **exactly** as in WhatsApp, or tick "Log my group list", restart and copy the name or ID from the log.
3. **My messages:** "➕ Add message". The switch name is what Apple Home shows, and the text is what gets sent.
4. Save and restart Homebridge.

### Step 5 – Apple Home automation
Home app → Automation → **+** → pick a trigger → pick the message switch → **Turn On**.

### Placeholders
`{time}` `{date}` `{day}` (Hebrew weekday) `{name}` `{home}`

### Choosing which messages you get
- **Enabled:** untick it to stop one message without deleting it.
- **Master switch:** mute everything. It can be automated too.
- **Quiet hours:** nothing is sent during these hours except messages marked **Urgent**.
- **Cooldown:** stops repeat messages when a sensor flaps.
- **Per-message group or chat ID:** send that message somewhere else.

### Option B – CallMeBot (no groups)
To send only to your own phone, follow [CallMeBot's instructions](https://www.callmebot.com/blog/free-api-whatsapp-messages/) to get an API key, then choose CallMeBot in the settings.

---

<p align="center">If this plugin helps you, ❤️ <a href="https://paypal.me/orenasher">PayPal</a></p>
