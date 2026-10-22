'use strict';

const path = require('node:path');
const fs = require('node:fs');
const crypto = require('node:crypto');
const express = require('express');
const multer = require('multer');
const QRCode = require('qrcode');
const { hashPassword, verifyPassword, parseCookies } = require('./auth');
const dbm = require('./db');
const { createSiteStore } = require('./site');

const getCloudflareRuntime = () => globalThis.__SOMON_CLOUDFLARE_CONTEXT?.getStore?.() || null;
const isCloudflareRuntime = Boolean(getCloudflareRuntime());

const PORT = Number(process.env.PORT) || 3000;
const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, 'public');
const UPLOADS_DIR = process.env.UPLOADS_DIR ? path.resolve(process.env.UPLOADS_DIR) : path.join(ROOT, 'uploads');
const COOKIE_SECURE = isCloudflareRuntime ? true : process.env.COOKIE_SECURE === '1';

if (!isCloudflareRuntime) fs.mkdirSync(UPLOADS_DIR, { recursive: true });
dbm.seed();
const siteStore = createSiteStore(dbm.db);

const app = express();
app.disable('x-powered-by');
if (isCloudflareRuntime || process.env.TRUST_PROXY === '1') app.set('trust proxy', 1);
app.use(express.json({ limit: '10mb' }));

// Базовые security-заголовки.
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  // SAMEORIGIN: редактор публичной страницы показывает предпросмотр во фрейме своего же сайта.
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'same-origin');
  res.setHeader('Permissions-Policy', 'geolocation=(), microphone=(self), camera=()');
  next();
});

// Подтягиваем пользователя по сессии (cookie "sid").
app.use((req, res, next) => {
  const token = parseCookies(req).sid;
  req.user = token ? dbm.getSessionUser(token) : null;
  next();
});

if (!isCloudflareRuntime) {
  app.use(express.static(PUBLIC_DIR));
  app.use('/uploads', express.static(path.join(UPLOADS_DIR, 'public'), {
    setHeaders(res) { res.setHeader('X-Content-Type-Options', 'nosniff'); },
  }));
}

/* ---------- helpers ---------- */
function requireAuth(req, res, next) {
  if (!req.user) return res.status(401).json({ ok: false, error: 'Требуется вход' });
  next();
}
function requireAdmin(req, res, next) {
  if (!req.user) return res.status(401).json({ ok: false, error: 'Требуется вход' });
  if (req.user.role !== 'admin') return res.status(403).json({ ok: false, error: 'Доступно только администратору' });
  next();
}

