'use strict';

const PLUGIN_NAME = 'homebridge-whatsapp-israel-hebrew';
const PLATFORM_NAME = 'WhatsAppIsraelHebrew';

const HEBREW_DAYS = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
const TZ = 'Asia/Jerusalem';

let Service;
let Characteristic;
let UUIDGen;
let PlatformAccessory;

module.exports = (api) => {
  Service = api.hap.Service;
  Characteristic = api.hap.Characteristic;
  UUIDGen = api.hap.uuid;
  PlatformAccessory = api.platformAccessory;
  api.registerPlatform(PLUGIN_NAME, PLATFORM_NAME, WhatsAppIsraelHebrewPlatform);
};

// ---------- built-in message packs ----------

// Network security alerts. Works with any plugin or sensor that can turn a switch on from an
// Apple Home automation (for example the security sensors of homebridge-linksys-velop).
// Ids are fixed so the switches (and the automations on them) stay the same across updates.
const SECURITY_PACK = [
  { id: 'security:router-spoof', name: 'WhatsApp אבטחה מתחזה לראוטר', urgent: true, cooldownSeconds: 600,
    text: '🚨 אזהרת אבטחה: מכשיר מתחזה לראוטר. ייתכן שמישהו מאזין לתעבורה ברשת. בדקו את התראות האבטחה של הראוטר.' },
  { id: 'security:trap-port', name: 'WhatsApp אבטחה פורט מלכודת', urgent: true, cooldownSeconds: 600,
    text: '🚨 אזהרת אבטחה: מכשיר ברשת ניסה פורט מלכודת. מישהו סורק את הרשת ומחפש פרצה.' },
  { id: 'security:router-settings', name: 'WhatsApp אבטחה הגדרות ראוטר שונו', urgent: true, cooldownSeconds: 600,
    text: '⚠️ הגדרות האבטחה של הראוטר השתנו (פורטים, DMZ, UPnP, חומת אש, DNS או Wi-Fi). אם זה לא אתה, בדוק מיד.' },
  { id: 'security:rogue-dhcp', name: 'WhatsApp אבטחה שרת DHCP זר', urgent: true, cooldownSeconds: 600,
    text: '🚨 אזהרת אבטחה: שרת DHCP זר פועל ברשת ומחלק כתובות במקום הראוטר.' },
  { id: 'security:ssh-login', name: 'WhatsApp אבטחה כניסות SSH', urgent: true, cooldownSeconds: 600,
    text: '⚠️ ניסיונות התחברות ב-SSH למחשב של Homebridge עם סיסמה שגויה, או כניסה מחוץ לבית.' },
  { id: 'security:ui-login', name: 'WhatsApp אבטחה כניסות Homebridge UI', urgent: false, cooldownSeconds: 600,
    text: '⚠️ סיסמאות שגויות במסך הכניסה של Homebridge UI.' },
  { id: 'security:new-device', name: 'WhatsApp אבטחה מכשיר לא מוכר', urgent: false, cooldownSeconds: 300,
    text: 'ℹ️ מכשיר לא מוכר התחבר לרשת הבית. אם זה לא אורח או מכשיר חדש שלכם, בדקו.' },
  { id: 'security:firmware', name: 'WhatsApp אבטחה עדכון קושחה לראוטר', urgent: false, cooldownSeconds: 86400,
    text: 'ℹ️ יש עדכון קושחה זמין לראוטר. כדאי להתקין, עדכונים סוגרים פרצות.' },
  { id: 'security:malicious-site', name: 'WhatsApp אבטחה אתר מסוכן', urgent: true, cooldownSeconds: 600,
    text: '🚨 מכשיר בבית ניסה להגיע לאתר מסוכן (נוזקה או פישינג). ייתכן שהמכשיר נגוע.' },
];

// HomeKit allows up to 100 services per accessory (the info service counts too).
const MAX_SWITCHES_PER_GROUP = 95;

// ---------- helpers ----------

function nowParts(date = new Date()) {
  const fmt = (opts) => new Intl.DateTimeFormat('en-GB', { timeZone: TZ, ...opts }).format(date);
  const time = fmt({ hour: '2-digit', minute: '2-digit', hour12: false });
  const dateStr = fmt({ day: '2-digit', month: '2-digit', year: 'numeric' });
  const weekdayEn = fmt({ weekday: 'short' });
  const idx = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(weekdayEn);
  return { time, date: dateStr, day: HEBREW_DAYS[idx] || '' };
}

