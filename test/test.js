'use strict';
// Minimal offline test: mocked Homebridge API + mocked fetch.
const assert = require('assert');
const crypto = require('crypto');

class Char {
  constructor(name) { this.name = name; this.value = false; }
  onGet(fn) { this.getter = fn; return this; }
  onSet(fn) { this.setter = fn; return this; }
  updateValue(v) { this.value = v; return this; }
}
function makeCharType(name) { const C = function () {}; C.charName = name; return C; }
const Characteristic = {
  On: makeCharType('On'), Name: makeCharType('Name'), ConfiguredName: makeCharType('ConfiguredName'),
  Manufacturer: makeCharType('Manufacturer'), Model: makeCharType('Model'), SerialNumber: makeCharType('SerialNumber'),
};
class Svc {
  constructor(name, subtype, uuid) { this.displayName = name; this.subtype = subtype; this.UUID = uuid; this.chars = new Map(); }
  getCharacteristic(C) { if (!this.chars.has(C)) this.chars.set(C, new Char(C.charName)); return this.chars.get(C); }
  setCharacteristic(C, v) { this.getCharacteristic(C).value = v; return this; }
  testCharacteristic(C) { return this.chars.has(C); }
  addOptionalCharacteristic() {}
}
const Service = {
  Switch: Object.assign(function (n, s) { return new Svc(n, s, 'switch'); }, { UUID: 'switch' }),
  AccessoryInformation: Object.assign(function () { return new Svc('info', undefined, 'info'); }, { UUID: 'info' }),
};
class Accessory {
  constructor(name, uuid) { this.displayName = name; this.UUID = uuid; this.context = {}; this.services = [new Svc('info', undefined, 'info')]; }
  getService(S) { return this.services.find((s) => s.UUID === S.UUID && (S.UUID === 'info' || true)); }
  getServiceById(S, sub) { return this.services.find((s) => s.UUID === S.UUID && s.subtype === sub); }
  addService(S, name, sub) { const s = new Svc(name, sub, S.UUID); this.services.push(s); return s; }
  removeService(s) { this.services = this.services.filter((x) => x !== s); }
}

const sent = [];
global.fetch = async (url, opts = {}) => {
  const u = String(url);
  const body = opts.body ? JSON.parse(opts.body) : null;
  let payload;
  if (u.includes('/getStateInstance/')) payload = { stateInstance: 'authorized' };
  else if (u.includes('/getContacts/')) payload = [
    { id: '972541111111@c.us', name: 'Mom', type: 'user' },
    { id: '120363000000000001@g.us', name: 'התראות הבית', type: 'group' },
  ];
  else if (u.includes('/sendMessage/')) { sent.push(body); payload = { idMessage: 'ABC' }; }
  else if (u.includes('callmebot')) { sent.push({ url: u }); return { ok: true, status: 200, text: async () => 'Message queued. You will receive it in a few seconds.' }; }
  return { ok: true, status: 200, text: async () => JSON.stringify(payload) };
};