function sanitizeFilename(name) {
  const original = typeof name === 'string' && name.length ? name : 'file';
  const ext = path.extname(original);
  const base = path.basename(original, ext)
    .replace(/[\\/:*?"<>|#%&{}$!'@+`=^~]/g, '_')
    .replace(/\s+/g, '_')
    .slice(0, 80) || 'file';
  return `${base}${ext}`;
}

function humanSize(bytes) {
  if (bytes >= 1024 * 1024) return (bytes / 1024 / 1024).toFixed(1) + ' MB';
  if (bytes >= 1024) return (bytes / 1024).toFixed(0) + ' KB';
  return bytes + ' B';
}

async function deleteStoredFile(scope, name) {
  const filename = path.basename(name);
  if (isCloudflareRuntime) return getCloudflareRuntime().files.delete(`${scope}/${filename}`);
  const filePath = path.join(UPLOADS_DIR, scope, filename);
  if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
}

async function sendStoredFile(res, scope, name, downloadName = '') {
  const filename = path.basename(name);
  if (isCloudflareRuntime) {
    const object = await getCloudflareRuntime().files.get(`${scope}/${filename}`);
    if (!object) return false;
    res.setHeader('Content-Type', object.httpMetadata?.contentType || 'application/octet-stream');
    if (downloadName) res.setHeader('Content-Disposition', `attachment; filename*=UTF-8''${encodeURIComponent(downloadName)}`);
    else res.setHeader('X-Content-Type-Options', 'nosniff');
    res.send(Buffer.from(await object.arrayBuffer()));
    return true;
  }
  const filePath = path.join(UPLOADS_DIR, scope, filename);
  if (!fs.existsSync(filePath)) return false;
  if (downloadName) res.download(filePath, downloadName);
  else res.sendFile(filePath);
  return true;
}

/* ---------- uploads (multer) ---------- */
function createUploadStorage(prefix, scopeFromRequest = () => '') {
  if (isCloudflareRuntime) {
    return {
      _handleFile(req, file, cb) {
        const scope = scopeFromRequest(req);
        const unique = `${Date.now()}-${crypto.randomBytes(6).toString('hex')}`;
        const filename = `${unique}-${sanitizeFilename(file.originalname)}`;
        const key = `${prefix(scope)}${filename}`;
        const chunks = [];
        let size = 0;
        let head = Buffer.alloc(0);
        file.stream.on('data', chunk => {
          const data = Buffer.from(chunk);
          size += data.length;
          if (head.length < 4) head = Buffer.concat([head, data.subarray(0, 4 - head.length)]);
          chunks.push(data);
        });
        file.stream.once('error', cb);
        file.stream.once('end', async () => {
          try {
            await getCloudflareRuntime().files.put(key, Buffer.concat(chunks), { httpMetadata: { contentType: file.mimetype || 'application/octet-stream' } });
            cb(null, { destination: prefix(scope), filename, path: key, storageKey: key, size, head });
          } catch (error) { cb(error); }
        });
      },
      _removeFile(_req, file, cb) {
        getCloudflareRuntime().files.delete(file.storageKey || file.path).then(() => cb(null), cb);
      },
    };
  }
  return multer.diskStorage({
    destination(req, file, cb) {
      const scope = scopeFromRequest(req);
      const dir = path.join(UPLOADS_DIR, prefix(scope));
      fs.mkdirSync(dir, { recursive: true });
      cb(null, dir);
    },
    filename(req, file, cb) {
      const unique = `${Date.now()}-${crypto.randomBytes(4).toString('hex')}`;
      cb(null, `${unique}-${sanitizeFilename(file.originalname)}`);
    },
  });
}

const storage = createUploadStorage(scope => `${scope}/`, req => req.query.scope === 'public' ? 'public' : 'private');
const upload = multer({
  storage,
  limits: { fileSize: 25 * 1024 * 1024 },
  fileFilter(req, file, cb) {
    const imageTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    if (req.query.scope === 'public' && !imageTypes.includes(file.mimetype)) {
      return cb(new multer.MulterError('LIMIT_UNEXPECTED_FILE', file.fieldname));
    }
    cb(null, true);
  },
});

const SHARE_UPLOAD_DIR = path.join(UPLOADS_DIR, 'share');
if (!isCloudflareRuntime) fs.mkdirSync(SHARE_UPLOAD_DIR, { recursive: true });
const shareUpload = multer({
  storage: createUploadStorage(() => 'share/'),
  limits: { fileSize: 25 * 1024 * 1024, fieldSize: 10 * 1024 * 1024 },
});

const SESSION_COOKIE_MAX_AGE = Math.floor(dbm.SESSION_TTL_MS / 1000);

function sessionCookie(token, maxAge) {
  const secure = COOKIE_SECURE ? '; Secure' : '';
  return `sid=${token}; HttpOnly; Path=/; Max-Age=${maxAge}; SameSite=Lax${secure}`;
}

/* ---------- rate limiter (для входа и настройки) ---------- */
const attempts = new Map();
function rateLimit(max, windowMs) {
  return (req, res, next) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const now = Date.now();
    const rec = attempts.get(ip);
    if (rec && now - rec.start < windowMs) {
      if (rec.count >= max) {
        return res.status(429).json({ ok: false, error: 'Слишком много попыток. Попробуйте позже.' });
      }
      rec.count++;
    } else {
      attempts.set(ip, { start: now, count: 1 });
    }
    next();
  };
}
if (!isCloudflareRuntime) {
  setInterval(() => {
    const cutoff = Date.now() - 15 * 60 * 1000;
    for (const [ip, rec] of attempts) if (rec.start < cutoff) attempts.delete(ip);
  }, 5 * 60 * 1000).unref();
}

/* ---------- bootstrap: данные под текущую роль ---------- */
app.get('/api/bootstrap', (req, res) => {
  const data = dbm.getData();
  const payload = {
    me: req.user ? { login: req.user.login, role: req.user.role } : null,
    needsSetup: dbm.countUsers() === 0,
    setupRequiresToken: isCloudflareRuntime,
    publicAuthor: getPublicAuthorPayload(data),
    site: siteStore.getPublic(),
  };

  if (!req.user) {
    payload.posts = (data.posts || []).filter(p => p.visible);
    return res.json(payload);
  }

  payload.characters = data.characters || [];
  payload.nationalities = data.nationalities || [];
  payload.compliments = data.compliments || [];
  payload.advice = data.advice || [];
  payload.books = data.books || [];
  payload.watchedVideos = data.watchedVideos || [];
  payload.listenedMusic = data.listenedMusic || [];
  payload.quotes = data.quotes || [];
  payload.journal = data.journal || [];
  payload.notes = data.notes || [];
  payload.profile = data.profile || { name: '', bio: '' };

  if (req.user.role === 'admin') {
    payload.tasks = data.tasks || [];
    payload.posts = data.posts || [];
    payload.users = dbm.listUsers().map(u => ({
      id: u.id,
      login: u.login,
      status: u.role === 'admin' ? 'Админ' : 'Пользователь',
    }));
  } else {
    payload.posts = (data.posts || []).filter(p => p.visible);
  }
  res.json(payload);
});

/* ---------- auth ---------- */
app.post('/api/setup', rateLimit(10, 15 * 60 * 1000), (req, res) => {
  if (dbm.countUsers() > 0) return res.status(403).json({ ok: false, error: 'Уже настроено' });
  const runtime = getCloudflareRuntime();
  if (isCloudflareRuntime && (!runtime?.setupToken || req.get('x-somon-setup-token') !== runtime.setupToken)) {
    return res.status(403).json({ ok: false, error: 'Первоначальная настройка закрыта. Укажите ключ настройки Cloudflare.' });
  }
  const { login, password } = req.body || {};
  const l = String(login || '').trim();
  if (!l || !password || String(password).length < 6) {
    return res.status(400).json({ ok: false, error: 'Нужен логин и пароль (минимум 6 символов)' });
  }
  const id = dbm.createUser(l, password, 'admin');
  const { token } = dbm.createSession(id);
  res.setHeader('Set-Cookie', sessionCookie(token, SESSION_COOKIE_MAX_AGE));
  res.json({ ok: true, role: 'admin', login: l });
});

app.post('/api/login', rateLimit(10, 15 * 60 * 1000), (req, res) => {
  const { login, password } = req.body || {};
  if (!login || !password) return res.status(400).json({ ok: false, error: 'Введите логин и пароль' });
  const user = dbm.getUserByLogin(login);
  if (!user || !verifyPassword(password, user.password_hash)) {
    return res.status(401).json({ ok: false, error: 'Неверный логин или пароль' });
  }
  const { token } = dbm.createSession(user.id);
  res.setHeader('Set-Cookie', sessionCookie(token, SESSION_COOKIE_MAX_AGE));
  res.json({ ok: true, role: user.role, login: user.login });
});

function secretsMatch(provided, expected) {
  const actualBytes = Buffer.from(String(provided || ''), 'utf8');
  const expectedBytes = Buffer.from(String(expected || ''), 'utf8');
  return actualBytes.length > 0 && actualBytes.length === expectedBytes.length && crypto.timingSafeEqual(actualBytes, expectedBytes);
}

app.post('/api/password/reset', rateLimit(5, 15 * 60 * 1000), (req, res) => {
  const runtime = getCloudflareRuntime();
  const expectedKey = runtime?.passwordResetToken || runtime?.setupToken || process.env.PASSWORD_RESET_TOKEN || process.env.SETUP_TOKEN || '';
  if (!expectedKey) return res.status(503).json({ ok: false, error: 'Сброс пароля не настроен. Добавьте PASSWORD_RESET_TOKEN в секреты Cloudflare.' });
  const { login, recoveryKey, password, confirm } = req.body || {};
  if (!String(login || '').trim() || !recoveryKey || !password || String(password).length < 6 || password !== confirm) {
    return res.status(400).json({ ok: false, error: 'Проверьте логин, ключ и совпадение паролей (минимум 6 символов).' });
  }
  const user = dbm.getUserByLogin(login);
  if (!secretsMatch(recoveryKey, expectedKey) || !user || user.role !== 'admin') {
    return res.status(403).json({ ok: false, error: 'Неверный ключ или логин администратора.' });
  }
  dbm.updateUser(user.id, { password: String(password) });
  dbm.deleteSessionsForUser(user.id);
  res.json({ ok: true });
});

app.post('/api/logout', (req, res) => {
  const token = parseCookies(req).sid;
  dbm.deleteSession(token);
  res.setHeader('Set-Cookie', sessionCookie('', 0));
  res.json({ ok: true });
});

// Смена собственного пароля (нужно ввести текущий).
app.post('/api/me/password', requireAuth, (req, res) => {
  const { current, next, confirm } = req.body || {};
  if (!current || !next || String(next).length < 6 || next !== confirm) {
    return res.status(400).json({ ok: false, error: 'Укажите текущий пароль, новый пароль дважды (минимум 6 символов).' });
  }
  const user = dbm.getUserByLogin(req.user.login);
  if (!user || !verifyPassword(current, user.password_hash)) {
    return res.status(401).json({ ok: false, error: 'Неверный текущий пароль' });
  }
  dbm.updateUser(user.id, { password: String(next) });
  res.json({ ok: true });
});

/* ---------- owner data ---------- */
app.put('/api/state', requireAuth, (req, res) => {
  const data = dbm.getData();
  const allowed = req.user.role === 'admin'
    ? ['tasks', 'characters', 'nationalities', 'compliments', 'advice', 'posts', 'books', 'watchedVideos', 'listenedMusic', 'quotes', 'journal', 'notes', 'profile']
    : ['characters', 'nationalities', 'compliments', 'advice'];
  const body = req.body || {};
  for (const key of allowed) {
    const val = body[key];
    if (key === 'profile') {
      if (val && typeof val === 'object' && !Array.isArray(val)) data.profile = val;
    } else if (Array.isArray(val)) {
      if (req.user.role === 'admin' && ['books', 'watchedVideos', 'listenedMusic', 'quotes'].includes(key)) {
        const personField = { books: 'authorCharacterId', watchedVideos: 'creatorCharacterId', listenedMusic: 'artistCharacterId', quotes: 'authorCharacterId' }[key];
        const characterIds = new Set((data.characters || []).map(character => String(character.id)));
        data[key] = val.map(item => {
          const personId = item?.[personField] == null || item[personField] === '' ? null : String(item[personField]);
          return { ...item, [personField]: personId && characterIds.has(personId) ? item[personField] : null };
        });
      } else data[key] = val;
    }
  }
  dbm.setData(data);
  res.json({ ok: true });
});

/* ---------- uploads ---------- */
app.post('/api/upload', requireAuth, upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ ok: false, error: 'Файл не получен' });
  const scope = req.query.scope === 'public' ? 'public' : 'private';
  const url = scope === 'public' ? '/uploads/' + req.file.filename : '/api/files/' + req.file.filename;
  res.json({
    ok: true,
    name: req.file.filename,
    originalName: req.file.originalname,
    size: humanSize(req.file.size),
    url,
  });
});

