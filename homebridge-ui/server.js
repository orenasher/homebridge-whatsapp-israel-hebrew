'use strict';
// Server side of the settings page: connection check, group list, test message and "What's new".

const fs = require('fs');
const path = require('path');
const { HomebridgePluginUiServer, RequestError } = require('@homebridge/plugin-ui-utils');
const { GreenApiProvider, CallMeBotProvider, SECURITY_PACK, fillTemplate, nowParts } = require('../index.js')._internal;

const quietLog = { info() {}, warn() {}, error() {}, debug() {} };

function providerFor(cfg) {
  if (cfg.provider === 'callmebot') return new CallMeBotProvider(cfg.callMeBot || {}, quietLog);
  return new GreenApiProvider(cfg.greenApi || {}, quietLog);
}

class UiServer extends HomebridgePluginUiServer {
  constructor() {
    super();
    this.onRequest('/check', (cfg) => this.check(cfg || {}));
    this.onRequest('/groups', (cfg) => this.groups(cfg || {}));
    this.onRequest('/test', (p) => this.test(p || {}));
    this.onRequest('/pack', () => ({ security: SECURITY_PACK }));
    this.onRequest('/changelog', () => this.changelog());
    this.ready();
  }

  async check(cfg) {
    const p = providerFor(cfg);
    if (!p.ready) throw new RequestError('missing', { code: 'missing' });
    if (cfg.provider === 'callmebot') return { state: 'callmebot' };
    try {
      return { state: await p.state() };
    } catch (e) {
      throw new RequestError(e.message, { code: /HTTP 40[13]/.test(e.message) ? 'badToken' : 'unreachable' });
    }
  }

  async groups(cfg) {
    if (cfg.provider === 'callmebot') return { groups: [] };
    const p = providerFor(cfg);
    if (!p.ready) throw new RequestError('missing', { code: 'missing' });
    try {
      const groups = await p.listGroups(true);
      return { groups: groups.map((g) => ({ id: g.id, name: g.name })).sort((a, b) => a.name.localeCompare(b.name, 'he')) };
    } catch (e) {
      throw new RequestError(e.message, { code: 'unreachable' });
    }
  }

  // Sends one message now (the test message, or one message from the list), with placeholders filled in.
  async test({ cfg, message }) {
    cfg = cfg || {};
    const p = providerFor(cfg);
    if (!p.ready) throw new RequestError('missing', { code: 'missing' });
    const d = cfg.defaultTarget || {};
    const m = message || {};
    const target = (m.groupName || m.chatId || m.phone)
      ? { groupName: m.groupName, chatId: m.chatId, phone: m.phone }
      : { groupName: d.groupName, chatId: d.chatId, phone: d.phone };
    const vars = { ...nowParts(), name: m.name || 'test', home: cfg.homeName || 'הבית' };
    const text = fillTemplate((m.noPrefix ? '' : (cfg.prefix || '')) + (m.text || '✅ WhatsApp Israel Hebrew – הודעת בדיקה ({time})'), vars);
    try {
      const r = await p.send(target, text);
      return { ok: true, chatId: r.chatId };
    } catch (e) {
      throw new RequestError(e.message, { code: /not found/.test(e.message) ? 'noGroup' : 'sendFailed' });
    }
  }

  // "What's new": the latest versions from CHANGELOG.md, in English and Hebrew
  changelog() {
    let text = '';
    try { text = fs.readFileSync(path.join(__dirname, '..', 'CHANGELOG.md'), 'utf8'); } catch (e) { return { versions: [] }; }
    const versions = [];
    for (const part of text.split(/^## /m).slice(1, 4)) {
      const [head, ...rest] = part.split('\n');
      const body = rest.join('\n');
      const pick = (name) => {
        const m = body.split(/^### /m).find((x) => x.startsWith(name));
        return m ? m.split('\n').slice(1).filter((l) => /^\s*[-*] /.test(l)).map((l) => l.replace(/^\s*[-*] /, '').trim()) : [];
      };
      versions.push({ version: head.trim(), en: pick("What's new"), he: pick('מה חדש') });
    }
    return { versions };
  }
}

(() => new UiServer())();
