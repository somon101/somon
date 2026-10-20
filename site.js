'use strict';
// Содержимое публичной страницы «Для гостей»: черновик, опубликованная версия и история.
// Хранится в отдельных таблицах и не пересекается с данными проектов (/api/state).

const crypto = require('node:crypto');

const STATUSES = ['draft', 'published', 'hidden'];
const HERO_VARIANTS = ['classic', 'halo'];
const RING_KINDS = ['section', 'project', 'custom'];
const RING_SECTIONS = ['projects', 'about', 'story', 'ideas', 'now', 'principles', 'contacts'];
const SYMBOLS = ['sphere', 'prism', 'ring', 'compass', 'book', 'sprout', 'light', 'bridge', 'key', 'mountain', 'wave', 'spark'];
const IDEA_STATUSES = ['conceived', 'exploring', 'planned'];
const CONTACT_KINDS = ['email', 'phone', 'link', 'social', 'project', 'instagram', 'telegram', 'youtube', 'tiktok', 'vk', 'facebook', 'x', 'github', 'linkedin', 'whatsapp'];
// Соцсети: можно ввести полную ссылку или просто @имя — ссылку собираем сами.
const SOCIAL_URLS = {
  instagram: u => `https://instagram.com/${u}`, telegram: u => `https://t.me/${u}`, youtube: u => `https://youtube.com/@${u}`,
  tiktok: u => `https://tiktok.com/@${u}`, vk: u => `https://vk.com/${u}`, facebook: u => `https://facebook.com/${u}`,
  x: u => `https://x.com/${u}`, github: u => `https://github.com/${u}`, linkedin: u => `https://linkedin.com/in/${u}`,
};
const MAX_VERSIONS = 30;

function initSiteTables(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS site_content (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      draft_json TEXT NOT NULL,
      published_json TEXT,
      draft_updated_at TEXT NOT NULL,
      published_at TEXT
    );
    CREATE TABLE IF NOT EXISTS site_versions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      kind TEXT NOT NULL,
      json TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
  `);
  if (!db.prepare('SELECT id FROM site_content WHERE id = 1').get()) {
    db.prepare('INSERT INTO site_content (id, draft_json, published_json, draft_updated_at) VALUES (1, ?, NULL, ?)')
      .run(JSON.stringify(starterContent()), new Date().toISOString());
  }
}

const uid = () => crypto.randomBytes(6).toString('hex');

// Начальное содержимое — только черновики-примеры, посетители их не видят.
function starterContent() {
  const phrase = text => ({ id: uid(), text, status: 'draft' });
  const principle = (title, symbol) => ({ id: uid(), title, statement: '', details: '', symbol, status: 'draft' });
  return {
    hero: { characteristics: [], variant: 'classic' },
    ring: { items: [] },
    projects: { featuredId: '', otherIds: [], stickers: [] },
    about: { phrases: [phrase('Создаю новое'), phrase('Исследую возможности'), phrase('Учусь и развиваюсь')] },
    story: { events: [] },
    ideas: { items: [] },
    now: { items: [] },
    principles: { items: [principle('Направление', 'compass'), principle('Знание', 'book'), principle('Рост', 'sprout'), principle('Ясность', 'light'), principle('Связь', 'bridge')] },
    contacts: { heading: '', items: [] },
  };
}

/* ---------- валидация ---------- */
const str = (value, max) => String(value == null ? '' : value).replace(/\r\n/g, '\n').trim().slice(0, max);
const pick = (value, list, fallback) => (list.includes(value) ? value : fallback);
const id = value => (/^[a-zA-Z0-9_-]{1,40}$/.test(String(value || '')) ? String(value) : uid());
const date = value => (/^\d{4}(-\d{2}(-\d{2})?)?$/.test(String(value || '')) ? String(value) : '');

// Изображения: только наши загрузки или https-адреса.
function imageUrl(value) {
  const v = str(value, 600);
  if (!v) return '';
  if (/^\/uploads\/[A-Za-z0-9._-]+$/.test(v)) return v;
  try { const u = new URL(v); return u.protocol === 'https:' ? u.href : ''; } catch { return ''; }
}
function contactUrl(value, kind) {
  const v = str(value, 600);
  if (!v) return '';
  if (kind === 'email') return /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(v.replace(/^mailto:/, '')) ? 'mailto:' + v.replace(/^mailto:/, '') : '';
  if (kind === 'phone') { const digits = v.replace(/^tel:/, '').replace(/[^\d+]/g, ''); return /^\+?\d{5,16}$/.test(digits) ? 'tel:' + digits : ''; }
  if (kind === 'whatsapp' && !/^https?:/i.test(v)) { const digits = v.replace(/[^\d]/g, ''); return /^\d{6,16}$/.test(digits) ? `https://wa.me/${digits}` : ''; }
  if (SOCIAL_URLS[kind] && !/^https?:/i.test(v)) { const user = v.replace(/^@/, ''); return /^[A-Za-z0-9._-]{1,64}$/.test(user) ? SOCIAL_URLS[kind](user) : ''; }
  try { const u = new URL(v); return ['http:', 'https:'].includes(u.protocol) ? u.href : ''; } catch { return ''; }
}
function ringUrl(value) {
  const v = str(value, 600);
  if (!v) return '';
  try { const u = new URL(v); return ['http:', 'https:'].includes(u.protocol) ? u.href : ''; } catch { return ''; }
}
const list = (value, max, map) => (Array.isArray(value) ? value.slice(0, max).map(map).filter(Boolean) : []);
const images = value => list(value, 12, img => { const url = imageUrl(img && img.url); return url ? { url, alt: str(img.alt, 200) } : null; });