// Защищённая отдача приватных вложений (только авторизованным).
app.get('/api/files/:name', requireAuth, (req, res) => {
  const name = path.basename(req.params.name);
  if (isCloudflareRuntime) return sendStoredFile(res, 'private', name).then(found => { if (!found) res.status(404).send('Not found'); });
  const fp = path.join(UPLOADS_DIR, 'private', name);
  if (!fs.existsSync(fp)) return res.status(404).send('Not found');
  res.sendFile(fp);
});

/* ---------- users CRUD ---------- */
app.post('/api/users', requireAdmin, (req, res) => {
  const { login, password, passwordConfirm, role } = req.body || {};
  if (!login || !String(login).trim()) return res.status(400).json({ ok: false, error: 'Логин обязателен' });
  if (!password || String(password).length < 6 || password !== passwordConfirm) return res.status(400).json({ ok: false, error: 'Укажите совпадающий пароль дважды (минимум 6 символов).' });
  if (dbm.getUserByLogin(login)) return res.status(409).json({ ok: false, error: 'Такой логин уже существует' });
  const userRole = role === 'admin' ? 'admin' : 'user';
  const id = dbm.createUser(login, password, userRole);
  res.json({ ok: true, user: { id, login: String(login).trim(), status: userRole === 'admin' ? 'Админ' : 'Пользователь' } });
});

