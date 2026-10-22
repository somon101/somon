'use strict';

const path = require('node:path');
const fs = require('node:fs');
const crypto = require('node:crypto');
const { DatabaseSync } = require('node:sqlite');
const { hashPassword } = require('./auth');

// Workers use SQLite-backed Durable Object storage through the same small
// synchronous interface as node:sqlite. Local development keeps DatabaseSync.
const getCloudflareRuntime = () => globalThis.__SOMON_CLOUDFLARE_CONTEXT?.getStore?.() || null;
const isCloudflareRuntime = Boolean(getCloudflareRuntime());

const DATA_DIR = process.env.DATA_DIR ? path.resolve(process.env.DATA_DIR) : path.join(process.cwd(), 'data');
const DB_PATH = path.join(DATA_DIR, 'app.db');
if (!isCloudflareRuntime) fs.mkdirSync(DATA_DIR, { recursive: true });

function createDurableObjectDatabase(getSql) {
  return {
    exec(query) { getSql().exec(query); },
    prepare(query) {
      return {
        get(...values) { return getSql().exec(query, ...values).toArray()[0]; },
        all(...values) { return getSql().exec(query, ...values).toArray(); },
        run(...values) {
          getSql().exec(query, ...values);
          const row = getSql().exec('SELECT changes() AS changes, last_insert_rowid() AS lastInsertRowid').toArray()[0];
          return { changes: Number(row.changes), lastInsertRowid: Number(row.lastInsertRowid) };
        },
      };
    },
  };
}

const db = isCloudflareRuntime ? createDurableObjectDatabase(() => getCloudflareRuntime().sql) : new DatabaseSync(DB_PATH);

db.exec(`
  ${isCloudflareRuntime ? '' : 'PRAGMA journal_mode = WAL;'}
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    login TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'user',
    created_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS sessions (
    token TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL,
    expires_at INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS data (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    json TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS share_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL DEFAULT '',
    body TEXT NOT NULL DEFAULT '',
    url TEXT NOT NULL DEFAULT '',
    file_name TEXT NOT NULL DEFAULT '',
    file_original_name TEXT NOT NULL DEFAULT '',
    file_size TEXT NOT NULL DEFAULT '',
    links_json TEXT NOT NULL DEFAULT '[]',
    files_json TEXT NOT NULL DEFAULT '[]',
    access TEXT NOT NULL DEFAULT 'public',
    token TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL,
    expires_at TEXT
  );
  CREATE TABLE IF NOT EXISTS share_links (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    item_id INTEGER NOT NULL,
    token TEXT NOT NULL UNIQUE,
    password_hash TEXT,
    created_at TEXT NOT NULL,
    expires_at TEXT
  );
  CREATE TABLE IF NOT EXISTS share_item_stats (
    item_id INTEGER PRIMARY KEY,
    views INTEGER NOT NULL DEFAULT 0
  );
  CREATE TABLE IF NOT EXISTS share_unique_visitors (
    item_id INTEGER NOT NULL,
    visitor_hash TEXT NOT NULL,
    first_seen TEXT NOT NULL,
    PRIMARY KEY (item_id, visitor_hash)
  );
  CREATE TABLE IF NOT EXISTS share_file_download_stats (
    item_id INTEGER NOT NULL,
    file_name TEXT NOT NULL,
    downloads INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (item_id, file_name)
  );
  CREATE TABLE IF NOT EXISTS share_item_reactions (
    item_id INTEGER NOT NULL,
    visitor_hash TEXT NOT NULL,
    reaction TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    PRIMARY KEY (item_id, visitor_hash)
  );
`);

// Extend databases created by earlier versions of material exchange.
if (!isCloudflareRuntime) {
  const shareColumns = new Set(db.prepare('PRAGMA table_info(share_items)').all().map(column => column.name));
  for (const [name, type] of [
    ['links_json', "TEXT NOT NULL DEFAULT '[]'"],
    ['files_json', "TEXT NOT NULL DEFAULT '[]'"],
    ['access', "TEXT NOT NULL DEFAULT 'public'"],
    ['token', "TEXT NOT NULL DEFAULT ''"],
  ]) {
    if (!shareColumns.has(name)) db.exec(`ALTER TABLE share_items ADD COLUMN ${name} ${type}`);
  }
  for (const row of db.prepare("SELECT id FROM share_items WHERE token = ''").all()) {
    db.prepare('UPDATE share_items SET token = ? WHERE id = ?').run(crypto.randomBytes(24).toString('base64url'), row.id);
  }
}
db.exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_share_items_token ON share_items(token)');

