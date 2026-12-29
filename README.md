<p align="center">
  <img src="assets/icon.png" alt="WhatsApp Israel Hebrew" width="140"><br>
  <b>WhatsApp Israel Hebrew</b><br>
  הודעות וואטסאפ בעברית מתוך Apple Home · Hebrew WhatsApp messages from Apple Home
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/homebridge-whatsapp-israel-hebrew"><img src="https://img.shields.io/npm/v/homebridge-whatsapp-israel-hebrew" alt="npm"></a>
  <a href="https://github.com/homebridge/homebridge/wiki/Verified-Plugins"><img src="https://img.shields.io/badge/homebridge-verified-blueviolet?color=%23491F59&style=flat&logoColor=%23FFFFFF&logo=homebridge" alt="verified-by-homebridge"></a>
  <a href="https://paypal.me/orenasher"><img src="https://img.shields.io/badge/donate-PayPal-red" alt="donate"></a>
</p>

<p align="center">
  <a href="#english">🇬🇧 English guide</a> · <a href="#עברית">🇮🇱 מדריך בעברית</a>
</p>

---

<!-- community-links:start -->
<div align="center">

<a href="https://whatsapp.com/channel/0029VaLzt1m77qVO7DFHaY2M"><img alt="Follow the WhatsApp channel" src="https://img.shields.io/badge/Follow%20the%20WhatsApp%20channel-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" height="64"></a>

<h3>Apple Home Israel · בית חכם</h3>

<b>New plugins, updates and smart-home tips – first on the WhatsApp channel</b><br>
<b>פלאגינים חדשים, עדכונים וטיפים לבית החכם – קודם כל בערוץ הוואטסאפ</b>

<a href="https://whatsapp.com/channel/0029VaLzt1m77qVO7DFHaY2M"><b>👈 לחצו כאן ועקבו אחרי הערוץ בוואטסאפ 👉</b></a>

<a href="https://chat.whatsapp.com/CeHGsakbDbu6c12ygPSpp5"><img alt="WhatsApp community" src="https://img.shields.io/badge/WhatsApp%20community-128C7E?style=for-the-badge&logo=whatsapp&logoColor=white"></a>
<a href="https://www.facebook.com/share/g/1DbzBW7MWB/"><img alt="Facebook group" src="https://img.shields.io/badge/Facebook%20group-1877F2?style=for-the-badge&logo=facebook&logoColor=white"></a>
<a href="https://www.facebook.com/share/18DkzAx47R/"><img alt="Facebook page" src="https://img.shields.io/badge/Facebook%20page-0866FF?style=for-the-badge&logo=facebook&logoColor=white"></a>
<a href="https://t.me/homekitisrael"><img alt="Telegram" src="https://img.shields.io/badge/Telegram-229ED9?style=for-the-badge&logo=telegram&logoColor=white"></a>
<a href="https://www.instagram.com/homekitisrael"><img alt="Instagram" src="https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white"></a>
<a href="https://www.tiktok.com/@homekitisrael"><img alt="TikTok" src="https://img.shields.io/badge/TikTok-000000?style=for-the-badge&logo=tiktok&logoColor=white"></a>

</div>
<!-- community-links:end -->

## English

### 🤔 What does it do?

You write a message, for example *"🚪 The door opened"*, and a **switch** for it appears in Apple **Home**.
When the switch turns on (usually from an automation), the message is sent to your family's **WhatsApp group**. That's it.

---

### ✅ Before you start

| What | Why |
|---|---|
| **Homebridge**, working and paired with Apple Home | The plugin runs here |
| **A second phone number** with WhatsApp (second SIM / cheap eSIM) | This number sends the messages (see below) |
| **A free Green API account** | Connects the plugin to WhatsApp (step 2) |
| **A WhatsApp group** | Where messages arrive (step 3) |

> ⚠️ **Good to know:** Green API and CallMeBot are **unofficial third‑party gateways**, not WhatsApp services. Linking a number to Green API gives that service access to that WhatsApp account (it works like a linked device). That's exactly why we recommend a **separate "home" number** and not your personal one. You can unlink it any time from WhatsApp → Settings → Linked devices.