app.put('/api/users/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const user = dbm.getUserById(id);
  if (!user) return res.status(404).json({ ok: false, error: 'Пользователь не найден' });
  const { login, password, passwordConfirm, role } = req.body || {};
  const fields = {};
  if (login !== undefined && String(login).trim()) {
    const newLogin = String(login).trim();
    const dup = dbm.getUserByLogin(newLogin);
    if (dup && dup.id !== id) return res.status(409).json({ ok: false, error: 'Такой логин уже существует' });
    fields.login = newLogin;
  }
  if (password && (String(password).length < 6 || password !== passwordConfirm)) return res.status(400).json({ ok: false, error: 'Укажите совпадающий пароль дважды (минимум 6 символов).' });
  if (password) fields.password = String(password);
  if (role === 'admin' || role === 'user') {
    if (role === 'user' && id === req.user.id) return res.status(400).json({ ok: false, error: 'Нельзя понизить собственную роль' });
    fields.role = role;
  }
  if (Object.keys(fields).length) dbm.updateUser(id, fields);
  res.json({ ok: true });
});

app.delete('/api/users/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  if (id === req.user.id) return res.status(400).json({ ok: false, error: 'Нельзя удалить самого себя' });
  const user = dbm.getUserById(id);
  if (!user) return res.status(404).json({ ok: false, error: 'Пользователь не найден' });
  if (user.role === 'admin') return res.status(400).json({ ok: false, error: 'Нельзя удалить администратора' });
  dbm.deleteUser(id);
  res.json({ ok: true });
});