const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

// Демо-данные при первом запуске (совпадают с прототипом).
const DEMO = {
  tasks: [
    { id: 1, title: 'Доделать макет главной', desc: 'Финальный макет главной страницы: hero, блок преимуществ, футер.',
      urgent: true, deadline: '2026-10-20', done: false, reason: '',
      photos: [], files: [],
      comments: [{ author: 'Иван', text: 'Начал с hero-блока, завтра доделаю остальное.', time: '14 окт, 18:20' }] },
    { id: 2, title: 'Написать ТЗ для разработчика', desc: 'Подробное ТЗ по проекту "Delivery": все экраны, анимации, поведение.',
      urgent: false, deadline: '', done: false, reason: '',
      photos: [], files: [], comments: [] },
    { id: 4, title: 'Купить лицензию Figma', desc: 'Продлить на год.',
      urgent: true, deadline: '2026-10-18', done: false, reason: '',
      photos: [], files: [], comments: [] },
    { id: 3, title: 'Созвон с клиентом', desc: 'Обсудить правки по дизайну и сроки.',
      urgent: false, deadline: '2026-10-16', done: true, reason: '',
      photos: [], files: [],
      comments: [{ author: 'Иван', text: 'Всё ок, договорились о правках до пятницы.', time: '15 окт, 11:00' }] },
    { id: 5, title: 'Отправить счёт', desc: '',
      urgent: false, deadline: '', done: true, reason: 'Клиент отложил оплату',
      photos: [], files: [], comments: [] },
  ],
  characters: [
    { id: 1, name: 'Мария', surname: 'Иванова', description: 'Подруга с универа', createdAt: '2026-09-10' },
    { id: 2, name: 'Иван', surname: '', description: 'Коллега', createdAt: '2026-09-15' },
    { id: 3, name: '', surname: '', description: 'Незнакомец в метро, лет 30', createdAt: '2026-09-20' },
    { id: 4, name: '', surname: '', description: 'Таксист', createdAt: '2026-10-01' },
    { id: 5, name: '', surname: '', description: 'Официантка в кафе', createdAt: '2026-10-05' },
    { id: 6, name: 'Отец', surname: '', description: 'Папа', createdAt: '2026-09-01' },
    { id: 7, name: 'Алексей', surname: 'Петров', description: 'Наставник на работе', createdAt: '2026-10-07' },
  ],
  nationalities: [
    { id: 1, nationality: 'Итальянец', characterId: 1, date: '2026-09-15', note: 'В кафе сказала, что я очень похож на итальянца из Милана' },
    { id: 2, nationality: 'Мексиканец', characterId: 2, date: '2026-09-28', note: '' },
    { id: 3, nationality: 'Китаец', characterId: 3, date: '2026-10-05', note: 'Спросил, из какого я города Китая' },
    { id: 4, nationality: 'Американец', characterId: 4, date: '2026-10-12', note: 'Поинтересовался, из какого я штата' },
    { id: 5, nationality: 'Северный таец', characterId: 5, date: '2026-10-14', note: '' },
  ],
  compliments: [
    { id: 1, text: 'У тебя отличное чувство стиля', characterId: 1, date: '2026-09-20', note: '' },
    { id: 2, text: 'Ты очень внимательный и заботливый', characterId: 2, date: '2026-10-02', note: 'Сказал после того, как я помог с переездом' },
    { id: 3, text: 'У тебя красивый голос', characterId: 5, date: '2026-10-10', note: '' },
  ],
  advice: [
    { id: 1, text: 'Не откладывай важные дела на потом', characterId: 6, date: '2026-09-10', note: 'Сказал, когда я жаловался на прокрастинацию', status: 'applied' },
    { id: 2, text: 'Учись говорить нет', characterId: 2, date: '2026-09-25', note: '', status: 'considering' },
    { id: 3, text: 'Инвестируй в себя, а не в вещи', characterId: 7, date: '2026-10-08', note: 'На встрече по карьере', status: 'considering' },
  ],
  profile: { name: 'Иван Иванов', bio: 'Дизайнер и разработчик интерфейсов' },
  posts: [
    { id: 1, title: 'Сайт для студии дизайна', desc: 'Полный редизайн: главная, галерея проектов, контакты. 6 страниц, адаптив.', photos: [], visible: true },
    { id: 2, title: 'Мобильное приложение Delivery', desc: 'UX/UI для доставки еды. Онбординг, каталог, корзина, оплата.', photos: [], visible: true },
    { id: 3, title: 'Лендинг для конференции', desc: 'Одностраничник с регистрацией и расписанием спикеров.', photos: [], visible: false },
    { id: 4, title: 'Дашборд аналитики', desc: 'Веб-панель с графиками, фильтрами и экспортом данных.', photos: [], visible: true },
    { id: 5, title: 'Интернет-магазин', desc: 'Каталог, корзина, оформление заказа, личный кабинет.', photos: [], visible: true },
  ],
};

