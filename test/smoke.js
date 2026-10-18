'use strict';
// Smoke-тесты: поднимают сервер на тестовом порту с временной БД (без демо-данных),
// проверяют первый запуск, авторизацию, роли, CRUD, персистентность, файлы и защиту.
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const PORT = 3977;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-smoke-'));

const child = spawn(process.execPath, ['server.js'], {
  cwd: ROOT,
  env: {
    ...process.env,
    PORT: String(PORT),
    DATA_DIR: path.join(tmp, 'data'),
    UPLOADS_DIR: path.join(tmp, 'uploads'),
  },
  stdio: 'ignore',
});

const base = `http://127.0.0.1:${PORT}`;

let pass = 0;
let fail = 0;
function check(name, cond) {
  if (cond) { pass++; console.log('  ✓ ' + name); }
  else { fail++; console.log('  ✗ FAIL ' + name); }
}
function cookie(res) {
  return (res.headers.get('set-cookie') || '').match(/sid=([^;]+)/)[1];
}

async function waitReady() {
  for (let i = 0; i < 80; i++) {
    try { const r = await fetch(base + '/api/bootstrap'); if (r.ok) return; } catch {}
    await new Promise(r => setTimeout(r, 100));
  }
  throw new Error('Сервер не поднялся за отведённое время');
}