/* ---------- public material exchange ---------- */
function getPublicAuthorPayload(data = dbm.getData()) {
  const owner = dbm.listUsers().find(user => user.role === 'admin');
  const profile = data.profile && typeof data.profile === 'object' ? data.profile : {};
  const findCharacterId = (item, idField, legacyField) => {
    if (item?.[idField] != null && item[idField] !== '') return item[idField];
    const legacy = String(item?.[legacyField] || '').trim().toLowerCase();
    if (!legacy) return null;
    const match = (data.characters || []).find(character => [character.name, [character.name, character.surname].filter(Boolean).join(' '), character.description].some(value => String(value || '').trim().toLowerCase() === legacy));
    return match?.id ?? null;
  };
  const attributedIds = new Set([
    ...(data.books || []).map(item => findCharacterId(item, 'authorCharacterId', 'author')),
    ...(data.watchedVideos || []).map(item => findCharacterId(item, 'creatorCharacterId', 'creator')),
    ...(data.listenedMusic || []).map(item => findCharacterId(item, 'artistCharacterId', 'artist')),
    ...(data.quotes || []).map(item => findCharacterId(item, 'authorCharacterId', 'source')),
  ].filter(id => id != null && id !== '').map(String));
  return {
    login: owner ? owner.login : '',
    name: String(profile.name || ''),
    bio: String(profile.bio || ''),
    photo: String(profile.photo || ''),
    photoPosition: profile.photoPosition || { x: 50, y: 50, zoom: 100 },
    characters: (data.characters || []).filter(character => attributedIds.has(String(character.id))).map(character => ({ id: character.id, name: String(character.name || ''), surname: String(character.surname || ''), description: String(character.description || '') })),
    books: Array.isArray(data.books) ? data.books.map(book => ({ id: String(book?.id || ''), title: String(book?.title || ''), authorCharacterId: findCharacterId(book, 'authorCharacterId', 'author'), bookmarkPages: Array.isArray(book?.bookmarkPages) ? book.bookmarkPages : (book?.bookmarkPage ? [book.bookmarkPage] : []) })).filter(book => book.title.trim()) : [],
    watchedVideos: Array.isArray(data.watchedVideos) ? data.watchedVideos.map(video => ({ id: String(video?.id || ''), title: String(video?.title || ''), creatorCharacterId: findCharacterId(video, 'creatorCharacterId', 'creator'), cover: String(video?.cover || ''), url: String(video?.url || '') })).filter(video => video.title.trim()) : [],
    listenedMusic: Array.isArray(data.listenedMusic) ? data.listenedMusic.map(track => ({ id: String(track?.id || ''), title: String(track?.title || ''), artistCharacterId: findCharacterId(track, 'artistCharacterId', 'artist'), url: String(track?.url || '') })).filter(track => track.title.trim()) : [],
    quotes: Array.isArray(data.quotes) ? data.quotes.map(quote => ({ id: String(quote?.id || ''), text: String(quote?.text || ''), authorCharacterId: findCharacterId(quote, 'authorCharacterId', 'source') })).filter(quote => quote.text.trim()) : [],
    journal: Array.isArray(data.journal) ? data.journal.map(entry => ({ id: String(entry?.id || ''), title: String(entry?.title || ''), text: String(entry?.text || ''), date: String(entry?.date || '') })).filter(entry => entry.title.trim() || entry.text.trim()) : [],
    notes: Array.isArray(data.notes) ? data.notes.map(entry => ({ id: String(entry?.id || ''), title: String(entry?.title || ''), text: String(entry?.text || ''), tag: String(entry?.tag || '') })).filter(entry => entry.title.trim() || entry.text.trim()) : [],
  };
}
function shareItemPayload(item, isAdmin = false, visitorHash = '') {
  return {
    id: item.id, title: item.title, text: item.text,
    author: getPublicAuthorPayload(),
    links: item.links.map(link => ({ url: link.url })),
    files: item.files.map(file => ({
      ...(isAdmin ? { token: file.name } : {}),
      name: file.originalName || file.name,
      size: file.size || '',
      url: `/api/share-files/${encodeURIComponent(file.name)}`,
    })),
    access: isAdmin ? item.access : undefined,
    token: isAdmin ? item.token : undefined,
    shareLinks: isAdmin ? dbm.listShareLinks(item.id).map(link => ({ id: link.id, token: link.token, hasPassword: Boolean(link.passwordHash), createdAt: link.createdAt, expiresAt: link.expiresAt })) : undefined,
    reactions: dbm.getShareReactionSummary(item.id, visitorHash),
    createdAt: item.createdAt, expiresAt: item.expiresAt,
  };
}

app.get('/api/share-items', (req, res) => {
  const isAdmin = req.user && req.user.role === 'admin';
  const visitorHash = shareVisitorHash(req, res);
  const now = Date.now();
  const items = dbm.listShareItems(Boolean(isAdmin)).filter(item => isAdmin || (item.access === 'public' && (!item.expiresAt || new Date(item.expiresAt).getTime() > now)));
  res.json({ ok: true, items: items.map(item => shareItemPayload(item, Boolean(isAdmin), visitorHash)) });
});

function parseShareLinks(raw) {
  let links;
  try { links = JSON.parse(raw || '[]'); } catch { throw new Error('Некорректный список ссылок'); }
  if (!Array.isArray(links)) throw new Error('Некорректный список ссылок');
  return links.map(link => String(link && link.url || '').trim()).filter(Boolean).map(value => {
    const parsed = new URL(value);
    if (!['http:', 'https:'].includes(parsed.protocol)) throw new Error('Ссылки должны начинаться с http:// или https://');
    return { url: parsed.href };
  });
}
function parseShareExpiry(raw) {
  if (!raw) return null;
  const parsed = new Date(raw);
  if (!Number.isFinite(parsed.getTime()) || parsed.getTime() <= Date.now()) throw new Error('Укажите будущий срок действия');
  return parsed.toISOString();
}
async function removeShareUploads(files) {
  if (isCloudflareRuntime) return Promise.all((files || []).map(file => deleteStoredFile('share', file.filename)));
  for (const file of files || []) if (file.path && fs.existsSync(file.path)) fs.unlinkSync(file.path);
}
function adminSharePayload(item) { return shareItemPayload(item, true); }
function shareVisitorHash(req, res) {
  const cookies = parseCookies(req);
  let visitorId = cookies.somon_vid;
  if (!visitorId || !/^[a-f0-9]{64}$/.test(visitorId)) {
    visitorId = crypto.randomBytes(32).toString('hex');
    const secure = COOKIE_SECURE ? '; Secure' : '';
    res.append('Set-Cookie', `somon_vid=${visitorId}; HttpOnly; Path=/; Max-Age=31536000; SameSite=Lax${secure}`);
  }
  return crypto.createHash('sha256').update(visitorId).digest('hex');
}
function isShareSpecialCookieAuthorized(req, item) {
  const cookies = parseCookies(req);
  return Object.keys(cookies).some(key => {
    if (!key.startsWith('share_') || cookies[key] !== '1') return false;
    const link = dbm.getShareLinkByToken(key.slice(6));
    return Boolean(link && link.itemId === item.id && (!link.expiresAt || new Date(link.expiresAt).getTime() > Date.now()));
  });
}
function recordPublicShareView(req, res, item) {
  const visitorHash = shareVisitorHash(req, res);
  if (!(req.user && req.user.role === 'admin')) dbm.recordShareView(item.id, visitorHash);
  return visitorHash;
}