function makeApi() {
  const listeners = {};
  const api = {
    hap: { Service, Characteristic, uuid: { generate: (s) => crypto.createHash('md5').update(s).digest('hex') } },
    platformAccessory: Accessory,
    registered: [],
    on: (e, fn) => { listeners[e] = fn; },
    emit: (e) => listeners[e] && listeners[e](),
    registerPlatform: (p, n, C) => { api.Platform = C; },
    registerPlatformAccessories: (p, n, accs) => api.registered.push(...accs),
    unregisterPlatformAccessories: () => {},
    updatePlatformAccessories: () => {},
  };
  return api;
}
const logs = [];
const log = Object.assign((...a) => logs.push(a.join(' ')), {
  info: (m) => logs.push('I ' + m), warn: (m) => logs.push('W ' + m), error: (m) => logs.push('E ' + m), debug: () => {},
});

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const plugin = require('../index.js');
  const { fillTemplate, inQuietHours, normalizePhone } = plugin._internal;

  assert.strictEqual(fillTemplate('שלום {name} {x}', { name: 'אורן' }), 'שלום אורן {x}');
  assert.strictEqual(normalizePhone('054-636-0000'), '972546360000');
  assert.strictEqual(inQuietHours({ enabled: false, start: '00:00', end: '23:59' }), false);

  const api = makeApi();
  plugin(api);
  const platform = new api.Platform(log, {
    provider: 'greenapi',
    greenApi: { idInstance: '1101', apiToken: 'tok' },
    defaultTarget: { groupName: 'התראות הבית' },
    prefix: '🏠 ',
    messages: [
      { name: 'דלת נפתחה', text: 'דלת הכניסה נפתחה ב-{time} ביום {day}' },
      { name: 'כבויה', text: 'x', enabled: false },
      { name: 'לאמא', text: 'היי', chatId: '0541111111', noPrefix: true },
    ],
  }, api);
  api.emit('didFinishLaunching');
  await wait(50);

  assert.strictEqual(api.registered.length, 4, 'master + 3 message accessories');
  const door = api.registered.find((a) => a.displayName === 'דלת נפתחה');
  const on = door.getService(Service.Switch).getCharacteristic(Characteristic.On);
  await on.setter(true);
  await on.setter(true); // cooldown -> skipped
  const off = api.registered.find((a) => a.displayName === 'כבויה').getService(Service.Switch).getCharacteristic(Characteristic.On);
  await off.setter(true);
  const mom = api.registered.find((a) => a.displayName === 'לאמא').getService(Service.Switch).getCharacteristic(Characteristic.On);
  await mom.setter(true);
  await wait(100);

  assert.strictEqual(sent.length, 2, 'two sends: door + mom');
  assert.strictEqual(sent[0].chatId, '120363000000000001@g.us');
  assert.ok(sent[0].message.startsWith('🏠 דלת הכניסה נפתחה ב-'), sent[0].message);
  assert.ok(!sent[0].message.includes('{'), 'placeholders filled');
  assert.deepStrictEqual(sent[1], { chatId: '972541111111@c.us', message: 'היי' });

  // master switch off mutes everything
  const master = api.registered[0].getService(Service.Switch).getCharacteristic(Characteristic.On);
  master.setter(false);
  platform.lastSent.clear();
  await on.setter(true);
  await wait(50);
  assert.strictEqual(sent.length, 2, 'muted');

  // grouped accessory mode + CallMeBot
  const api2 = makeApi();
  plugin(api2);
  new api2.Platform(log, {
    provider: 'callmebot', callMeBot: { phone: '0546360000', apiKey: 'k' }, groupAccessory: true, masterSwitch: false,
    messages: [{ name: 'א', text: 'שלום' }, { name: 'ב', text: 'עולם' }],
  }, api2);
  api2.emit('didFinishLaunching');
  await wait(50);
  assert.strictEqual(api2.registered.length, 1, 'one grouped accessory');
  const switches = api2.registered[0].services.filter((s) => s.UUID === 'switch');
  assert.strictEqual(switches.length, 2);
  await switches[1].getCharacteristic(Characteristic.On).setter(true);
  await wait(50);
  assert.ok(sent[2].url.includes('phone=972546360000') && sent[2].url.includes(encodeURIComponent('עולם')));

  // rename with a stable id keeps the same switch subtype (Apple Home automations survive)
  const subtypes = (cfgMsgs) => {
    const a = makeApi(); plugin(a);
    new a.Platform(log, { provider: 'callmebot', callMeBot: { phone: '0546360000', apiKey: 'k' }, groupAccessory: true, masterSwitch: false, messages: cfgMsgs }, a);
    a.emit('didFinishLaunching');
    return a.registered[0].services.filter((s) => s.UUID === 'switch').map((s) => [s.subtype, s.getCharacteristic(Characteristic.Name).value]);
  };
  const before = subtypes([{ name: 'וואטסאפ דלת', text: 'x' }]);
  const after = subtypes([{ name: 'WhatsApp דלת', id: 'וואטסאפ דלת', text: 'x' }]);
  await wait(20);
  assert.strictEqual(before[0][0], after[0][0], 'same subtype after rename');
  assert.strictEqual(after[0][1], 'WhatsApp דלת', 'new visible name');

  // security pack: 9 new switches, existing ones never move, overflow goes to a 2nd group
  {
    const { SECURITY_PACK, MAX_SWITCHES_PER_GROUP } = plugin._internal;
    assert.strictEqual(SECURITY_PACK.length, 9);
    const base = { provider: 'callmebot', callMeBot: { phone: '0546360000', apiKey: 'k' }, groupAccessory: true, masterSwitch: false };
    const many = Array.from({ length: 92 }, (_, i) => ({ name: `msg ${i}`, text: 'x' }));
    // first run: 92 user messages, no pack
    const a1 = makeApi(); plugin(a1);
    new a1.Platform(log, { ...base, messages: many }, a1);
    a1.emit('didFinishLaunching'); await wait(10);
    const g1 = a1.registered[0];
    const before = g1.services.filter((x) => x.UUID === 'switch').map((x) => x.subtype);
    assert.strictEqual(before.length, 92);
    // second run (restart) with the pack on, the cached group handed back by Homebridge
    const a2 = makeApi(); plugin(a2);
    const p2 = new a2.Platform(log, { ...base, securityPack: true, messages: many }, a2);
    p2.configureAccessory(g1);
    a2.emit('didFinishLaunching'); await wait(10);
    const after1 = g1.services.filter((x) => x.UUID === 'switch').map((x) => x.subtype);
    assert.deepStrictEqual(after1.slice(0, 92), before, 'existing switches untouched');
    assert.ok(after1.length <= MAX_SWITCHES_PER_GROUP, 'group 1 within HomeKit limit');
    const g2 = a2.registered.find((x) => x !== g1);
    const total = after1.length + (g2 ? g2.services.filter((x) => x.UUID === 'switch').length : 0);
    assert.strictEqual(total, 101, '92 + 9 security switches');
    assert.ok(g2 && /2$/.test(g2.displayName), 'overflow group named ...2');
    // a user message with the same id overrides the pack (no duplicate)
    const a3 = makeApi(); plugin(a3);
    const p3 = new a3.Platform(log, { ...base, securityPack: true, messages: [{ id: 'security:firmware', name: 'my fw', text: 'mine' }] }, a3);
    assert.strictEqual(p3.messages.length, 9);
    assert.strictEqual(p3.messages.find((m) => m.key === 'security:firmware').text, 'mine');
  }

  const errors = logs.filter((l) => l.startsWith('E '));
  assert.strictEqual(errors.length, 0, errors.join('\n'));
  console.log('All tests passed ✔');
  console.log(sent[0].message);
  process.exit(0);
})().catch((e) => { console.error(e); console.error(logs.join('\n')); process.exit(1); });