async function main() {
  await waitReady();
  console.log('Smoke-тесты против', base);

  let r = await fetch(base + '/');
  check('GET / возвращает HTML со статикой', r.status === 200 && (await r.text()).includes('styles.css'));

  const g = await (await fetch(base + '/api/bootstrap')).json();
  check('гость: needsSetup=true, пустые данные', g.me === null && g.needsSetup === true && g.posts.length === 0);

  r = await fetch(base + '/api/setup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ login: 'admin', password: 'secret123' }) });
  const setup = await r.json();
  const sid = cookie(r);
  check('создание администратора (/api/setup)', setup.ok === true && setup.role === 'admin' && !!sid);

  const b = await (await fetch(base + '/api/bootstrap', { headers: { Cookie: 'sid=' + sid } })).json();
  check('admin: needsSetup=false, 1 пользователь, данные пустые', b.me.role === 'admin' && b.needsSetup === false && b.users.length === 1 && b.tasks.length === 0 && b.posts.length === 0 && b.profile.name === '');

  r = await fetch(base + '/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ login: 'admin', password: 'BAD' }) });
  check('неверный пароль → 401', r.status === 401);

  const newTask = { id: 999999, title: 'SMOKE TASK', desc: '', urgent: false, deadline: '', done: false, reason: '', photos: [], files: [], comments: [] };
  const putBody = { tasks: [newTask], characters: [], nationalities: [], compliments: [], advice: [], posts: [], profile: { name: 'Smoke', bio: 'bio' } };
  r = await fetch(base + '/api/state', { method: 'PUT', headers: { 'Content-Type': 'application/json', Cookie: 'sid=' + sid }, body: JSON.stringify(putBody) });
  check('PUT /api/state', (await r.json()).ok === true);
  const b2 = await (await fetch(base + '/api/bootstrap', { headers: { Cookie: 'sid=' + sid } })).json();
  check('персистентность задачи и профиля', b2.tasks.some(t => t.title === 'SMOKE TASK') && b2.profile.name === 'Smoke');

  const siteContent = {
    intro: { lead: 'Черновой текст', keywords: ['Черновик'] },
    introPublished: { lead: 'Публичный текст', keywords: ['Опубликовано'] },
    phrases: [{ id: 'published-phrase', title: 'Публичная фраза', status: 'published' }, { id: 'draft-phrase', title: 'Скрытый черновик', status: 'draft' }],
    story: [], ideas: [], current: [], principles: [],
    contacts: { heading: 'Черновые контакты', email: 'draft@example.com', links: [] },
    contactsPublished: { heading: 'Связаться', email: 'owner@example.com', links: [] },
    featuredProjectIds: ['draft-project'], featuredProjectIdsPublished: ['published-project'],
  };
  r = await fetch(base + '/api/state', { method: 'PUT', headers: { 'Content-Type': 'application/json', Cookie: 'sid=' + sid }, body: JSON.stringify({ siteContent }) });
  check('сохранение отдельного содержимого публичной страницы', (await r.json()).ok === true);
  const adminContent = await (await fetch(base + '/api/bootstrap', { headers: { Cookie: 'sid=' + sid } })).json();
  check('администратор видит черновики и сохранённую публикацию', adminContent.siteContent.phrases.length === 2 && adminContent.siteContent.intro.lead === 'Черновой текст');
  const publicContent = await (await fetch(base + '/api/bootstrap')).json();
  check('гостю отдаются только опубликованные личные материалы', publicContent.siteContent.phrases.length === 1 && publicContent.siteContent.phrases[0].title === 'Публичная фраза' && publicContent.siteContent.intro.lead === 'Публичный текст' && publicContent.siteContent.contacts.email === 'owner@example.com' && publicContent.siteContent.featuredProjectIds[0] === 'published-project');

  r = await fetch(base + '/api/users', { method: 'POST', headers: { 'Content-Type': 'application/json', Cookie: 'sid=' + sid }, body: JSON.stringify({ login: 'member', password: 'mpass123', role: 'user' }) });
  check('создание пользователя (role user)', (await r.json()).ok === true);
  r = await fetch(base + '/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ login: 'member', password: 'mpass123' }) });
  const memberSid = cookie(r);
  const mb = await (await fetch(base + '/api/bootstrap', { headers: { Cookie: 'sid=' + memberSid } })).json();
  check('user: без задач и списка пользователей', mb.me.role === 'user' && mb.tasks === undefined && mb.users === undefined);

  r = await fetch(base + '/api/users', { method: 'POST', headers: { 'Content-Type': 'application/json', Cookie: 'sid=' + sid }, body: JSON.stringify({ login: 'tempuser', password: 'pw123', role: 'admin' }) });
  const created = await r.json();
  check('создание пользователя с ролью admin', created.ok === true && created.user.status === 'Админ');
  const uid = created.user.id;
  r = await fetch(base + '/api/users/' + uid, { method: 'PUT', headers: { 'Content-Type': 'application/json', Cookie: 'sid=' + sid }, body: JSON.stringify({ login: 'tempuser2', role: 'user' }) });
  check('редактирование пользователя', (await r.json()).ok === true);
  r = await fetch(base + '/api/users/' + uid, { method: 'DELETE', headers: { Cookie: 'sid=' + sid } });
  check('удаление пользователя', (await r.json()).ok === true);

  r = await fetch(base + '/api/me/password', { method: 'POST', headers: { 'Content-Type': 'application/json', Cookie: 'sid=' + sid }, body: JSON.stringify({ current: 'secret123', next: 'newpass123' }) });
  check('смена собственного пароля', (await r.json()).ok === true);

  const fd = new FormData();
  fd.append('file', new Blob(['secret'], { type: 'text/plain' }), 'secret.txt');
  r = await fetch(base + '/api/upload?scope=private', { method: 'POST', headers: { Cookie: 'sid=' + sid }, body: fd });
  const priv = await r.json();
  check('загрузка приватного файла', priv.ok === true && priv.url.startsWith('/api/files/'));
  r = await fetch(base + priv.url, { headers: { Cookie: 'sid=' + sid } });
  check('приватный файл с авторизацией → 200', r.status === 200 && (await r.text()) === 'secret');
  r = await fetch(base + priv.url);
  check('приватный файл без авторизации → 401', r.status === 401);

  const fd2 = new FormData();
  fd2.append('file', new Blob(['public-image'], { type: 'image/png' }), 'pub.png');
  r = await fetch(base + '/api/upload?scope=public', { method: 'POST', headers: { Cookie: 'sid=' + sid }, body: fd2 });
  const pub = await r.json();
  check('загрузка публичного файла', pub.ok === true && pub.url.startsWith('/uploads/'));
  r = await fetch(base + pub.url);
  check('публичный файл без авторизации → 200', r.status === 200 && (await r.text()) === 'public-image');

  r = await fetch(base + '/api/state', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: '{}' });
  check('PUT без авторизации → 401', r.status === 401);

  r = await fetch(base + '/api/logout', { method: 'POST', headers: { Cookie: 'sid=' + sid } });
  check('выход', (await r.json()).ok === true);
  const after = await (await fetch(base + '/api/bootstrap', { headers: { Cookie: 'sid=' + sid } })).json();
  check('после выхода сессия недействительна', after.me === null);

  r = await fetch(base + '/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ login: 'admin', password: 'secret123' }) });
  check('старый пароль больше не работает → 401', r.status === 401);
  r = await fetch(base + '/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ login: 'admin', password: 'newpass123' }) });
  check('вход с новым паролем', (await r.json()).ok === true);

  console.log(`\n${pass} прошло, ${fail} не прошло`);
  process.exitCode = fail ? 1 : 0;
}

main()
  .catch(e => { console.error('Ошибка теста:', e); process.exitCode = 1; })
  .finally(() => {
    child.kill();
    try { fs.rmSync(tmp, { recursive: true, force: true }); } catch {}
  });