app.post('/api/share-items', requireAdmin, shareUpload.array('files'), async (req, res) => {
  const uploaded = req.files || [];
  try {
    const links = parseShareLinks(req.body.links);
    const files = uploaded.map(file => ({ name: file.filename, originalName: sanitizeFilename(file.originalname), size: humanSize(file.size) }));
    const text = String(req.body.text || '').trim();
    if (!text && !links.length && !files.length) throw new Error('Добавьте текст, ссылку или файл');
    const expiresAt = parseShareExpiry(req.body.expiresAt);
    const id = dbm.createShareItem({ title: String(req.body.title || '').trim().slice(0, 120), text, links, files, access: req.body.access, expiresAt });
    return res.json({ ok: true, item: adminSharePayload(dbm.getShareItem(id)) });
  } catch (error) {
    await removeShareUploads(uploaded);
    return res.status(400).json({ ok: false, error: error.message || 'Не удалось опубликовать материал' });
  }
});

app.put('/api/share-items/:id', requireAdmin, shareUpload.array('files'), async (req, res) => {
  const item = dbm.getShareItem(req.params.id);
  const uploaded = req.files || [];
  if (!item) { await removeShareUploads(uploaded); return res.status(404).json({ ok: false, error: 'Публикация не найдена' }); }
  try {
    const links = parseShareLinks(req.body.links);
    let retainedTokens;
    try { retainedTokens = JSON.parse(req.body.existingFiles || '[]'); } catch { throw new Error('Некорректный список файлов'); }
    if (!Array.isArray(retainedTokens)) throw new Error('Некорректный список файлов');
    const knownTokens = new Set(item.files.map(file => file.name));
    if (retainedTokens.some(token => !knownTokens.has(token))) throw new Error('Некорректное вложение');
    const retainedFiles = item.files.filter(file => retainedTokens.includes(file.name));
    const addedFiles = uploaded.map(file => ({ name: file.filename, originalName: sanitizeFilename(file.originalname), size: humanSize(file.size) }));
    const files = [...retainedFiles, ...addedFiles];
    const text = String(req.body.text || '').trim();
    if (!text && !links.length && !files.length) throw new Error('Добавьте текст, ссылку или файл');
    const expiresAt = parseShareExpiry(req.body.expiresAt);
    dbm.updateShareItem(item.id, { title: String(req.body.title || '').trim().slice(0, 120), text, links, files, access: req.body.access, expiresAt });
    const retained = new Set(files.map(file => file.name));
    for (const oldFile of item.files) {
      if (!retained.has(oldFile.name)) {
        await deleteStoredFile('share', oldFile.name);
      }
    }
    return res.json({ ok: true, item: adminSharePayload(dbm.getShareItem(item.id)) });
  } catch (error) {
    await removeShareUploads(uploaded);
    return res.status(400).json({ ok: false, error: error.message || 'Не удалось сохранить изменения' });
  }
});

app.get('/api/share-items/by-token/:token', (req, res) => {
  const item = dbm.getShareItemByToken(req.params.token);
  if (!item || item.access !== 'public') return res.status(404).json({ ok: false, error: 'Публикация недоступна по обычной ссылке' });
  const visitorHash = recordPublicShareView(req, res, item);
  res.json({ ok: true, item: shareItemPayload(item, false, visitorHash) });
});

app.post('/api/share-items/:id/view', (req, res) => {
  const item = dbm.getShareItem(req.params.id);
  if (!item || (item.expiresAt && new Date(item.expiresAt).getTime() <= Date.now())) return res.status(404).json({ ok: false, error: 'Публикация не найдена или срок её действия истёк' });
  if (item.access !== 'public' && (!req.user || req.user.role !== 'admin') && !isShareSpecialCookieAuthorized(req, item)) {
    return res.status(403).json({ ok: false, error: 'Нет доступа к публикации' });
  }
  recordPublicShareView(req, res, item);
  res.json({ ok: true });
});

app.get('/api/share-items/:id/stats', requireAdmin, (req, res) => {
  const item = dbm.getShareItem(req.params.id);
  if (!item) return res.status(404).json({ ok: false, error: 'Публикация не найдена' });
  res.json({ ok: true, stats: dbm.getShareStats(item.id) });
});

app.put('/api/share-items/:id/reactions', rateLimit(50, 60 * 1000), (req, res) => {
  const item = dbm.getShareItem(req.params.id);
  if (!item || (item.expiresAt && new Date(item.expiresAt).getTime() <= Date.now())) return res.status(404).json({ ok: false, error: 'Публикация не найдена или срок её действия истёк' });
  if (item.access !== 'public' && (!req.user || req.user.role !== 'admin') && !isShareSpecialCookieAuthorized(req, item)) {
    return res.status(403).json({ ok: false, error: 'Нет доступа к публикации' });
  }
  const reaction = String(req.body.reaction || '');
  if (reaction && !dbm.SHARE_REACTIONS.includes(reaction)) return res.status(400).json({ ok: false, error: 'Недопустимая реакция' });
  const visitorHash = shareVisitorHash(req, res);
  dbm.setShareReaction(item.id, visitorHash, reaction);
  res.json({ ok: true, reactions: dbm.getShareReactionSummary(item.id, visitorHash) });
});