function minutesOf(hhmm) {
  const m = /^(\d{1,2}):(\d{2})$/.exec(String(hhmm || '').trim());
  if (!m) return null;
  return Number(m[1]) * 60 + Number(m[2]);
}

function inQuietHours(quiet, date = new Date()) {
  if (!quiet || !quiet.enabled) return false;
  const start = minutesOf(quiet.start);
  const end = minutesOf(quiet.end);
  if (start === null || end === null || start === end) return false;
  const t = minutesOf(nowParts(date).time);
  return start < end ? t >= start && t < end : t >= start || t < end;
}

function fillTemplate(text, vars) {
  return String(text || '').replace(/\{(\w+)\}/g, (all, key) =>
    Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : all);
}

function normalizeName(s) {
  return String(s || '').replace(/\s+/g, ' ').trim().toLowerCase();
}

function normalizePhone(p) {
  let digits = String(p || '').replace(/[^\d]/g, '');
  if (digits.startsWith('0')) digits = '972' + digits.slice(1); // Israeli local -> intl
  return digits;
}

// Error texts can hold the web address, and the address holds the token: never let it reach the log or the settings page.
function hideSecret(error, ...secrets) {
  let text = String((error && error.message) || error);
  for (const secret of secrets) {
    if (!secret) continue;
    for (const form of new Set([secret, encodeURIComponent(secret), encodeURI(secret), new URLSearchParams({ s: secret }).toString().slice(2)])) {
      text = text.split(form).join('***');
    }
  }
  return new Error(text);
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

// ---------- providers ----------

class GreenApiProvider {
  constructor(cfg, log) {
    this.log = log;
    this.id = String(cfg.idInstance || '').trim();
    this.token = String(cfg.apiToken || '').trim();
    this.base = String(cfg.apiUrl || 'https://api.green-api.com').trim().replace(/\/+$/, '');
    this.groupCache = null;
    this.groupCacheAt = 0;
  }

  get ready() {
    return Boolean(this.id && this.token);
  }

  url(method) {
    return `${this.base}/waInstance${this.id}/${method}/${this.token}`;
  }

  async request(method, body) {
    try {
      return await this.fetchJson(method, body);
    } catch (e) {
      throw hideSecret(e, this.token);
    }
  }

  async fetchJson(method, body) {
    const res = await fetch(this.url(method), {
      method: body ? 'POST' : 'GET',
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(20000),
    });
    const text = await res.text();
    if (!res.ok) {
      throw new Error(`Green API ${method} HTTP ${res.status}: ${text.slice(0, 200)}`);
    }
    try {
      return JSON.parse(text);
    } catch {
      return text;
    }
  }

  async listGroups(force = false) {
    if (!force && this.groupCache && Date.now() - this.groupCacheAt < 10 * 60 * 1000) {
      return this.groupCache;
    }
    const contacts = await this.request('getContacts');
    const groups = (Array.isArray(contacts) ? contacts : [])
      .filter((c) => c && (c.type === 'group' || String(c.id || '').endsWith('@g.us')))
      .map((c) => ({ id: c.id, name: c.name || c.contactName || '' }));
    this.groupCache = groups;
    this.groupCacheAt = Date.now();
    return groups;
  }

  async resolveTarget(target) {
    if (target.chatId) {
      const id = String(target.chatId).trim();
      if (id.includes('@')) return id;
      return `${normalizePhone(id)}@c.us`;
    }
    if (target.groupName) {
      const wanted = normalizeName(target.groupName);
      let groups = await this.listGroups();
      let hit = groups.find((g) => normalizeName(g.name) === wanted);
      if (!hit) {
        groups = await this.listGroups(true);
        hit = groups.find((g) => normalizeName(g.name) === wanted);
      }
      if (!hit) {
        const names = groups.map((g) => `"${g.name}"`).join(', ') || '(none)';
        throw new Error(`group "${target.groupName}" not found / הקבוצה לא נמצאה. Groups available: ${names}`);
      }
      return hit.id;
    }
    if (target.phone) return `${normalizePhone(target.phone)}@c.us`;
    throw new Error('no target set (group name, chat ID or phone) / לא הוגדר יעד');
  }

  async send(target, message) {
    const chatId = await this.resolveTarget(target);
    const r = await this.request('sendMessage', { chatId, message });
    return { chatId, id: r && r.idMessage };
  }

  async state() {
    const r = await this.request('getStateInstance');
    return r && r.stateInstance;
  }
}

class CallMeBotProvider {
  constructor(cfg, log) {
    this.log = log;
    this.phone = normalizePhone(cfg.phone);
    this.apiKey = String(cfg.apiKey || '').trim();
  }

  get ready() {
    return Boolean(this.phone && this.apiKey);
  }

  async send(target, message) {
    try {
      return await this.sendNow(target, message);
    } catch (e) {
      throw hideSecret(e, this.apiKey);
    }
  }

  async sendNow(target, message) {
    const phone = target.phone ? normalizePhone(target.phone) : this.phone;
    const url = 'https://api.callmebot.com/whatsapp.php?' + new URLSearchParams({
      phone, text: message, apikey: this.apiKey,
    }).toString();
    const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
    const plain = (await res.text()).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const failed = !res.ok || (/\b(error|invalid)\b/i.test(plain) && !/\b(queued|sent)\b/i.test(plain));
    if (failed) {
      throw new Error(`CallMeBot HTTP ${res.status}: ${plain.slice(0, 200)}`);
    }
    return { chatId: phone };
  }
}

// ---------- platform ----------

class WhatsAppIsraelHebrewPlatform {
  constructor(log, config, api) {
    this.log = log;
    this.config = config || {};
    this.api = api;
    this.cached = new Map();
    this.lastSent = new Map();
    this.queue = Promise.resolve();

    const provider = this.config.provider === 'callmebot' ? 'callmebot' : 'greenapi';
    this.provider = provider === 'callmebot'
      ? new CallMeBotProvider(this.config.callMeBot || {}, log)
      : new GreenApiProvider(this.config.greenApi || {}, log);
    this.providerName = provider;

    this.messages = (Array.isArray(this.config.messages) ? this.config.messages : [])
      .filter((m) => m && m.name && m.text)
      // `id` keeps the HomeKit identity stable, so the visible name can be renamed
      // later without breaking Apple Home automations. Falls back to the name.
      .map((m) => ({ ...m, name: String(m.name).trim(), key: String(m.id || m.name).trim() }));

    // Optional built-in message packs. A message in "My messages" with the same id overrides the pack's.
    if (this.config.securityPack) {
      const taken = new Set(this.messages.flatMap((m) => [m.key, m.name]));
      SECURITY_PACK.forEach((m) => {
        if (!taken.has(m.id) && !taken.has(m.name)) this.messages.push({ ...m, enabled: true, key: m.id });
      });
    }

    if (!this.provider.ready) {
      this.log.warn('WhatsApp connection details are missing - fill them in the plugin settings. / חסרים פרטי חיבור לוואטסאפ - יש למלא אותם בהגדרות הפלאגין.');
    }

    api.on('didFinishLaunching', () => this.setup().catch((e) => this.log.error(`Setup failed / ההגדרה נכשלה: ${e.message}`)));
  }

  configureAccessory(accessory) {
    this.cached.set(accessory.UUID, accessory);
  }

  get enabledKey() {
    return UUIDGen.generate(`${PLATFORM_NAME}:master`);
  }

  async setup() {
    const wanted = new Set();
    const grouped = Boolean(this.config.groupAccessory);

    // master switch
    if (this.config.masterSwitch !== false) {
      const name = this.config.masterSwitchName || 'התראות וואטסאפ';
      const acc = this.getOrCreate(this.enabledKey, name);
      if (acc.context.enabled === undefined) acc.context.enabled = true;
      const sw = acc.getService(Service.Switch) || acc.addService(Service.Switch, name);
      sw.setCharacteristic(Characteristic.Name, name);
      this.addConfiguredName(sw, name);
      sw.getCharacteristic(Characteristic.On)
        .onGet(() => acc.context.enabled !== false)
        .onSet((v) => {
          acc.context.enabled = Boolean(v);
          this.api.updatePlatformAccessories([acc]);
          this.log.info(v ? 'WhatsApp alerts ON / התראות וואטסאפ פעילות' : 'WhatsApp alerts OFF / התראות וואטסאפ כבויות');
        });
      this.masterAccessory = acc;
      wanted.add(acc.UUID);
    }

    if (grouped && this.messages.length) {
      const groupName = this.config.groupAccessoryName || 'הודעות וואטסאפ';
      // Group 1 keeps its original id. Extra groups are only made when group 1 is full.
      const groupId = (n) => UUIDGen.generate(n === 1 ? `${PLATFORM_NAME}:group` : `${PLATFORM_NAME}:group:${n}`);
      const groups = [];
      for (let n = 1; n <= 10; n++) {
        if (n === 1 || this.cached.has(groupId(n))) groups[n] = { n, acc: null, items: [] };
      }
      const subtypeOf = (m) => `msg-${UUIDGen.generate(m.key).slice(0, 8)}`;
      const homeOf = (subtype) => groups.find((g) => {
        if (!g) return false;
        const acc = g.n === 1 ? this.cached.get(groupId(1)) : this.cached.get(groupId(g.n));
        return acc && acc.getServiceById(Service.Switch, subtype);
      });
      // 1st pass: switches that already exist stay exactly where they are.
      const fresh = [];
      this.messages.forEach((m, i) => {
        const g = homeOf(subtypeOf(m));
        if (g) g.items.push([m, i]); else fresh.push([m, i]);
      });
      // 2nd pass: new switches go to the first group with room.
      fresh.forEach((item) => {
        let n = 1;
        while (groups[n] && groups[n].items.length >= MAX_SWITCHES_PER_GROUP) n++;
        if (!groups[n]) groups[n] = { n, acc: null, items: [] };
        groups[n].items.push(item);
      });
      groups.forEach((g) => {
        if (!g || (g.n > 1 && !g.items.length)) return;
        const acc = this.getOrCreate(groupId(g.n), g.n === 1 ? groupName : `${groupName} ${g.n}`);
        const keep = new Set();
        g.items.forEach(([m, i]) => {
          const subtype = subtypeOf(m);
          keep.add(subtype);
          const sw = acc.getServiceById(Service.Switch, subtype) || acc.addService(Service.Switch, m.name, subtype);
          this.bindMessageSwitch(sw, m, i);
        });
        acc.services
          .filter((sv) => sv.UUID === Service.Switch.UUID && sv.subtype && !keep.has(sv.subtype))
          .forEach((sv) => acc.removeService(sv));
        wanted.add(acc.UUID);
      });
    } else {
      this.messages.forEach((m, i) => {
        const acc = this.getOrCreate(UUIDGen.generate(`${PLATFORM_NAME}:msg:${m.key}`), m.name);
        const sw = acc.getService(Service.Switch) || acc.addService(Service.Switch, m.name);
        this.bindMessageSwitch(sw, m, i);
        wanted.add(acc.UUID);
      });
    }

    const stale = [...this.cached.values()].filter((a) => !wanted.has(a.UUID));
    if (stale.length) {
      this.api.unregisterPlatformAccessories(PLUGIN_NAME, PLATFORM_NAME, stale);
      stale.forEach((a) => this.cached.delete(a.UUID));
    }

    this.log.info(`Ready with ${this.messages.length} message(s) via ${this.providerName}. / מוכן עם ${this.messages.length} הודעות.`);

    if (this.providerName === 'greenapi' && this.provider.ready) {
      try {
        const state = await this.provider.state();
        if (state !== 'authorized') {
          this.log.warn(`Green API instance state is "${state}" - scan the QR code in the Green API console. / יש לסרוק את קוד ה-QR באתר Green API.`);
        }
        if (this.config.logGroups) {
          const groups = await this.provider.listGroups(true);
          this.log.info('Your WhatsApp groups / הקבוצות שלך:');
          groups.forEach((g) => this.log.info(`  • ${g.name}  →  ${g.id}`));
        }
      } catch (e) {
        this.log.warn(`Could not reach Green API / אין חיבור ל-Green API: ${e.message}`);
      }
    }

    if (this.config.sendTestOnStartup) {
      this.dispatch({ name: 'test', text: '✅ הפלאגין WhatsApp Israel Hebrew מחובר ועובד ({time})' }, { force: true });
    }
  }

  getOrCreate(uuid, name) {
    let acc = this.cached.get(uuid);
    if (!acc) {
      acc = new PlatformAccessory(name, uuid);
      this.api.registerPlatformAccessories(PLUGIN_NAME, PLATFORM_NAME, [acc]);
      this.cached.set(uuid, acc);
    }
    acc.getService(Service.AccessoryInformation)
      .setCharacteristic(Characteristic.Manufacturer, 'Oren Asher')
      .setCharacteristic(Characteristic.Model, 'WhatsApp Israel Hebrew')
      .setCharacteristic(Characteristic.SerialNumber, uuid.slice(0, 12));
    return acc;
  }

  addConfiguredName(service, name) {
    if (Characteristic.ConfiguredName) {
      if (!service.testCharacteristic(Characteristic.ConfiguredName)) {
        service.addOptionalCharacteristic(Characteristic.ConfiguredName);
      }
      service.setCharacteristic(Characteristic.ConfiguredName, name);
    }
  }

  bindMessageSwitch(sw, message) {
    sw.setCharacteristic(Characteristic.Name, message.name);
    this.addConfiguredName(sw, message.name);
    const on = sw.getCharacteristic(Characteristic.On);
    on.onGet(() => false);
    on.onSet((value) => {
      if (!value) return;
      this.dispatch(message);
      setTimeout(() => on.updateValue(false), 1000);
    });
  }

  alertsEnabled() {
    return !this.masterAccessory || this.masterAccessory.context.enabled !== false;
  }

  buildText(message) {
    const parts = nowParts();
    const vars = { ...parts, name: message.name, home: this.config.homeName || 'הבית' };
    const prefix = message.noPrefix ? '' : (this.config.prefix || '');
    return fillTemplate(prefix + message.text, vars);
  }

  targetFor(message) {
    const d = this.config.defaultTarget || {};
    if (message.groupName || message.chatId || message.phone) {
      return { groupName: message.groupName, chatId: message.chatId, phone: message.phone };
    }
    return { groupName: d.groupName, chatId: d.chatId, phone: d.phone };
  }

  dispatch(message, { force = false } = {}) {
    if (!force) {
      if (message.enabled === false) {
        this.log.info(`"${message.name}" is disabled - not sent. / ההודעה כבויה בהגדרות.`);
        return;
      }
      if (!this.alertsEnabled()) {
        this.log.info(`Alerts are off - "${message.name}" not sent. / ההתראות כבויות.`);
        return;
      }
      if (!message.urgent && inQuietHours(this.config.quietHours)) {
        this.log.info(`Quiet hours - "${message.name}" not sent. / שעות שקט - לא נשלח.`);
        return;
      }
      const cooldown = Number(message.cooldownSeconds ?? this.config.cooldownSeconds ?? 30);
      const last = this.lastSent.get(message.key || message.name) || 0;
      if (cooldown > 0 && Date.now() - last < cooldown * 1000) {
        this.log.info(`"${message.name}" sent less than ${cooldown}s ago - skipped. / נשלח לפני פחות מ-${cooldown} שניות.`);
        return;
      }
      this.lastSent.set(message.key || message.name, Date.now());
    }

    if (!this.provider.ready) {
      this.log.error('Cannot send - WhatsApp connection details are missing. / אי אפשר לשלוח - חסרים פרטי חיבור.');
      return;
    }

    const text = this.buildText(message);
    const target = this.targetFor(message);

    // serialize sends so messages arrive in order and don't hit rate limits
    this.queue = this.queue.then(async () => {
      for (let attempt = 1; attempt <= 2; attempt++) {
        try {
          const r = await this.provider.send(target, text);
          this.log.info(`Sent "${message.name}" / נשלח`);
          // the recipient (phone number or chat ID) is shown only in debug logging
          if (this.config.debug) this.log.info(`  → ${r.chatId}`); else this.log.debug(`  → ${r.chatId}`);
          return;
        } catch (e) {
          if (attempt === 2) {
            this.log.error(`Failed to send "${message.name}" / השליחה נכשלה: ${e.message}`);
          } else {
            if (this.config.debug) this.log.warn(`Retrying "${message.name}": ${e.message}`);
            await sleep(3000);
          }
        }
      }
    });
  }
}

// exported for tests
module.exports._internal = { SECURITY_PACK, MAX_SWITCHES_PER_GROUP, fillTemplate, inQuietHours, nowParts, normalizePhone, GreenApiProvider, CallMeBotProvider };