function sanitizeContent(raw) {
  const c = raw && typeof raw === 'object' ? raw : {};
  const sec = key => (c[key] && typeof c[key] === 'object' ? c[key] : {});
  const status = v => pick(v, STATUSES, 'draft');
  return {
    hero: { variant: pick(sec('hero').variant, HERO_VARIANTS, 'classic'), characteristics: list(sec('hero').characteristics, 8, x => (str(x && x.text, 80) ? { id: id(x.id), text: str(x.text, 80), status: status(x.status) } : null)) },
    ring: {
      items: list(sec('ring').items, 12, x => (x && typeof x === 'object' ? {
        id: id(x.id), kind: pick(x.kind, RING_KINDS, 'section'), section: pick(x.section, RING_SECTIONS, 'projects'),
        projectId: str(x.projectId, 40), label: str(x.label, 40), sub: str(x.sub, 60), symbol: pick(x.symbol, SYMBOLS, 'sphere'),
        image: imageUrl(x.image), imageAlt: str(x.imageAlt, 200), url: ringUrl(x.url), status: status(x.status),
      } : null)),
    },
    projects: {
      featuredId: str(sec('projects').featuredId, 40),
      otherIds: list(sec('projects').otherIds, 8, v => str(v, 40) || null),
      // Наклейки на папке проектов: эмодзи или своя картинка.
      stickers: list(sec('projects').stickers, 4, x => (x && typeof x === 'object' && (str(x.emoji, 16) || imageUrl(x.image)) ? { id: id(x.id), emoji: str(x.emoji, 16), image: imageUrl(x.image) } : null)),
    },
    about: { phrases: list(sec('about').phrases, 10, x => (str(x && x.text, 80) ? { id: id(x.id), text: str(x.text, 80), status: status(x.status) } : null)) },
    story: {
      events: list(sec('story').events, 60, x => (x && typeof x === 'object' ? {
        id: id(x.id), date: date(x.date), dateEnd: date(x.dateEnd), period: str(x.period, 60),
        title: str(x.title, 140), summary: str(x.summary, 400), details: str(x.details, 6000),
        image: imageUrl(x.image), imageAlt: str(x.imageAlt, 200), images: images(x.images), status: status(x.status),
      } : null)),
    },
    ideas: {
      items: list(sec('ideas').items, 16, x => (x && typeof x === 'object' ? {
        id: id(x.id), title: str(x.title, 100), summary: str(x.summary, 300), details: str(x.details, 4000),
        category: str(x.category, 60), symbol: pick(x.symbol, SYMBOLS, 'sphere'), image: imageUrl(x.image), imageAlt: str(x.imageAlt, 200),
        ideaStatus: pick(x.ideaStatus, IDEA_STATUSES, 'conceived'), status: status(x.status),
      } : null)),
    },
    now: {
      items: list(sec('now').items, 12, x => (x && typeof x === 'object' ? {
        id: id(x.id), title: str(x.title, 100), summary: str(x.summary, 300), details: str(x.details, 4000),
        symbol: pick(x.symbol, SYMBOLS, 'prism'), image: imageUrl(x.image), imageAlt: str(x.imageAlt, 200),
        activity: str(x.activity, 40), updatedAt: date(x.updatedAt), status: status(x.status),
      } : null)),
    },
    principles: {
      items: list(sec('principles').items, 12, x => (x && typeof x === 'object' ? {
        id: id(x.id), title: str(x.title, 100), statement: str(x.statement, 300), details: str(x.details, 4000),
        symbol: pick(x.symbol, SYMBOLS, 'compass'), status: status(x.status),
      } : null)),
    },
    contacts: {
      heading: str(sec('contacts').heading, 120),
      items: list(sec('contacts').items, 20, x => {
        if (!x || typeof x !== 'object') return null;
        const kind = pick(x.kind, CONTACT_KINDS, 'link');
        return { id: id(x.id), kind, label: str(x.label, 80), value: str(x.value, 600), url: contactUrl(x.value, kind), status: status(x.status) };
      }),
    },
  };
}