app.post('/api/share-items/:id/share-links', requireAdmin, rateLimit(20, 60 * 1000), (req, res) => {
  const item = dbm.getShareItem(req.params.id);
  if (!item) return res.status(404).json({ ok: false, error: 'Публикация не найдена' });
  if (item.expiresAt && new Date(item.expiresAt).getTime() <= Date.now()) return res.status(410).json({ ok: false, error: 'Срок публикации истёк' });
  const password = String(req.body.password || '');
  if (password && (password.length < 4 || password.length > 128)) return res.status(400).json({ ok: false, error: 'Пароль должен содержать от 4 до 128 символов' });
  let expiresAt = null;
  try { expiresAt = parseShareExpiry(req.body.expiresAt); }
  catch (error) { return res.status(400).json({ ok: false, error: error.message }); }
  const link = dbm.createShareLink({ itemId: item.id, token: crypto.randomBytes(32).toString('base64url'), passwordHash: password ? hashPassword(password) : null, expiresAt });
  res.json({ ok: true, link: { id: link.id, token: link.token, hasPassword: Boolean(link.passwordHash), createdAt: link.createdAt, expiresAt: link.expiresAt } });
});

app.delete('/api/share-links/:id', requireAdmin, (req, res) => {
  const link = dbm.getShareLinkById(req.params.id);
  if (!link) return res.status(404).json({ ok: false, error: 'Ссылка уже отозвана или не найдена' });
  dbm.deleteShareLink(link.id);
  res.json({ ok: true });
});

app.get('/api/share-items/:id/qr', requireAdmin, async (req, res) => {
  const item = dbm.getShareItem(req.params.id);
  if (!item || item.access !== 'public' || (item.expiresAt && new Date(item.expiresAt).getTime() <= Date.now())) {
    return res.status(404).json({ ok: false, error: 'Обычная ссылка недоступна при текущих настройках публикации' });
  }
  const url = `${req.protocol}://${req.get('host')}/?material=${encodeURIComponent(item.token)}`;
  try { res.json({ ok: true, dataUrl: await QRCode.toDataURL(url, { width: 280, margin: 1, errorCorrectionLevel: 'M' }) }); }
  catch { res.status(500).json({ ok: false, error: 'Не удалось создать QR-код' }); }
});

app.get('/api/share-links/:id/qr', requireAdmin, async (req, res) => {
  const link = dbm.getShareLinkById(req.params.id);
  const item = link && dbm.getShareItem(link.itemId);
  if (!link || !item || (link.expiresAt && new Date(link.expiresAt).getTime() <= Date.now()) || (item.expiresAt && new Date(item.expiresAt).getTime() <= Date.now())) {
    return res.status(404).json({ ok: false, error: 'Ссылка больше не действует' });
  }
  const url = `${req.protocol}://${req.get('host')}/?share=${encodeURIComponent(link.token)}`;
  try { res.json({ ok: true, dataUrl: await QRCode.toDataURL(url, { width: 280, margin: 1, errorCorrectionLevel: 'M' }) }); }
  catch { res.status(500).json({ ok: false, error: 'Не удалось создать QR-код' }); }
});

app.post('/api/share-links/:token/open', rateLimit(12, 60 * 1000), (req, res) => {
  const link = dbm.getShareLinkByToken(req.params.token);
  const item = link && dbm.getShareItem(link.itemId);
  const now = Date.now();
  if (!link || !item || (link.expiresAt && new Date(link.expiresAt).getTime() <= now) || (item.expiresAt && new Date(item.expiresAt).getTime() <= now)) {
    return res.status(404).json({ ok: false, error: 'Ссылка или публикация больше не действует' });
  }
  if (link.passwordHash && !verifyPassword(String(req.body.password || ''), link.passwordHash)) {
    return res.status(401).json({ ok: false, passwordRequired: true, error: req.body.password ? 'Неверный пароль' : 'Для доступа введите пароль' });
  }
  const maxAge = Math.max(60, Math.min(12 * 60 * 60, Math.floor(((link.expiresAt ? new Date(link.expiresAt).getTime() : now + 12 * 60 * 60 * 1000) - now) / 1000)));
  const secure = COOKIE_SECURE ? '; Secure' : '';
  res.setHeader('Set-Cookie', `share_${link.token}=1; HttpOnly; Path=/; Max-Age=${maxAge}; SameSite=Lax${secure}`);
  const visitorHash = recordPublicShareView(req, res, item);
  res.json({ ok: true, item: shareItemPayload(item, false, visitorHash) });
});

app.get('/api/share-files/:name', async (req, res) => {
  const name = path.basename(req.params.name);
  const item = dbm.findActiveShareFile(name);
  if (!item) return res.status(404).send('Материал не найден или срок его действия истёк');
  if (item.access === 'link' && (!req.user || req.user.role !== 'admin') && !isShareSpecialCookieAuthorized(req, item)) {
    return res.status(403).send('Для скачивания откройте материал по действующей ссылке');
  }
  const file = item.files.find(entry => entry.name === name);
  if (isCloudflareRuntime) {
    const found = await sendStoredFile(res, 'share', name, (file && file.originalName) || name);
    if (!found) return res.status(404).send('Файл не найден');
    dbm.recordShareFileDownload(item.id, name);
    return;
  }
  const fp = path.join(SHARE_UPLOAD_DIR, name);
  if (!fs.existsSync(fp)) return res.status(404).send('Файл не найден');
  res.download(fp, (file && file.originalName) || name, error => {
    if (!error) dbm.recordShareFileDownload(item.id, name);
  });
});