> 💡 **Why a second number?** WhatsApp **doesn't notify you about messages you sent yourself**. With a separate "home" number, everyone gets notified, including you. You can start with your own number and switch later without changing anything in the plugin.

---

### 📱 Step 1 – WhatsApp for the "home" number

Install **WhatsApp Business** and register it with the second number. It runs next to regular WhatsApp on the same phone.
- 🍎 [WhatsApp Business on the App Store](https://apps.apple.com/app/whatsapp-business/id1386412706)
- 🤖 [WhatsApp Business on Google Play](https://play.google.com/store/apps/details?id=com.whatsapp.w4b)

### 🟢 Step 2 – Green API (free)

1. Sign up at 👉 **[console.green-api.com](https://console.green-api.com)**.
2. **Create instance** and choose the free **Developer** plan. Messages are unlimited, with a limit of 3 different chats per month. One group = one chat.
3. **Link the home number:**
   - **On your phone:** tap **"Link with phone number"**, enter the number in international format without `0` or `+` (e.g. `972541234567`), and you get an 8‑character code. Then in WhatsApp: **Settings → Linked devices → Link a device → "Link with phone number instead"** and enter the code.
   - **On a computer:** choose **QR code** and scan it from the phone.
4. Press **Reboot / refresh**. The status should turn green: **authorized**. ✅
5. Copy **apiUrl**, **idInstance** and **apiTokenInstance**. 🔒 The token is a password, so never share it.

### 👨‍👩‍👧 Step 3 – WhatsApp group

Create a group (e.g. "Home alerts") from your regular WhatsApp, and add the home number and everyone who should get alerts. Note the **exact** group name.

### ⬇️ Step 4 – Install

Homebridge UI → **Plugins** → search **WhatsApp Israel Hebrew** → **Install**.
Not found yet? Use the Homebridge UI Terminal: `sudo hb-service add homebridge-whatsapp-israel-hebrew@latest`


> 📢 **Stay updated:** [follow the WhatsApp channel](https://whatsapp.com/channel/0029VaLzt1m77qVO7DFHaY2M) for new plugins and updates first. Need help? Ask in the [WhatsApp community](https://chat.whatsapp.com/CeHGsakbDbu6c12ygPSpp5), the [Facebook group](https://www.facebook.com/share/g/1DbzBW7MWB/) or on [Telegram](https://t.me/homekitisrael). Also on [Instagram](https://www.instagram.com/homekitisrael) and [TikTok](https://www.tiktok.com/@homekitisrael).

### ⚙️ Step 5 – Configure

> 🆕 Since v1.3.0 the plugin has its own **settings screen in WhatsApp colors**: iPhone‑style switches, ✓ checkmarks for each finished step, a **"Check connection"** button, a **"Show my groups"** button (tap a group to choose it), a **"Send a test message"** button, a live **preview bubble** for every message and a built‑in quick guide. It opens in Hebrew or English (switch at the top).

1. **WhatsApp connection:** Green API, and paste the 3 values.
2. **Destination:** the exact group name. Not sure? Tick **"Log my group list"** and copy the name from the log.
3. **My messages:** **➕ Add message**. The switch name is what Home shows, and the text is what gets sent.
4. Tick **"Send a test message on startup"**, then **Save** → **Restart**.

✅ You should receive *"✅ … connected and working"* in the group within a minute.

### 🏠 Step 6 – Apple Home automation

Home app → **Automation** → **+** → choose a trigger → choose the message switch → **Turn On**. Done! 🎉

### 🪄 Tips

- Placeholders: `{time}` `{date}` `{day}` `{name}` `{home}`
- **Enabled**, the **master switch**, **quiet hours** (only **urgent** messages get through) and **cooldown** let you choose exactly what you receive.
- **Rename a switch without breaking automations:** before renaming, copy the **old** name into the message's **Stable ID** field.

### 🛡️ Network security alerts pack

In the settings, under **"4. Message packs"**, tick **"Network security alerts pack"** to add 9 switches starting with **"WhatsApp אבטחה"**: router spoofing, trap port, router settings changed, rogue DHCP server, SSH logins, Homebridge UI logins, unknown device, router firmware update and dangerous website.

Turn them on from **any security sensor or plugin** in Apple Home: make one automation per sensor, **sensor detects → turn on the matching switch**.
> 💡 **Example:** [homebridge-linksys-velop](https://www.npmjs.com/package/homebridge-linksys-velop) (for Linksys Velop routers) adds security sensors like these. Different router? Use only the switches that match the sensors you have, and leave the rest without automations.

- Your existing switches are not changed, so their automations keep working.
- To change a pack message's text, add a message in "My messages" with the same **Stable ID** (e.g. `security:firmware`). It replaces the pack's one.

### 🆘 Troubleshooting

| Problem | Fix |
|---|---|
| Message arrives but no notification | It was sent from **your** number. Use a separate home number (step 1). |
| `group not found` | The name doesn't match. Enable "Log my group list" and copy it, or use the `…@g.us` ID. |
| `notAuthorized` | WhatsApp got unlinked. Link it again in the Green API console. |
| `HTTP 401/403` | Wrong idInstance or token. Copy them again. |
| Switches missing in Home | If it runs as a child bridge, pair it once via its QR code in Homebridge UI. |
| Only want messages to my own phone | Use [CallMeBot](https://www.callmebot.com/blog/free-api-whatsapp-messages/) (no groups). |

Still stuck? Open a [GitHub issue](https://github.com/orenasher/homebridge-whatsapp-israel-hebrew/issues) with your log lines.

---

<div dir="rtl">

## עברית

### 🤔 מה הפלאגין עושה? (בשתי שורות)

כותבים הודעה בעברית, למשל *"🚪 הדלת נפתחה"*, ובאפליקציית **הבית** של אפל נוצר בשבילה **מתג**.
כשהמתג נדלק (בדרך כלל מאוטומציה), ההודעה נשלחת **לקבוצת וואטסאפ** של המשפחה. זהו.

**דוגמאות למה שאפשר לקבל:**
- 🚪 דלת הכניסה נפתחה ב‑14:32
- 🧹 השואב סיים לנקות
- 🌧️ התחיל לרדת גשם, התריסים נסגרים
- 🚨 אזעקה בכפר יונה! יש להיכנס למרחב מוגן

---

### ✅ מה צריך לפני שמתחילים (5 דקות קריאה)

| מה | למה | יש לי? |
|---|---|---|
| **Homebridge** שעובד ומחובר לאפליקציית הבית | כאן הפלאגין רץ | ☐ |
| **מספר טלפון נוסף** עם וואטסאפ, למשל סים שני או eSIM זול | המספר הזה ישלח את ההודעות. הסבר בהמשך | ☐ |
| **חשבון חינמי ב‑Green API** | השירות שמחבר את הפלאגין לוואטסאפ | ☐ (נפתח בשלב 2) |
| **קבוצת וואטסאפ** | לשם יגיעו ההודעות | ☐ (נפתח בשלב 3) |

> ⚠️ **חשוב לדעת:** ‏Green API ו‑CallMeBot הם **שירותי צד שלישי לא רשמיים**, לא של וואטסאפ. כשמקשרים מספר ל‑Green API, השירות מקבל גישה לחשבון הוואטסאפ של המספר הזה (כמו מכשיר מקושר). בדיוק בגלל זה אנחנו ממליצים על **מספר נפרד ל"בית"** ולא על המספר האישי שלכם. אפשר לנתק אותו בכל רגע: וואטסאפ ← הגדרות ← מכשירים מקושרים.

> 💡 **למה צריך מספר נוסף?**
> וואטסאפ **לא מצלצל לכם על הודעות ששלחתם בעצמכם**.
> אם תחברו את המספר הרגיל שלכם, ההודעות יגיעו לקבוצה, אבל **בלי צלצול אצלכם**.
> עם מספר נפרד ל"בית", כל ההודעות מצלצלות אצל כולם, כולל אצלכם. 🔔
>
> אין מספר נוסף? אפשר להתחיל עם המספר הרגיל ולהחליף אחר כך, בלי לשנות שום דבר בפלאגין.

---

### 📱 שלב 1 – וואטסאפ למספר של "הבית"

יש אייפון עם שני סימים (או eSIM)? מתקינים **WhatsApp Business** ונרשמים איתו עם המספר השני. שתי האפליקציות יכולות לרוץ באותו טלפון.

- 🍎 אייפון: [WhatsApp Business ב‑App Store](https://apps.apple.com/app/whatsapp-business/id1386412706)
- 🤖 אנדרואיד: [WhatsApp Business ב‑Google Play](https://play.google.com/store/apps/details?id=com.whatsapp.w4b)

---

### 🟢 שלב 2 – חשבון Green API (חינם)

1. נכנסים ל‑👉 **[console.green-api.com](https://console.green-api.com)** ונרשמים עם אימייל.
2. לוחצים **"צור וואטסאפ"** (Create instance).
3. בוחרים את התוכנית **Developer – חינם**.
   > ההודעות בלי הגבלה. המגבלה היא **3 צ'אטים שונים בחודש**. קבוצה אחת = צ'אט אחד, אז זה מספיק בשפע.
4. נפתח מסך עם הסטטוס **"לא מורשה"**. זה תקין, עוד לא חיברנו וואטסאפ.

#### מחברים את הוואטסאפ של "הבית"

**גולשים מהטלפון?** (הכי נפוץ) אי אפשר לסרוק QR עם אותו טלפון, לכן מתחברים עם קוד:
1. במסך של Green API לוחצים **"לקשר באמצעות מספר הטלפון"**.
2. מקלידים את המספר של "הבית" **בפורמט בינלאומי, בלי אפס ובלי +**.
   לדוגמה: `054‑1234567` נכתב `972541234567`.
3. מופיע **קוד של 8 תווים**.
4. בוואטסאפ של "הבית": **הגדרות ← מכשירים מקושרים ← קישור מכשיר ← "קישור באמצעות מספר טלפון במקום"**, ומקלידים את הקוד.
5. חוזרים ל‑Green API ולוחצים **אתחול**. הסטטוס צריך להיות **"מחובר"** בירוק. ✅

**גולשים ממחשב?** לוחצים **"לקשר באמצעות קוד QR"** וסורקים מהטלפון באותו מסך "מכשירים מקושרים".

#### מעתיקים 3 ערכים (נצטרך אותם בשלב 5)

| שדה ב‑Green API | דוגמה |
|---|---|
| **apiUrl** | `https://7107.api.greenapi.com` |
| **idInstance** | `7107123456` |
| **apiTokenInstance** | מעתיקים עם כפתור ההעתקה, ליד הכוכביות |

> 🔒 ה‑**apiTokenInstance** הוא כמו סיסמה. לא שולחים אותו לאף אחד, רק מדביקים בהגדרות הפלאגין.

> ⚠️ **שגיאת "לא ניתן לקשר את המכשיר"?** הקוד תקף בערך דקה. מבקשים קוד חדש ומקלידים מיד. ודאו שהזנתם את המספר **של "הבית"**, ושהסטטוס היה "לא מורשה" לפני הקישור. חשבון וואטסאפ שנפתח ממש עכשיו לפעמים צריך לחכות כמה שעות.

---

### 👨‍👩‍👧 שלב 3 – קבוצת וואטסאפ

1. מהוואטסאפ **הרגיל** שלכם יוצרים קבוצה חדשה, למשל **"התראות הבית"**.
2. מצרפים אליה את **המספר של "הבית"** ואת כל מי שצריך לקבל התראות.
3. כדאי לפתוח את הקבוצה פעם אחת גם בוואטסאפ של "הבית", כדי ש‑Green API "יכיר" אותה.

> ✏️ רשמו לעצמכם את **השם המדויק** של הקבוצה, כולל אימוג'ים אם יש.

---

### ⬇️ שלב 4 – התקנת הפלאגין

1. פותחים את **Homebridge UI** בדפדפן.
2. **Plugins** (תוספים) ← בשורת החיפוש כותבים **WhatsApp Israel Hebrew**.
3. לוחצים **Install** (התקן) ומחכים לסיום.

> לא מוצאים בחיפוש? לפעמים לוקח כמה שעות עד שפלאגין חדש מופיע. אפשר לפתוח את **Terminal** ב‑Homebridge UI (בתפריט ⋮) ולהקליד:
> ```
> sudo hb-service add homebridge-whatsapp-israel-hebrew@latest
> ```

---

### ⚙️ שלב 5 – הגדרות

> 🆕 מגרסה 1.3.0 יש לפלאגין **מסך הגדרות חדש בצבעי וואטסאפ**: מתגים כמו באייפון, סימני ✓ לכל שלב שהושלם, כפתור **"בדיקת חיבור"**, כפתור **"הצג את הקבוצות שלי"** (לוחצים על קבוצה כדי לבחור אותה), כפתור **"שלח הודעת בדיקה"**, **בועת תצוגה מקדימה** לכל הודעה ומדריך מהיר מובנה. המסך נפתח בעברית או באנגלית (מחליפים למעלה).

בכרטיס של הפלאגין לוחצים **Settings** (⚙️). המסך מחולק ל‑4 חלקים:

**1. חיבור לוואטסאפ**
- שירות שליחה: **Green API**
- מדביקים את **idInstance**, **apiTokenInstance** ו‑**apiUrl** משלב 2.

**2. לאן לשלוח**
- **שם הקבוצה:** בדיוק כמו בוואטסאפ, למשל `התראות הבית`.
- לא בטוחים בשם? מסמנים **"להציג בלוג את רשימת הקבוצות שלי"**, שומרים, ובלוג תופיע רשימה של כל הקבוצות עם השמות המדויקים.

**3. ההודעות שלי**
- לוחצים **"➕ הוספת הודעה"**.
- **שם המתג:** מה שיופיע באפליקציית הבית, למשל `WhatsApp דלת נפתחה`.
- **טקסט ההודעה:** מה שיישלח, למשל `🚪 דלת הכניסה נפתחה ב‑{time}`.
- **דחופה:** מסמנים להודעות שחייבות להגיע גם בלילה, כמו אזעקה.

**4. הגדרות נוספות** (לא חובה)
- **"לשלוח הודעת בדיקה בהפעלה":** מומלץ לסמן בפעם הראשונה!
- **"לאחד את כל המתגים לאביזר אחד":** מומלץ כשיש הרבה הודעות, כדי לא להעמיס על אפליקציית הבית.
- **שעות שקט:** למשל 23:00–07:00. רק הודעות דחופות יישלחו בשעות האלה.

לוחצים **Save** ואז **Restart** ל‑Homebridge.

✅ **אם הכול תקין, תוך דקה תגיע לקבוצה ההודעה: "✅ הפלאגין WhatsApp Israel Hebrew מחובר ועובד".**

---

### 🏠 שלב 6 – אוטומציה באפליקציית הבית

עכשיו מחברים הודעות לאירועים:

1. אפליקציית **הבית** ← לשונית **אוטומציה** ← **+**.
2. בוחרים **מתי**, למשל "חיישן הדלת נפתח", "האחרון עוזב את הבית" או "שעה מסוימת".
3. בוחרים את **המתג של ההודעה**, למשל `WhatsApp דלת נפתחה`, ← **הדלק**.
4. **סיום.** 🎉

> המתג נכבה לבד אחרי שנייה, אז הוא מוכן לפעם הבאה.

---

### 🪄 טיפים

**משתנים שאפשר לכתוב בתוך ההודעה:**

| כותבים | מקבלים |
|---|---|
| `{time}` | 14:32 |
| `{date}` | 27/11/2026 |
| `{day}` | שישי |
| `{name}` | שם המתג |
| `{home}` | שם הבית מההגדרות |

**לשלוט אילו הודעות מקבלים:**
- **"פעילה":** מבטלים את הסימון כדי להשתיק הודעה אחת בלי למחוק אותה.
- **מתג "התראות WhatsApp":** מכבים אותו כדי להשתיק **הכול**, למשל בחופשה.
- **"לא לשלוח שוב תוך X שניות":** מונע הצפה כשחיישן "קופץ" כמה פעמים ברצף.

**לשנות שם של מתג בלי לשבור אוטומציות:**
בהגדרות המתקדמות של כל הודעה יש **"מזהה קבוע"**. לפני ששמים שם חדש, מעתיקים לשדה הזה את **השם הישן**. ככה אפליקציית הבית ממשיכה לזהות את אותו מתג, וכל האוטומציות נשמרות.

---

### 🛡️ חבילת הודעות אבטחת רשת

בהגדרות, תחת **"4. חבילות הודעות"**, מסמנים **"חבילת הודעות אבטחת רשת"**, ונוספים 9 מתגים שמתחילים ב‑**"WhatsApp אבטחה"**: מתחזה לראוטר, פורט מלכודת, הגדרות ראוטר שונו, שרת DHCP זר, כניסות SSH, כניסות Homebridge UI, מכשיר לא מוכר, עדכון קושחה לראוטר ואתר מסוכן.

את המתגים מפעילים מ**כל חיישן או פלאגין אבטחה** שמופיע ב‑Apple Home: יוצרים אוטומציה **"כשהחיישן מזהה" ← הדלק את המתג המתאים**.
> 💡 **דוגמה:** הפלאגין [homebridge-linksys-velop](https://www.npmjs.com/package/homebridge-linksys-velop) (לראוטרים של Linksys Velop) מוסיף חיישני אבטחה כאלה. יש לכם ראוטר אחר? משתמשים רק במתגים שמתאימים לחיישנים שיש לכם, ואת השאר משאירים בלי אוטומציה.

- המתגים הקיימים שלכם לא משתנים, והאוטומציות עליהם נשמרות.
- רוצים לשנות טקסט של הודעה מהחבילה? מוסיפים ב"ההודעות שלי" הודעה עם אותו **מזהה קבוע** (למשל `security:firmware`), והיא תחליף את זו של החבילה.

### 🆘 משהו לא עובד?

<details>
<summary><b>ההודעה הגיעה לקבוצה, אבל לא שמעתי צלצול</b></summary>

זה כי ההודעה נשלחה **מהמספר שלכם**. וואטסאפ לא מצלצל על הודעות ששלחתם בעצמכם. הפתרון הוא מספר נפרד ל"בית" (שלב 1). לאחרים בקבוצה ההודעות כן מצלצלות.
</details>

<details>
<summary><b>בלוג כתוב <code>group not found</code></b></summary>

שם הקבוצה בהגדרות לא זהה לשם בוואטסאפ. מסמנים "להציג בלוג את רשימת הקבוצות שלי", עושים Restart ומעתיקים את השם מהלוג. אפשר גם להדביק במקומו את מזהה הקבוצה, שמסתיים ב‑`@g.us`.
</details>

<details>
<summary><b>בלוג כתוב <code>notAuthorized</code></b></summary>

הוואטסאפ התנתק מ‑Green API. נכנסים ל‑[console.green-api.com](https://console.green-api.com) ומקשרים שוב (שלב 2).
</details>

<details>
<summary><b>בלוג כתוב <code>HTTP 401</code> או <code>HTTP 403</code></b></summary>

ה‑apiTokenInstance או ה‑idInstance לא נכונים. מעתיקים אותם שוב מ‑Green API עם כפתור ההעתקה.
</details>

<details>
<summary><b>הפלאגין לא מופיע ברשימת התוספים אחרי ההתקנה</b></summary>

עושים Restart ל‑Homebridge ומרעננים את הדף. אם עדיין לא מופיע, מתקינים שוב עם הפקודה משלב 4.
</details>

<details>
<summary><b>המתגים לא מופיעים באפליקציית הבית</b></summary>

אם הפלאגין מוגדר כ‑**Child Bridge**, צריך לצרף אותו לאפליקציית הבית פעם אחת: ב‑Homebridge UI ← כרטיס הפלאגין ← סמל הגשר ← סורקים את קוד ה‑QR באפליקציית הבית.
</details>

<details>
<summary><b>אני רוצה רק לטלפון שלי, בלי קבוצה (CallMeBot)</b></summary>

1. עוקבים אחרי ההוראות ב‑[CallMeBot](https://www.callmebot.com/blog/free-api-whatsapp-messages/) ומקבלים API key.
2. בהגדרות הפלאגין בוחרים **CallMeBot** ומזינים את המספר שלכם ואת ה‑key.

שימו לב: CallMeBot **לא תומך בקבוצות**.
</details>

**עדיין תקועים?** פתחו בקשה ב‑[GitHub Issues](https://github.com/orenasher/homebridge-whatsapp-israel-hebrew/issues) וצרפו את השורות מהלוג.

</div>

---

<p align="center">If this plugin helps you, ❤️ <a href="https://paypal.me/orenasher">PayPal</a></p>

<!-- community-links-footer:start -->
## 📢 Community · קהילה

<div align="center">

<a href="https://whatsapp.com/channel/0029VaLzt1m77qVO7DFHaY2M"><img alt="Follow the WhatsApp channel" src="https://img.shields.io/badge/Follow%20the%20WhatsApp%20channel-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" height="64"></a>

</div>

**English** – Join **Apple Home Israel**, Israel's Apple Home community. The best way to stay in the loop is the **WhatsApp channel**: new plugins, updates and smart-home tips are posted there first.

| | Where | |
|:--:|---|---|
| ![](https://img.shields.io/badge/WhatsApp-25D366?style=flat-square&logo=whatsapp&logoColor=white) | **WhatsApp channel** – news first ⭐ | **[Follow](https://whatsapp.com/channel/0029VaLzt1m77qVO7DFHaY2M)** |
| ![](https://img.shields.io/badge/WhatsApp-128C7E?style=flat-square&logo=whatsapp&logoColor=white) | WhatsApp community – questions and help | [Join](https://chat.whatsapp.com/CeHGsakbDbu6c12ygPSpp5) |
| ![](https://img.shields.io/badge/Facebook-1877F2?style=flat-square&logo=facebook&logoColor=white) | Facebook group – Apple HomeKit Israel | [Join](https://www.facebook.com/share/g/1DbzBW7MWB/) |
| ![](https://img.shields.io/badge/Facebook-0866FF?style=flat-square&logo=facebook&logoColor=white) | Facebook page | [Like](https://www.facebook.com/share/18DkzAx47R/) |
| ![](https://img.shields.io/badge/Telegram-229ED9?style=flat-square&logo=telegram&logoColor=white) | Telegram channel | [Join](https://t.me/homekitisrael) |
| ![](https://img.shields.io/badge/Instagram-E4405F?style=flat-square&logo=instagram&logoColor=white) | Instagram | [Follow](https://www.instagram.com/homekitisrael) |
| ![](https://img.shields.io/badge/TikTok-000000?style=flat-square&logo=tiktok&logoColor=white) | TikTok | [Follow](https://www.tiktok.com/@homekitisrael) |

**עברית** – הצטרפו ל‑**בית חכם – Apple Home Israel**, קהילת הבית החכם של אפל בישראל. הדרך הכי טובה להתעדכן היא **ערוץ הוואטסאפ**: פלאגינים חדשים, עדכונים וטיפים מתפרסמים שם קודם.

| | איפה | |
|:--:|---|---|
| ![](https://img.shields.io/badge/WhatsApp-25D366?style=flat-square&logo=whatsapp&logoColor=white) | **ערוץ הוואטסאפ** – החדשות קודם כל ⭐ | **[עקבו](https://whatsapp.com/channel/0029VaLzt1m77qVO7DFHaY2M)** |
| ![](https://img.shields.io/badge/WhatsApp-128C7E?style=flat-square&logo=whatsapp&logoColor=white) | הקהילה בוואטסאפ – שאלות ועזרה | [הצטרפו](https://chat.whatsapp.com/CeHGsakbDbu6c12ygPSpp5) |
| ![](https://img.shields.io/badge/Facebook-1877F2?style=flat-square&logo=facebook&logoColor=white) | הקבוצה בפייסבוק – Apple HomeKit ישראל | [הצטרפו](https://www.facebook.com/share/g/1DbzBW7MWB/) |
| ![](https://img.shields.io/badge/Facebook-0866FF?style=flat-square&logo=facebook&logoColor=white) | הדף בפייסבוק | [לייק](https://www.facebook.com/share/18DkzAx47R/) |
| ![](https://img.shields.io/badge/Telegram-229ED9?style=flat-square&logo=telegram&logoColor=white) | ערוץ הטלגרם | [הצטרפו](https://t.me/homekitisrael) |
| ![](https://img.shields.io/badge/Instagram-E4405F?style=flat-square&logo=instagram&logoColor=white) | אינסטגרם | [עקבו](https://www.instagram.com/homekitisrael) |
| ![](https://img.shields.io/badge/TikTok-000000?style=flat-square&logo=tiktok&logoColor=white) | טיקטוק | [עקבו](https://www.tiktok.com/@homekitisrael) |
<!-- community-links-footer:end -->
