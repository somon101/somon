'use strict';
// Smoke-тесты: поднимают сервер на тестовом порту с временной БД (без демо-данных),
// проверяют первый запуск, авторизацию, роли, CRUD, персистентность, файлы и защиту.
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const PORT = 3977;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'somon-smoke-'));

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

  r = await fetch(base + '/api/users', { method: 'POST', headers: { 'Content-Type': 'application/json', Cookie: 'sid=' + sid }, body: JSON.stringify({ login: 'member', password: 'mpass123', role: 'user' }) });
  check('создание пользователя (role user)', (await r.json()).ok === true);
  r = await fetch(base + '/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ login: 'member', password: 'mpass123' }) });
  const memberSid = cookie(r);
  const mb = await (await fetch(base + '/api/bootstrap', { headers: { Cookie: 'sid=' + memberSid } })).json();
  check('user: без задач и списка пользователей', mb.me.role === 'user' && mb.tasks === undefined && mb.users === undefined);

  r = await fetch(base + '/api/users', { method: 'POST', headers: { 'Content-Type': 'application/json', Cookie: 'sid=' + sid }, body: JSON.stringify({ login: 'tempuser', password: 'pw1234', passwordConfirm: 'pw1234', role: 'admin' }) });
  const created = await r.json();
  check('создание пользователя с ролью admin', created.ok === true && created.user.status === 'Админ');
  const uid = created.user.id;
  r = await fetch(base + '/api/users/' + uid, { method: 'PUT', headers: { 'Content-Type': 'application/json', Cookie: 'sid=' + sid }, body: JSON.stringify({ login: 'tempuser2', role: 'user' }) });
  check('редактирование пользователя', (await r.json()).ok === true);
  r = await fetch(base + '/api/users/' + uid, { method: 'DELETE', headers: { Cookie: 'sid=' + sid } });
  check('удаление пользователя', (await r.json()).ok === true);

  r = await fetch(base + '/api/me/password', { method: 'POST', headers: { 'Content-Type': 'application/json', Cookie: 'sid=' + sid }, body: JSON.stringify({ current: 'secret123', next: 'newpass123', confirm: 'newpass123' }) });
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

  // Публичная страница «Для гостей»
  const json = (method, body, auth = true) => ({ method, headers: { 'Content-Type': 'application/json', ...(auth ? { Cookie: 'sid=' + sid } : {}) }, body: JSON.stringify(body) });
  check('site: гость не видит неопубликованную страницу', (await (await fetch(base + '/api/site')).json()).site === null);
  r = await fetch(base + '/api/site/draft');
  check('site: черновик без входа → 401', r.status === 401);
  r = await fetch(base + '/api/site/draft', { headers: { Cookie: 'sid=' + memberSid } });
  check('site: черновик для user → 403', r.status === 403);
  const draft = (await (await fetch(base + '/api/site/draft', { headers: { Cookie: 'sid=' + sid } })).json()).content;
  check('site: начальные фразы — черновики', draft.about.phrases.length === 3 && draft.about.phrases.every(p => p.status === 'draft'));
  draft.about.phrases[0].status = 'published';
  draft.about.phrases[1].status = 'hidden';
  draft.story.events = [{ title: '<img src=x onerror=alert(1)>', summary: 'Коротко', date: '2020-05', status: 'published', image: 'javascript:alert(1)' }, { title: 'Черновик', status: 'draft' }];
  draft.contacts.items = [{ kind: 'email', value: 'me@example.com', label: 'Почта', status: 'published' }, { kind: 'link', value: 'javascript:alert(1)', status: 'published' }];
  r = await fetch(base + '/api/site/draft', json('PUT', { content: draft }));
  check('site: автосохранение черновика', (await r.json()).ok === true);
  check('site: автосохранение не публикует', (await (await fetch(base + '/api/site')).json()).site === null);
  r = await fetch(base + '/api/site/publish', json('POST', { content: draft }));
  check('site: публикация без подтверждения → 400', r.status === 400);
  r = await fetch(base + '/api/site/publish', json('POST', { content: draft, confirm: true }, false));
  check('site: публикация без входа → 401', r.status === 401);
  r = await fetch(base + '/api/site/publish', json('POST', { content: draft, confirm: true }));
  check('site: публикация с подтверждением', (await r.json()).ok === true);
  const site = (await (await fetch(base + '/api/site')).json()).site;
  check('site: гость видит только опубликованные фразы', site.about.phrases.length === 1 && site.about.phrases[0].text === 'Создаю новое');
  check('site: черновое событие скрыто, опасный адрес картинки отброшен', site.story.events.length === 1 && site.story.events[0].image === '');
  check('site: контакт javascript: отброшен, почта осталась', site.contacts.items.length === 1 && site.contacts.items[0].url === 'mailto:me@example.com');
  check('site: bootstrap отдаёт опубликованную страницу', (await (await fetch(base + '/api/bootstrap')).json()).site.about.phrases.length === 1);
  const versions = (await (await fetch(base + '/api/site/versions', { headers: { Cookie: 'sid=' + sid } })).json()).versions;
  check('site: версия создана при публикации', versions.length === 1 && versions[0].kind === 'publish');
  // Соцсети: @имя превращается в ссылку, опасные значения отбрасываются
  const withSocials = (await (await fetch(base + '/api/site/draft', { headers: { Cookie: 'sid=' + sid } })).json()).content;
  withSocials.contacts.items = [
    { kind: 'instagram', value: '@my.name', status: 'published' },
    { kind: 'telegram', value: 'https://t.me/someone', status: 'published' },
    { kind: 'youtube', value: '@chan', label: 'Мой канал', status: 'published' },
    { kind: 'whatsapp', value: '+992 90 123 45 67', status: 'published' },
    { kind: 'github', value: 'javascript:alert(1)', status: 'published' },
    { kind: 'tiktok', value: 'bad name!', status: 'published' },
  ];
  await fetch(base + '/api/site/publish', json('POST', { content: withSocials, confirm: true }));
  const socialUrls = Object.fromEntries((await (await fetch(base + '/api/site')).json()).site.contacts.items.map(c => [c.kind, c.url]));
  check('site: @имя собирается в ссылку (Instagram, YouTube, WhatsApp)', socialUrls.instagram === 'https://instagram.com/my.name' && socialUrls.youtube === 'https://youtube.com/@chan' && socialUrls.whatsapp === 'https://wa.me/992901234567');
  check('site: полная ссылка Telegram сохраняется', socialUrls.telegram === 'https://t.me/someone');
  check('site: опасное и неправильное значение соцсети отброшено', !('github' in socialUrls) && !('tiktok' in socialUrls));
  // Вариант главной сцены: допустимы только classic и halo
  const withVariant = (await (await fetch(base + '/api/site/draft', { headers: { Cookie: 'sid=' + sid } })).json()).content;
  check('site: по умолчанию вариант главной — classic', withVariant.hero.variant === 'classic');
  withVariant.hero.variant = 'halo';
  await fetch(base + '/api/site/publish', json('POST', { content: withVariant, confirm: true }));
  check('site: вариант halo публикуется', (await (await fetch(base + '/api/site')).json()).site.hero.variant === 'halo');
  withVariant.hero.variant = '<script>';
  await fetch(base + '/api/site/publish', json('POST', { content: withVariant, confirm: true }));
  check('site: неизвестный вариант заменяется на classic', (await (await fetch(base + '/api/site')).json()).site.hero.variant === 'classic');
  // Кольцо на главной: свои панели, проверка ссылок, черновики скрыты
  const withRing = (await (await fetch(base + '/api/site/draft', { headers: { Cookie: 'sid=' + sid } })).json()).content;
  withRing.ring.items = [
    { kind: 'custom', label: 'Моя панель', sub: 'Подпись', symbol: 'key', url: 'https://example.com/x', status: 'published' },
    { kind: 'custom', label: 'Опасная', url: 'javascript:alert(1)', status: 'published' },
    { kind: 'section', section: 'story', status: 'published' },
    { kind: 'section', section: '<bad>', status: 'published' },
    { kind: 'custom', label: 'Черновик', status: 'draft' },
  ];
  await fetch(base + '/api/site/publish', json('POST', { content: withRing, confirm: true }));
  const ringPub = (await (await fetch(base + '/api/site')).json()).site.ring.items;
  check('site: в кольцо попадают только опубликованные панели', ringPub.length === 4 && !ringPub.some(i => i.label === 'Черновик'));
  check('site: ссылка панели http(s) сохраняется, javascript: отбрасывается', ringPub[0].url === 'https://example.com/x' && ringPub[1].url === '');
  check('site: неизвестный раздел панели заменяется на projects', ringPub[3].section === 'projects');
  const fakeImage = new FormData();
  fakeImage.append('file', new Blob(['not an image'], { type: 'image/png' }), 'fake.png');
  r = await fetch(base + '/api/site/upload', { method: 'POST', headers: { Cookie: 'sid=' + sid }, body: fakeImage });
  check('site: подделка изображения отклонена', r.status === 400);
  const realImage = new FormData();
  realImage.append('file', new Blob([Buffer.from('89504e470d0a1a0a0000', 'hex')], { type: 'image/png' }), 'real.png');
  r = await fetch(base + '/api/site/upload', { method: 'POST', headers: { Cookie: 'sid=' + sid }, body: realImage });
  const siteImg = await r.json();
  check('site: изображение сохранено на сервере', siteImg.ok === true && (await fetch(base + siteImg.url)).status === 200);
  r = await fetch(base + '/api/state', json('PUT', { tasks: [newTask], posts: [] }));
  check('site: PUT /api/state не трогает публичную страницу', (await r.json()).ok && (await (await fetch(base + '/api/site')).json()).site.about.phrases.length === 1);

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