// Публичная проекция: только опубликованные элементы и только непустые поля.
function publicProjection(content) {
  if (!content) return null;
  const c = sanitizeContent(content);
  const pub = items => items.filter(x => x.status === 'published').map(({ status, ...rest }) => rest);
  return {
    hero: { variant: c.hero.variant, characteristics: pub(c.hero.characteristics) },
    ring: { items: pub(c.ring.items) },
    projects: c.projects,
    about: { phrases: pub(c.about.phrases) },
    story: { events: pub(c.story.events).filter(e => e.title || e.summary) },
    ideas: { items: pub(c.ideas.items).filter(x => x.title) },
    now: { items: pub(c.now.items).filter(x => x.title) },
    principles: { items: pub(c.principles.items).filter(x => x.title) },
    contacts: { heading: c.contacts.heading, items: pub(c.contacts.items).filter(x => x.url).map(({ value, ...rest }) => rest) },
  };
}

function createSiteStore(db) {
  initSiteTables(db);
  const parse = json => { try { return JSON.parse(json); } catch { return null; } };
  const row = () => db.prepare('SELECT * FROM site_content WHERE id = 1').get();
  function addVersion(kind, content) {
    db.prepare('INSERT INTO site_versions (kind, json, created_at) VALUES (?, ?, ?)').run(kind, JSON.stringify(content), new Date().toISOString());
    db.prepare('DELETE FROM site_versions WHERE id NOT IN (SELECT id FROM site_versions ORDER BY id DESC LIMIT ?)').run(MAX_VERSIONS);
  }
  return {
    getDraft() {
      const r = row();
      return { content: sanitizeContent(parse(r.draft_json)), updatedAt: r.draft_updated_at, published: r.published_json ? sanitizeContent(parse(r.published_json)) : null, publishedAt: r.published_at };
    },
    saveDraft(content, { snapshot = false } = {}) {
      const clean = sanitizeContent(content);
      const now = new Date().toISOString();
      db.prepare('UPDATE site_content SET draft_json = ?, draft_updated_at = ? WHERE id = 1').run(JSON.stringify(clean), now);
      if (snapshot) addVersion('save', clean);
      return { content: clean, updatedAt: now };
    },
    publish(content) {
      const clean = sanitizeContent(content);
      const now = new Date().toISOString();
      db.prepare('UPDATE site_content SET draft_json = ?, draft_updated_at = ?, published_json = ?, published_at = ? WHERE id = 1').run(JSON.stringify(clean), now, JSON.stringify(clean), now);
      addVersion('publish', clean);
      return { content: clean, publishedAt: now };
    },
    getPublic() { const r = row(); return r.published_json ? publicProjection(parse(r.published_json)) : null; },
    listVersions() { return db.prepare('SELECT id, kind, created_at FROM site_versions ORDER BY id DESC').all().map(v => ({ id: v.id, kind: v.kind, createdAt: v.created_at })); },
    getVersion(versionId) {
      const v = db.prepare('SELECT * FROM site_versions WHERE id = ?').get(Number(versionId));
      return v ? { id: v.id, kind: v.kind, createdAt: v.created_at, content: sanitizeContent(parse(v.json)) } : null;
    },
  };
}

module.exports = { createSiteStore, sanitizeContent, publicProjection, SYMBOLS, IDEA_STATUSES, STATUSES };