// Пользователи НЕ создаются автоматически: первого админа создаёт владелец
// через /api/setup при первом входе. Демо-данные подключаются только при DEMO=1.
function seed() {
  if (process.env.DEMO === '1') {
    const userCount = db.prepare('SELECT COUNT(*) AS c FROM users').get().c;
    if (userCount === 0) {
      const ins = db.prepare('INSERT INTO users (login, password_hash, role, created_at) VALUES (?, ?, ?, ?)');
      const now = new Date().toISOString();
      ins.run('admin', hashPassword('12345'), 'admin', now);
      ins.run('user', hashPassword('12345'), 'user', now);
    }
  }
  const dataRow = db.prepare('SELECT id FROM data WHERE id = 1').get();
  if (!dataRow) {
    const initial = process.env.DEMO === '1' ? DEMO : emptyData();
    db.prepare('INSERT INTO data (id, json) VALUES (1, ?)').run(JSON.stringify(initial));
  }
}

function emptyData() {
  return { tasks: [], characters: [], nationalities: [], compliments: [], advice: [], posts: [], books: [], watchedVideos: [], listenedMusic: [], quotes: [], journal: [], notes: [], profile: { name: '', bio: '' } };
}

function getData() {
  const row = db.prepare('SELECT json FROM data WHERE id = 1').get();
  if (!row) return emptyData();
  try {
    const data = JSON.parse(row.json);
    if (!Array.isArray(data.books)) data.books = Array.isArray(data.profile?.books) ? data.profile.books : [];
    if (!Array.isArray(data.watchedVideos)) data.watchedVideos = [];
    if (!Array.isArray(data.listenedMusic)) data.listenedMusic = [];
    if (!Array.isArray(data.quotes)) data.quotes = [];
    if (!Array.isArray(data.journal)) data.journal = [];
    if (!Array.isArray(data.notes)) data.notes = [];
    if (data.profile && typeof data.profile === 'object') delete data.profile.books;
    return data;
  } catch {
    return emptyData();
  }
}

function setData(obj) {
  db.prepare('UPDATE data SET json = ? WHERE id = 1').run(JSON.stringify(obj));
}

/* ---------- users ---------- */
function getUserByLogin(login) {
  return db.prepare('SELECT * FROM users WHERE login = ?').get(String(login).trim()) || null;
}
function getUserById(id) {
  return db.prepare('SELECT id, login, role, created_at FROM users WHERE id = ?').get(id) || null;
}
function listUsers() {
  return db.prepare('SELECT id, login, role, created_at FROM users ORDER BY id').all();
}
function countUsers() {
  return db.prepare('SELECT COUNT(*) AS c FROM users').get().c;
}
function createUser(login, password, role) {
  const info = db.prepare('INSERT INTO users (login, password_hash, role, created_at) VALUES (?, ?, ?, ?)')
    .run(String(login).trim(), hashPassword(password), role || 'user', new Date().toISOString());
  return Number(info.lastInsertRowid);
}
function updateUser(id, fields) {
  if (fields.login !== undefined) {
    db.prepare('UPDATE users SET login = ? WHERE id = ?').run(String(fields.login).trim(), id);
  }
  if (fields.password !== undefined) {
    db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(hashPassword(fields.password), id);
  }
  if (fields.role !== undefined) {
    db.prepare('UPDATE users SET role = ? WHERE id = ?').run(fields.role, id);
  }
}
function deleteUser(id) {
  db.prepare('DELETE FROM users WHERE id = ?').run(id);
  db.prepare('DELETE FROM sessions WHERE user_id = ?').run(id);
}