app.delete('/api/share-items/:id', requireAdmin, async (req, res) => {
  const item = dbm.getShareItem(req.params.id);
  if (!item) return res.status(404).json({ ok: false, error: 'Публикация не найдена' });
  dbm.deleteShareItem(item.id);
  for (const file of item.files) {
    await deleteStoredFile('share', file.name);
  }
  res.json({ ok: true });
});

/* ---------- public page «Для гостей» ---------- */
const SITE_IMAGE_TYPES = { 'image/jpeg': ['ffd8ff'], 'image/png': ['89504e47'], 'image/webp': ['52494646'], 'image/gif': ['47494638'] };
const siteUpload = multer({
  storage: createUploadStorage(() => 'public/', () => 'public'),
  limits: { fileSize: 8 * 1024 * 1024, files: 1 },
  fileFilter(_req, file, cb) {
    if (!SITE_IMAGE_TYPES[file.mimetype]) return cb(new multer.MulterError('LIMIT_UNEXPECTED_FILE', file.fieldname));
    cb(null, true);
  },
});

app.get('/uploads/:name', (req, res, next) => {
  if (!isCloudflareRuntime) return next();
  return sendStoredFile(res, 'public', req.params.name).then(found => {
    if (!found) res.status(404).send('Файл не найден');
  });
});

app.get('/api/site', (req, res) => res.json({ ok: true, site: siteStore.getPublic() }));
app.get('/api/site/draft', requireAdmin, (req, res) => res.json({ ok: true, ...siteStore.getDraft() }));
// Автосохранение и ручное сохранение пишут только черновик; ручное дополнительно создаёт версию.
app.put('/api/site/draft', requireAdmin, (req, res) => {
  const body = req.body || {};
  if (!body.content || typeof body.content !== 'object') return res.status(400).json({ ok: false, error: 'Нет содержимого' });
  res.json({ ok: true, ...siteStore.saveDraft(body.content, { snapshot: body.manual === true }) });
});
app.post('/api/site/publish', requireAdmin, (req, res) => {
  const body = req.body || {};
  if (body.confirm !== true) return res.status(400).json({ ok: false, error: 'Публикация требует подтверждения' });
  if (!body.content || typeof body.content !== 'object') return res.status(400).json({ ok: false, error: 'Нет содержимого' });
  res.json({ ok: true, ...siteStore.publish(body.content) });
});
app.get('/api/site/versions', requireAdmin, (req, res) => res.json({ ok: true, versions: siteStore.listVersions() }));
app.get('/api/site/versions/:id', requireAdmin, (req, res) => {
  const version = siteStore.getVersion(req.params.id);
  if (!version) return res.status(404).json({ ok: false, error: 'Версия не найдена' });
  res.json({ ok: true, version });
});
app.post('/api/site/upload', requireAdmin, siteUpload.single('file'), async (req, res) => {
  if (!req.file) return res.status(400).json({ ok: false, error: 'Файл не получен' });
  // Проверяем сигнатуру файла, а не только заявленный тип.
  const head = isCloudflareRuntime ? req.file.head : Buffer.alloc(4);
  if (!isCloudflareRuntime) {
    const fd = fs.openSync(req.file.path, 'r');
    try { fs.readSync(fd, head, 0, 4, 0); } finally { fs.closeSync(fd); }
  }
  const hex = head.toString('hex');
  if (!SITE_IMAGE_TYPES[req.file.mimetype].some(sig => hex.startsWith(sig))) {
    if (isCloudflareRuntime) await deleteStoredFile('public', req.file.filename);
    else fs.unlinkSync(req.file.path);
    return res.status(400).json({ ok: false, error: 'Файл не похож на изображение JPEG, PNG, WebP или GIF' });
  }
  res.json({ ok: true, url: '/uploads/' + req.file.filename });
});

/* ---------- error handler ---------- */
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    const msg = err.code === 'LIMIT_FILE_SIZE'
      ? (req.path === '/api/site/upload' ? 'Изображение слишком большое (максимум 8 МБ)' : 'Файл слишком большой (максимум 25 МБ)')
      : (req.path === '/api/site/upload' ? 'Допустимы только JPEG, PNG, WebP или GIF' : 'Ошибка загрузки файла');
    return res.status(400).json({ ok: false, error: msg });
  }
  console.error('Somon server error:', err?.message || String(err));
  console.error(err);
  res.status(500).json({ ok: false, error: 'Внутренняя ошибка сервера' });
});

if (!isCloudflareRuntime) {
  app.listen(PORT, () => {
    console.log(`Somon запущен: http://localhost:${PORT}`);
    if (dbm.countUsers() === 0) console.log('Первый запуск: откройте сайт и создайте администратора.');
  });
}

module.exports = { app };