/* ---------- sessions ---------- */
function createSession(userId) {
  const token = crypto.randomBytes(32).toString('hex');
  const expiresAt = Date.now() + SESSION_TTL_MS;
  db.prepare('INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)').run(token, userId, expiresAt);
  return { token, expiresAt };
}
function getSessionUser(token) {
  if (!token) return null;
  const session = db.prepare('SELECT * FROM sessions WHERE token = ?').get(token);
  if (!session) return null;
  if (session.expires_at < Date.now()) {
    db.prepare('DELETE FROM sessions WHERE token = ?').run(token);
    return null;
  }
  return db.prepare('SELECT id, login, role FROM users WHERE id = ?').get(session.user_id) || null;
}
function deleteSession(token) {
  if (token) db.prepare('DELETE FROM sessions WHERE token = ?').run(token);
}
function deleteSessionsForUser(userId) {
  db.prepare('DELETE FROM sessions WHERE user_id = ?').run(Number(userId));
}

/* ---------- guest material exchange ---------- */
function listShareItems(includeExpired = false) {
  const rows = includeExpired
    ? db.prepare('SELECT * FROM share_items ORDER BY created_at DESC, id DESC').all()
    : db.prepare("SELECT * FROM share_items WHERE expires_at IS NULL OR expires_at > ? ORDER BY created_at DESC, id DESC").all(new Date().toISOString());
  return rows.map(row => {
    let links = []; let files = [];
    try { links = JSON.parse(row.links_json || '[]'); } catch {}
    try { files = JSON.parse(row.files_json || '[]'); } catch {}
    if (!links.length && row.url) links = [{ url: row.url }];
    if (!files.length && row.file_name) files = [{ name: row.file_name, originalName: row.file_original_name, size: row.file_size }];
    return {
      id: row.id, title: row.title, text: row.body, links, files,
      access: row.access || 'public', token: row.token,
      createdAt: row.created_at, expiresAt: row.expires_at,
    };
  });
}
function createShareItem(item) {
  const result = db.prepare('INSERT INTO share_items (title, body, links_json, files_json, access, token, created_at, expires_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
    .run(item.title || '', item.text || '', JSON.stringify(item.links || []), JSON.stringify(item.files || []), item.access === 'link' ? 'link' : 'public', item.token || crypto.randomBytes(24).toString('base64url'), new Date().toISOString(), item.expiresAt || null);
  return Number(result.lastInsertRowid);
}
function getShareItem(id) {
  return listShareItems(true).find(item => item.id === Number(id)) || null;
}
function findActiveShareFile(fileName) {
  return listShareItems(false).find(item => item.files.some(file => file.name === fileName)) || null;
}
function getShareItemByToken(token) {
  return listShareItems(false).find(item => item.token === token) || null;
}
function createShareLink(link) {
  const result = db.prepare('INSERT INTO share_links (item_id, token, password_hash, created_at, expires_at) VALUES (?, ?, ?, ?, ?)')
    .run(Number(link.itemId), link.token, link.passwordHash || null, new Date().toISOString(), link.expiresAt || null);
  return getShareLinkById(Number(result.lastInsertRowid));
}
function getShareLinkById(id) {
  const row = db.prepare('SELECT * FROM share_links WHERE id = ?').get(Number(id));
  return row ? { id: row.id, itemId: row.item_id, token: row.token, passwordHash: row.password_hash, createdAt: row.created_at, expiresAt: row.expires_at } : null;
}
function getShareLinkByToken(token) {
  const row = db.prepare('SELECT * FROM share_links WHERE token = ?').get(String(token));
  return row ? { id: row.id, itemId: row.item_id, token: row.token, passwordHash: row.password_hash, createdAt: row.created_at, expiresAt: row.expires_at } : null;
}
function listShareLinks(itemId) {
  return db.prepare('SELECT * FROM share_links WHERE item_id = ? ORDER BY created_at DESC, id DESC').all(Number(itemId))
    .map(row => ({ id: row.id, itemId: row.item_id, token: row.token, passwordHash: row.password_hash, createdAt: row.created_at, expiresAt: row.expires_at }));
}
function deleteShareLink(id) { db.prepare('DELETE FROM share_links WHERE id = ?').run(Number(id)); }
function recordShareView(itemId, visitorHash) {
  db.prepare('INSERT INTO share_item_stats (item_id, views) VALUES (?, 1) ON CONFLICT(item_id) DO UPDATE SET views = views + 1').run(Number(itemId));
  db.prepare('INSERT OR IGNORE INTO share_unique_visitors (item_id, visitor_hash, first_seen) VALUES (?, ?, ?)').run(Number(itemId), String(visitorHash), new Date().toISOString());
}
function recordShareFileDownload(itemId, fileName) {
  db.prepare('INSERT INTO share_file_download_stats (item_id, file_name, downloads) VALUES (?, ?, 1) ON CONFLICT(item_id, file_name) DO UPDATE SET downloads = downloads + 1').run(Number(itemId), String(fileName));
}
function getShareStats(itemId) {
  const id = Number(itemId);
  const stat = db.prepare('SELECT views FROM share_item_stats WHERE item_id = ?').get(id);
  const unique = db.prepare('SELECT COUNT(*) AS count FROM share_unique_visitors WHERE item_id = ?').get(id);
  const item = getShareItem(id);
  const files = item ? item.files.map(file => {
    const row = db.prepare('SELECT downloads FROM share_file_download_stats WHERE item_id = ? AND file_name = ?').get(id, file.name);
    return { name: file.originalName || file.name, size: file.size || '', downloads: row ? row.downloads : 0 };
  }) : [];
  return { views: stat ? stat.views : 0, uniqueViews: unique ? unique.count : 0, downloads: files.reduce((total, file) => total + file.downloads, 0), files };
}
const SHARE_REACTIONS = ['👍', '❤️', '✅'];
function getShareReactionSummary(itemId, visitorHash = '') {
  const counts = Object.fromEntries(SHARE_REACTIONS.map(reaction => [reaction, 0]));
  for (const row of db.prepare('SELECT reaction, COUNT(*) AS count FROM share_item_reactions WHERE item_id = ? GROUP BY reaction').all(Number(itemId))) {
    if (Object.hasOwn(counts, row.reaction)) counts[row.reaction] = row.count;
  }
  const selected = visitorHash
    ? (db.prepare('SELECT reaction FROM share_item_reactions WHERE item_id = ? AND visitor_hash = ?').get(Number(itemId), String(visitorHash)) || {}).reaction || ''
    : '';
  return { counts, selected };
}
function setShareReaction(itemId, visitorHash, reaction) {
  if (!SHARE_REACTIONS.includes(reaction)) {
    db.prepare('DELETE FROM share_item_reactions WHERE item_id = ? AND visitor_hash = ?').run(Number(itemId), String(visitorHash));
    return;
  }
  db.prepare(`INSERT INTO share_item_reactions (item_id, visitor_hash, reaction, updated_at) VALUES (?, ?, ?, ?)
    ON CONFLICT(item_id, visitor_hash) DO UPDATE SET reaction = excluded.reaction, updated_at = excluded.updated_at`)
    .run(Number(itemId), String(visitorHash), reaction, new Date().toISOString());
}
function updateShareItem(id, item) {
  db.prepare("UPDATE share_items SET title = ?, body = ?, url = '', file_name = '', file_original_name = '', file_size = '', links_json = ?, files_json = ?, access = ?, expires_at = ? WHERE id = ?")
    .run(item.title || '', item.text || '', JSON.stringify(item.links || []), JSON.stringify(item.files || []), item.access === 'link' ? 'link' : 'public', item.expiresAt || null, Number(id));
}
function deleteShareItem(id) {
  db.prepare('DELETE FROM share_links WHERE item_id = ?').run(Number(id));
  db.prepare('DELETE FROM share_item_stats WHERE item_id = ?').run(Number(id));
  db.prepare('DELETE FROM share_unique_visitors WHERE item_id = ?').run(Number(id));
  db.prepare('DELETE FROM share_file_download_stats WHERE item_id = ?').run(Number(id));
  db.prepare('DELETE FROM share_item_reactions WHERE item_id = ?').run(Number(id));
  db.prepare('DELETE FROM share_items WHERE id = ?').run(Number(id));
}

module.exports = {
  db, seed, getData, setData,
  getUserByLogin, getUserById, listUsers, countUsers, createUser, updateUser, deleteUser,
  createSession, getSessionUser, deleteSession, deleteSessionsForUser,
  listShareItems, createShareItem, getShareItem, getShareItemByToken, findActiveShareFile, updateShareItem, deleteShareItem,
  createShareLink, getShareLinkById, getShareLinkByToken, listShareLinks, deleteShareLink,
  recordShareView, recordShareFileDownload, getShareStats,
  getShareReactionSummary, setShareReaction, SHARE_REACTIONS,
  SESSION_TTL_MS,
};
