const IC = {
  dashboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg>`,
  tasks: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>`,
  posts: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5L5 21"/></svg>`,
  perception: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
  characters: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>`,
  users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  profile: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  eye: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
  logout: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>`,
  home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><path d="M9 22V12h6v10"/></svg>`,
  chain: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>`,
  heart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>`,
  bulb: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0018 8 6 6 0 006 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 018.91 14"/></svg>`,
  chevron: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><polyline points="6 9 12 15 18 9"/></svg>`,
  trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>`,
};

const state = {
  user: null,
  userLogin: '',
  publicAuthor: null,
  authorProfile: null,
  authorReturnPage: 'home',
  profileCollectionOpen: '',
  profileCollectionPublic: false,
  books: [],
  watchedVideos: [],
  listenedMusic: [],
  quotes: [],
  journal: [],
  notes: [],
  guestMode: false,
  page: 'home',
  perceptionTab: 'chain',
  currentPost: null,
  currentTask: null,
  shareItems: [],
  shareItemsLoading: false,
  shareFilter: 'all',
  shareDraft: null,
  shareEditingId: null,
  shareDirectToken: '',
  shareDirectItem: null,
  shareSpecialToken: '',
  shareGatePassword: '',
  shareGateError: '',
  shareGateNeedsPassword: false,
  taskMode: 'edit',
  taskFilter: 'actual',
  dashboardTaskFilter: 'actual',
  postFilter: 'all',
  characterFilter: 'all',
  adviceFilter: 'all',
  userFilter: 'all',
  chainFilter: 'all',
  complimentFilter: 'all',
  postReturnPage: 'home',
  postReturnScroll: 0,
  draftPhotos: [],
  draftFiles: [],
  settingsOpen: false,
  pickerOpen: false,
  pickerQuery: '',
  pickerTargetField: null,
  pickerSelectedId: null,
  pickerNewMode: false,
  posts: [
    { id: 1, title: 'Сайт для студии дизайна', desc: 'Полный редизайн: главная, портфолио, контакты. 6 страниц, адаптив.', photos: 6, visible: true },
    { id: 2, title: 'Мобильное приложение Delivery', desc: 'UX/UI для доставки еды. Онбординг, каталог, корзина, оплата.', photos: 12, visible: true },
    { id: 3, title: 'Лендинг для конференции', desc: 'Одностраничник с регистрацией и расписанием спикеров.', photos: 4, visible: false },
    { id: 4, title: 'Дашборд аналитики', desc: 'Веб-панель с графиками, фильтрами и экспортом данных.', photos: 8, visible: true },
    { id: 5, title: 'Интернет-магазин', desc: 'Каталог, корзина, оформление заказа, личный кабинет.', photos: 10, visible: true },
  ],
  tasks: [
    { id: 1, title: 'Доделать макет главной', desc: 'Финальный макет главной страницы: hero, блок преимуществ, футер.',
      urgent: true, deadline: '2026-10-20', done: false, reason: '',
      photos: ['hero.png', 'block.png'],
      files: [{ name: 'wireframe.pdf', size: '2.4 MB' }],
      comments: [{ author: 'Иван', text: 'Начал с hero-блока, завтра доделаю остальное.', time: '14 окт, 18:20' }] },
    { id: 2, title: 'Написать ТЗ для разработчика', desc: 'Подробное ТЗ по проекту "Delivery": все экраны, анимации, поведение.',
      urgent: false, deadline: '', done: false, reason: '',
      photos: [], files: [], comments: [] },
    { id: 4, title: 'Купить лицензию Figma', desc: 'Продлить на год.',
      urgent: true, deadline: '2026-10-18', done: false, reason: '',
      photos: [], files: [], comments: [] },
    { id: 3, title: 'Созвон с клиентом', desc: 'Обсудить правки по дизайну и сроки.',
      urgent: false, deadline: '2026-10-16', done: true, reason: '',
      photos: [], files: [], comments: [{ author: 'Иван', text: 'Всё ок, договорились о правках до пятницы.', time: '15 окт, 11:00' }] },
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
  users: [
    { id: 1, login: 'admin', status: 'Админ' },
    { id: 2, login: 'ivan_p', status: 'Пользователь' },
    { id: 3, login: 'maria_k', status: 'Пользователь' },
  ],
  profile: { name: 'Иван Иванов', bio: 'Дизайнер и разработчик интерфейсов' },
  siteContent: {},
  siteEditorSection: 'intro',
  sitePreviewDevice: 'desktop',
  siteContentOpen: {},
};

let hoverTimers = {};
let hoverIntervals = {};
let viewerAbortController = null;
let shareDialogItemId = null;
let shareDialogSelected = '';
let shareDialogQr = '';
let shareDialogQrLoading = false;
let shareDialogMessage = '';

/* ============ API / DATA LAYER ============ */
let ready = false;
let lastSynced = null;
let syncTimer = null;
let shareCountdownInterval = null;
let needsSetup = false;
let profilePhotoObjectUrl = '';
let profileCollectionCoverObjectUrl = '';
let profileCollectionCoverRemoved = false;
let profileCropTouched = false;
let profileCropDrag = null;

function dataKey() {
  return JSON.stringify({
    tasks: state.tasks,
    characters: state.characters,
    nationalities: state.nationalities,
    compliments: state.compliments,
    advice: state.advice,
    profile: state.profile,
    siteContent: state.siteContent,
    books: state.books,
    watchedVideos: state.watchedVideos,
    listenedMusic: state.listenedMusic,
    quotes: state.quotes,
    journal: state.journal,
    notes: state.notes,
    posts: state.posts,
  });
}

function queueSync() {
  if (!ready || !state.user) return;
  const key = dataKey();
  if (key === lastSynced) return;
  lastSynced = key;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    fetch('/api/state', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: key,
    }).then(response => {
      if (!response.ok) throw new Error('save failed');
      if (state.page === 'site-editor') { const indicator=document.getElementById('site-save-state'); if(indicator){indicator.textContent='Черновик сохранён';indicator.classList.remove('saving');} }
    }).catch(() => {
      if (lastSynced === key) lastSynced = null;
      if (state.page === 'site-editor') { const indicator=document.getElementById('site-save-state'); if(indicator){indicator.textContent='Не удалось сохранить черновик';indicator.classList.add('saving');} }
    });
  }, 250);
}

async function uploadFiles(fileList, scope = 'private') {
  const out = [];
  const files = Array.from(fileList || []);
  for (const f of files) {
    try {
      const fd = new FormData();
      fd.append('file', f);
      const res = await fetch('/api/upload?scope=' + scope, { method: 'POST', body: fd });
      const d = await res.json();
      if (d.ok) out.push({ name: d.originalName || f.name, size: d.size, url: d.url });
      else out.push({ name: f.name, size: '', url: '' });
    } catch (e) {
      out.push({ name: f.name, size: '', url: '' });
    }
  }
  return out;
}

async function refreshData() {
  let res;
  try {
    res = await fetch('/api/bootstrap');
  } catch (e) {
    return false;
  }
  const data = await res.json();
  const role = data.me ? data.me.role : null;
  state.user = role;
  state.userLogin = data.me ? data.me.login : '';
  state.publicAuthor = data.publicAuthor || (role ? { ...(data.profile || {}), login: state.userLogin } : null);
  needsSetup = data.needsSetup === true;
  state.tasks = Array.isArray(data.tasks) ? data.tasks : [];
  state.characters = Array.isArray(data.characters) ? data.characters : [];
  state.nationalities = Array.isArray(data.nationalities) ? data.nationalities : [];
  state.compliments = Array.isArray(data.compliments) ? data.compliments : [];
  state.advice = Array.isArray(data.advice) ? data.advice : [];
  state.posts = Array.isArray(data.posts) ? data.posts : [];
  state.users = Array.isArray(data.users) ? data.users : [];
  state.profile = (data.profile && typeof data.profile === 'object') ? data.profile : { name: '', bio: '' };
  state.siteContent = normalizeSiteContent(data.siteContent || data.publicAuthor?.siteContent || {});
  state.books = Array.isArray(data.books) ? data.books : [];
  state.watchedVideos = Array.isArray(data.watchedVideos) ? data.watchedVideos : [];
  state.listenedMusic = Array.isArray(data.listenedMusic) ? data.listenedMusic : [];
  state.quotes = Array.isArray(data.quotes) ? data.quotes : [];
  state.journal = Array.isArray(data.journal) ? data.journal : [];
  state.notes = Array.isArray(data.notes) ? data.notes : [];
  return true;
}

async function boot() {
  const ok = await refreshData();
  if (!ok) console.warn('Сервер недоступен — данные не сохраняются');
  state.shareDirectToken = new URLSearchParams(location.search).get('material') || '';
  state.shareSpecialToken = new URLSearchParams(location.search).get('share') || '';
  if (state.shareDirectToken || state.shareSpecialToken) state.shareFilter = 'all';
  state.page = needsSetup ? 'login' : (state.shareDirectToken || state.shareSpecialToken ? 'materials' : (state.user === 'admin' ? 'dashboard' : 'home'));
  render();
  ready = true;
  lastSynced = dataKey();
  if (state.page === 'materials') loadShareItems();
}

function viewRole() { return state.guestMode ? 'guest' : (state.user || 'guest'); }

function getChar(id) { return state.characters.find(c => c.id === id) || null; }
function charFullName(c) {
  if (!c) return '';
  if (c.name && c.surname) return `${c.name} ${c.surname}`;
  if (c.name) return c.name;
  return '';
}
function charLabel(c) {
  if (!c) return 'Неизвестный';
  const full = charFullName(c);
  if (full) return full;
  return c.description || 'Без имени';
}
function charInitials(c) {
  if (!c) return '?';
  if (c.name) {
    const parts = [c.name, c.surname].filter(Boolean);
    return parts.map(p => p.charAt(0).toUpperCase()).slice(0, 2).join('');
  }
  return '•';
}
function isStranger(c) { return c && !c.name; }
function charMentionsCount(id) {
  return (
    state.nationalities.filter(x => x.characterId === id).length +
    state.compliments.filter(x => x.characterId === id).length +
    state.advice.filter(x => x.characterId === id).length
  );
}

function render() {
  queueSync();
  if (state.page !== 'post' && viewerAbortController) {
    viewerAbortController.abort();
    viewerAbortController = null;
  }
  const app = document.getElementById('app');
  const role = viewRole();
  if (state.page === 'login') {
    app.innerHTML = `<div style="flex:1">${viewLogin()}</div>`;
    return;
  }
  app.innerHTML = `
    ${state.page === 'materials' ? '' : renderSidebar(role)}
    <div class="main page-enter">
      ${state.user === 'admin' && !['materials', 'author-profile'].includes(state.page) ? renderGuestViewSwitch() : ''}
      ${renderPage()}
    </div>
  `;
  if (state.page === 'post') initViewer();
  if (state.page === 'home') initPublicLanding();
  syncShareCountdown();
}

function syncShareCountdown() {
  if (state.page !== 'materials') {
    if (shareCountdownInterval) clearInterval(shareCountdownInterval);
    shareCountdownInterval = null;
    return;
  }
  updateShareCountdowns();
  if (!shareCountdownInterval) shareCountdownInterval = setInterval(updateShareCountdowns, 1000);
}

function updateShareCountdowns() {
  const now = Date.now();
  let movedToArchive = false;
  document.querySelectorAll('.share-time-badge[data-expires-at]').forEach(badge => {
    const expiresAt = new Date(badge.dataset.expiresAt).getTime();
    const createdAt = new Date(badge.dataset.createdAt).getTime();
    if (!Number.isFinite(expiresAt)) return;
    const total = Math.max(1, expiresAt - (Number.isFinite(createdAt) ? createdAt : now));
    const remaining = expiresAt - now;
    const left = Math.max(0, Math.min(1, remaining / total));
    const seconds = Math.max(0, Math.floor(remaining / 1000));
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    badge.textContent = remaining <= 0 ? 'Срок истёк' : days ? `${days}д ${hours}ч` : hours ? `${hours}ч ${minutes}м` : `${minutes}м ${secs}с`;
    badge.style.setProperty('--share-life-ratio', left);
    badge.style.setProperty('--share-life-left', `${left * 100}%`);
    badge.classList.toggle('urgent', left <= 0.2 && remaining > 0);
    badge.classList.toggle('expired', remaining <= 0);
    if (remaining <= 0 && !badge.dataset.expiredHandled) {
      badge.dataset.expiredHandled = 'true';
      movedToArchive = true;
    }
    const card = badge.closest('.share-card');
    if (card) {
      card.classList.toggle('expired', remaining <= 0);
      card.style.setProperty('--share-card-opacity', `${remaining <= 0 ? 0.55 : 0.82 + left * 0.18}`);
    }
  });
  if (movedToArchive && state.page === 'materials') render();
}

function renderSidebar(role) {
  if (role === 'guest') return '';
  let items = '';
  if (role === 'admin') {
    items = `
      <div class="nav-item ${state.page==='dashboard'?'active':''}" data-tip="Главная" onclick="go('dashboard')">${IC.dashboard}</div>
      <div class="nav-item ${(state.page==='tasks'||state.page==='task')&&state.taskMode==='edit'?'active':''}" data-tip="Задачи" onclick="go('tasks')">${IC.tasks}</div>
      <div class="nav-item ${state.page==='posts-admin'?'active':''}" data-tip="Публикации" onclick="go('posts-admin')">${IC.posts}</div>
      <div class="nav-divider"></div>
      <div class="nav-item ${state.page==='perception'?'active':''}" data-tip="Перцепция" onclick="go('perception')">${IC.perception}</div>
      <div class="nav-item ${state.page==='characters'?'active':''}" data-tip="Персонажи" onclick="go('characters')">${IC.characters}</div>
      <div class="nav-divider"></div>
      <div class="nav-item ${state.page==='users'?'active':''}" data-tip="Пользователи" onclick="go('users')">${IC.users}</div>
      <div class="nav-item ${state.page==='profile'?'active':''}" data-tip="Профиль" onclick="go('profile')">${IC.profile}</div>
      <div class="nav-item ${state.page==='materials'?'active':''}" data-tip="Обмен материалами" onclick="go('materials')">${IC.chain}</div>
      <div style="flex:1"></div>
      <div class="nav-item" data-tip="Выйти" onclick="logout()">${IC.logout}</div>
    `;
  } else if (role === 'user') {
    items = `
      <div class="nav-item ${state.page==='home'?'active':''}" data-tip="Главная" onclick="go('home')">${IC.home}</div>
      <div class="nav-item ${state.page==='perception'?'active':''}" data-tip="Перцепция" onclick="go('perception')">${IC.perception}</div>
      <div class="nav-item ${state.page==='characters'?'active':''}" data-tip="Персонажи" onclick="go('characters')">${IC.characters}</div>
      <div class="nav-item ${state.page==='profile'?'active':''}" data-tip="Профиль" onclick="go('profile')">${IC.profile}</div>
      <div class="nav-item ${state.page==='materials'?'active':''}" data-tip="Обмен материалами" onclick="go('materials')">${IC.chain}</div>
      <div style="flex:1"></div>
      <div class="nav-item" data-tip="Выйти" onclick="logout()">${IC.logout}</div>
    `;
  }
  return `
    <aside class="sidebar">
      <div class="sidebar-logo" data-tip="Домой" onclick="go('${role==='admin'&&!state.guestMode?'dashboard':'home'}')">P</div>
      <div class="nav">${items}</div>
    </aside>
  `;
}

function renderGuestViewSwitch() {
  return `<div class="guest-view-switch-row"><button class="guest-view-switch ${state.guestMode ? 'active' : ''}" type="button" aria-pressed="${state.guestMode}" onclick="toggleGuestPreview()"><span class="guest-view-switch-icon">${IC.eye}</span><span>${state.guestMode ? 'Просмотр как гость включён' : 'Как видят гости'}</span><span class="guest-view-switch-state">${state.guestMode ? 'Вкл.' : ''}</span></button></div>`;
}

function renderPage() {
  const views = {
    home: viewHome, projects: viewProjects, post: viewPost, login: viewLogin,
    dashboard: viewDashboard, tasks: viewTasks, task: viewTask,
    'posts-admin': viewPostsAdmin,
    perception: viewPerception, characters: viewCharacters,
    users: viewUsers, profile: viewProfile, 'author-profile': viewAuthorProfile, materials: viewShareMaterials,
    'site-editor': viewSiteEditor,
  };
  return (views[state.page] || viewHome)();
}

function go(page) {
  if (page === 'site-editor' && state.user !== 'admin') return;
  stopAllPreviews(); state.page = page; render(); window.scrollTo(0, 0);
  if (page === 'materials') loadShareItems();
}
function getPublicAuthor(source) {
  const author = source && typeof source === 'object' ? source : state.publicAuthor || {};
  const collectionTypes = ['books', 'watchedVideos', 'listenedMusic', 'quotes', 'journal', 'notes'];
  return {
    login: String(author.login || state.userLogin || 'admin'),
    name: String(author.name || (state.publicAuthor && state.publicAuthor.name) || 'Автор'),
    bio: String(author.bio || ''),
    photo: String(author.photo || ''),
    photoPosition: author.photoPosition || (state.publicAuthor && state.publicAuthor.photoPosition) || { x: 50, y: 50, zoom: 100 },
    characters: author.characters || state.publicAuthor?.characters || [],
    ...Object.fromEntries(collectionTypes.map(type => [type, Array.isArray(author[type]) ? author[type] : (state.publicAuthor?.[type] || [])])),
  };
}
function openAuthorProfile(source) {
  state.authorReturnPage = state.page;
  state.authorProfile = getPublicAuthor(source);
  state.page = 'author-profile';
  render(); window.scrollTo(0, 0);
}
function openAuthorProfileFromElement(button) {
  if (!button) return;
  openAuthorProfile({
    login: button.dataset.authorLogin,
    name: button.dataset.authorName,
    bio: button.dataset.authorBio,
    photo: button.dataset.authorPhoto,
    photoPosition: {
      x: Number(button.dataset.photoX) || 50,
      y: Number(button.dataset.photoY) || 50,
      zoom: Number(button.dataset.photoZoom) || 100,
    },
  });
}
function closeAuthorProfile() {
  const page = state.authorReturnPage || 'home';
  state.authorProfile = null;
  state.page = page;
  render(); window.scrollTo(0, 0);
}
async function logout() {
  try { await fetch('/api/logout', { method: 'POST' }); } catch (e) {}
  state.user = null;
  state.guestMode = false;
  state.page = 'home';
  await refreshData();
  render();
}
function enterGuestMode() { state.guestMode = true; state.page = 'home'; render(); window.scrollTo(0,0); }
function exitGuestMode() { state.guestMode = false; state.page = 'dashboard'; render(); window.scrollTo(0,0); }
function toggleGuestPreview() { if (state.guestMode) exitGuestMode(); else enterGuestMode(); }
function switchPerceptionTab(tab) { state.perceptionTab = tab; render(); }

/* ============ CARD ============ */
function cardHTML(p, idx = 0) {
  const photos = postPhotoList(p);
  const n = photos.length;
  const slides = n === 0
    ? `<div class="card-slide active"><span class="card-slide-label">${escapeHtml(p.title)}</span></div>`
    : photos.map((ph, i) => `<div class="card-slide ${i===0?'active':''}">${ph.url ? `<img ${i===0 ? `src="${escapeHtml(ph.url)}"` : `data-src="${escapeHtml(ph.url)}"`} alt="${escapeHtml(p.title)} — фото ${i+1}" loading="lazy" decoding="async">` : `<span class="card-slide-label">Фото ${String(i+1).padStart(2,'0')}</span>`}</div>`).join('');
  const bars = Array.from({length: Math.max(n, 1)}).map((_, i) =>
    `<span ${i===0?'class="active"':''}><i></i></span>`
  ).join('');
  return `
    <div class="card" role="link" tabindex="0" aria-label="Открыть проект: ${escapeHtml(p.title)}" onkeydown="if((event.key==='Enter'||event.key===' ')&&!event.target.closest('button,a')){event.preventDefault();openPost(${p.id})}" style="animation-delay:${Math.min(idx, 8) * 24}ms" onmouseenter="startPreview(${p.id})" onmouseleave="stopPreview(${p.id})" onclick="if(!event.target.closest('button,a'))openPost(${p.id})" data-post="${p.id}" data-project-id="${escapeHtml(p.id)}">
      <div class="card-preview">
        <div class="card-progress">${bars}</div>
        ${slides}
        ${n > 0 ? `<div class="card-badge">${n} фото</div>` : ''}
      </div>
      <div class="card-body">
        ${renderAuthorLink(p.author)}
        <div class="card-title">${escapeHtml(p.title)}</div>
        <div class="card-desc">${escapeHtml(p.desc)}</div>
      </div>
    </div>
  `;
}
function startPreview(postId) {
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  stopPreview(postId);
  const card = document.querySelector(`.card[data-post="${postId}"]`);
  if (!card) return;
  const slides = card.querySelectorAll('.card-slide');
  const bars = card.querySelectorAll('.card-progress span');
  const total = slides.length;
  if (total < 2) return;
  let idx = 0;
  loadCardSlide(slides[idx]);
  hoverTimers[postId] = setTimeout(() => {
    hoverIntervals[postId] = setInterval(() => {
      idx = (idx + 1) % total;
      loadCardSlide(slides[idx]);
      slides.forEach((s, i) => s.classList.toggle('active', i === idx));
      bars.forEach((b, i) => {
        b.classList.remove('active', 'done');
        if (i < idx) b.classList.add('done');
        else if (i === idx) b.classList.add('active');
      });
    }, 1200);
  }, 350);
}
function loadCardSlide(slide) {
  const img = slide && slide.querySelector('img[data-src]');
  if (img) { img.src = img.dataset.src; img.removeAttribute('data-src'); }
}
function stopPreview(postId) {
  if (hoverTimers[postId]) { clearTimeout(hoverTimers[postId]); delete hoverTimers[postId]; }
  if (hoverIntervals[postId]) { clearInterval(hoverIntervals[postId]); delete hoverIntervals[postId]; }
  const card = document.querySelector(`.card[data-post="${postId}"]`);
  if (!card) return;
  const slides = card.querySelectorAll('.card-slide');
  const bars = card.querySelectorAll('.card-progress span');
  slides.forEach((s, i) => s.classList.toggle('active', i === 0));
  bars.forEach((b, i) => { b.classList.remove('active', 'done'); if (i === 0) b.classList.add('active'); });
}
function stopAllPreviews() { Object.keys(hoverTimers).forEach(stopPreview); Object.keys(hoverIntervals).forEach(stopPreview); }

/* ============ HOME ============ */
function orderedProjects(projects) {
  return projects.map((project, index) => ({ project, index, order: project.order !== '' && project.order != null && Number.isFinite(Number(project.order)) ? Number(project.order) : index + 1 }))
    .sort((a, b) => a.order - b.order || a.index - b.index).map(entry => entry.project);
}
function projectCover(project) {
  const photos = postPhotoList(project);
  const coverUrl = typeof project.cover === 'string' ? project.cover : project.cover && project.cover.url;
  return coverUrl ? { url: coverUrl, alt: project.title || 'Обложка проекта' } : photos.find(photo => photo && photo.url) || null;
}
function projectGalleryPhotos(project) {
  const photos = postPhotoList(project);
  const cover = projectCover(project);
  return cover && !photos.some(photo => photo && photo.url === cover.url) ? [cover, ...photos] : photos;
}
const SITE_CONTENT_SECTIONS = {
  intro: { title: 'Главная сцена', collection: false },
  phrases: { title: 'Обо мне в нескольких словах', collection: true, singular: 'фразу' },
  story: { title: 'Моя история', collection: true, singular: 'событие' },
  ideas: { title: 'Мир моих идей', collection: true, singular: 'идею' },
  current: { title: 'Чем я сейчас живу', collection: true, singular: 'занятие' },
  principles: { title: 'Мои принципы и взгляды', collection: true, singular: 'принцип' },
  contacts: { title: 'Контакты', collection: false },
  projects: { title: 'Избранные проекты', collection: false },
};
function normalizeSiteContent(value = {}) {
  const itemList = key => Array.isArray(value[key]) ? value[key].filter(item => item && typeof item === 'object').map((item,index) => ({
    ...item, id: String(item.id || `${key}-${index + 1}`), status: ['draft','published','hidden'].includes(item.status) ? item.status : 'draft',
  })) : [];
  const intro = value.intro && typeof value.intro === 'object' ? value.intro : {};
  const contacts = value.contacts && typeof value.contacts === 'object' ? value.contacts : {};
  return {
    intro: { kicker: String(intro.kicker || ''), lead: String(intro.lead || ''), keywords: Array.isArray(intro.keywords) ? intro.keywords.map(String).filter(Boolean) : [] },
    introPublished: value.introPublished && typeof value.introPublished === 'object' ? value.introPublished : null,
    phrases: itemList('phrases'), story: itemList('story'), ideas: itemList('ideas'), current: itemList('current'), principles: itemList('principles'),
    contacts: { heading: String(contacts.heading || ''), text: String(contacts.text || ''), email: String(contacts.email || ''), links: Array.isArray(contacts.links) ? contacts.links.filter(link => link && typeof link === 'object').map(link => ({ label: String(link.label || ''), url: String(link.url || '') })) : [] },
    contactsPublished: value.contactsPublished && typeof value.contactsPublished === 'object' ? value.contactsPublished : null,
    featuredProjectIds: Array.isArray(value.featuredProjectIds) ? value.featuredProjectIds.map(String) : [],
    featuredProjectIdsPublished: Array.isArray(value.featuredProjectIdsPublished) ? value.featuredProjectIdsPublished.map(String) : null,
    versions: Array.isArray(value.versions) ? value.versions.slice(-20) : [],
  };
}
function publicSiteItems(key, showDrafts = false) {
  const items = state.siteContent?.[key] || [];
  return orderedProjects(items).filter(item => showDrafts || item.status === 'published');
}
function siteSafeImage(value) {
  const url = String(value || '').trim();
  if (/^\/uploads\/[\w./%-]+$/i.test(url)) return url;
  return safeExternalUrl(url);
}
function siteNavItems(content, projects, showDrafts = false) {
  const sections = [['hero','Главная'],['projects','Проекты'],['phrases','Обо мне'],['story','История'],['ideas','Идеи'],['current','Сейчас'],['principles','Принципы'],['contacts','Контакты']];
  return sections.filter(([key]) => key === 'hero' || key === 'projects' && projects.length || key === 'phrases' && publicSiteItems('phrases',showDrafts).length || key === 'story' && publicSiteItems('story',showDrafts).length || key === 'ideas' && publicSiteItems('ideas',showDrafts).length || key === 'current' && publicSiteItems('current',showDrafts).length || key === 'principles' && publicSiteItems('principles',showDrafts).length || key === 'contacts' && (content.contacts.heading || content.contacts.text || content.contacts.email || content.contacts.links.length)).map(([key,label]) => `<a href="#${key}" onclick="scrollPortfolioTo('${key}',event)">${label}</a>`).join('');
}
function renderPortfolioScene(key, title, items, showDrafts = false) {
  const selected = state.siteContentOpen[key];
  const selectedItem = items.find(item => item.id === selected);
  const nodes = items.map((item,index) => `<button class="scene-node ${selected === item.id ? 'selected' : ''}" type="button" style="--node-angle:${index * 360 / Math.max(items.length,1)}deg;--node-depth:${Math.min(188,126 + (index % 3) * 19)}px" onclick="selectPortfolioNode('${key}','${escapeHtml(item.id)}')" aria-pressed="${selected === item.id}" aria-label="Открыть: ${escapeHtml(item.title || title)}"><span class="scene-node-object">${siteSafeImage(item.image) ? `<img src="${escapeHtml(siteSafeImage(item.image))}" alt="" loading="lazy">` : `<span class="scene-shape shape-${index % 4}" aria-hidden="true"></span>`}</span><span>${escapeHtml(item.title || title)}</span></button>`).join('');
  return `<section class="portfolio-section portfolio-scene-section reveal-section" id="${key}"><div class="portfolio-section-heading"><span class="portfolio-kicker">${String(items.length).padStart(2,'0')} / ${escapeHtml(key === 'ideas' ? 'ЗАМЫСЛЫ' : key === 'current' ? 'СЕЙЧАС' : 'ЦЕННОСТИ')}</span><h2>${escapeHtml(title)}</h2></div><div class="portfolio-scene-wrap"><div class="portfolio-scene" data-portfolio-scene="${key}" role="group" aria-label="Интерактивная сцена: ${escapeHtml(title)}" onpointerdown="beginPortfolioOrbit(event)" onpointermove="movePortfolioOrbit(event)" onpointerup="endPortfolioOrbit(event)" onpointercancel="endPortfolioOrbit(event)" onwheel="zoomPortfolioOrbit(event)"><div class="scene-orbit-field"><div class="scene-central-object" aria-hidden="true"><i></i><b></b><span></span></div><div class="scene-orbit-ring ring-one"></div><div class="scene-orbit-ring ring-two"></div>${nodes}</div></div><div class="scene-controls" aria-label="Управление сценой"><button type="button" onclick="adjustPortfolioZoom('${key}',-0.12)" aria-label="Уменьшить масштаб">−</button><button type="button" onclick="resetPortfolioOrbit('${key}')" aria-label="Сбросить обзор">Сбросить обзор</button><button type="button" onclick="adjustPortfolioZoom('${key}',0.12)" aria-label="Увеличить масштаб">＋</button><span>Перетаскивайте сцену мышью или пальцем</span></div>${selectedItem ? `<article class="scene-detail reveal-section" tabindex="-1"><button class="scene-detail-close" type="button" onclick="selectPortfolioNode('${key}','')" aria-label="Закрыть подробности">×</button>${siteSafeImage(selectedItem.image) ? `<img class="scene-detail-image" src="${escapeHtml(siteSafeImage(selectedItem.image))}" alt="${escapeHtml(selectedItem.title || '')}">` : ''}<div><span class="portfolio-kicker">${escapeHtml(selectedItem.category || title)}</span><h3>${escapeHtml(selectedItem.title || '')}</h3>${selectedItem.summary ? `<p class="scene-detail-summary">${escapeHtml(selectedItem.summary)}</p>` : ''}${selectedItem.body ? `<div class="scene-detail-body">${escapeHtml(selectedItem.body).replace(/\n/g,'<br>')}</div>` : ''}${selectedItem.status && showDrafts ? `<small class="editor-status-label">${selectedItem.status === 'published' ? 'Опубликовано' : selectedItem.status === 'hidden' ? 'Скрыто' : 'Черновик'}</small>` : ''}</div></article>` : ''}</div></section>`;
}
function renderPortfolioSections(showDrafts = false, preview = false) {
  const savedContent = normalizeSiteContent(state.siteContent);
  const content = showDrafts ? savedContent : {
    ...savedContent,
    intro: { kicker: String(savedContent.introPublished?.kicker||''), lead: String(savedContent.introPublished?.lead||''), keywords: Array.isArray(savedContent.introPublished?.keywords)?savedContent.introPublished.keywords:[] },
    contacts: savedContent.contactsPublished ? { heading:String(savedContent.contactsPublished.heading||''),text:String(savedContent.contactsPublished.text||''),email:String(savedContent.contactsPublished.email||''),links:Array.isArray(savedContent.contactsPublished.links)?savedContent.contactsPublished.links:[] } : { heading:'',text:'',email:'',links:[] },
    featuredProjectIds: savedContent.featuredProjectIdsPublished || [],
  };
  const projects = orderedProjects(state.posts.filter(project => project.visible));
  const author = getPublicAuthor();
  const featuredIds = content.featuredProjectIds.length ? content.featuredProjectIds : projects.slice(0,4).map(project => String(project.id));
  const featured = featuredIds.map(id => projects.find(project => String(project.id) === id)).filter(Boolean).slice(0,5);
  const materialsButton = viewRole() === 'guest' && !preview ? `<button class="portfolio-materials-link" type="button" onclick="go('materials')">${IC.chain}<span>Обмен материалами</span></button>` : '';
  const editorButton = state.user === 'admin' && !preview ? `<button class="portfolio-editor-link" type="button" onclick="go('site-editor')">Редактор сайта</button>` : '';
  const heroImage = siteSafeImage(author.photo);
  const firstVisitHint = !preview && canShowPortfolioHint() ? `<button class="portfolio-scroll-hint" id="portfolio-scroll-hint" type="button" onclick="scrollPortfolioTo('projects')"><span>Прокрутите, чтобы исследовать</span><i aria-hidden="true">↓</i></button>` : '';
  const projectsSection = projects.length ? `<section class="portfolio-section portfolio-projects-section reveal-section" id="projects"><div class="portfolio-section-heading"><span class="portfolio-kicker">ИЗБРАННЫЕ РАБОТЫ</span><div class="portfolio-project-title-row"><h2>Проекты</h2><button type="button" class="portfolio-all-projects" onclick="go('projects')">Все проекты <span aria-hidden="true">↗</span></button></div><p>Работы из портфолио — открыть проект и фотографии можно по карточке.</p></div>${featured.length ? `<div class="portfolio-featured-grid">${featured.map((project,index)=>`<div class="portfolio-featured-card ${index===0?'featured-main':''}">${cardHTML(project,index)}</div>`).join('')}</div>` : ''}</section>` : '';
  const phrases = publicSiteItems('phrases',showDrafts);
  const phraseSection = phrases.length ? `<section class="portfolio-section portfolio-phrases-section reveal-section" id="phrases"><span class="portfolio-kicker">ОБО МНЕ</span><h2>В нескольких словах</h2><div class="portfolio-phrases">${phrases.map((item,index)=>`<p class="portfolio-phrase" style="--phrase-index:${index}">${escapeHtml(item.title || item.text || '')}</p>`).join('')}</div></section>` : '';
  const events = publicSiteItems('story',showDrafts).slice().sort((a,b)=>String(a.date||'').localeCompare(String(b.date||'')));
  const storySection = events.length ? `<section class="portfolio-section portfolio-story-section reveal-section" id="story"><div class="portfolio-section-heading"><span class="portfolio-kicker">ПУТЬ</span><h2>Моя история</h2><p>События расположены по датам; нажми, чтобы открыть подробный рассказ.</p></div><div class="portfolio-timeline">${events.map((item,index)=>{const open=state.siteContentOpen.story===item.id;const image=siteSafeImage(item.image);return `<article class="timeline-event ${index%2?'timeline-right':'timeline-left'} ${open?'is-open':''} reveal-section"><div class="timeline-marker" aria-hidden="true"></div><div class="timeline-card">${image?`<button class="timeline-image-button" type="button" onclick="togglePortfolioStory('${escapeHtml(item.id)}')" aria-label="Открыть событие: ${escapeHtml(item.title||'')}"><img src="${escapeHtml(image)}" alt="${escapeHtml(item.title||'Фотография события')}" loading="lazy"></button>`:''}<span class="portfolio-kicker">${escapeHtml(formatPortfolioDate(item.date))}</span><h3>${escapeHtml(item.title||'')}</h3>${item.summary?`<p>${escapeHtml(item.summary)}</p>`:''}<button class="timeline-more" type="button" aria-expanded="${open}" onclick="togglePortfolioStory('${escapeHtml(item.id)}')">${open?'Свернуть рассказ':'Читать историю'} <span aria-hidden="true">${open?'−':'＋'}</span></button>${open?`<div class="timeline-full-story"><div>${escapeHtml(item.body||'').replace(/\n/g,'<br>')}</div>${Array.isArray(item.photos)&&item.photos.length?`<div class="timeline-photo-strip">${item.photos.map((photo,i)=>{const url=siteSafeImage(photo.url||photo);return url?`<img src="${escapeHtml(url)}" alt="${escapeHtml(photo.alt||`${item.title||'Событие'} — фото ${i+1}`)}" loading="lazy">`:''}).join('')}</div>`:''}</div>`:''}</div></article>`}).join('')}</div></section>` : '';
  const ideas = publicSiteItems('ideas',showDrafts);
  const current = publicSiteItems('current',showDrafts);
  const principles = publicSiteItems('principles',showDrafts);
  const ideaSection = ideas.length ? renderPortfolioScene('ideas','Мир моих идей',ideas,showDrafts) : '';
  const currentSection = current.length ? renderPortfolioScene('current','Чем я сейчас живу',current,showDrafts) : '';
  const principleSection = principles.length ? renderPortfolioScene('principles','Мои принципы и взгляды',principles,showDrafts) : '';
  const contacts = content.contacts;
  const links = contacts.links.map(link=>({ label:link.label.trim(), url:safeExternalUrl(link.url) })).filter(link=>link.url);
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contacts.email) ? contacts.email : '';
  const contactSection = contacts.heading||contacts.text||email||links.length ? `<section class="portfolio-section portfolio-contact-section reveal-section" id="contacts"><div class="portfolio-contact-copy"><span class="portfolio-kicker">НА СВЯЗИ</span><h2>${escapeHtml(contacts.heading||'Контакты')}</h2>${contacts.text?`<p>${escapeHtml(contacts.text)}</p>`:''}${email?`<a class="portfolio-email" href="mailto:${escapeHtml(email)}">${escapeHtml(email)} <span aria-hidden="true">↗</span></a>`:''}${links.length?`<div class="portfolio-contact-links">${links.map(link=>`<a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label||shareLinkLabel(link.url))} ↗</a>`).join('')}</div>`:''}</div>${heroImage?`<div class="portfolio-contact-portrait"><img src="${escapeHtml(heroImage)}" alt="${escapeHtml(author.name||author.login)}" loading="lazy" style="${profilePhotoImageStyle(author)}"></div>`:''}</section>` : '';
  return `<div class="public-portfolio ${preview?'portfolio-preview':''}" ${preview?'aria-label="Предпросмотр публичной страницы"':''}><nav class="portfolio-nav" aria-label="Навигация портфолио"><a class="portfolio-nav-mark" href="#hero" onclick="scrollPortfolioTo('hero',event)" aria-label="В начало">${escapeHtml((author.name||author.login||'P').trim().charAt(0).toUpperCase())}</a><div class="portfolio-nav-links">${siteNavItems(content,projects,showDrafts)}</div><div class="portfolio-nav-actions">${materialsButton}${editorButton}</div></nav><main class="portfolio-main"><section class="portfolio-hero" id="hero"><div class="portfolio-hero-copy"><span class="portfolio-kicker">${escapeHtml(content.intro.kicker||'ПОРТФОЛИО')}</span><h1>${escapeHtml(author.name||author.login||'Портфолио')}</h1>${content.intro.lead||author.bio?`<p class="portfolio-hero-lead">${escapeHtml(content.intro.lead||author.bio)}</p>`:''}${content.intro.keywords.length?`<ul class="portfolio-keywords">${content.intro.keywords.map(word=>`<li>${escapeHtml(word)}</li>`).join('')}</ul>`:''}${firstVisitHint}</div>${heroImage?`<figure class="portfolio-hero-portrait" data-portfolio-parallax><img src="${escapeHtml(heroImage)}" alt="Портрет ${escapeHtml(author.name||author.login)}" style="${profilePhotoImageStyle(author)}"></figure>`:''}</section>${projectsSection}${phraseSection}${storySection}${ideaSection}${currentSection}${principleSection}${contactSection}<footer class="portfolio-footer"><span>${escapeHtml(author.name||author.login||'')}</span><button type="button" onclick="scrollPortfolioTo('hero')">В начало ↑</button></footer></main></div>`;
}
function viewHome() { return renderPortfolioSections(false, false); }
function viewProjects() {
  const projects = orderedProjects(state.posts.filter(project => project.visible));
  const author=getPublicAuthor();
  const materialsButton=viewRole()==='guest'?`<button class="portfolio-materials-link" type="button" onclick="go('materials')">${IC.chain}<span>Обмен материалами</span></button>`:'';
  const editorButton=state.user==='admin'?`<button class="portfolio-editor-link" type="button" onclick="go('site-editor')">Редактор сайта</button>`:'';
  return `<div class="public-portfolio portfolio-all-projects-page"><nav class="portfolio-nav" aria-label="Навигация портфолио"><button class="portfolio-nav-mark" type="button" onclick="go('home')" aria-label="На главную">${escapeHtml((author.name||author.login||'P').trim().charAt(0).toUpperCase())}</button><div class="portfolio-nav-links"><a href="#all-projects" aria-current="page">Проекты</a></div><div class="portfolio-nav-actions">${materialsButton}${editorButton}</div></nav><main class="portfolio-main portfolio-gallery-page"><header class="portfolio-gallery-heading"><button class="breadcrumb" type="button" onclick="go('home')">← Публичная страница</button><span class="portfolio-kicker">ПОРТФОЛИО · ${projects.length} ${projects.length===1?'ПРОЕКТ':projects.length<5?'ПРОЕКТА':'ПРОЕКТОВ'}</span><h1 id="all-projects">Все проекты</h1></header>${projects.length?`<div class="feed">${projects.map((project,index)=>cardHTML(project,index)).join('')}</div>`:'<div class="empty">Пока нет опубликованных проектов.</div>'}</main></div>`;
}
function canShowPortfolioHint() {
  try { if (localStorage.getItem('portfolio-hint-seen')) return false; localStorage.setItem('portfolio-hint-seen','1'); return true; } catch { return false; }
}
let portfolioRevealObserver = null;
let portfolioScrollHandler = null;
let portfolioScrollFrame = 0;
function initPublicLanding() {
  if(portfolioRevealObserver)portfolioRevealObserver.disconnect();
  if(portfolioScrollHandler)window.removeEventListener('scroll',portfolioScrollHandler);
  const hint = document.getElementById('portfolio-scroll-hint');
  const reveal = document.querySelectorAll('.reveal-section');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    portfolioRevealObserver = new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');portfolioRevealObserver.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
    reveal.forEach(element=>portfolioRevealObserver.observe(element));
  } else reveal.forEach(element=>element.classList.add('is-visible'));
  const hero = document.querySelector('.portfolio-hero');
  if (hero && matchMedia('(hover:hover) and (pointer:fine)').matches) hero.addEventListener('pointermove',event=>{const rect=hero.getBoundingClientRect();const x=((event.clientX-rect.left)/rect.width-.5)*10;const y=((event.clientY-rect.top)/rect.height-.5)*8;hero.style.setProperty('--pointer-x',`${x}px`);hero.style.setProperty('--pointer-y',`${y}px`);hero.style.setProperty('--hero-copy-x',`${-x*.5}px`);hero.style.setProperty('--hero-copy-pointer-y',`${-y*.5}px`)});
  portfolioScrollHandler=()=>{if(portfolioScrollFrame)return;portfolioScrollFrame=requestAnimationFrame(()=>{portfolioScrollFrame=0;if(hint&&window.scrollY>28)hint.classList.add('is-hidden');if(hero){const rect=hero.getBoundingClientRect();const progress=Math.max(0,Math.min(1,-rect.top/Math.max(1,rect.height)));hero.style.setProperty('--hero-scroll-y',`${progress* -38}px`);hero.style.setProperty('--hero-copy-scroll-y',`${progress* 22}px`);hero.style.setProperty('--hero-opacity',String(1-progress*.24));}})};
  window.addEventListener('scroll',portfolioScrollHandler,{passive:true});
}
function scrollPortfolioTo(id,event) { if(event) event.preventDefault(); document.getElementById(id)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'}); }
function formatPortfolioDate(value) { if(!value)return ''; const date=new Date(`${value}T00:00:00`); return Number.isNaN(date.getTime())?String(value):new Intl.DateTimeFormat('ru-RU',{day:'numeric',month:'long',year:'numeric'}).format(date); }
function togglePortfolioStory(id) { state.siteContentOpen.story=state.siteContentOpen.story===id?'':id; const y=window.scrollY; render(); window.scrollTo({top:y,behavior:'auto'}); }
function selectPortfolioNode(key,id) { state.siteContentOpen[key]=state.siteContentOpen[key]===id?'':id; const y=window.scrollY; render(); window.scrollTo({top:y,behavior:'auto'}); document.querySelector(`[data-portfolio-scene="${key}"] .scene-detail`)?.focus({preventScroll:true}); }
let portfolioOrbitDrag = null;
function beginPortfolioOrbit(event) { if(event.target.closest('button')) return; portfolioOrbitDrag={scene:event.currentTarget,x:event.clientX,y:event.clientY,rotate:Number(event.currentTarget.dataset.rotate||0),moved:false}; event.currentTarget.setPointerCapture?.(event.pointerId); }
function movePortfolioOrbit(event) { if(!portfolioOrbitDrag||portfolioOrbitDrag.scene!==event.currentTarget)return; const drag=portfolioOrbitDrag; const dx=event.clientX-drag.x; const dy=event.clientY-drag.y; if(Math.abs(dx)+Math.abs(dy)>4)drag.moved=true; drag.scene.dataset.rotate=String(drag.rotate+dx*.45); drag.scene.style.setProperty('--orbit-rotation',`${drag.rotate+dx*.45}deg`); drag.scene.style.setProperty('--orbit-tilt',`${Math.max(-12,Math.min(12,dy*.06))}deg`); }
function endPortfolioOrbit(event) { if(!portfolioOrbitDrag||portfolioOrbitDrag.scene!==event.currentTarget)return; const scene=event.currentTarget;if(portfolioOrbitDrag.moved){scene.dataset.dragged='true';event.preventDefault();setTimeout(()=>{scene.dataset.dragged='false'},0);} portfolioOrbitDrag=null; }
function zoomPortfolioOrbit(event) { if(!event.target.closest('button')){event.preventDefault();adjustPortfolioZoom(event.currentTarget.dataset.portfolioScene,event.deltaY>0?-.08:.08);} }
function adjustPortfolioZoom(key,delta) { const scene=document.querySelector(`[data-portfolio-scene="${key}"]`); if(!scene)return; let scale=Number(scene.dataset.zoom||1); scale=Math.max(.78,Math.min(1.28,scale+delta)); scene.dataset.zoom=String(scale); scene.style.setProperty('--orbit-zoom',String(scale)); }
function resetPortfolioOrbit(key) { const scene=document.querySelector(`[data-portfolio-scene="${key}"]`); if(!scene)return; scene.dataset.rotate='0';scene.dataset.zoom='1';scene.style.setProperty('--orbit-rotation','0deg');scene.style.setProperty('--orbit-tilt','0deg');scene.style.setProperty('--orbit-zoom','1'); }

/* ============ SHARE MATERIALS ============ */
async function loadShareItems() {
  state.shareItemsLoading = true;
  render();
  try {
    const res = await fetch('/api/share-items');
    const data = await res.json();
    if (data.ok) state.shareItems = Array.isArray(data.items) ? data.items : [];
    if (state.shareSpecialToken && !(state.user === 'admin' && !state.guestMode)) {
      const specialRes = await fetch(`/api/share-links/${encodeURIComponent(state.shareSpecialToken)}/open`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: state.shareGatePassword }) });
      const specialData = await specialRes.json();
      state.shareDirectItem = specialData.ok ? specialData.item : null;
      state.shareGateNeedsPassword = Boolean(specialData.passwordRequired);
      state.shareGateError = specialData.ok ? '' : (specialData.error || 'Не удалось открыть ссылку');
    } else if (state.shareDirectToken && !(state.user === 'admin' && !state.guestMode)) {
      const directRes = await fetch(`/api/share-items/by-token/${encodeURIComponent(state.shareDirectToken)}`);
      const directData = await directRes.json();
      state.shareDirectItem = directData.ok ? directData.item : null;
    }
  } catch (e) {
    if (!state.shareItems.length) state.shareItems = [];
  }
  state.shareItemsLoading = false;
  if (state.page === 'materials') render();
}
function viewShareMaterials() {
  const isAdmin = state.user === 'admin' && !state.guestMode;
  const isGuestView = !isAdmin;
  let items = (state.shareDirectToken || state.shareSpecialToken) && isGuestView ? (state.shareDirectItem ? [state.shareDirectItem] : []) : (state.shareItems || []);
  if (isGuestView) items = items.filter(item => !isExpiredShareItem(item));
  if (isGuestView && !state.shareDirectToken && !state.shareSpecialToken) items = items.filter(item => item.access !== 'link');
  const archivedItems = isAdmin ? items.filter(isExpiredShareItem) : [];
  const activeItems = isAdmin ? items.filter(item => !isExpiredShareItem(item)) : items;
  const matchesShareFilter = item => state.shareFilter === 'all'
    || (state.shareFilter === 'text' && Boolean(item.text))
    || (state.shareFilter === 'files' && item.files && item.files.length)
    || (state.shareFilter === 'links' && item.links && item.links.length);
  const filtered = activeItems.filter(matchesShareFilter);
  const archivedFiltered = archivedItems.filter(matchesShareFilter);
  const list = state.shareItemsLoading ? '<div class="empty-hint">Загружаем публикации…</div>'
    : filtered.length ? `<div class="share-list">${filtered.map(renderShareCard).join('')}</div>`
    : `<div class="empty share-empty">${items.length ? 'В этой категории пока нет публикаций.' : 'Пока нет опубликованных материалов.'}</div>`;
  const draft = state.shareDraft;
  const filterBar = `<div class="share-filter-row">${[['all','Все'],['text','Текст'],['files','Файлы'],['links','Ссылки']].map(([key,label]) => `<button type="button" class="share-filter ${state.shareFilter===key?'active':''}" onclick="setShareFilter('${key}')">${label}</button>`).join('')}</div>`;
  const editor = isAdmin && draft ? renderShareEditor(draft) : '';
  const composerAction = isAdmin && !draft ? '<button class="btn btn-primary" type="button" onclick="openShareComposer()">+ Опубликовать</button>' : '';
  const archive = isAdmin && archivedItems.length ? `<details class="share-archive"><summary><span>Архив</span><span class="share-archive-count">${archivedItems.length}</span></summary>${archivedFiltered.length ? `<div class="share-list">${archivedFiltered.map(renderShareCard).join('')}</div>` : '<div class="share-archive-empty">В этой категории архивных публикаций нет.</div>'}</details>` : '';
  return `<div class="share-page">
    <div class="share-page-head"><button class="share-page-back" type="button" onclick="leaveSharePage()" aria-label="Назад">←</button><div class="share-page-mark">${IC.posts}</div><div class="share-page-title"><h1>Обмен материалами</h1><p>Файлы, ссылки и важная информация</p></div>${composerAction}</div>
    ${editor}
    ${(state.shareDirectToken || state.shareSpecialToken) && isGuestView ? '<button class="share-back-link" type="button" onclick="exitDirectShare()">← Все публикации</button>' : filterBar}
    ${state.shareSpecialToken && isGuestView && !state.shareDirectItem ? renderSpecialShareGate() : `<section class="share-publications"><div class="share-section-heading"><h2>${(state.shareDirectToken || state.shareSpecialToken) && isGuestView ? 'Публикация' : 'Публикации'}</h2><span>${filtered.length}</span></div>${list}</section>`}
    ${archive}
  </div>`;
}
function isExpiredShareItem(item) { return Boolean(item.expiresAt && new Date(item.expiresAt).getTime() <= Date.now()); }
function setShareFilter(filter) { state.shareFilter = filter; render(); }
function renderSpecialShareGate() {
  return `<section class="share-link-gate"><div class="share-link-gate-icon">⌑</div><h2>${state.shareGateNeedsPassword ? 'Публикация защищена паролем' : 'Ссылка недоступна'}</h2><p>${escapeHtml(state.shareGateError || 'Введите пароль, чтобы открыть материал.')}</p>${state.shareGateNeedsPassword ? `<form onsubmit="event.preventDefault();openSpecialShare()"><input type="password" autocomplete="current-password" placeholder="Пароль" value="${escapeHtml(state.shareGatePassword)}" oninput="state.shareGatePassword=this.value"><button class="btn btn-primary" type="submit">Открыть публикацию</button></form>` : ''}</section>`;
}
async function openSpecialShare() {
  state.shareGateError = 'Проверяем ссылку…'; render();
  try {
    const response = await fetch(`/api/share-links/${encodeURIComponent(state.shareSpecialToken)}/open`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: state.shareGatePassword }) });
    const data = await response.json();
    state.shareDirectItem = data.ok ? data.item : null;
    state.shareGateNeedsPassword = Boolean(data.passwordRequired);
    state.shareGateError = data.ok ? '' : (data.error || 'Ссылка недоступна');
  } catch { state.shareDirectItem = null; state.shareGateError = 'Нет соединения с сервером'; }
  render();
}
function exitDirectShare() { state.shareDirectToken = ''; state.shareSpecialToken = ''; state.shareDirectItem = null; state.shareGatePassword = ''; state.shareGateError = ''; state.shareGateNeedsPassword = false; state.shareFilter = 'all'; history.replaceState(null, '', location.pathname); loadShareItems(); }
function leaveSharePage() { go(state.user === 'admin' && !state.guestMode ? 'dashboard' : 'home'); }
function shareItemTitle(item) {
  if (item.title) return item.title;
  if (item.text) return truncate(item.text.split('\n')[0], 72);
  if (item.files && item.files.length) return item.files[0].name;
  if (item.links && item.links.length) { try { return new URL(item.links[0].url).hostname; } catch {} }
  return 'Материал';
}
function renderShareCard(item) {
  const files = item.files || [];
  const links = item.links || [];
  const expired = item.expiresAt && new Date(item.expiresAt).getTime() <= Date.now();
  const kind = files.length ? 'file' : links.length ? 'link' : 'text';
  const mark = kind === 'file' ? '▧' : kind === 'link' ? '↗' : '▤';
  const expiryBadge = item.expiresAt
    ? `<span class="share-time-badge" data-expired-handled="${expired ? 'true' : ''}" data-created-at="${escapeHtml(item.createdAt || '')}" data-expires-at="${escapeHtml(item.expiresAt)}">…</span>`
    : '<span class="share-time-badge unlimited">Бессрочно</span>';
  return `<article class="share-card ${expired ? 'expired' : ''}">
    <div class="share-card-accent ${kind}"></div>
    ${expiryBadge}
    <div class="share-card-content"><div class="share-card-author">${renderAuthorLink(item.author, 'share-publication-author')}<span class="share-kind-icon ${kind}">${mark}</span><span class="share-card-date">${formatShareDateTime(item.createdAt)}</span>${isAdminShareItem(item) ? '<span class="share-link-only">По ссылке</span>' : ''}</div>
      ${item.title ? `<button class="share-card-title" type="button" onclick="openShareItem(${item.id})">${escapeHtml(item.title)}</button>` : ''}
      ${item.text ? `<div class="share-card-text">${escapeHtml(item.text)}</div>` : ''}
      ${files.length ? `<div class="share-attachment-list">${files.map((file,index) => `<div class="share-attachment share-file"><span class="share-file-icon">${escapeHtml((file.name.split('.').pop() || 'FILE').slice(0,4).toUpperCase())}</span><span class="share-attachment-info"><strong>${escapeHtml(file.name)}</strong><small>${escapeHtml(file.size || '')}</small></span><a class="share-attachment-action" href="${escapeHtml(file.url)}" title="Скачать файл ${index+1}" aria-label="Скачать ${escapeHtml(file.name)}">↓</a></div>`).join('')}</div>` : ''}
      ${links.length ? `<div class="share-attachment-list">${links.map(link => `<a class="share-attachment share-link" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer"><span class="share-link-icon">↗</span><span class="share-attachment-info"><strong>${escapeHtml(shareLinkLabel(link.url))}</strong><small>${escapeHtml(link.url)}</small></span><span class="share-attachment-action">↗</span></a>`).join('')}</div>` : ''}
      ${renderShareReactionBar(item)}
      <div class="share-card-footer"><span class="share-card-actions"><button class="share-action" type="button" onclick="openShareItem(${item.id})">Открыть</button>${item.text ? `<button class="share-action copy-text" type="button" onclick="copyShareText(${item.id})">Скопировать текст</button>` : ''}${state.user === 'admin' && !state.guestMode ? `<button class="share-action" type="button" onclick="openShareStats(${item.id})">Статистика</button><button class="share-action" type="button" onclick="openShareDialog(${item.id})">Поделиться</button><button class="share-action" type="button" onclick="editShareItem(${item.id})">Изменить</button><button class="share-action danger" type="button" onclick="deleteShareItem(${item.id})">Удалить</button>` : ''}</span></div>
    </div>
  </article>`;
}
function isAdminShareItem(item) { return Boolean(state.user === 'admin' && !state.guestMode && item.access === 'link'); }
function shareLinkLabel(url) { try { return new URL(url).hostname; } catch { return url; } }
function renderShareReactionBar(item) {
  const reactions = item.reactions || { counts: {}, selected: '' };
  return `<div class="share-reactions" data-share-reactions="${item.id}" aria-label="Реакции на публикацию">${[['👍','Нравится'],['❤️','Люблю'],['✅','Полезно']].map(([reaction,label])=>`<button type="button" class="share-reaction ${reactions.selected===reaction?'selected':''}" aria-label="${label}: ${Number(reactions.counts?.[reaction] || 0)}" aria-pressed="${reactions.selected===reaction}" title="${label}" onclick="changeShareReaction(${item.id},'${reaction}',event)"><span>${reaction}</span><b>${Number(reactions.counts?.[reaction] || 0)}</b></button>`).join('')}<span class="share-reaction-feedback" aria-live="polite"></span></div>`;
}
async function changeShareReaction(id, reaction, event) {
  event?.stopPropagation();
  const item = state.shareDirectItem && state.shareDirectItem.id === id ? state.shareDirectItem : state.shareItems.find(entry => entry.id === id);
  if (!item) return;
  const current = document.querySelectorAll(`.share-reactions[data-share-reactions="${id}"]`);
  current.forEach(row => row.classList.add('saving'));
  const next = item.reactions?.selected === reaction ? '' : reaction;
  try {
    const response = await fetch(`/api/share-items/${id}/reactions`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ reaction: next }) });
    const data = await response.json();
    if (!data.ok) throw new Error(data.error || 'Не удалось сохранить реакцию');
    item.reactions = data.reactions;
    document.querySelectorAll(`.share-reactions[data-share-reactions="${id}"]`).forEach(row => { row.outerHTML = renderShareReactionBar(item); });
  } catch (error) {
    document.querySelectorAll(`.share-reactions[data-share-reactions="${id}"]`).forEach(row => { row.classList.remove('saving'); const feedback = row.querySelector('.share-reaction-feedback'); if (feedback) feedback.textContent = error.message || 'Ошибка сохранения'; });
  }
}
function renderShareEditor(draft) {
  const isEditing = state.shareEditingId != null;
  const links = draft.links.map((link,index) => `<div class="share-attachment-chip share-link-chip"><span class="share-chip-icon">↗</span><input type="url" value="${escapeHtml(link.url)}" placeholder="Вставьте ссылку" aria-label="Ссылка ${index+1}" oninput="updateShareLink(${index},this.value)"><button type="button" class="share-chip-remove" onclick="removeShareLink(${index})" aria-label="Удалить ссылку">×</button></div>`).join('');
  const existingFiles = draft.existingFiles.map((file,index) => `<div class="share-attachment-chip"><span class="share-chip-icon">${escapeHtml((file.name.split('.').pop()||'FILE').slice(0,3).toUpperCase())}</span><span class="share-chip-name" title="${escapeHtml(file.name)}">${escapeHtml(file.name)}</span><button type="button" class="share-chip-remove" onclick="removeExistingShareFile(${index})" aria-label="Удалить файл">×</button></div>`).join('');
  const newFiles = draft.files.map((file,index) => `<div class="share-attachment-chip"><span class="share-chip-icon">${escapeHtml((file.name.split('.').pop()||'FILE').slice(0,3).toUpperCase())}</span><span class="share-chip-name" title="${escapeHtml(file.name)}">${escapeHtml(file.name)}<small>${formatFileSize(file.size)}</small></span><button type="button" class="share-chip-remove" onclick="removeDraftShareFile(${index})" aria-label="Убрать файл">×</button></div>`).join('');
  const unitLabels = { minutes: 'минут', hours: 'часов', days: 'дней' };
  const expirySummary = draft.expiryMode === 'never' ? 'Бессрочно' : `${escapeHtml(draft.durationValue || '7')} ${unitLabels[draft.durationUnit] || 'дней'}`;
  return `<section class="share-editor"><div class="share-editor-heading"><span class="share-editor-mark">${IC.chain}</span><div class="share-editor-heading-copy"><h2>${isEditing ? 'Изменить публикацию' : 'Новая публикация'}</h2><p>Добавьте текст, файлы, ссылки или просто поделитесь записью</p></div><button type="button" class="share-editor-close" onclick="closeShareComposer()" aria-label="Закрыть">×</button></div>
    <div class="share-editor-body">
      <div class="share-compose-drop" id="share-compose-drop" ondragenter="handleShareDragEnter(event)" ondragover="handleShareDragOver(event)" ondragleave="handleShareDragLeave(event)" ondrop="handleShareDrop(event)" onpaste="handleSharePaste(event)">
        <input class="share-title-input" maxlength="120" value="${escapeHtml(draft.title)}" placeholder="Название публикации · необязательно" oninput="setShareDraftField('title',this.value)">
        <textarea class="share-text-input" maxlength="2000" placeholder="Напишите сообщение…" oninput="updateShareText(this.value)">${escapeHtml(draft.text)}</textarea>
        <div class="share-compose-toolbar"><div class="share-compose-actions"><button type="button" class="share-compose-icon" onclick="addShareLink()" aria-label="Добавить ссылку" title="Добавить ссылку">↗</button><label class="share-compose-icon share-inline-file" aria-label="Прикрепить файлы" title="Прикрепить файлы">＋<input type="file" multiple onchange="addShareFiles(event)"></label><span class="share-compose-hint">Вставьте или перетащите файлы</span></div><span class="share-text-counter" id="share-text-counter">${draft.text.length}/2000</span></div>
        <div class="share-editor-attachments">${links}${existingFiles}${newFiles}</div>
      </div>
      <div class="share-editor-options">
        <details class="share-option-dropdown"><summary><span class="share-option-icon">◷</span><span class="share-option-copy"><b>Срок действия</b><small>${draft.expiryMode==='never'?'Бессрочно':`Через ${expirySummary}`}</small></span><span class="share-option-chevron">⌄</span></summary><div class="share-option-panel"><div class="share-expiry-controls"><label class="share-quantity"><span>Количество</span><input aria-label="Количество времени" type="number" min="1" step="1" value="${escapeHtml(draft.durationValue)}" ${draft.expiryMode==='never'?'disabled':''} oninput="setShareDurationValue(this.value)"></label><div class="share-unit-picker" aria-label="Единица срока">${[['minutes','Мин'],['hours','Час'],['days','Дни']].map(([unit,label])=>`<button type="button" class="${draft.durationUnit===unit?'active':''}" ${draft.expiryMode==='never'?'disabled':''} onclick="setShareDurationUnit('${unit}')">${label}</button>`).join('')}</div></div><button type="button" class="share-never-option ${draft.expiryMode==='never'?'active':''}" aria-pressed="${draft.expiryMode==='never'}" onclick="setShareExpiryMode(${draft.expiryMode!=='never'})"><span class="share-option-check">${draft.expiryMode==='never'?'✓':''}</span>Бессрочно</button></div></details>
        <details class="share-option-dropdown"><summary><span class="share-option-icon">♧</span><span class="share-option-copy"><b>Доступ</b><small>${draft.access==='link'?'По ссылке':'Все посетители'}</small></span><span class="share-option-chevron">⌄</span></summary><div class="share-option-panel share-access-options"><button type="button" class="share-access-choice ${draft.access==='public'?'active':''}" aria-pressed="${draft.access==='public'}" onclick="setShareAccess('public')"><span class="share-access-choice-icon">◎</span><span><b>Все посетители</b><small>Публикация видна в списке</small></span></button><button type="button" class="share-access-choice ${draft.access==='link'?'active':''}" aria-pressed="${draft.access==='link'}" onclick="setShareAccess('link')"><span class="share-access-choice-icon">↗</span><span><b>По ссылке</b><small>Доступна только тем, у кого есть ссылка</small></span></button></div></details>
      </div>
      <div class="share-editor-footer"><span class="share-form-message" id="share-form-message"></span><small class="share-upload-note">Можно прикрепить несколько файлов · до 25 МБ каждый</small><button class="btn btn-primary share-publish-button" type="button" onclick="publishShareItem()"><span>➤</span>${isEditing?'Сохранить':'Опубликовать'}</button></div>
    </div></section>`;
}
function openShareComposer(id) {
  const item = id == null ? null : state.shareItems.find(entry => entry.id === id);
  if (id != null && !item) return;
  const expired = item && item.expiresAt && new Date(item.expiresAt).getTime() <= Date.now();
  const initialDuration = item && item.expiresAt && !expired ? deriveShareDuration(item.expiresAt) : { value: 7, unit: 'days' };
  state.shareEditingId = item ? item.id : null;
  state.shareDraft = item ? {
    title: item.title || '', text: item.text || '', links: (item.links || []).map(link => ({ url: link.url })),
    existingFiles: (item.files || []).map(file => ({ token: file.token, name: file.name, size: file.size })), files: [],
    access: item.access || 'public', expiryMode: item.expiresAt ? 'limited' : 'never',
    durationValue: String(initialDuration.value), durationUnit: initialDuration.unit,
    originalExpiresAt: item.expiresAt && !expired ? item.expiresAt : '', expiryChanged: Boolean(expired),
  } : { title: '', text: '', links: [], existingFiles: [], files: [], access: 'public', expiryMode: 'limited', durationValue: '7', durationUnit: 'days', originalExpiresAt: '', expiryChanged: false };
  render();
}
function editShareItem(id) { openShareComposer(id); window.scrollTo(0,0); }
function closeShareComposer() { state.shareDraft = null; state.shareEditingId = null; render(); }
function setShareDraftField(key,value) { if (state.shareDraft) state.shareDraft[key] = value; }
function updateShareText(value) {
  setShareDraftField('text', value);
  const counter = document.getElementById('share-text-counter');
  if (counter) counter.textContent = `${value.length}/2000`;
}
function addShareLink() { if (!state.shareDraft) return; state.shareDraft.links.push({url:''}); render(); }
function updateShareLink(index,value) { if (state.shareDraft && state.shareDraft.links[index]) state.shareDraft.links[index].url = value; }
function removeShareLink(index) { if (!state.shareDraft) return; state.shareDraft.links.splice(index,1); render(); }
function addShareFiles(event) { if (!state.shareDraft) return; appendShareFiles(event.target.files); event.target.value=''; }
function appendShareFiles(fileList) { if (!state.shareDraft) return; const files = Array.from(fileList || []); if (!files.length) return; state.shareDraft.files.push(...files); render(); }
function handleShareDragEnter(event) { if (!Array.from(event.dataTransfer?.types || []).includes('Files')) return; event.preventDefault(); document.getElementById('share-compose-drop')?.classList.add('drag-over'); }
function handleShareDragOver(event) { if (!Array.from(event.dataTransfer?.types || []).includes('Files')) return; event.preventDefault(); if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy'; document.getElementById('share-compose-drop')?.classList.add('drag-over'); }
function handleShareDragLeave(event) { const zone = document.getElementById('share-compose-drop'); if (zone && !zone.contains(event.relatedTarget)) zone.classList.remove('drag-over'); }
function handleShareDrop(event) { event.preventDefault(); document.getElementById('share-compose-drop')?.classList.remove('drag-over'); appendShareFiles(event.dataTransfer?.files); }
function handleSharePaste(event) { const files = []; for (const item of Array.from(event.clipboardData?.items || [])) { if (item.kind === 'file') { const file = item.getAsFile(); if (file) files.push(file); } } if (!files.length) files.push(...Array.from(event.clipboardData?.files || [])); if (files.length) { event.preventDefault(); appendShareFiles(files); } }
function removeDraftShareFile(index) { if (!state.shareDraft) return; state.shareDraft.files.splice(index,1); render(); }
function removeExistingShareFile(index) { if (!state.shareDraft) return; state.shareDraft.existingFiles.splice(index,1); render(); }
function setShareExpiryMode(isNever) { if (!state.shareDraft) return; state.shareDraft.expiryMode = isNever ? 'never' : 'limited'; state.shareDraft.expiryChanged = true; render(); }
function setShareDurationValue(value) { if (!state.shareDraft) return; state.shareDraft.durationValue = value; state.shareDraft.expiryChanged = true; }
function setShareDurationUnit(value) { if (!state.shareDraft) return; state.shareDraft.durationUnit = value; state.shareDraft.expiryChanged = true; render(); }
function setShareAccess(value) { if (!state.shareDraft) return; state.shareDraft.access = value === 'link' ? 'link' : 'public'; render(); }
function deriveShareDuration(expiresAt) {
  const remaining = Math.max(60000, new Date(expiresAt).getTime() - Date.now());
  if (remaining >= 86400000) return { value: Math.max(1, Math.ceil(remaining / 86400000)), unit: 'days' };
  if (remaining >= 3600000) return { value: Math.max(1, Math.ceil(remaining / 3600000)), unit: 'hours' };
  return { value: Math.max(1, Math.ceil(remaining / 60000)), unit: 'minutes' };
}
function formatFileSize(bytes) { if (bytes >= 1048576) return `${(bytes/1048576).toFixed(1)} МБ`; if (bytes >= 1024) return `${Math.ceil(bytes/1024)} КБ`; return `${bytes} Б`; }
function formatShareDateTime(value) {
  if (!value) return '—';
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return '—';
  return `${date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short', year: 'numeric' })}, ${date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}`;
}
async function publishShareItem() {
  const draft = state.shareDraft;
  if (!draft) return;
  const links = draft.links.map(link => link.url.trim()).filter(Boolean);
  const message = document.getElementById('share-form-message');
  const button = document.querySelector('.share-editor-footer button');
  if (!draft.text.trim() && !links.length && !draft.files.length && !draft.existingFiles.length) { message.textContent = 'Добавьте текст, ссылку или файл.'; return; }
  for (const value of links) {
    try { if (!['http:', 'https:'].includes(new URL(value).protocol)) throw new Error(); }
    catch { message.textContent = 'Проверьте ссылки: используйте адреса, начинающиеся с https:// или http://.'; return; }
  }
  const fd = new FormData();
  fd.append('title', draft.title); fd.append('text', draft.text); fd.append('links', JSON.stringify(links.map(url => ({url}))));
  fd.append('existingFiles', JSON.stringify(draft.existingFiles.map(file => file.token).filter(Boolean)));
  fd.append('access', draft.access);
  if (draft.expiryMode !== 'never') {
    if (draft.originalExpiresAt && !draft.expiryChanged) fd.append('expiresAt', draft.originalExpiresAt);
    else {
      const quantity = Number(draft.durationValue);
      const unitMs = { minutes: 60000, hours: 3600000, days: 86400000 }[draft.durationUnit];
      const expirationDate = new Date(Date.now() + quantity * unitMs);
      if (!Number.isSafeInteger(quantity) || quantity < 1 || !unitMs || !Number.isFinite(expirationDate.getTime())) { message.textContent = 'Введите допустимое количество минут, часов или дней (не меньше 1).'; return; }
      fd.append('expiresAt', expirationDate.toISOString());
    }
  }
  draft.files.forEach(file => fd.append('files', file));
  button.disabled = true; message.textContent = 'Сохраняем…';
  try {
    const method = state.shareEditingId == null ? 'POST' : 'PUT';
    const endpoint = state.shareEditingId == null ? '/api/share-items' : `/api/share-items/${state.shareEditingId}`;
    const res = await fetch(endpoint, { method, body: fd });
    const data = await res.json();
    if (!data.ok) { message.textContent = data.error || 'Не удалось сохранить публикацию.'; button.disabled = false; return; }
    state.shareDraft = null; state.shareEditingId = null;
    await loadShareItems();
  } catch (e) {
    message.textContent = 'Не удалось связаться с сервером. Проверьте соединение и попробуйте ещё раз.'; button.disabled = false;
  }
}
function openShareItem(id) {
  const item = state.shareItems.find(entry => entry.id === id) || (state.shareDirectItem && state.shareDirectItem.id === id ? state.shareDirectItem : null);
  if (!item) return;
  if (state.user !== 'admin' && !state.shareDirectToken && !state.shareSpecialToken) fetch(`/api/share-items/${id}/view`, { method: 'POST' }).catch(() => {});
  const root = document.getElementById('modal-root');
  root.innerHTML = `<div class="modal-backdrop" onclick="closeModal(event)"><div class="modal-form share-detail-modal" onclick="event.stopPropagation()">
    <h2>${escapeHtml(shareItemTitle(item))}</h2><div class="share-detail-meta">Опубликовано ${formatShareDateTime(item.createdAt)} · ${item.expiresAt ? `до ${formatShareDateTime(item.expiresAt)}` : 'бессрочно'}</div>
    ${item.text ? `<div class="share-detail-text">${escapeHtml(item.text)}</div>` : ''}
    ${(item.links || []).map(link => `<a class="share-detail-link" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(shareLinkLabel(link.url))} ↗</a>`).join('')}
    ${(item.files || []).map(file => `<a class="btn btn-primary share-download" href="${escapeHtml(file.url)}">Скачать ${escapeHtml(file.name)}${file.size ? ` · ${escapeHtml(file.size)}` : ''}</a>`).join('')}
    ${renderShareReactionBar(item)}
    <div class="modal-form-actions"><span class="share-copy-message" id="share-copy-message"></span><button class="btn btn-ghost" onclick="closeModal()">Закрыть</button>${item.text ? `<button class="btn btn-ghost share-copy-button" onclick="copyShareText(${item.id})">Скопировать текст</button>` : ''}</div>
  </div></div>`;
  document.body.style.overflow = 'hidden';
}
async function openShareStats(id) {
  if (state.user !== 'admin' || state.guestMode) return;
  const item = state.shareItems.find(entry => entry.id === id);
  if (!item) return;
  const root = document.getElementById('modal-root');
  root.innerHTML = `<div class="modal-backdrop" onclick="if(event.target===this)closeModal()"><div class="modal-form share-stats-modal" role="dialog" aria-modal="true" aria-labelledby="share-stats-title" onclick="event.stopPropagation()"><button class="share-manager-close" type="button" onclick="closeModal()" aria-label="Закрыть">×</button><h2 id="share-stats-title">Статистика публикации</h2><p class="share-manager-subtitle">${escapeHtml(shareItemTitle(item))}</p><div class="share-stats-loading">Загружаем статистику…</div></div></div>`;
  document.body.style.overflow = 'hidden';
  try {
    const response = await fetch(`/api/share-items/${id}/stats`); const data = await response.json();
    if (!data.ok) { root.querySelector('.share-stats-loading').textContent = data.error || 'Не удалось загрузить статистику'; return; }
    const stats = data.stats;
    const currentModal = root.querySelector('.share-stats-modal');
    if (!currentModal) return;
    currentModal.innerHTML = `<button class="share-manager-close" type="button" onclick="closeModal()" aria-label="Закрыть">×</button><h2 id="share-stats-title">Статистика публикации</h2><p class="share-manager-subtitle">${escapeHtml(shareItemTitle(item))}</p><div class="share-stats-grid"><div><b>${stats.uniqueViews}</b><span>Уникальные просмотры*</span></div><div><b>${stats.views}</b><span>Всего просмотров</span></div><div><b>${stats.downloads}</b><span>Скачиваний файлов</span></div></div><p class="share-stats-note">* Уникальность оценивается по анонимному идентификатору браузера и может не совпадать с числом людей.</p><section class="share-file-stats"><h3>По файлам</h3>${stats.files.length ? stats.files.map(file=>`<div class="share-file-stat"><span class="share-file-stat-icon">↓</span><span class="share-file-stat-name"><b>${escapeHtml(file.name)}</b><small>${escapeHtml(file.size)}</small></span><strong>${file.downloads} скач.</strong></div>`).join('') : '<div class="share-manager-empty">В публикации нет файлов.</div>'}</section>`;
  } catch {
    const loading = root.querySelector('.share-stats-loading');
    if (loading) loading.textContent = 'Нет соединения с сервером';
  }
}
async function copyShareText(id) {
  const item = state.shareItems.find(entry => entry.id === id) || (state.shareDirectItem && state.shareDirectItem.id === id ? state.shareDirectItem : null);
  if (!item || !item.text) return;
  try {
    await navigator.clipboard.writeText(item.text);
  } catch (e) {
    const area = document.createElement('textarea'); area.value = item.text; area.style.position = 'fixed'; area.style.opacity = '0';
    document.body.appendChild(area); area.select(); document.execCommand('copy'); area.remove();
  }
  const message = document.getElementById('share-copy-message');
  if (message) message.textContent = 'Текст скопирован';
  else alert('Текст скопирован');
}
function openShareDialog(id) {
  const item = state.shareItems.find(entry => entry.id === id);
  if (!item || state.user !== 'admin' || state.guestMode) return;
  shareDialogItemId = id; shareDialogQr = ''; shareDialogQrLoading = false; shareDialogMessage = '';
  const activeLinks = (item.shareLinks || []).filter(link => !link.expiresAt || new Date(link.expiresAt).getTime() > Date.now());
  shareDialogSelected = item.access === 'public' ? 'ordinary' : (activeLinks[0] ? `special:${activeLinks[0].id}` : '');
  renderShareDialog();
  if (shareDialogSelected) showShareQr(shareDialogSelected === 'ordinary' ? 'ordinary' : 'special', shareDialogSelected === 'ordinary' ? undefined : Number(shareDialogSelected.slice(8)));
}
function shareDialogUrl(item, selected = shareDialogSelected) {
  if (selected === 'ordinary') return item.access === 'public' ? `${location.origin}${location.pathname}?material=${encodeURIComponent(item.token)}` : '';
  const id = Number(String(selected).replace('special:', ''));
  const link = (item.shareLinks || []).find(entry => entry.id === id);
  return link ? `${location.origin}${location.pathname}?share=${encodeURIComponent(link.token)}` : '';
}
function renderShareDialog() {
  const item = state.shareItems.find(entry => entry.id === shareDialogItemId);
  if (!item) { closeModal(); return; }
  const ordinaryUrl = shareDialogUrl(item, 'ordinary');
  const specialLinks = item.shareLinks || [];
  const selectedUrl = shareDialogUrl(item);
  const root = document.getElementById('modal-root');
  root.innerHTML = `<div class="modal-backdrop" onclick="if(event.target===this)closeModal()"><div class="modal-form share-manager-modal" role="dialog" aria-modal="true" aria-labelledby="share-manager-title" onclick="event.stopPropagation()">
    <button class="share-manager-close" type="button" onclick="closeModal()" aria-label="Закрыть">×</button><h2 id="share-manager-title">Поделиться публикацией</h2><p class="share-manager-subtitle">Отсканируйте QR-код, чтобы открыть материал</p>
    <div class="share-manager-qr-stage">${shareDialogQr ? `<img src="${shareDialogQr}" alt="QR-код ссылки на публикацию">` : `<div class="share-manager-qr-placeholder" role="status">${shareDialogQrLoading ? 'Создаём QR-код…' : 'Выберите или создайте ссылку ниже'}</div>`}</div>
    <div class="share-manager-primary-link"><span>Ссылка на публикацию</span><div><code title="${escapeHtml(selectedUrl)}">${selectedUrl ? escapeHtml(selectedUrl) : 'Сначала создайте специальную ссылку'}</code>${selectedUrl ? `<button type="button" onclick="copyShareUrl(this.dataset.url)" data-url="${escapeHtml(selectedUrl)}" aria-label="Скопировать ссылку">▢</button>` : ''}</div>${shareDialogSelected.startsWith('special:') && ordinaryUrl ? `<button class="share-manager-use-ordinary" type="button" onclick="selectShareLink('ordinary')">Использовать обычную ссылку</button>` : ''}</div>
    <div class="share-manager-primary-actions"><button type="button" class="share-manager-action-button" ${selectedUrl?'':'disabled'} onclick="copySelectedShareLink()"><span>▢</span>Копировать ссылку</button><button type="button" class="share-manager-action-button" ${shareDialogQr?'':'disabled'} onclick="downloadShareQr()"><span>⇩</span>Скачать QR-код</button></div>
    <button type="button" class="share-manager-create-quick" onclick="openCreateShareLink()">＋ Создать специальную ссылку</button>
    <p class="share-manager-message" role="status">${escapeHtml(shareDialogMessage)}</p>
    ${specialLinks.length ? `<div class="share-manager-section share-manager-special-list"><div class="share-manager-section-title">Специальные ссылки</div>${specialLinks.map(link => { const expired = link.expiresAt && new Date(link.expiresAt).getTime() <= Date.now(); const selection=`special:${link.id}`; const url = shareDialogUrl(item, selection); return `<div class="share-manager-link-row ${expired?'disabled':''}"><label><input type="radio" name="share-link-choice" ${shareDialogSelected===selection?'checked':''} ${expired?'disabled':''} onchange="selectShareLink('${selection}')"><span><b>${link.hasPassword?'Защищена паролем':'Без пароля'}</b><small>${expired?'Срок истёк':link.expiresAt?`Действует до ${formatShareDateTime(link.expiresAt)}`:'Без срока действия'}</small></span></label><button type="button" class="share-manager-revoke" onclick="revokeSpecialShareLink(${link.id})">Отозвать</button></div>${!expired ? `<div class="share-manager-url-row"><code title="${escapeHtml(url)}">${escapeHtml(url)}</code><button type="button" class="share-manager-copy-url" onclick="copyShareUrl(this.dataset.url)" data-url="${escapeHtml(url)}">Копировать</button></div>` : ''}`; }).join('')}</div>` : ''}
    <div class="share-manager-create" id="share-manager-create" hidden><div class="share-manager-create-fields"><label>Пароль <input id="share-link-password" type="password" autocomplete="new-password" placeholder="Необязательно · от 4 символов"></label><label>Срок ссылки <span class="share-manager-expiry"><input id="share-link-quantity" type="number" min="1" step="1" value="1" disabled><select id="share-link-unit" onchange="document.getElementById('share-link-quantity').disabled=!this.value"><option value="">Бессрочно</option><option value="minutes">Минуты</option><option value="hours">Часы</option><option value="days">Дни</option></select></span></label><button type="button" class="btn btn-primary" onclick="createSpecialShareLink()">Создать ссылку</button></div></div>
  </div></div>`;
  document.body.style.overflow = 'hidden';
}
function selectShareLink(selection) { shareDialogSelected = selection; shareDialogQr = ''; shareDialogMessage = ''; renderShareDialog(); if (selection) showShareQr(selection === 'ordinary' ? 'ordinary' : 'special', selection === 'ordinary' ? undefined : Number(selection.slice(8))); }
function openCreateShareLink() {
  const form = document.getElementById('share-manager-create');
  if (!form) return;
  form.hidden = false;
  form.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  document.getElementById('share-link-password')?.focus({ preventScroll: true });
}
async function copyShareUrl(url) {
  if (!url) return;
  try { await navigator.clipboard.writeText(url); }
  catch { const area = document.createElement('textarea'); area.value = url; area.style.position = 'fixed'; area.style.opacity = '0'; document.body.appendChild(area); area.select(); document.execCommand('copy'); area.remove(); }
  shareDialogMessage = 'Ссылка скопирована'; const status = document.querySelector('.share-manager-modal .share-manager-message'); if (status) status.textContent = shareDialogMessage;
}
async function copySelectedShareLink() {
  const item = state.shareItems.find(entry => entry.id === shareDialogItemId);
  const url = item && shareDialogUrl(item);
  if (!url) return;
  try { await navigator.clipboard.writeText(url); }
  catch { const area = document.createElement('textarea'); area.value = url; area.style.position = 'fixed'; area.style.opacity = '0'; document.body.appendChild(area); area.select(); document.execCommand('copy'); area.remove(); }
  shareDialogMessage = 'Ссылка скопирована'; const status = document.querySelector('.share-manager-modal .share-manager-message'); if (status) status.textContent = shareDialogMessage;
}
async function showShareQr(kind, linkId) {
  shareDialogQrLoading = true; shareDialogQr = ''; shareDialogMessage = ''; renderShareDialog();
  const endpoint = kind === 'ordinary' ? `/api/share-items/${shareDialogItemId}/qr` : `/api/share-links/${linkId}/qr`;
  try {
    const response = await fetch(endpoint); const data = await response.json();
    if (!data.ok) { shareDialogMessage = data.error || 'Не удалось создать QR-код'; shareDialogQr = ''; }
    else { shareDialogQr = data.dataUrl; shareDialogSelected = kind === 'ordinary' ? 'ordinary' : `special:${linkId}`; shareDialogMessage = ''; }
  } catch { shareDialogMessage = 'Нет соединения с сервером'; shareDialogQr = ''; }
  shareDialogQrLoading = false;
  renderShareDialog();
}
function downloadShareQr() {
  if (!shareDialogQr) return;
  const link = document.createElement('a'); link.href = shareDialogQr; link.download = 'publication-qr.png'; document.body.appendChild(link); link.click(); link.remove();
}
async function createSpecialShareLink() {
  const password = document.getElementById('share-link-password')?.value || '';
  const quantity = Number(document.getElementById('share-link-quantity')?.value || 1);
  const unit = document.getElementById('share-link-unit')?.value || '';
  let expiresAt = '';
  if (unit) {
    const unitMs = { minutes: 60000, hours: 3600000, days: 86400000 }[unit];
    const date = new Date(Date.now() + quantity * unitMs);
    if (!Number.isSafeInteger(quantity) || quantity < 1 || !Number.isFinite(date.getTime())) { shareDialogMessage = 'Укажите корректный срок действия'; renderShareDialog(); return; }
    expiresAt = date.toISOString();
  }
  try {
    const response = await fetch(`/api/share-items/${shareDialogItemId}/share-links`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password, expiresAt }) });
    const data = await response.json();
    if (!data.ok) { shareDialogMessage = data.error || 'Не удалось создать ссылку'; renderShareDialog(); return; }
    const item = state.shareItems.find(entry => entry.id === shareDialogItemId);
    if (item) item.shareLinks = [data.link, ...(item.shareLinks || [])];
    shareDialogSelected = `special:${data.link.id}`; shareDialogMessage = 'Специальная ссылка создана'; shareDialogQr = '';
    renderShareDialog(); showShareQr('special', data.link.id);
  } catch { shareDialogMessage = 'Нет соединения с сервером'; renderShareDialog(); }
}
async function revokeSpecialShareLink(id) {
  if (!confirm('Отозвать эту специальную ссылку? Она сразу перестанет открываться.')) return;
  try {
    const response = await fetch(`/api/share-links/${id}`, { method: 'DELETE' }); const data = await response.json();
    if (!data.ok) { shareDialogMessage = data.error || 'Не удалось отозвать ссылку'; }
    else {
      const item = state.shareItems.find(entry => entry.id === shareDialogItemId);
      if (item) item.shareLinks = (item.shareLinks || []).filter(link => link.id !== id);
      if (shareDialogSelected === `special:${id}`) shareDialogSelected = item && item.access === 'public' ? 'ordinary' : '';
      shareDialogQr = ''; shareDialogMessage = 'Доступ отозван';
    }
    renderShareDialog();
  } catch { shareDialogMessage = 'Нет соединения с сервером'; renderShareDialog(); }
}
async function deleteShareItem(id) {
  if (!confirm('Удалить эту публикацию? Материал и прикреплённый файл станут недоступны.')) return;
  try {
    const res = await fetch(`/api/share-items/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (!data.ok) { alert(data.error || 'Не удалось удалить публикацию'); return; }
    await loadShareItems();
  } catch (e) { alert('Нет соединения с сервером'); }
}

/* ============ DASHBOARD ============ */
function viewDashboard() {
  const open = state.tasks.filter(t => !t.done);
  const urgent = open.filter(t => t.urgent).length;
  const filter = state.dashboardTaskFilter === 'urgent' ? 'urgent' : 'actual';
  const visibleTasks = filter === 'urgent' ? open.filter(t => t.urgent) : open;
  return `
    <section class="dashboard-panel dashboard-task-panel">
      <div class="dashboard-task-panel-head">
        <div class="dashboard-task-heading">
          <div class="page-title">Панель задач</div>
          <div class="page-sub">Незавершённые задачи — ${open.length}</div>
        </div>
        <div class="dashboard-task-controls">
          <button class="btn btn-ghost dashboard-all-tasks" onclick="go('tasks')">${IC.tasks} Все задачи</button>
          <div class="live-badge ${open.length ? '' : 'is-idle'}"><span class="live-dot"></span>${open.length ? 'Активно' : 'Нет активных задач'}</div>
        </div>
      </div>
      <div class="chips-row dashboard-task-filters">
        <button type="button" class="chip ${filter === 'actual' ? 'active' : ''}" aria-pressed="${filter === 'actual'}" onclick="setDashboardTaskFilter('actual')"><span class="chip-dot gray"></span>Актуальные <b>${open.length}</b></button>
        <button type="button" class="chip ${filter === 'urgent' ? 'active' : ''}" aria-pressed="${filter === 'urgent'}" onclick="setDashboardTaskFilter('urgent')"><span class="chip-dot red"></span>Срочных <b>${urgent}</b></button>
      </div>
      <div class="task-list dashboard-task-list">
        ${visibleTasks.length === 0 ? `<div class="empty">${filter === 'urgent' ? 'Нет срочных задач' : 'Нет активных задач'}</div>` : visibleTasks.map((t, i) => taskHTML(t, 'view', i)).join('')}
      </div>
    </section>
  `;
}
function setDashboardTaskFilter(filter) {
  state.dashboardTaskFilter = filter === 'urgent' ? 'urgent' : 'actual';
  render();
}

function getRecentRecords() {
  const records = [
    ...state.nationalities.map((item, index) => ({ item, index, tab: 'chain', category: 'Кем меня видят', title: item.nationality || 'Запись', detail: item.note || (getChar(item.characterId) ? `От: ${charLabel(getChar(item.characterId))}` : 'Запись в дневнике'), tone: 'violet', mark: '◉' })),
    ...state.compliments.map((item, index) => ({ item, index, tab: 'compliments', category: 'Комплимент', title: item.text || 'Комплимент', detail: item.note || (getChar(item.characterId) ? `От: ${charLabel(getChar(item.characterId))}` : 'Запись в дневнике'), tone: 'pink', mark: '♡' })),
    ...state.advice.map((item, index) => ({ item, index, tab: 'advice', category: 'Совет', title: item.text || 'Совет', detail: item.note || (getChar(item.characterId) ? `От: ${charLabel(getChar(item.characterId))}` : 'Запись в дневнике'), tone: 'amber', mark: '✳' })),
  ];
  return records.sort((a, b) => (b.item.date || '').localeCompare(a.item.date || '') || b.index - a.index).slice(0, 5).map(record => ({ ...record, date: record.item.date || '' }));
}
function openRecentRecord(tab) {
  state.perceptionTab = tab;
  go('perception');
}

/* ============ TASKS ============ */
function viewTasks() {
  const actual = state.tasks.filter(t => !t.done);
  const completed = state.tasks.filter(t => t.done);
  const urgent = actual.filter(t => t.urgent);
  const filter = ['actual', 'completed', 'urgent'].includes(state.taskFilter) ? state.taskFilter : 'actual';
  const selected = filter === 'completed' ? completed : filter === 'urgent' ? urgent : actual;
  const title = filter === 'completed' ? 'Завершённые' : filter === 'urgent' ? 'Срочные' : 'Актуальные';
  return `
    <div class="page-head">
      <div class="page-head-left">
        <div class="page-title">Задачи</div>
        <div class="page-sub">Создание и управление</div>
      </div>
      <div class="page-actions">
        <button class="btn btn-primary" onclick="openTaskModal()">+ Новая задача</button>
        <div class="live-badge"><span class="live-dot"></span>Активно</div>
      </div>
    </div>
    <div class="chips-row">
      <button type="button" class="chip ${filter==='actual'?'active':''}" aria-pressed="${filter==='actual'}" onclick="setTaskFilter('actual')"><span class="chip-dot gray"></span>Актуальные <b>${actual.length}</b></button>
      <button type="button" class="chip ${filter==='completed'?'active':''}" aria-pressed="${filter==='completed'}" onclick="setTaskFilter('completed')"><span class="chip-dot green"></span>Завершённые <b>${completed.length}</b></button>
      <button type="button" class="chip ${filter==='urgent'?'active':''}" aria-pressed="${filter==='urgent'}" onclick="setTaskFilter('urgent')"><span class="chip-dot red"></span>Срочных <b>${urgent.length}</b></button>
    </div>
    <div class="group-title">${title} <span class="group-count">${selected.length}</span></div>
    <div class="task-list">
      ${selected.length === 0 ? `<div class="empty-hint" style="padding:14px 0;">${filter==='completed'?'Пока нет завершённых':filter==='urgent'?'Нет срочных задач':'Нет актуальных задач'}</div>` : selected.map((t, i) => taskHTML(t, 'edit', i)).join('')}
    </div>
  `;
}
function setTaskFilter(filter) { state.taskFilter = filter; state.page = 'tasks'; render(); }
function goTasksFilter(filter) { state.taskFilter = filter; go('tasks'); }
function taskHTML(t, mode = 'edit', idx = 0) {
  const onclickHandler = mode === 'view' ? `openTask(${t.id}, 'view')` : `openTask(${t.id}, 'edit')`;
  return `
    <div class="task ${t.done?'done':''}" style="animation-delay:${idx * 35}ms" onclick="${onclickHandler}">
      <div class="task-check" onclick="event.stopPropagation(); toggleTask(${t.id})">${t.done ? '✓' : ''}</div>
      <div class="task-main">
        <div class="task-title">${t.title}</div>
        <div class="task-meta">
          ${t.urgent ? '<span class="tag tag-urgent">Срочно</span>' : '<span class="tag tag-normal">Обычная</span>'}
          ${t.deadline ? `<span class="tag tag-date">${t.deadline}</span>` : ''}
          ${t.reason ? `<span class="tag tag-reason">${t.reason}</span>` : ''}
          ${t.comments.length ? `<span class="tag tag-date tag-nodot">💬 ${t.comments.length}</span>` : ''}
          ${t.photos.length ? `<span class="tag tag-date tag-nodot">🖼 ${t.photos.length}</span>` : ''}
          ${t.files.length ? `<span class="tag tag-date tag-nodot">📎 ${t.files.length}</span>` : ''}
        </div>
        <div class="task-hint">Открыть →</div>
      </div>
    </div>
  `;
}
function toggleTask(id) {
  const t = state.tasks.find(x => String(x.id) === String(id)); if (!t) return;
  t.done = !t.done;
  if (t.done) t.reason = '';
  render();
}
function openTask(id, mode) {
  state.currentTask = state.tasks.find(x => String(x.id) === String(id));
  state.taskMode = mode || 'edit';
  go('task');
}

/* ============ TASK DETAIL ============ */
function viewTask() {
  const t = state.currentTask;
  if (!t) return '<div class="empty">Задача не найдена</div>';
  const edit = state.taskMode === 'edit';
  const backTarget = edit ? 'tasks' : 'dashboard';
  return `
    <div class="breadcrumb" onclick="go('${backTarget}')">← Назад</div>
    ${!edit ? '<div class="mode-badge">Только просмотр</div>' : ''}
    <div class="task-detail-head">
      <div class="task-detail-top">
        <div class="task-check" onclick="${edit ? `toggleTaskDetail('${t.id}')` : `toggleTask('${t.id}'); render()`}">${t.done ? '✓' : ''}</div>
        <div style="flex:1">
          <div class="task-detail-title ${t.done?'done':''}">${t.title}</div>
          <div class="task-detail-meta">
            ${t.urgent ? '<span class="tag tag-urgent">Срочно</span>' : '<span class="tag tag-normal">Обычная</span>'}
            ${t.deadline ? `<span class="tag tag-date">до ${t.deadline}</span>` : ''}
            ${t.done ? '<span class="tag tag-done">Выполнено</span>' : ''}
          </div>
          ${t.desc ? `<div class="task-detail-desc">${t.desc}</div>` : ''}
        </div>
      </div>
    </div>
    ${t.done ? `
    <div class="section">
      <div class="section-title">Причина отказа</div>
      ${edit ? `
        <div class="comment-form">
          <input id="reason-input" placeholder="Например: перенёс на след. неделю" value="${t.reason || ''}">
          <button class="btn btn-primary btn-sm" onclick="saveReason('${t.id}')">Сохранить</button>
        </div>
      ` : (t.reason ? `<div class="comment-text">${t.reason}</div>` : `<div class="empty-hint">Не указана</div>`)}
    </div>` : ''}
    <div class="section">
      <div class="section-title">Фотографии · ${t.photos.length}</div>
      ${t.photos.length === 0 ? '<div class="empty-hint">Пока нет фотографий</div>' : `
        <div class="attach-grid">
          ${t.photos.map(p => {
            const name = typeof p === 'string' ? p : (p.name || '');
            const url = (p && p.url) ? p.url : '';
            return `<div class="attach-photo" onclick="openPhotoModal('${name.replace(/'/g,'')}', '${url.replace(/'/g,'')}')">${url ? `<img src="${url}" alt="${name.replace(/"/g,'&quot;')}">` : name}</div>`;
          }).join('')}
        </div>
      `}
      ${edit ? `<div class="upload-row"><label class="upload-btn">+ Добавить фото<input type="file" accept="image/*" multiple onchange="addTaskPhotos('${t.id}', event)"></label></div>` : ''}
    </div>
    <div class="section">
      <div class="section-title">Файлы · ${t.files.length}</div>
      ${t.files.length === 0 ? '<div class="empty-hint">Пока нет файлов</div>' : `
        ${t.files.map(f => {
          const fn = f.name || '';
          const fsize = f.size || '';
          const furl = f.url || '';
          return `
          <div class="file-row" onclick="openFileModal('${fn.replace(/'/g,'')}', '${fsize}', '${furl}')">
            <div class="file-icon">${(fn.split('.').pop() || '?').toUpperCase().slice(0,3)}</div>
            <div class="file-name">${fn}</div>
            <div style="color:var(--text-3); font-size:12px; font-weight:600;">${fsize}</div>
          </div>
        `;
        }).join('')}
      `}
      ${edit ? `<div class="upload-row"><label class="upload-btn">+ Прикрепить файл<input type="file" multiple onchange="addTaskFiles('${t.id}', event)"></label></div>` : ''}
    </div>
    <div class="section">
      <div class="section-title">Комментарии · ${t.comments.length}</div>
      ${t.comments.length === 0 ? '<div class="empty-hint">Пока нет комментариев</div>' : `
        ${t.comments.map(c => `
          <div class="comment">
            <div class="comment-avatar">${c.author.charAt(0)}</div>
            <div class="comment-body">
              <div class="comment-author">${c.author}</div>
              <div class="comment-text">${c.text}</div>
              <div class="comment-time">${c.time}</div>
            </div>
          </div>
        `).join('')}
      `}
      ${edit ? `
      <div class="comment-form">
        <input id="comment-input" placeholder="Написать комментарий..." onkeydown="if(event.key==='Enter') addComment('${t.id}')">
        <button class="btn btn-primary btn-sm" onclick="addComment('${t.id}')">Отправить</button>
      </div>` : ''}
    </div>
    ${edit ? `<div style="margin-top:22px;"><button class="btn btn-danger btn-sm" onclick="askDeleteTask('${t.id}')">Удалить задачу</button></div>` : ''}
  `;
}
function toggleTaskDetail(id) { const t = state.tasks.find(x => String(x.id) === String(id)); if (!t) return; t.done = !t.done; if (t.done) t.reason = ''; render(); }
function saveReason(id) { const t = state.tasks.find(x => String(x.id) === String(id)); if (!t) return; t.reason = document.getElementById('reason-input').value.trim(); render(); }
function addComment(id) {
  const t = state.tasks.find(x => String(x.id) === String(id)); if (!t) return;
  const input = document.getElementById('comment-input'); const text = input.value.trim(); if (!text) return;
  const now = new Date();
  const time = `${now.getDate()} ${['янв','фев','мар','апр','мая','июн','июл','авг','сен','окт','ноя','дек'][now.getMonth()]}, ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
  t.comments.push({ author: 'Иван', text, time });
  input.value = ''; render();
}
async function addTaskPhotos(id, event) {
  const t = state.tasks.find(x => String(x.id) === String(id)); if (!t) return;
  const uploaded = await uploadFiles(event.target.files);
  uploaded.forEach(u => t.photos.push({ name: u.name, url: u.url }));
  event.target.value = '';
  render();
}
async function addTaskFiles(id, event) {
  const t = state.tasks.find(x => String(x.id) === String(id)); if (!t) return;
  const uploaded = await uploadFiles(event.target.files);
  uploaded.forEach(u => t.files.push({ name: u.name, size: u.size, url: u.url }));
  event.target.value = '';
  render();
}

/* ============ CHARACTERS (COMPACT TABLE) ============ */
function viewCharacters() {
  const list = state.characters;
  const known = list.filter(c => c.name).length;
  const strangers = list.filter(c => !c.name).length;
  const filter = ['all', 'named', 'unnamed'].includes(state.characterFilter) ? state.characterFilter : 'all';
  const filtered = list.filter(c => filter === 'all' || (filter === 'named' ? !!c.name : !c.name));
  return `
    <div class="page-head">
      <div class="page-head-left">
        <div class="page-title">Персонажи</div>
        <div class="page-sub">Те, кто мне что-то говорил — ${list.length} ${plural(list.length, 'персонаж', 'персонажа', 'персонажей')}</div>
      </div>
      <div class="page-actions">
        <button class="btn btn-primary" onclick="openCharacterModal()">+ Добавить</button>
      </div>
    </div>
    <div class="chips-row">
      <button type="button" class="chip ${filter==='all'?'active':''}" onclick="setCharacterFilter('all')"><span class="chip-dot gray"></span>Всего <b>${list.length}</b></button>
      <button type="button" class="chip ${filter==='named'?'active':''}" onclick="setCharacterFilter('named')"><span class="chip-dot accent"></span>С именем <b>${known}</b></button>
      <button type="button" class="chip ${filter==='unnamed'?'active':''}" onclick="setCharacterFilter('unnamed')"><span class="chip-dot blue"></span>Без имени <b>${strangers}</b></button>
    </div>
    ${list.length === 0 ? `
      <div class="empty">
        Пока никого нет.<br>
        <button class="btn btn-primary btn-sm" style="margin-top:14px;" onclick="openCharacterModal()">+ Добавить первого персонажа</button>
      </div>
    ` : filtered.length === 0 ? '<div class="empty">В этой группе пока нет персонажей</div>' : `
      <div class="chars-table-wrap">
        <table class="chars-table">
          <thead>
            <tr>
              <th style="width: 64px;">ID</th>
              <th style="width: 30%;">Имя</th>
              <th>Комментарий</th>
              <th style="width: 110px;">Упоминаний</th>
              <th style="width: 130px;">Создан</th>
              <th style="width: 60px;"></th>
            </tr>
          </thead>
          <tbody>
            ${filtered.map(c => {
              const mentions = charMentionsCount(c.id);
              const stranger = isStranger(c);
              const hasName = !!c.name;
              const primaryLabel = hasName ? c.name : 'Без имени';
              const secondaryLabel = hasName ? c.surname : '';
              const commentLabel = c.description || '—';
              return `
                <tr onclick="openCharacterModal(${c.id})">
                  <td><span class="chars-id">${c.id}</span></td>
                  <td>
                    <div class="chars-name-cell">
                      <div class="chars-avatar ${stranger?'stranger':''}">${charInitials(c)}</div>
                      <div class="chars-name-block">
                        <span class="chars-name ${!hasName?'stranger':''}">${primaryLabel}</span>${secondaryLabel ? `<span class="chars-surname-inline">${secondaryLabel}</span>` : ''}
                      </div>
                    </div>
                  </td>
                  <td>${commentLabel === '—' ? `<div class="chars-desc empty">—</div>` : `<div class="chars-desc">${commentLabel}</div>`}</td>
                  <td>
                    <span class="chars-mentions ${mentions === 0 ? 'zero' : ''}">
                      ${mentions} ${plural(mentions, 'раз', 'раза', 'раз')}
                    </span>
                  </td>
                  <td><span class="chars-date">${c.createdAt ? formatDate(c.createdAt) : '—'}</span></td>
                  <td>
                    <button class="chars-delete-btn" onclick="event.stopPropagation(); askDeleteCharacter(${c.id})" title="Удалить">${IC.trash}</button>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `}
  `;
}
function setCharacterFilter(filter) { state.characterFilter = filter; render(); }

/* ============ PERCEPTION ============ */
function viewPerception() {
  const tab = state.perceptionTab;
  const chainCount = state.nationalities.length;
  const compCount = state.compliments.length;
  const advCount = state.advice.length;
  return `
    <div class="page-head">
      <div class="page-head-left">
        <div class="page-title">Перцепция</div>
        <div class="page-sub">Что обо мне говорят и как меня видят другие</div>
      </div>
      <div class="page-actions">
        ${tab === 'chain' ? `<button class="btn btn-primary" onclick="openChainModal()">+ Запись</button>` : ''}
        ${tab === 'compliments' ? `<button class="btn btn-pink" onclick="openComplimentModal()">+ Комплимент</button>` : ''}
        ${tab === 'advice' ? `<button class="btn btn-amber" onclick="openAdviceModal()">+ Совет</button>` : ''}
      </div>
    </div>
    <div class="perception-tabs">
      <button class="perception-tab ${tab==='chain'?'active':''}" data-tab="chain" onclick="switchPerceptionTab('chain')">
        <span class="perception-tab-icon">${IC.chain}</span>
        Кем меня видят
        <span class="perception-tab-count">${chainCount}</span>
      </button>
      <button class="perception-tab ${tab==='compliments'?'active':''}" data-tab="compliments" onclick="switchPerceptionTab('compliments')">
        <span class="perception-tab-icon">${IC.heart}</span>
        Комплименты
        <span class="perception-tab-count">${compCount}</span>
      </button>
      <button class="perception-tab ${tab==='advice'?'active':''}" data-tab="advice" onclick="switchPerceptionTab('advice')">
        <span class="perception-tab-icon">${IC.bulb}</span>
        Советы
        <span class="perception-tab-count">${advCount}</span>
      </button>
    </div>
    <div class="tab-panel">
      ${tab === 'chain' ? renderChainPanel() : ''}
      ${tab === 'compliments' ? renderComplimentsPanel() : ''}
      ${tab === 'advice' ? renderAdvicePanel() : ''}
    </div>
  `;
}

function renderChainPanel() {
  const list = state.nationalities;
  const filtered = state.chainFilter === 'latest' ? list.slice(-1) : list;
  return `
    <div class="chips-row">
      <button type="button" class="chip ${state.chainFilter!=='latest'?'active':''}" onclick="setChainFilter('all')"><span class="chip-dot accent"></span>Вся цепочка <b>${list.length}</b></button>
      ${list.length > 0 ? `<button type="button" class="chip ${state.chainFilter==='latest'?'active':''}" onclick="setChainFilter('latest')"><span class="chip-dot gray"></span>Последняя: <b>${list[list.length-1].nationality}</b></button>` : ''}
    </div>
    ${list.length === 0 ? `
      <div class="empty">
        Пока никто не сказал, на кого ты похож.<br>
        <button class="btn btn-primary btn-sm" style="margin-top:14px;" onclick="openChainModal()">+ Добавить первую запись</button>
      </div>
    ` : `
      <div class="chain">
        ${filtered.map((n, i) => {
          const c = getChar(n.characterId);
          const initials = charInitials(c);
          const stranger = isStranger(c);
          return `
            <div class="chain-item" style="animation-delay:${i * 60}ms" onclick="openChainModal(${n.id})">
              <div class="chain-dot">${String(i+1).padStart(2,'0')}</div>
              <div class="chain-card">
                <div class="chain-top">
                  <div class="chain-nat">${n.nationality}</div>
                  ${n.date ? `<div class="chain-date">${formatDate(n.date)}</div>` : ''}
                </div>
                ${c ? `
                  <div class="chain-author">
                    <div class="chain-author-avatar ${stranger?'stranger':''}">${initials}</div>
                    ${charLabel(c)}
                  </div>
                ` : ''}
                ${n.note ? `<div class="chain-note">${n.note}</div>` : ''}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `}
  `;
}
function setChainFilter(filter) { state.chainFilter = filter; render(); }

function renderComplimentsPanel() {
  const list = state.compliments;
  const filtered = state.complimentFilter === 'latest' ? list.slice(-1) : list;
  return `
    <div class="chips-row">
      <button type="button" class="chip ${state.complimentFilter!=='latest'?'active':''}" onclick="setComplimentFilter('all')"><span class="chip-dot pink"></span>Всего <b>${list.length}</b></button>
      ${list.length > 0 ? `<button type="button" class="chip ${state.complimentFilter==='latest'?'active':''}" onclick="setComplimentFilter('latest')"><span class="chip-dot gray"></span>Последний: <b>«${truncate(list[list.length-1].text, 22)}»</b></button>` : ''}
    </div>
    ${list.length === 0 ? `
      <div class="empty">
        Пока никто тебе не сделал комплимент.<br>
        <button class="btn btn-pink btn-sm" style="margin-top:14px;" onclick="openComplimentModal()">+ Добавить первый</button>
      </div>
    ` : `
      <div class="compliments">
        ${filtered.map((c, i) => {
          const ch = getChar(c.characterId);
          const initials = charInitials(ch);
          const stranger = isStranger(ch);
          return `
            <div class="compliment-item" style="animation-delay:${i * 60}ms" onclick="openComplimentModal(${c.id})">
              <div class="compliment-dot">♥</div>
              <div class="compliment-card">
                <div class="compliment-text">${c.text}</div>
                <div class="compliment-meta">
                  ${ch ? `
                    <div class="compliment-author">
                      <div class="compliment-author-avatar ${stranger?'stranger':''}">${initials}</div>
                      ${charLabel(ch)}
                    </div>
                  ` : ''}
                  ${c.date ? `<div class="compliment-date">${formatDate(c.date)}</div>` : ''}
                </div>
                ${c.note ? `<div class="chain-note" style="margin-top:10px;">${c.note}</div>` : ''}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `}
  `;
}
function setComplimentFilter(filter) { state.complimentFilter = filter; render(); }

function renderAdvicePanel() {
  const list = state.advice;
  const applied = list.filter(a => a.status === 'applied').length;
  const considering = list.filter(a => a.status === 'considering').length;
  const rejected = list.filter(a => a.status === 'rejected').length;
  const statusLabel = { applied: 'Применил', considering: 'Обдумываю', rejected: 'Отклонил' };
  const statusIcon = { applied: '✓', considering: '⋯', rejected: '×' };
  const filter = ['all', 'applied', 'considering', 'rejected'].includes(state.adviceFilter) ? state.adviceFilter : 'all';
  const filtered = list.filter(a => filter === 'all' || a.status === filter);
  return `
    <div class="chips-row">
      <button type="button" class="chip ${filter==='all'?'active':''}" onclick="setAdviceFilter('all')"><span class="chip-dot amber"></span>Все <b>${list.length}</b></button>
      <button type="button" class="chip ${filter==='applied'?'active':''}" onclick="setAdviceFilter('applied')"><span class="chip-dot green"></span>Применил <b>${applied}</b></button>
      <button type="button" class="chip ${filter==='considering'?'active':''}" onclick="setAdviceFilter('considering')"><span class="chip-dot amber"></span>Обдумываю <b>${considering}</b></button>
      <button type="button" class="chip ${filter==='rejected'?'active':''}" onclick="setAdviceFilter('rejected')"><span class="chip-dot gray"></span>Отклонил <b>${rejected}</b></button>
    </div>
    ${list.length === 0 ? `
      <div class="empty">
        Пока никто тебе не давал советов.<br>
        <button class="btn btn-amber btn-sm" style="margin-top:14px;" onclick="openAdviceModal()">+ Добавить первый</button>
      </div>
    ` : `
      <div class="advice-list">
        ${filtered.length ? filtered.map((a, i) => {
          const ch = getChar(a.characterId);
          const initials = charInitials(ch);
          const stranger = isStranger(ch);
          return `
            <div class="advice-item" style="animation-delay:${i * 60}ms" onclick="openAdviceModal(${a.id})">
              <div class="advice-dot">${statusIcon[a.status] || '•'}</div>
              <div class="advice-card">
                <div class="advice-text">${a.text}</div>
                <div class="advice-meta">
                  <div class="advice-status ${a.status}">${statusLabel[a.status] || 'Без статуса'}</div>
                  ${ch ? `
                    <div class="advice-author">
                      <div class="advice-author-avatar ${stranger?'stranger':''}">${initials}</div>
                      ${charLabel(ch)}
                    </div>
                  ` : ''}
                  ${a.date ? `<div class="advice-date">${formatDate(a.date)}</div>` : ''}
                </div>
                ${a.note ? `<div class="chain-note" style="margin-top:10px;">${a.note}</div>` : ''}
              </div>
            </div>
          `;
        }).join('') : '<div class="empty-hint">В этой группе пока нет советов</div>'}
      </div>
    `}
  `;
}
function setAdviceFilter(filter) { state.adviceFilter = filter; render(); }

function truncate(s, n) { return s.length > n ? s.slice(0, n) + '…' : s; }
function plural(n, one, few, many) {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return few;
  return many;
}
function formatDate(d) {
  if (!d) return '';
  const parts = d.split('-');
  if (parts.length !== 3) return d;
  const months = ['янв','фев','мар','апр','мая','июн','июл','авг','сен','окт','ноя','дек'];
  const day = parseInt(parts[2], 10);
  const month = months[parseInt(parts[1], 10) - 1];
  return `${day} ${month} ${parts[0]}`;
}
function escapeHtml(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function postPhotoList(p) {
  if (Array.isArray(p.photos)) return p.photos;
  const n = typeof p.photos === 'number' ? p.photos : 0;
  return Array.from({ length: n }, () => ({ name: '', url: '' }));
}
function postLinkList(p) {
  return (Array.isArray(p.links) ? p.links : []).map(link => typeof link === 'string' ? link : link && link.url)
    .filter(Boolean).map(value => {
      try { const url = new URL(value); return ['http:', 'https:'].includes(url.protocol) ? { url: url.href } : null; }
      catch { return null; }
    }).filter(Boolean);
}

/* ============ PICKER ============ */
function pickerHTML(field, selectedId) {
  const c = selectedId ? getChar(selectedId) : null;
  const label = c ? charLabel(c) : 'Выбрать персонажа';
  const isEmpty = !c;
  const initials = c ? charInitials(c) : '?';
  const stranger = c ? isStranger(c) : false;
  const open = state.pickerOpen && state.pickerTargetField === field;
  return `
    <div class="picker ${open ? 'open' : ''}" id="picker-${field}">
      <div class="picker-trigger" onclick="togglePicker('${field}', event)">
        ${c ? `<div class="picker-avatar ${stranger?'stranger':''}">${initials}</div>` : ''}
        <div class="picker-label ${isEmpty ? 'empty' : ''}">${label}</div>
        <div class="picker-chevron">${IC.chevron}</div>
      </div>
      ${open ? renderPickerDropdown(field, selectedId) : ''}
      <input type="hidden" id="picker-value-${field}" value="${selectedId || ''}">
    </div>
  `;
}
function renderPickerDropdown(field, selectedId) {
  if (state.pickerNewMode) {
    return `
      <div class="picker-dropdown" onclick="event.stopPropagation()">
        <div class="picker-new">
          <div class="picker-new-head">
            <div class="picker-new-title">Новый персонаж</div>
            <button type="button" class="picker-new-back" onclick="backToPickerList(event)">← К списку</button>
          </div>
          <input id="new-char-name" type="text" placeholder="Имя (необязательно)" autofocus>
          <input id="new-char-surname" type="text" placeholder="Фамилия (необязательно)">
          <textarea id="new-char-desc" placeholder="Комментарий (кто это)"></textarea>
          <button type="button" class="btn btn-primary" style="padding:8px 12px; font-size:12.5px;" onclick="savePickerNewCharacter('${field}', event)">Создать и выбрать</button>
        </div>
      </div>
    `;
  }
  const q = (state.pickerQuery || '').toLowerCase().trim();
  let list = state.characters.slice();
  if (q) {
    list = list.filter(c => {
      const hay = (charFullName(c) + ' ' + (c.description || '')).toLowerCase();
      return hay.includes(q);
    });
  }
  const items = list.length === 0
    ? `<div class="picker-empty">Никого не найдено</div>`
    : list.map(c => {
        const selected = c.id === selectedId ? 'selected' : '';
        const initials = charInitials(c);
        const stranger = isStranger(c);
        const full = charFullName(c);
        const title = full || c.description || 'Без имени';
        const sub = full && c.description ? c.description : '';
        return `
          <div class="picker-option ${selected}" onclick="selectCharacterInPicker(${c.id}, '${field}', event)">
            <div class="picker-avatar ${stranger?'stranger':''}">${initials}</div>
            <div class="picker-option-body">
              <div class="picker-option-title ${!full ? 'empty' : ''}">${title}</div>
              ${sub ? `<div class="picker-option-sub">${sub}</div>` : ''}
            </div>
          </div>
        `;
      }).join('');
  return `
    <div class="picker-dropdown" onclick="event.stopPropagation()">
      <div class="picker-search">
        <input type="text" id="picker-search-${field}" placeholder="Поиск..." value="${state.pickerQuery || ''}" oninput="onPickerSearch(event)">
      </div>
      <div class="picker-list">${items}</div>
      <div class="picker-footer">
        <button type="button" class="picker-create" onclick="openPickerNewForm(event)">+ Создать нового персонажа</button>
      </div>
    </div>
  `;
}
function togglePicker(field, event) {
  event.stopPropagation();
  if (state.pickerOpen && state.pickerTargetField === field) {
    closePicker();
  } else {
    state.pickerOpen = true;
    state.pickerTargetField = field;
    state.pickerQuery = '';
    state.pickerNewMode = false;
    rerenderPickerOnly(field);
    setTimeout(() => {
      const inp = document.getElementById('picker-search-' + field);
      if (inp) inp.focus();
    }, 10);
  }
}
function closePicker() {
  state.pickerOpen = false;
  state.pickerTargetField = null;
  state.pickerQuery = '';
  state.pickerNewMode = false;
  document.querySelectorAll('.picker').forEach(el => {
    el.classList.remove('open');
    const dd = el.querySelector('.picker-dropdown');
    if (dd) dd.remove();
  });
}
function rerenderPickerOnly(field) {
  const wrapper = document.getElementById('picker-' + field);
  if (!wrapper) return;
  const currentSelected = document.getElementById('picker-value-' + field)?.value;
  wrapper.outerHTML = pickerHTML(field, currentSelected ? parseInt(currentSelected, 10) : null);
}
function onPickerSearch(event) {
  state.pickerQuery = event.target.value;
  const field = state.pickerTargetField;
  const wrapper = document.getElementById('picker-' + field);
  if (!wrapper) return;
  const selectedId = document.getElementById('picker-value-' + field)?.value;
  const dd = wrapper.querySelector('.picker-dropdown');
  if (dd) {
    dd.outerHTML = renderPickerDropdown(field, selectedId ? parseInt(selectedId, 10) : null);
    const inp = document.getElementById('picker-search-' + field);
    if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
  }
}
function selectCharacterInPicker(id, field, event) {
  event && event.stopPropagation();
  const wrapper = document.getElementById('picker-' + field);
  if (!wrapper) return;
  const hidden = document.getElementById('picker-value-' + field);
  if (hidden) hidden.value = id;
  wrapper.outerHTML = pickerHTML(field, id);
  closePicker();
}
function openPickerNewForm(event) {
  event && event.stopPropagation();
  state.pickerNewMode = true;
  const field = state.pickerTargetField;
  const wrapper = document.getElementById('picker-' + field);
  if (!wrapper) return;
  const selectedId = document.getElementById('picker-value-' + field)?.value;
  const dd = wrapper.querySelector('.picker-dropdown');
  if (dd) {
    dd.outerHTML = renderPickerDropdown(field, selectedId ? parseInt(selectedId, 10) : null);
    setTimeout(() => {
      const inp = document.getElementById('new-char-name');
      if (inp) inp.focus();
    }, 10);
  }
}
function backToPickerList(event) {
  event && event.stopPropagation();
  state.pickerNewMode = false;
  state.pickerQuery = '';
  const field = state.pickerTargetField;
  const wrapper = document.getElementById('picker-' + field);
  if (!wrapper) return;
  const selectedId = document.getElementById('picker-value-' + field)?.value;
  const dd = wrapper.querySelector('.picker-dropdown');
  if (dd) {
    dd.outerHTML = renderPickerDropdown(field, selectedId ? parseInt(selectedId, 10) : null);
    setTimeout(() => {
      const inp = document.getElementById('picker-search-' + field);
      if (inp) inp.focus();
    }, 10);
  }
}
function savePickerNewCharacter(field, event) {
  event && event.stopPropagation();
  const name = document.getElementById('new-char-name').value.trim();
  const surname = document.getElementById('new-char-surname').value.trim();
  const description = document.getElementById('new-char-desc').value.trim();
  if (!name && !description) { document.getElementById('new-char-desc').focus(); return; }
  const newChar = { id: Date.now(), name, surname, description, createdAt: new Date().toISOString().slice(0, 10) };
  state.characters.push(newChar);
  state.pickerNewMode = false;
  state.pickerQuery = '';
  const wrapper = document.getElementById('picker-' + field);
  if (!wrapper) return;
  const hidden = document.getElementById('picker-value-' + field);
  if (hidden) hidden.value = newChar.id;
  wrapper.outerHTML = pickerHTML(field, newChar.id);
  closePicker();
  queueSync();
}
document.addEventListener('click', (e) => {
  if (!state.pickerOpen) return;
  const target = e.target;
  if (target.closest('.picker')) return;
  closePicker();
});

/* ============ CHAIN MODAL ============ */
function openChainModal(id) {
  const edit = !!id;
  const n = edit ? state.nationalities.find(x => x.id === id) : { nationality: '', characterId: null, date: '', note: '' };
  if (!n) return;
  closePicker();
  const root = document.getElementById('modal-root');
  root.innerHTML = `
    <div class="modal-backdrop" onclick="closeModal(event)">
      <div class="modal-form" onclick="event.stopPropagation()">
        <h2>${edit ? 'Редактировать запись' : 'Новая запись'}</h2>
        <div class="form-group" style="margin-top:20px;">
          <label>Кем меня увидели</label>
          <input id="ch-nat" type="text" placeholder="Например: Итальянец" value="${n.nationality}" autofocus>
        </div>
        <div class="form-group">
          <label>Кто это сказал</label>
          ${pickerHTML('ch', n.characterId || null)}
        </div>
        <div class="form-group">
          <label>Дата (необязательно)</label>
          <input id="ch-date" type="date" value="${n.date || ''}">
        </div>
        <div class="form-group">
          <label>Заметка (необязательно)</label>
          <textarea id="ch-note" placeholder="Обстоятельства, контекст...">${n.note || ''}</textarea>
        </div>
        <div class="modal-form-actions">
          ${edit ? `<button class="btn btn-danger" onclick="deleteChain(${id})">Удалить</button>` : ''}
          <button class="btn btn-ghost" onclick="closeModal()">Отмена</button>
          <button class="btn btn-primary" onclick="saveChain(${edit ? id : 'null'})">${edit ? 'Сохранить' : 'Добавить'}</button>
        </div>
      </div>
    </div>
  `;
  document.body.style.overflow = 'hidden';
}
function saveChain(id) {
  const nat = document.getElementById('ch-nat').value.trim();
  if (!nat) { document.getElementById('ch-nat').focus(); return; }
  const characterIdVal = document.getElementById('picker-value-ch').value;
  const characterId = characterIdVal ? parseInt(characterIdVal, 10) : null;
  const date = document.getElementById('ch-date').value;
  const note = document.getElementById('ch-note').value.trim();
  if (id) {
    const n = state.nationalities.find(x => x.id === id);
    if (n) { n.nationality = nat; n.characterId = characterId; n.date = date; n.note = note; }
  } else {
    state.nationalities.push({ id: Date.now(), nationality: nat, characterId, date, note });
  }
  closeModal(); render();
}
function deleteChain(id) {
  state.nationalities = state.nationalities.filter(x => x.id !== id);
  closeModal(); render();
}

/* ============ COMPLIMENT MODAL ============ */
function openComplimentModal(id) {
  const edit = !!id;
  const c = edit ? state.compliments.find(x => x.id === id) : { text: '', characterId: null, date: '', note: '' };
  if (!c) return;
  closePicker();
  const root = document.getElementById('modal-root');
  root.innerHTML = `
    <div class="modal-backdrop" onclick="closeModal(event)">
      <div class="modal-form" onclick="event.stopPropagation()">
        <h2>${edit ? 'Редактировать комплимент' : 'Новый комплимент'}</h2>
        <div class="form-group" style="margin-top:20px;">
          <label>Что сказали</label>
          <textarea id="cp-text" placeholder="Например: У тебя отличное чувство стиля" autofocus style="min-height:90px;">${c.text}</textarea>
        </div>
        <div class="form-group">
          <label>Кто сказал</label>
          ${pickerHTML('cp', c.characterId || null)}
        </div>
        <div class="form-group">
          <label>Дата (необязательно)</label>
          <input id="cp-date" type="date" value="${c.date || ''}">
        </div>
        <div class="form-group">
          <label>Заметка (необязательно)</label>
          <textarea id="cp-note" placeholder="Обстоятельства, контекст...">${c.note || ''}</textarea>
        </div>
        <div class="modal-form-actions">
          ${edit ? `<button class="btn btn-danger" onclick="deleteCompliment(${id})">Удалить</button>` : ''}
          <button class="btn btn-ghost" onclick="closeModal()">Отмена</button>
          <button class="btn btn-pink" onclick="saveCompliment(${edit ? id : 'null'})">${edit ? 'Сохранить' : 'Добавить'}</button>
        </div>
      </div>
    </div>
  `;
  document.body.style.overflow = 'hidden';
}
function saveCompliment(id) {
  const text = document.getElementById('cp-text').value.trim();
  if (!text) { document.getElementById('cp-text').focus(); return; }
  const characterIdVal = document.getElementById('picker-value-cp').value;
  const characterId = characterIdVal ? parseInt(characterIdVal, 10) : null;
  const date = document.getElementById('cp-date').value;
  const note = document.getElementById('cp-note').value.trim();
  if (id) {
    const c = state.compliments.find(x => x.id === id);
    if (c) { c.text = text; c.characterId = characterId; c.date = date; c.note = note; }
  } else {
    state.compliments.push({ id: Date.now(), text, characterId, date, note });
  }
  closeModal(); render();
}
function deleteCompliment(id) {
  state.compliments = state.compliments.filter(x => x.id !== id);
  closeModal(); render();
}

/* ============ ADVICE MODAL ============ */
function openAdviceModal(id) {
  const edit = !!id;
  const a = edit ? state.advice.find(x => x.id === id) : { text: '', characterId: null, date: '', note: '', status: 'considering' };
  if (!a) return;
  closePicker();
  const root = document.getElementById('modal-root');
  root.innerHTML = `
    <div class="modal-backdrop" onclick="closeModal(event)">
      <div class="modal-form" onclick="event.stopPropagation()">
        <h2>${edit ? 'Редактировать совет' : 'Новый совет'}</h2>
        <div class="form-group" style="margin-top:20px;">
          <label>Совет</label>
          <textarea id="ad-text" placeholder="Например: Не откладывай важные дела" autofocus style="min-height:90px;">${a.text}</textarea>
        </div>
        <div class="form-group">
          <label>Статус</label>
          <div class="status-picker" id="ad-status-picker">
            <div class="status-pick ${a.status==='considering'?'active':''}" data-status="considering" onclick="pickStatus('considering')">Обдумываю</div>
            <div class="status-pick ${a.status==='applied'?'active':''}" data-status="applied" onclick="pickStatus('applied')">Применил</div>
            <div class="status-pick ${a.status==='rejected'?'active':''}" data-status="rejected" onclick="pickStatus('rejected')">Отклонил</div>
          </div>
          <input type="hidden" id="ad-status" value="${a.status}">
        </div>
        <div class="form-group">
          <label>Кто дал совет</label>
          ${pickerHTML('ad', a.characterId || null)}
        </div>
        <div class="form-group">
          <label>Дата (необязательно)</label>
          <input id="ad-date" type="date" value="${a.date || ''}">
        </div>
        <div class="form-group">
          <label>Заметка (необязательно)</label>
          <textarea id="ad-note" placeholder="Обстоятельства, контекст...">${a.note || ''}</textarea>
        </div>
        <div class="modal-form-actions">
          ${edit ? `<button class="btn btn-danger" onclick="deleteAdvice(${id})">Удалить</button>` : ''}
          <button class="btn btn-ghost" onclick="closeModal()">Отмена</button>
          <button class="btn btn-amber" onclick="saveAdvice(${edit ? id : 'null'})">${edit ? 'Сохранить' : 'Добавить'}</button>
        </div>
      </div>
    </div>
  `;
  document.body.style.overflow = 'hidden';
}
function pickStatus(status) {
  document.getElementById('ad-status').value = status;
  document.querySelectorAll('#ad-status-picker .status-pick').forEach(el => {
    el.classList.toggle('active', el.dataset.status === status);
  });
}
function saveAdvice(id) {
  const text = document.getElementById('ad-text').value.trim();
  if (!text) { document.getElementById('ad-text').focus(); return; }
  const characterIdVal = document.getElementById('picker-value-ad').value;
  const characterId = characterIdVal ? parseInt(characterIdVal, 10) : null;
  const date = document.getElementById('ad-date').value;
  const note = document.getElementById('ad-note').value.trim();
  const status = document.getElementById('ad-status').value;
  if (id) {
    const a = state.advice.find(x => x.id === id);
    if (a) { a.text = text; a.characterId = characterId; a.date = date; a.note = note; a.status = status; }
  } else {
    state.advice.push({ id: Date.now(), text, characterId, date, note, status });
  }
  closeModal(); render();
}
function deleteAdvice(id) {
  state.advice = state.advice.filter(x => x.id !== id);
  closeModal(); render();
}

/* ============ CHARACTER MODAL ============ */
function openCharacterModal(id) {
  const edit = !!id;
  const c = edit ? state.characters.find(x => x.id === id) : { name: '', surname: '', description: '' };
  if (!c) return;
  const mentions = edit ? charMentionsCount(id) : 0;
  const root = document.getElementById('modal-root');
  root.innerHTML = `
    <div class="modal-backdrop" onclick="closeModal(event)">
      <div class="modal-form" onclick="event.stopPropagation()">
        <h2>${edit ? 'Редактировать персонажа' : 'Новый персонаж'}</h2>
        <div class="form-group" style="margin-top:20px;">
          <label>Имя ${!edit ? '(можно оставить пустым, если незнакомец)' : ''}</label>
          <input id="cr-name" type="text" placeholder="Например: Мария" value="${c.name || ''}" autofocus>
        </div>
        <div class="form-group">
          <label>Фамилия (необязательно)</label>
          <input id="cr-surname" type="text" placeholder="Например: Иванова" value="${c.surname || ''}">
        </div>
        <div class="form-group">
          <label>Комментарий</label>
          <textarea id="cr-desc" placeholder="Кто это или как выглядит (например «Подруга с универа» / «Мужчина в метро, лет 50»)">${c.description || ''}</textarea>
        </div>
        ${edit && mentions > 0 ? `
          <div style="padding: 10px 12px; background: var(--accent-soft); border-radius: 10px; font-size: 12.5px; color: var(--accent); font-weight: 600; margin-top: 4px;">
            Упоминается в ${mentions} ${plural(mentions, 'записи', 'записях', 'записях')}
          </div>
        ` : ''}
        <div class="modal-form-actions">
          ${edit ? `<button class="btn btn-danger" onclick="askDeleteCharacter(${id})">Удалить</button>` : ''}
          <button class="btn btn-ghost" onclick="closeModal()">Отмена</button>
          <button class="btn btn-primary" onclick="saveCharacter(${edit ? id : 'null'})">${edit ? 'Сохранить' : 'Добавить'}</button>
        </div>
      </div>
    </div>
  `;
  document.body.style.overflow = 'hidden';
  setTimeout(() => {
    const inp = document.getElementById('cr-name');
    if (inp) inp.focus();
  }, 30);
}
function saveCharacter(id) {
  const name = document.getElementById('cr-name').value.trim();
  const surname = document.getElementById('cr-surname').value.trim();
  const description = document.getElementById('cr-desc').value.trim();
  if (!name && !description) { document.getElementById('cr-desc').focus(); return; }
  if (id) {
    const c = state.characters.find(x => x.id === id);
    if (c) { c.name = name; c.surname = surname; c.description = description; }
  } else {
    state.characters.push({ id: Date.now(), name, surname, description, createdAt: new Date().toISOString().slice(0, 10) });
  }
  closeModal(); render();
}
function askDeleteCharacter(id) {
  const c = state.characters.find(x => x.id === id);
  if (!c) return;
  const mentions = charMentionsCount(id);
  const root = document.getElementById('modal-root');
  root.innerHTML = `
    <div class="modal-backdrop" onclick="closeModal(event)">
      <div class="modal-confirm" onclick="event.stopPropagation()">
        <div class="confirm-icon">×</div>
        <h3>Удалить персонажа?</h3>
        <p>${mentions > 0
          ? `«${charLabel(c)}» упоминается в ${mentions} ${plural(mentions, 'записи', 'записях', 'записях')}. Записи останутся, но без автора.`
          : `«${charLabel(c)}» будет удалён.`}</p>
        <div class="actions">
          <button class="btn btn-ghost" onclick="closeModal()">Отмена</button>
          <button class="btn btn-danger" onclick="confirmDeleteCharacter(${id})">Удалить</button>
        </div>
      </div>
    </div>
  `;
  document.body.style.overflow = 'hidden';
}
function confirmDeleteCharacter(id) {
  state.characters = state.characters.filter(x => x.id !== id);
  state.nationalities.forEach(n => { if (n.characterId === id) n.characterId = null; });
  state.compliments.forEach(c => { if (c.characterId === id) c.characterId = null; });
  state.advice.forEach(a => { if (a.characterId === id) a.characterId = null; });
  closeModal(); render();
}

/* ============ POSTS ADMIN ============ */
function viewPostsAdmin() {
  const filter = ['all', 'visible', 'hidden'].includes(state.postFilter) ? state.postFilter : 'all';
  const filteredPosts = orderedProjects(state.posts.filter(p => filter === 'all' || (filter === 'visible' ? p.visible : !p.visible)));
  return `
    <div class="page-head">
      <div class="page-head-left">
        <div class="page-title">Публикации</div>
        <div class="page-sub">Все проекты и кейсы — ${state.posts.length}</div>
      </div>
      <div class="page-actions">
        <button class="btn btn-primary" onclick="openPostModal()">+ Новая публикация</button>
        <div class="live-badge"><span class="live-dot"></span>Опубликовано</div>
      </div>
    </div>
    <div class="chips-row">
      <button type="button" class="chip ${filter==='all'?'active':''}" aria-pressed="${filter==='all'}" onclick="setPostFilter('all')"><span class="chip-dot gray"></span>Все <b>${state.posts.length}</b></button>
      <button type="button" class="chip ${filter==='visible'?'active':''}" aria-pressed="${filter==='visible'}" onclick="setPostFilter('visible')"><span class="chip-dot green"></span>Видно гостям <b>${state.posts.filter(p=>p.visible).length}</b></button>
      <button type="button" class="chip ${filter==='hidden'?'active':''}" aria-pressed="${filter==='hidden'}" onclick="setPostFilter('hidden')"><span class="chip-dot amber"></span>Скрыто <b>${state.posts.filter(p=>!p.visible).length}</b></button>
    </div>
    ${filteredPosts.length === 0 ? `<div class="empty">${state.posts.length===0?'Пока нет публикаций':filter==='hidden'?'Нет скрытых публикаций':'Нет публикаций в этой группе'}</div>` : `<div class="feed">${filteredPosts.map((p, i) => adminPostHTML(p, i)).join('')}</div>`}
  `;
}
function setPostFilter(filter) { state.postFilter = filter; render(); }
function adminPostHTML(p, i) {
  return `
    <div class="admin-post" style="animation-delay:${i * 40}ms">
      ${cardHTML(p, i)}
      <div class="admin-post-bar">
        <button class="btn btn-ghost btn-sm" onclick="event.stopPropagation(); openPostModal(${p.id})">Ред.</button>
        <button class="btn btn-danger btn-sm" onclick="event.stopPropagation(); askDeletePost(${p.id})">Удалить</button>
        <label class="switch" title="Показывать гостям">
          <input type="checkbox" ${p.visible ? 'checked' : ''} onchange="event.stopPropagation(); togglePostVisible(${p.id}, this)">
          <span class="slider"></span>
        </label>
      </div>
    </div>
  `;
}
let postDraft = null;
let postPhotoPointerDrag = null;
let postPhotoAutoScrollTimer = null;
let postPhotoAutoScrollDirection = 0;
function openPostModal(id) {
  const edit = !!id;
  const p = edit ? state.posts.find(x => x.id === id) : null;
  if (edit && !p) return;
  postDraft = {
    id: edit ? p.id : null,
    title: edit ? p.title : '',
    desc: edit ? p.desc : '',
    fullDescription: edit ? p.fullDescription || '' : '',
    cover: edit ? (typeof p.cover === 'string' ? p.cover : p.cover && p.cover.url) || '' : '',
    technologies: edit ? (Array.isArray(p.technologies) ? p.technologies.join(', ') : p.technologies || '') : '',
    order: edit ? Number(p.order) || state.posts.indexOf(p) + 1 : Math.max(0, ...state.posts.map((project,index)=>Number(project.order)||index+1)) + 1,
    visible: edit ? p.visible : true,
    photos: edit ? [...postPhotoList(p)] : [],
    links: edit ? postLinkList(p).map(link => link.url) : [],
  };
  const root = document.getElementById('modal-root');
  root.innerHTML = `
    <div class="modal-backdrop" onclick="closeModal(event)">
      <div class="modal-form" onclick="event.stopPropagation()">
        <h2>${edit ? 'Редактировать публикацию' : 'Новая публикация'}</h2>
        <div class="form-group" style="margin-top:20px;">
          <label>Название</label>
          <input id="pt-title" value="${escapeHtml(postDraft.title)}" placeholder="Название проекта" autofocus>
        </div>
        <div class="form-group">
          <label>Описание</label>
          <textarea id="pt-desc" placeholder="Что это за проект, что делал...">${escapeHtml(postDraft.desc)}</textarea>
        </div>
        <div class="form-group">
          <label>Полное описание <span class="form-hint">Необязательно</span></label>
          <textarea id="pt-full-desc" placeholder="Подробности проекта, процесс и результат">${escapeHtml(postDraft.fullDescription)}</textarea>
        </div>
        <div class="form-group">
          <label>Обложка <span class="form-hint">Можно выбрать отдельное изображение или использовать первое фото</span></label>
          <div class="post-cover-editor"><div class="post-cover-preview" id="pt-cover-preview"></div><label class="upload-btn">Загрузить обложку<input type="file" accept="image/*" onchange="uploadPostCover(event)"></label><button class="btn btn-ghost btn-sm" type="button" onclick="useFirstPostPhoto()">Первое фото</button></div>
        </div>
        <div class="form-group">
          <label>Фотографии</label>
          <div class="upload-row"><label class="upload-btn">+ Добавить фото<input type="file" accept="image/*" multiple onchange="addPostPhotos(event)"></label></div>
          <div class="attach-grid" id="pt-photos" ondragover="handlePostPhotoDragOver(event)" ondragleave="leavePostPhotoDrag(event)"></div>
        </div>
        <div class="form-group">
          <label>Технологии или теги <span class="form-hint">Разделяйте запятыми</span></label>
          <input id="pt-technologies" value="${escapeHtml(postDraft.technologies)}" placeholder="Например: React, Node.js, Figma">
        </div>
        <div class="form-group">
          <label>Порядок отображения</label>
          <input id="pt-order" type="number" min="1" step="1" value="${postDraft.order}">
        </div>
        <div class="form-group">
          <label>Ссылки</label>
          <div class="post-links-editor" id="pt-links"></div>
          <button class="upload-btn" type="button" onclick="addPostLink()">+ Добавить ссылку</button>
        </div>
        <div class="form-group">
          <label>Видно гостям</label>
          <label class="switch"><input type="checkbox" id="pt-visible" ${postDraft.visible ? 'checked' : ''}><span class="slider"></span></label>
        </div>
        <div class="modal-form-actions">
          ${edit ? `<button class="btn btn-danger" onclick="askDeletePost(${p.id})">Удалить</button>` : ''}
          <button class="btn btn-ghost" onclick="closeModal()">Отмена</button>
          <button class="btn btn-primary" onclick="savePost()">${edit ? 'Сохранить' : 'Опубликовать'}</button>
        </div>
      </div>
    </div>
  `;
  document.body.style.overflow = 'hidden';
  renderPostPhotoDraft();
  renderPostLinkDraft();
  renderPostCoverDraft();
}
function renderPostCoverDraft() {
  const preview = document.getElementById('pt-cover-preview');
  if (!preview || !postDraft) return;
  const cover = postDraft.cover || (postDraft.photos.find(photo => photo.url) || {}).url;
  preview.innerHTML = cover ? `<img src="${escapeHtml(cover)}" alt="Предпросмотр обложки">` : '<span>Выберите обложку</span>';
}
async function uploadPostCover(event) {
  if (!postDraft) return;
  const uploaded = await uploadFiles(event.target.files, 'public');
  event.target.value = '';
  if (!uploaded.length || !uploaded[0].url) { alert('Не удалось загрузить обложку'); return; }
  postDraft.cover = uploaded[0].url;
  renderPostCoverDraft();
}
function useFirstPostPhoto() { if (!postDraft) return; postDraft.cover = (postDraft.photos.find(photo => photo.url) || {}).url || ''; renderPostCoverDraft(); }
function renderPostLinkDraft() {
  const el = document.getElementById('pt-links'); if (!el || !postDraft) return;
  el.innerHTML = postDraft.links.map((url, i) => `<div class="post-link-draft"><span class="share-link-icon">↗</span><input type="url" id="pt-link-${i}" value="${escapeHtml(url)}" placeholder="https://example.com" oninput="postDraft.links[${i}]=this.value"><button type="button" class="share-remove" onclick="removePostLink(${i})" aria-label="Удалить ссылку">×</button></div>`).join('');
}
function addPostLink() { if (!postDraft) return; postDraft.links.push(''); renderPostLinkDraft(); document.getElementById(`pt-link-${postDraft.links.length - 1}`)?.focus(); }
function removePostLink(index) { if (!postDraft) return; postDraft.links.splice(index, 1); renderPostLinkDraft(); }
function renderPostPhotoDraft() {
  const el = document.getElementById('pt-photos'); if (!el || !postDraft) return;
  el.innerHTML = postDraft.photos.length === 0
    ? '<div class="empty-hint">Пока нет фотографий</div>'
    : postDraft.photos.map((ph, i) => `
        <div class="attach-photo" draggable="true" ondragstart="startPostPhotoDrag(event,${i})" ondrop="dropPostPhoto(event,${i})" ondragend="finishPostPhotoDrag()">
          ${ph.url ? `<img src="${escapeHtml(ph.url)}" alt="" onclick="previewPostPhoto(${i})" title="Посмотреть фото">` : (escapeHtml(ph.name) || 'Фото')}
          <span class="attach-photo-index">Фото ${String(i + 1).padStart(2, '0')}</span>
          <div class="attach-photo-actions"><button class="attach-photo-drag" type="button" onpointerdown="beginPostPhotoPointerDrag(event,${i})" onkeydown="if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();movePostPhoto(${i},event.key==='ArrowLeft'?-1:1)}" title="Перетащить фото" aria-label="Перетащить фото">⠿</button><button class="attach-photo-rm" type="button" onclick="removePostPhoto(${i})" title="Убрать фото" aria-label="Удалить фото">×</button></div>
        </div>
      `).join('');
  renderPostCoverDraft();
}
function reorderPostPhoto(from, to) {
  if (!postDraft || from === to || from < 0 || to < 0 || from >= postDraft.photos.length || to >= postDraft.photos.length) return;
  const [photo] = postDraft.photos.splice(from, 1);
  postDraft.photos.splice(to, 0, photo);
  renderPostPhotoDraft();
}
function startPostPhotoDrag(event, index) {
  event.dataTransfer.effectAllowed = 'move';
  event.dataTransfer.setData('text/plain', String(index));
  event.currentTarget.classList.add('dragging');
}
function setPostPhotoAutoScroll(clientX) {
  const list = document.getElementById('pt-photos');
  if (!list) return;
  const rect = list.getBoundingClientRect();
  const edge = Math.min(58, rect.width * 0.16);
  postPhotoAutoScrollDirection = clientX < rect.left + edge ? -1 : clientX > rect.right - edge ? 1 : 0;
  if (postPhotoAutoScrollDirection && !postPhotoAutoScrollTimer) {
    postPhotoAutoScrollTimer = setInterval(() => {
      const currentList = document.getElementById('pt-photos');
      if (!currentList || !postPhotoAutoScrollDirection) return stopPostPhotoAutoScroll();
      currentList.scrollLeft += postPhotoAutoScrollDirection * 12;
    }, 16);
  } else if (!postPhotoAutoScrollDirection) stopPostPhotoAutoScroll();
}
function stopPostPhotoAutoScroll() {
  if (postPhotoAutoScrollTimer) clearInterval(postPhotoAutoScrollTimer);
  postPhotoAutoScrollTimer = null;
  postPhotoAutoScrollDirection = 0;
}
function handlePostPhotoDragOver(event) {
  event.preventDefault();
  if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
  setPostPhotoAutoScroll(event.clientX);
  document.querySelectorAll('#pt-photos .attach-photo.drop-target').forEach(photo => photo.classList.remove('drop-target'));
  event.target.closest('#pt-photos .attach-photo')?.classList.add('drop-target');
}
function leavePostPhotoDrag(event) {
  if (!event.currentTarget.contains(event.relatedTarget)) {
    stopPostPhotoAutoScroll();
    document.querySelectorAll('#pt-photos .attach-photo.drop-target').forEach(photo => photo.classList.remove('drop-target'));
  }
}
function dropPostPhoto(event, targetIndex) {
  event.preventDefault();
  const from = Number(event.dataTransfer.getData('text/plain'));
  finishPostPhotoDrag();
  reorderPostPhoto(from, targetIndex);
}
function finishPostPhotoDrag() { stopPostPhotoAutoScroll(); clearPostPhotoDrag(); }
function clearPostPhotoDrag() {
  document.querySelectorAll('#pt-photos .attach-photo').forEach(photo => photo.classList.remove('dragging', 'drop-target'));
}
function beginPostPhotoPointerDrag(event, index) {
  if (event.pointerType === 'mouse' || !postDraft) return;
  event.preventDefault();
  postPhotoPointerDrag = { index, pointerId: event.pointerId };
  event.currentTarget.closest('.attach-photo')?.classList.add('dragging');
  document.addEventListener('pointermove', movePostPhotoPointer, { passive: false });
  document.addEventListener('pointerup', finishPostPhotoPointer, { once: true });
  document.addEventListener('pointercancel', finishPostPhotoPointer, { once: true });
}
function movePostPhotoPointer(event) {
  if (!postPhotoPointerDrag || event.pointerId !== postPhotoPointerDrag.pointerId) return;
  event.preventDefault();
  setPostPhotoAutoScroll(event.clientX);
  document.querySelectorAll('#pt-photos .attach-photo.drop-target').forEach(photo => photo.classList.remove('drop-target'));
  document.elementFromPoint(event.clientX, event.clientY)?.closest('#pt-photos .attach-photo')?.classList.add('drop-target');
}
function finishPostPhotoPointer(event) {
  if (!postPhotoPointerDrag || event.pointerId !== postPhotoPointerDrag.pointerId) return;
  document.removeEventListener('pointermove', movePostPhotoPointer);
  const target = document.elementFromPoint(event.clientX, event.clientY)?.closest('#pt-photos .attach-photo');
  const targetIndex = target ? Array.from(document.querySelectorAll('#pt-photos .attach-photo')).indexOf(target) : -1;
  const from = postPhotoPointerDrag.index;
  postPhotoPointerDrag = null;
  finishPostPhotoDrag();
  if (targetIndex >= 0) reorderPostPhoto(from, targetIndex);
}
function movePostPhoto(index, direction) {
  if (!postDraft) return;
  const target = index + direction;
  reorderPostPhoto(index, target);
}
function previewPostPhoto(index) {
  const photo = postDraft && postDraft.photos[index];
  if (!photo || !photo.url || document.getElementById('post-photo-preview-overlay')) return;
  const overlay = document.createElement('div');
  overlay.id = 'post-photo-preview-overlay';
  overlay.className = 'post-photo-preview-overlay';
  overlay.innerHTML = `<button type="button" class="post-photo-preview-close" aria-label="Закрыть предпросмотр" onclick="closeModal()">×</button><img src="${escapeHtml(photo.url)}" alt="Предпросмотр фотографии">`;
  overlay.addEventListener('click', event => { if (event.target === overlay) closeModal(); });
  document.body.appendChild(overlay);
}
function removePostPhoto(idx) {
  if (!postDraft) return;
  postDraft.photos.splice(idx, 1);
  renderPostPhotoDraft();
}
async function addPostPhotos(event) {
  if (!postDraft) return;
  const uploaded = await uploadFiles(event.target.files, 'public');
  uploaded.forEach(u => postDraft.photos.push({ name: u.name, url: u.url }));
  event.target.value = '';
  renderPostPhotoDraft();
}
function savePost() {
  if (!postDraft) return;
  const title = document.getElementById('pt-title').value.trim();
  if (!title) { document.getElementById('pt-title').focus(); return; }
  const desc = document.getElementById('pt-desc').value.trim();
  const fullDescription = document.getElementById('pt-full-desc').value.trim();
  const cover = postDraft.cover;
  const technologies = document.getElementById('pt-technologies').value.split(',').map(tag=>tag.trim()).filter(Boolean);
  const order = Math.max(1, Number(document.getElementById('pt-order').value) || state.posts.length + 1);
  const visible = document.getElementById('pt-visible').checked;
  const photos = postDraft.photos;
  const links = postDraft.links.map(url => url.trim()).filter(Boolean).map(url => {
    try {
      const parsed = new URL(url);
      return ['http:', 'https:'].includes(parsed.protocol) ? { url: parsed.href } : null;
    } catch { return null; }
  });
  if (links.length !== postDraft.links.map(url => url.trim()).filter(Boolean).length) {
    alert('Проверьте ссылки: используйте адреса, начинающиеся с http:// или https://.');
    return;
  }
  if (postDraft.id) {
    const p = state.posts.find(x => x.id === postDraft.id);
    if (p) { p.title = title; p.desc = desc; p.fullDescription = fullDescription; p.cover = cover; p.technologies = technologies; p.order = order; p.visible = visible; p.photos = photos; p.links = links; p.author = p.author || getPublicAuthor(); }
  } else {
    state.posts.push({ id: Date.now(), title, desc: desc || '', fullDescription, cover, technologies, order, photos, links, visible, author: getPublicAuthor() });
  }
  postDraft = null;
  closeModal(); render();
}
function togglePostVisible(id, checkbox) {
  const p = state.posts.find(x => x.id === id); if (!p) return;
  p.visible = !p.visible;
  if (checkbox) checkbox.checked = p.visible;
  queueSync(); render();
}
function askDeletePost(id) {
  const p = state.posts.find(x => x.id === id); if (!p) return;
  const root = document.getElementById('modal-root');
  root.innerHTML = `
    <div class="modal-backdrop" onclick="closeModal(event)">
      <div class="modal-confirm" onclick="event.stopPropagation()">
        <div class="confirm-icon">×</div>
        <h3>Удалить публикацию?</h3>
        <p>«${escapeHtml(p.title)}» будет удалена навсегда.</p>
        <div class="actions">
          <button class="btn btn-ghost" onclick="closeModal()">Отмена</button>
          <button class="btn btn-danger" onclick="confirmDeletePost(${id})">Удалить</button>
        </div>
      </div>
    </div>
  `;
  document.body.style.overflow = 'hidden';
}
function confirmDeletePost(id) {
  state.posts = state.posts.filter(x => x.id !== id);
  if (state.currentPost && state.currentPost.id === id) state.currentPost = null;
  postDraft = null;
  closeModal(); render();
}

/* ============ POST VIEW ============ */
function openPost(id) {
  stopAllPreviews();
  state.postReturnPage = ['home','projects'].includes(state.page) ? state.page : 'posts-admin';
  state.postReturnScroll = ['home','projects'].includes(state.postReturnPage) ? window.scrollY : 0;
  state.currentPost = state.posts.find(p => String(p.id) === String(id));
  if (!state.currentPost) return;
  go('post');
}
function returnFromPost() {
  const page = state.postReturnPage || 'home';
  state.page = page; render();
  requestAnimationFrame(() => window.scrollTo({ top: ['home','projects'].includes(page) ? state.postReturnScroll : 0, behavior: 'auto' }));
}
function viewPost() {
  const p = state.currentPost || state.posts[0];
  if (!p) return '<div class="empty">Публикация не найдена</div>';
  const photos = projectGalleryPhotos(p);
  const links = postLinkList(p);
  const n = photos.length;
  const count = Math.max(n, 1);
  const technologies = Array.isArray(p.technologies) ? p.technologies : String(p.technologies || '').split(',').map(tag=>tag.trim()).filter(Boolean);
  const slides = n === 0
    ? `<div class="post-img"><span class="post-img-label">${escapeHtml(p.title)}</span></div>`
    : photos.map((ph, i) => `<div class="post-img">${ph.url ? `<img ${i===0 ? `src="${escapeHtml(ph.url)}"` : `data-src="${escapeHtml(ph.url)}"`} alt="${escapeHtml(p.title)} — фото ${i+1}" loading="lazy" decoding="async">` : `<span class="post-img-label">Фото ${String(i+1).padStart(2,'0')} / ${String(n).padStart(2,'0')}</span>`}</div>`).join('');
  return `
    <button class="breadcrumb" type="button" onclick="returnFromPost()">← Назад</button>
    <div class="post-viewer">
      ${state.user === 'admin' && !state.guestMode && n ? `<button class="post-photo-delete" type="button" onclick="deleteCurrentPostPhoto()" title="Удалить эту фотографию" aria-label="Удалить эту фотографию">${IC.trash}</button>` : ''}
      <button class="nav-arrow nav-prev" id="btnPrev" onclick="slide(-1)">‹</button>
      <button class="nav-arrow nav-next" id="btnNext" onclick="slide(1)">›</button>
      <div class="post-gallery" id="gallery" tabindex="0" role="region" aria-label="Фотографии проекта" onkeydown="if(event.key==='ArrowLeft'){event.preventDefault();slide(-1)}else if(event.key==='ArrowRight'){event.preventDefault();slide(1)}">
        ${slides}
      </div>
    </div>
    <div class="viewer-meta">
      <div class="dots" id="dots">
        ${Array.from({length: count}).map((_, i) => `<div class="dot ${i===0?'active':''}" onclick="goToSlide(${i})"></div>`).join('')}
      </div>
      <div class="counter"><span id="curNum">01</span> / ${String(count).padStart(2,'0')}</div>
    </div>
    <div class="post-body" style="margin-top:20px;">
      ${renderAuthorLink(p.author, 'post-author-large')}
      <h1>${escapeHtml(p.title)}</h1>
      ${p.desc ? `<p>${escapeHtml(p.desc)}</p>` : ''}
      ${p.fullDescription ? `<div class="post-full-description">${escapeHtml(p.fullDescription).replace(/\n/g,'<br>')}</div>` : ''}
      ${technologies.length ? `<div class="post-technology-list">${technologies.map(technology=>`<span>${escapeHtml(technology)}</span>`).join('')}</div>` : ''}
      ${links.length ? `<div class="post-link-list">${links.map(link => `<a class="post-link-item" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer"><span class="post-link-icon">↗</span><span><strong>${escapeHtml(shareLinkLabel(link.url))}</strong><small>${escapeHtml(link.url)}</small></span><span class="post-link-open">Открыть</span></a>`).join('')}</div>` : ''}
    </div>
  `;
}
function renderAuthorLink(source, extraClass = '') {
  const author = getPublicAuthor(source);
  const initial = (author.name || author.login || '?').trim().charAt(0).toUpperCase();
  const image = author.photo ? `<img src="${escapeHtml(author.photo)}" alt="" style="${profilePhotoImageStyle(author)}">` : escapeHtml(initial);
  const position = getProfilePhotoPosition(author);
  return `<button class="publication-author ${extraClass}" type="button" onclick="event.stopPropagation();openAuthorProfileFromElement(this)" data-author-login="${escapeHtml(author.login)}" data-author-name="${escapeHtml(author.name)}" data-author-bio="${escapeHtml(author.bio)}" data-author-photo="${escapeHtml(author.photo)}" data-photo-x="${position.x}" data-photo-y="${position.y}" data-photo-zoom="${position.zoom}" aria-label="Открыть профиль автора @${escapeHtml(author.login)}"><span class="publication-author-avatar">${image}</span><span class="publication-author-info"><strong>@${escapeHtml(author.login)}</strong>${author.name ? `<small>${escapeHtml(author.name)}</small>` : ''}</span></button>`;
}
function deleteCurrentPostPhoto() {
  if (state.user !== 'admin' || state.guestMode) return;
  const post = state.currentPost;
  const gallery = document.getElementById('gallery');
  const displayedPhotos = post && projectGalleryPhotos(post);
  if (!post || !gallery || !displayedPhotos || !displayedPhotos.length) return;
  const index = Math.max(0, Math.min(displayedPhotos.length - 1, Math.round(gallery.scrollLeft / Math.max(1, gallery.clientWidth))));
  const coverUrl = typeof post.cover === 'string' ? post.cover : post.cover && post.cover.url;
  const separateCover = Boolean(coverUrl && !postPhotoList(post).some(photo => photo && photo.url === coverUrl));
  if (separateCover && index === 0) {
    if (!confirm('Удалить обложку проекта?')) return;
    post.cover = ''; render(); return;
  }
  const photoIndex = index - (separateCover ? 1 : 0);
  if (photoIndex < 0 || photoIndex >= postPhotoList(post).length) return;
  if (!confirm(`Удалить фотографию ${photoIndex + 1} из публикации?`)) return;
  post.photos = postPhotoList(post).slice();
  post.photos.splice(photoIndex, 1);
  render();
}
function initViewer() {
  const gal = document.getElementById('gallery'); if (!gal) return;
  if (viewerAbortController) viewerAbortController.abort();
  viewerAbortController = new AbortController();
  const { signal } = viewerAbortController;
  let isDown = false, startX = 0, startScroll = 0;
  gal.addEventListener('mousedown', (e) => { isDown = true; startX = e.pageX; startScroll = gal.scrollLeft; gal.classList.add('dragging'); }, { signal });
  window.addEventListener('mousemove', (e) => { if (!isDown) return; gal.scrollLeft = startScroll - (e.pageX - startX); }, { signal });
  window.addEventListener('mouseup', () => { if (!isDown) return; isDown = false; gal.classList.remove('dragging'); snapToNearest(); }, { signal });
  gal.addEventListener('scroll', () => { updateCounter(); updateArrows(); }, { signal, passive: true });
  window.addEventListener('resize', () => snapToNearest(), { signal, passive: true });
  updateArrows(); updateCounter();
}
function loadViewerSlide(index) {
  const gallery = document.getElementById('gallery');
  if (!gallery || !gallery.children.length) return;
  const count = gallery.children.length;
  [index, index + 1].forEach(i => {
    if (i < count) {
      const img = gallery.children[i].querySelector('img[data-src]');
      if (img) { img.src = img.dataset.src; img.removeAttribute('data-src'); }
    }
  });
}
function snapToNearest() { const g = document.getElementById('gallery'); if (!g) return; const w = g.clientWidth; const i = Math.round(g.scrollLeft / w); g.scrollTo({ left: i * w, behavior: 'smooth' }); }
function slide(dir) { const g = document.getElementById('gallery'); if (!g) return; const w = g.clientWidth; const i = Math.round(g.scrollLeft / w); const n = i + dir; if (n < 0 || n >= g.children.length) return; g.scrollTo({ left: n * w, behavior: 'smooth' }); }
function goToSlide(i) { const g = document.getElementById('gallery'); if (!g) return; g.scrollTo({ left: i * g.clientWidth, behavior: 'smooth' }); }
function updateCounter() { const g = document.getElementById('gallery'); if (!g) return; const w = g.clientWidth; const i = Math.round(g.scrollLeft / w); loadViewerSlide(i); const c = document.getElementById('curNum'); if (c) c.textContent = String(i + 1).padStart(2, '0'); document.querySelectorAll('.dot').forEach((d, k) => d.classList.toggle('active', k === i)); }
function updateArrows() { const g = document.getElementById('gallery'); if (!g) return; const w = g.clientWidth; const i = Math.round(g.scrollLeft / w); const t = g.children.length; const p = document.getElementById('btnPrev'); const n = document.getElementById('btnNext'); if (p) p.disabled = i <= 0; if (n) n.disabled = i >= t - 1; }

/* ============ USERS ============ */
function viewUsers() {
  const filter = ['all', 'admin', 'user'].includes(state.userFilter) ? state.userFilter : 'all';
  const filteredUsers = state.users.filter(u => filter === 'all' || (filter === 'admin' ? u.status === 'Админ' : u.status !== 'Админ'));
  return `
    <div class="page-head">
      <div class="page-head-left">
        <div class="page-title">Пользователи</div>
        <div class="page-sub">Те, кто может войти на сайт по логину и паролю</div>
      </div>
      <div class="page-actions"><button class="btn btn-primary" onclick="openUserModal()">+ Создать пользователя</button></div>
    </div>
    <div class="chips-row">
      <button type="button" class="chip ${filter==='all'?'active':''}" onclick="setUserFilter('all')"><span class="chip-dot gray"></span>Всего <b>${state.users.length}</b></button>
      <button type="button" class="chip ${filter==='admin'?'active':''}" onclick="setUserFilter('admin')"><span class="chip-dot accent"></span>Админов <b>${state.users.filter(u=>u.status==='Админ').length}</b></button>
      <button type="button" class="chip ${filter==='user'?'active':''}" onclick="setUserFilter('user')"><span class="chip-dot blue"></span>Пользователей <b>${state.users.filter(u=>u.status!=='Админ').length}</b></button>
    </div>
    <table class="table">
      <thead><tr><th>Логин</th><th>Статус</th><th style="width:200px;">Действия</th></tr></thead>
      <tbody>
        ${filteredUsers.map(u => `
          <tr>
            <td><b>${u.login}</b></td>
            <td>${u.status === 'Админ' ? '<span class="tag tag-normal">Админ</span>' : '<span class="tag tag-date">Пользователь</span>'}</td>
            <td><div class="row-actions">
              <button class="btn btn-ghost btn-sm" onclick="openUserModal(${u.id})">Ред.</button>
              ${u.status !== 'Админ' ? `<button class="btn btn-danger btn-sm" onclick="askDeleteUser(${u.id})">Удалить</button>` : ''}
            </div></td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}
function setUserFilter(filter) { state.userFilter = filter; render(); }
function openUserModal(id) {
  const edit = !!id;
  const u = edit ? state.users.find(x => x.id === id) : null;
  if (edit && !u) return;
  const login = edit ? u.login : '';
  const role = edit ? (u.status === 'Админ' ? 'admin' : 'user') : 'user';
  const root = document.getElementById('modal-root');
  root.innerHTML = `
    <div class="modal-backdrop" onclick="closeModal(event)">
      <div class="modal-form" onclick="event.stopPropagation()">
        <h2>${edit ? 'Редактировать пользователя' : 'Новый пользователь'}</h2>
        <div class="form-group" style="margin-top:20px;">
          <label>Логин</label>
          <input id="u-login" value="${escapeHtml(login)}" placeholder="Логин" autofocus>
        </div>
        <div class="form-group">
          <label>Пароль ${edit ? '(оставьте пустым, чтобы не менять)' : ''}</label>
          <input id="u-pass" type="password" placeholder="${edit ? 'Не менять' : 'Пароль'}">
        </div>
        <div class="form-group">
          <label>Роль</label>
          <select id="u-role">
            <option value="user" ${role==='user'?'selected':''}>Пользователь</option>
            <option value="admin" ${role==='admin'?'selected':''}>Администратор</option>
          </select>
        </div>
        <div class="modal-form-actions">
          ${edit ? `<button class="btn btn-danger" onclick="askDeleteUser(${u.id})">Удалить</button>` : ''}
          <button class="btn btn-ghost" onclick="closeModal()">Отмена</button>
          <button class="btn btn-primary" onclick="saveUser(${edit ? u.id : 'null'})">${edit ? 'Сохранить' : 'Создать'}</button>
        </div>
      </div>
    </div>
  `;
  document.body.style.overflow = 'hidden';
}
async function saveUser(id) {
  const login = document.getElementById('u-login').value.trim();
  const pass = document.getElementById('u-pass').value;
  const role = document.getElementById('u-role').value;
  if (!login) { document.getElementById('u-login').focus(); return; }
  if (!id && !pass) { document.getElementById('u-pass').focus(); return; }
  const payload = { login, role };
  if (pass) payload.password = pass;
  let res;
  try {
    res = await fetch(id ? '/api/users/' + id : '/api/users', {
      method: id ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch (e) { alert('Нет соединения с сервером'); return; }
  const data = await res.json();
  if (!data.ok) { alert(data.error || 'Ошибка'); return; }
  if (!id) {
    state.users.push(data.user);
  } else {
    const u = state.users.find(x => x.id === id);
    if (u) { u.login = login; u.status = role === 'admin' ? 'Админ' : 'Пользователь'; }
  }
  closeModal(); render();
}
function askDeleteUser(id) {
  const u = state.users.find(x => x.id === id); if (!u) return;
  const root = document.getElementById('modal-root');
  root.innerHTML = `
    <div class="modal-backdrop" onclick="closeModal(event)">
      <div class="modal-confirm" onclick="event.stopPropagation()">
        <div class="confirm-icon">×</div>
        <h3>Удалить пользователя?</h3>
        <p>«${escapeHtml(u.login)}» больше не сможет войти.</p>
        <div class="actions">
          <button class="btn btn-ghost" onclick="closeModal()">Отмена</button>
          <button class="btn btn-danger" onclick="confirmDeleteUser(${id})">Удалить</button>
        </div>
      </div>
    </div>
  `;
  document.body.style.overflow = 'hidden';
}
async function confirmDeleteUser(id) {
  let res;
  try {
    res = await fetch('/api/users/' + id, { method: 'DELETE' });
  } catch (e) { alert('Нет соединения с сервером'); return; }
  const data = await res.json();
  if (!data.ok) { alert(data.error || 'Ошибка'); closeModal(); return; }
  state.users = state.users.filter(x => x.id !== id);
  closeModal(); render();
}

/* ============ PROFILE ============ */
function viewProfile() {
  const isAdmin = state.user === 'admin';
  const profile = state.profile || { name: '', bio: '' };
  const books = normalizeProfileBooks(state.books);
  const videos = normalizeProfileCollection('watchedVideos', state.watchedVideos);
  const music = normalizeProfileCollection('listenedMusic', state.listenedMusic);
  const quotes = normalizeProfileCollection('quotes', state.quotes);
  const journal = normalizeProfileCollection('journal', state.journal);
  const notes = normalizeProfileCollection('notes', state.notes);
  const selectedCollection = state.profileCollectionOpen && !state.profileCollectionPublic ? state.profileCollectionOpen : '';
  if (PROFILE_COLLECTION_CONFIG[selectedCollection]) {
    const entries = normalizeProfileCollection(selectedCollection, state[selectedCollection]);
    return renderProfileCollectionDetail(selectedCollection, entries, isAdmin, false);
  }
  const name = profile.name || 'Без имени';
  const initial = (name.charAt(0) || 'P').toUpperCase();
  const photoPosition = getProfilePhotoPosition(profile);
  const recent = getRecentRecords();
  const recentHTML = recent.length ? recent.map(record => `
    <button class="recent-record" type="button" onclick="openRecentRecord('${record.tab}')">
      <span class="recent-record-mark ${record.tone}">${record.mark}</span>
      <span class="recent-record-copy"><span class="recent-record-category">${record.category}</span><strong>${escapeHtml(record.title)}</strong><small>${escapeHtml(record.detail)}</small></span>
      <span class="recent-record-date">${record.date ? formatDate(record.date) : '—'}</span>
      <span class="recent-record-arrow">›</span>
    </button>
  `).join('') : '<div class="empty-hint recent-empty">Записей пока нет. Добавьте первую в разделе «Перцепция».</div>';
  return `
    <div class="page-head">
      <div class="page-head-left"><div class="page-title">Профиль</div><div class="page-sub">Личная информация</div></div>
      <div class="page-actions">
        ${isAdmin ? `<button class="btn btn-primary" onclick="openProfileModal()">Редактировать</button>` : ''}
        <button class="btn btn-ghost" onclick="openPasswordModal()">Сменить пароль</button>
      </div>
    </div>
    <div class="profile-overview-layout">
      <div class="profile-overview-main">
        <section class="profile-card profile-summary-card">
          <div class="profile-avatar ${profile.photo ? 'profile-avatar-clickable' : ''}" ${profile.photo ? `role="button" tabindex="0" title="Открыть фото" onclick="openProfilePhotoPreview()" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openProfilePhotoPreview()}"` : ''}>${profile.photo ? `<img src="${escapeHtml(profile.photo)}" alt="Фото профиля" style="${profilePhotoImageStyle(profile)}">` : initial}</div>
          <div class="profile-identity"><div class="profile-name">${escapeHtml(name)}</div><div class="profile-role-label">Роль</div><div class="profile-role">${isAdmin ? 'Администратор' : 'Пользователь'}</div></div>
          ${profile.bio ? `<div class="profile-summary-bio"><span>О себе</span><p>${escapeHtml(profile.bio)}</p></div>` : ''}
        </section>
        <div class="profile-overview-stats">
          <button class="dashboard-stat" type="button" onclick="openRecentRecord('chain')"><span>Кем меня видят</span><strong>${state.nationalities.length}</strong><small>записей</small></button>
          <button class="dashboard-stat" type="button" onclick="openRecentRecord('compliments')"><span>Комплименты</span><strong>${state.compliments.length}</strong><small>записей</small></button>
          <button class="dashboard-stat" type="button" onclick="openRecentRecord('advice')"><span>Советы</span><strong>${state.advice.length}</strong><small>записей</small></button>
        </div>
        <section class="dashboard-panel">
          <div class="dashboard-panel-head"><div><h2>Недавние записи</h2><p>Последние добавленные в дневник</p></div><button class="text-link" type="button" onclick="openRecentRecord('chain')">Открыть записи <span>→</span></button></div>
          <div class="recent-record-list">${recentHTML}</div>
        </section>
        <div class="profile-collections-grid">
          ${renderProfileCollectionPanel('books', books, isAdmin)}
          ${renderProfileCollectionPanel('watchedVideos', videos, isAdmin)}
          ${renderProfileCollectionPanel('listenedMusic', music, isAdmin)}
          ${renderProfileCollectionPanel('quotes', quotes, isAdmin)}
          ${renderProfileCollectionPanel('journal', journal, isAdmin)}
          ${renderProfileCollectionPanel('notes', notes, isAdmin)}
        </div>
      </div>
      <aside class="profile-overview-side">
        <section class="dashboard-panel profile-settings-panel">
          <div class="dashboard-settings-title">Настройки</div>
          ${isAdmin ? `<button class="dashboard-setting-link" type="button" onclick="openProfileModal()"><span>${IC.profile}</span><span>Редактировать профиль</span><b>›</b></button>` : ''}
          <button class="dashboard-setting-link" type="button" onclick="openPasswordModal()"><span>${IC.users}</span><span>Сменить пароль</span><b>›</b></button>
        </section>
      </aside>
    </div>
  `;
}
function viewAuthorProfile() {
  const profile = state.authorProfile || getPublicAuthor();
  const name = profile.name || 'Без имени';
  const initial = (name.charAt(0) || 'A').toUpperCase();
  const selectedCollection = state.profileCollectionOpen && state.profileCollectionPublic ? state.profileCollectionOpen : '';
  if (PROFILE_COLLECTION_CONFIG[selectedCollection]) {
    const entries = normalizeProfileCollection(selectedCollection, profile[selectedCollection] || []);
    return `<div class="author-profile-page"><button class="breadcrumb" type="button" onclick="closeProfileCollection()">← Профиль автора</button>${renderProfileCollectionDetail(selectedCollection, entries, false, true)}</div>`;
  }
  const collections = ['books','watchedVideos','listenedMusic','quotes','journal','notes'].map(type => {
    const entries = normalizeProfileCollection(type, profile[type] || []);
    return entries.length ? renderProfileCollectionPanel(type, entries, false, true) : '';
  }).join('');
  return `<div class="author-profile-page"><button class="breadcrumb" type="button" onclick="closeAuthorProfile()">← Назад к публикации</button><section class="profile-card author-profile-card"><div class="profile-avatar ${profile.photo ? 'profile-avatar-clickable' : ''}" ${profile.photo ? `role="button" tabindex="0" title="Открыть фото" onclick="openAuthorPhotoPreview()"` : ''}>${profile.photo ? `<img src="${escapeHtml(profile.photo)}" alt="Фото профиля" style="${profilePhotoImageStyle(profile)}">` : escapeHtml(initial)}</div><div class="profile-name">${escapeHtml(name)}</div><div class="author-profile-login">@${escapeHtml(profile.login)}</div>${profile.bio ? `<div class="profile-summary-bio"><span>О себе</span><p>${escapeHtml(profile.bio)}</p></div>` : ''}<div class="author-profile-readonly">Профиль автора · только просмотр</div></section><div class="profile-collections-grid author-collections-grid">${collections}</div></div>`;
}
const PROFILE_COLLECTION_CONFIG = {
  books: { title: 'Прочитанные книги', count: 'книг', icon: '▤', primary: 'title', characterField: 'authorCharacterId', legacyPersonField: 'author', primaryLabel: 'Название книги', metaLabel: 'Автор · персонаж', bookmarkPage: true, link: false },
  watchedVideos: { title: 'Просмотренные видео', count: 'видео', icon: '▶', primary: 'title', characterField: 'creatorCharacterId', legacyPersonField: 'creator', primaryLabel: 'Название видео', metaLabel: 'Автор или канал · персонаж', cover: true, link: true, linkLabel: 'Ссылка на видео' },
  listenedMusic: { title: 'Прослушанная музыка', count: 'записей', icon: '♫', primary: 'title', characterField: 'artistCharacterId', legacyPersonField: 'artist', primaryLabel: 'Название композиции', metaLabel: 'Исполнитель · персонаж', link: true, linkLabel: 'Ссылка на композицию' },
  quotes: { title: 'Мои цитаты', count: 'цитат', icon: '❝', primary: 'text', characterField: 'authorCharacterId', legacyPersonField: 'source', primaryLabel: 'Цитата', metaLabel: 'Автор · персонаж', multiline: true, link: false },
  journal: { title: 'Дневник', count: 'записей', icon: '▥', primary: 'title', meta: 'date', primaryLabel: 'Заголовок записи', metaLabel: 'Дата', body: 'text', bodyLabel: 'Текст записи', bodyPlaceholder: 'Что произошло?', emptyTitle: 'Запись дневника', bodyRequired: true, optionalPrimary: true, date: true, link: false },
  notes: { title: 'Заметки', count: 'заметок', icon: '✎', primary: 'title', meta: 'tag', primaryLabel: 'Заголовок', metaLabel: 'Тема или метка', body: 'text', bodyLabel: 'Текст заметки', bodyPlaceholder: 'Текст заметки…', emptyTitle: 'Заметка', bodyRequired: true, optionalPrimary: true, link: false },
};
function profileCollectionIcon(type) {
  const icons = {
    books: '<path d="M3.5 6.5 8 5l4 1.5v13L8 18l-4.5 1.5v-13Z" fill="#8b68ed"/><path d="m12 6.5 4-1.5 4.5 1.5v13L16 18l-4 1.5v-13Z" fill="#b19afb"/><path d="M6 9l2-.7m-2 3 2-.7m7-1.6 2-.7m-2 3 2-.7" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>',
    watchedVideos: '<rect x="3" y="5" width="18" height="14" rx="4" fill="#f06472"/><path d="m10 8.5 5.7 3.5-5.7 3.5v-7Z" fill="#fff"/>',
    listenedMusic: '<path d="M13 5v11.2a3.2 3.2 0 1 1-2-3V7l9-2v8.2a3.2 3.2 0 1 1-2-3V3l-5 1.1V5Z" fill="#e99b21"/><path d="M13 7.2 18 6" stroke="#fff2c2" stroke-width="1.4" stroke-linecap="round"/>',
    quotes: '<path d="M10.5 6H6a3 3 0 0 0-3 3v2a3 3 0 0 0 3 3h2.5c-.4 1.7-1.5 3.1-3.5 4.2l1.2 1.8c3.8-1.8 5.3-4.7 5.3-9V6h-1Zm10 0H16a3 3 0 0 0-3 3v2a3 3 0 0 0 3 3h2.5c-.4 1.7-1.5 3.1-3.5 4.2l1.2 1.8c3.8-1.8 5.3-4.7 5.3-9V6h-1Z" fill="#279d83"/>',
    journal: '<rect x="5" y="3" width="16" height="18" rx="3" fill="#4d8de6"/><path d="M8 3v18" stroke="#cfe3ff" stroke-width="1.5"/><path d="M11 8h6m-6 3.5h6m-6 3.5h4" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/><circle cx="5" cy="7" r="1" fill="#fff"/><circle cx="5" cy="12" r="1" fill="#fff"/><circle cx="5" cy="17" r="1" fill="#fff"/>',
    notes: '<path d="M6 3h9l5 5v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" fill="#e56caf"/><path d="M15 3v5h5" fill="#f7c5e2"/><path d="M8 12h8m-8 3h5" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/><path d="m14 18 4.7-4.7 1.6 1.6-4.7 4.7-2.2.6.6-2.2Z" fill="#ffd166"/>',
  };
  return `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${icons[type] || icons.notes}</svg>`;
}
function normalizeProfileBooks(books) { return normalizeProfileCollection('books', books); }
function normalizeProfileCollection(type, entries) {
  const config = PROFILE_COLLECTION_CONFIG[type];
  if (!config || !Array.isArray(entries)) return [];
  return entries.map((entry,index) => ({
    id: String(entry?.id || `legacy-${type}-${index + 1}`),
    [config.primary]: String(entry?.[config.primary] || '').trim(),
    ...(config.characterField ? { [config.characterField]: entry?.[config.characterField] != null && entry[config.characterField] !== '' ? String(entry[config.characterField]) : [...(state.characters || []), ...(state.authorProfile?.characters || [])].find(character => config.legacyPersonField && charLabel(character).trim().toLowerCase() === String(entry?.[config.legacyPersonField] || '').trim().toLowerCase())?.id ?? '' } : { [config.meta]: String(entry?.[config.meta] || '').trim() }),
    ...(config.link ? { url: String(entry?.url || '').trim() } : {}),
    ...(config.body ? { [config.body]: String(entry?.[config.body] || '').trim() } : {}),
    ...(config.cover ? { cover: String(entry?.cover || '').trim() } : {}),
    ...(config.bookmarkPage ? { bookmarkPages: (Array.isArray(entry?.bookmarkPages) ? entry.bookmarkPages : entry?.bookmarkPage ? [entry.bookmarkPage] : []).map(page => String(page).trim()).filter(page => page !== '') } : {}),
  })).filter(entry => entry[config.primary] || (config.body && entry[config.body]));
}
function safeExternalUrl(raw) {
  try { const url = new URL(raw); return ['http:', 'https:'].includes(url.protocol) ? url.href : ''; } catch { return ''; }
}
function renderProfileCollectionPanel(type, entries, isAdmin = false, isPublic = false) {
  const config = PROFILE_COLLECTION_CONFIG[type];
  const count = entries.length;
  const counter = type === 'books' ? `${count} ${count === 1 ? 'книга' : count < 5 ? 'книги' : 'книг'}` : `${count} ${config.count}`;
  return `<button class="dashboard-panel profile-collection-tile profile-collection-${type} ${isPublic ? 'author-books-panel' : ''}" type="button" onclick="openProfileCollection('${type}',${isPublic})"><span class="profile-collection-tile-icon profile-icon-${type}">${profileCollectionIcon(type)}</span><span class="profile-collection-tile-copy"><strong>${escapeHtml(config.title)}</strong><small>${escapeHtml(counter)}</small></span><span class="profile-collection-tile-arrow" aria-hidden="true">›</span></button>`;
}
function openProfileCollection(type, isPublic = false) {
  if (!PROFILE_COLLECTION_CONFIG[type]) return;
  state.profileCollectionOpen = type;
  state.profileCollectionPublic = Boolean(isPublic);
  render();
  window.scrollTo(0, 0);
}
function closeProfileCollection() {
  state.profileCollectionOpen = '';
  state.profileCollectionPublic = false;
  render();
}
function renderProfileCollectionDetail(type, entries, isAdmin = false, isPublic = false) {
  const config = PROFILE_COLLECTION_CONFIG[type];
  const count = entries.length;
  const counter = type === 'books' ? `${count} ${count === 1 ? 'книга' : count < 5 ? 'книги' : 'книг'}` : `${count} ${config.count}`;
  return `<div class="profile-collection-detail"><div class="profile-collection-detail-head"><button class="breadcrumb" type="button" onclick="closeProfileCollection()">← Назад к профилю</button>${isAdmin ? `<button class="btn btn-primary" type="button" onclick="openProfileCollectionModal('${type}')">＋ Добавить</button>` : ''}</div><section class="dashboard-panel profile-books-panel profile-collection-${type} ${isPublic ? 'author-books-panel' : ''}"><div class="dashboard-panel-head"><div class="profile-collection-detail-title"><span class="profile-collection-tile-icon profile-icon-${type}">${profileCollectionIcon(type)}</span><div><h2>${escapeHtml(config.title)}</h2><p>${escapeHtml(counter)}</p></div></div></div>${entries.length ? `<div class="profile-books-list">${entries.map((entry,index) => {
    const primary = entry[config.primary] || (config.body ? config.emptyTitle : '');
    const meta = config.characterField ? profileCharacterLabel(entry[config.characterField]) : entry[config.meta];
    const url = config.link ? safeExternalUrl(entry.url) : '';
    const bookmarkPages = config.bookmarkPage ? (entry.bookmarkPages || []) : [];
    return `<div class="profile-book-entry ${type === 'quotes' ? 'profile-quote-entry' : ''}">${config.cover && entry.cover ? `<img class="profile-video-cover" src="${escapeHtml(entry.cover)}" alt="Обложка: ${escapeHtml(primary)}" loading="lazy">` : `<span class="profile-book-icon profile-icon-${type}">${profileCollectionIcon(type)}</span>`}<span class="profile-book-copy">${type === 'quotes' ? `<blockquote>${escapeHtml(primary)}</blockquote>` : `<strong>${escapeHtml(primary)}</strong>`}${meta ? `<small>${config.date ? escapeHtml(formatDate(meta)) : escapeHtml(meta)}</small>` : ''}${bookmarkPages.length ? `<small>Закладки · стр. ${bookmarkPages.map(escapeHtml).join(', ')}</small>` : ''}${config.body && entry[config.body] ? `<p class="profile-collection-body">${escapeHtml(entry[config.body])}</p>` : ''}${url ? `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">Открыть ↗</a>` : ''}</span><span class="profile-book-number">${String(index + 1).padStart(2,'0')}</span>${isAdmin ? `<span class="profile-book-actions"><button type="button" onclick="openProfileCollectionModal('${type}','${escapeHtml(entry.id)}')">Изменить</button><button type="button" onclick="deleteProfileCollectionEntry('${type}','${escapeHtml(entry.id)}')">Удалить</button></span>` : ''}</div>`;
  }).join('')}</div>` : `<div class="profile-books-empty">Пока нет записей.${isAdmin ? ' Нажмите «Добавить», чтобы внести первую.' : ''}</div>`}</section></div>`;
}
function profileCharacterLabel(id) {
  if (id === '' || id == null) return '';
  const character = [...(state.characters || []), ...(state.authorProfile?.characters || [])].find(item => String(item.id) === String(id));
  return character ? charLabel(character) : '';
}
function openAuthorPhotoPreview() {
  const profile = state.authorProfile || getPublicAuthor();
  if (!profile.photo) return;
  const root = document.getElementById('modal-root');
  root.innerHTML = `<div class="modal-backdrop profile-photo-backdrop" onclick="closeModal(event)"><div class="profile-photo-preview" onclick="event.stopPropagation()"><button class="profile-photo-close" type="button" aria-label="Закрыть" onclick="closeModal()">×</button><img src="${escapeHtml(profile.photo)}" alt="Фото профиля" style="${profilePhotoImageStyle(profile)}"></div></div>`;
  document.body.style.overflow = 'hidden';
}
function openProfilePhotoPreview() {
  const profile = state.profile || {};
  if (!profile.photo) return;
  const position = getProfilePhotoPosition(profile);
  const root = document.getElementById('modal-root');
  root.innerHTML = `
    <div class="modal-backdrop profile-photo-backdrop" onclick="closeModal(event)">
      <div class="profile-photo-preview" onclick="event.stopPropagation()">
        <button class="profile-photo-close" type="button" aria-label="Закрыть" onclick="closeModal()">×</button>
        <img src="${escapeHtml(profile.photo)}" alt="Фото профиля" style="${profilePhotoImageStyle(profile)}">
      </div>
    </div>
  `;
  document.body.style.overflow = 'hidden';
}
function openProfileModal() {
  const profile = state.profile || { name: '', bio: '' };
  const photoPosition = getProfilePhotoPosition(profile);
  const root = document.getElementById('modal-root');
  root.innerHTML = `
    <div class="modal-backdrop" onclick="closeModal(event)">
      <div class="modal-form" onclick="event.stopPropagation()">
        <h2>Редактировать профиль</h2>
        <div class="profile-photo-editor">
          <div class="profile-avatar profile-avatar-edit" id="pf-photo-preview">${profile.photo ? `<img src="${escapeHtml(profile.photo)}" alt="Фото профиля" style="${profilePhotoImageStyle(profile)}">` : (profile.name || 'P').charAt(0).toUpperCase()}</div>
          <div class="profile-photo-controls">
            <input id="pf-photo" type="file" accept="image/jpeg,image/png,image/webp,image/gif" hidden onchange="previewProfilePhoto(event)">
            <button class="btn btn-ghost btn-sm" type="button" onclick="document.getElementById('pf-photo').click()">Загрузить фото</button>
            <button class="btn btn-ghost btn-sm" id="pf-remove-photo" type="button" onclick="removeProfilePhoto()" ${profile.photo ? '' : 'hidden'}>Удалить фото</button>
            <div class="form-hint">Изображение до 25 МБ</div>
          </div>
        </div>
        <div class="photo-position-controls" id="pf-photo-position" style="${profile.photo ? '' : 'display:none'}">
          <label>Кадр профиля</label>
          <div class="profile-crop-layout">
            <div class="profile-photo-crop-frame" id="pf-crop-frame" onpointerdown="startProfilePhotoPan(event)" onpointermove="moveProfilePhotoPan(event)" onpointerup="endProfilePhotoPan(event)" onpointercancel="endProfilePhotoPan(event)">${profile.photo ? `<img id="pf-crop-image" draggable="false" src="${escapeHtml(profile.photo)}" alt="Выбранный кадр профиля">` : ''}</div>
            <div class="profile-crop-help"><strong>Так фото будет выглядеть в профиле</strong><span>Перетаскивайте фото внутри круга, чтобы выбрать кадр.</span><input type="hidden" id="pf-photo-x" value="${photoPosition.x}"><input type="hidden" id="pf-photo-y" value="${photoPosition.y}"><label class="profile-zoom-label" for="pf-photo-zoom"><span>Масштаб</span><b id="pf-photo-zoom-value">${photoPosition.zoom}%</b></label><input type="range" id="pf-photo-zoom" min="100" max="300" step="1" value="${photoPosition.zoom}" oninput="updateProfilePhotoPosition()"><span class="form-hint">В кадр попадёт только то, что видно в круге.</span></div>
          </div>
        </div>
        <div class="form-group" style="margin-top:20px;">
          <label>Имя</label>
          <input id="pf-name" value="${escapeHtml(profile.name || '')}" placeholder="Ваше имя" autofocus oninput="updateProfileInitial(this.value)">
        </div>
        <div class="form-group">
          <label>О себе</label>
          <textarea id="pf-bio" placeholder="Коротко о себе...">${escapeHtml(profile.bio || '')}</textarea>
        </div>
        <div class="modal-form-actions">
          <button class="btn btn-ghost" onclick="closeModal()">Отмена</button>
          <button class="btn btn-primary" id="pf-save" onclick="saveProfile()">Сохранить</button>
        </div>
      </div>
    </div>
  `;
  document.body.style.overflow = 'hidden';
  profileCropTouched = false;
  initProfileCropper();
}
function openProfileCollectionModal(type, entryId = '') {
  if (state.user !== 'admin') return;
  const config = PROFILE_COLLECTION_CONFIG[type];
  if (!config) return;
  const entries = normalizeProfileCollection(type, state[type]);
  const entry = entryId ? entries.find(item => item.id === String(entryId)) : null;
  const title = entry ? `Изменить запись` : `Добавить запись`;
  const primaryField = config.multiline
    ? `<textarea id="collection-primary" rows="4" placeholder="${escapeHtml(config.primaryLabel)}">${escapeHtml(entry?.[config.primary] || '')}</textarea>`
    : `<input id="collection-primary" value="${escapeHtml(entry?.[config.primary] || '')}" placeholder="${escapeHtml(config.primaryLabel)}" autofocus>`;
  const metaField = config.characterField
    ? `<select id="collection-meta"><option value="">Автор не указан</option>${state.characters.map(character => `<option value="${escapeHtml(character.id)}" ${String(entry?.[config.characterField] || '') === String(character.id) ? 'selected' : ''}>${escapeHtml(charLabel(character))}</option>`).join('')}</select>${state.characters.length ? '' : '<small class="form-hint">Сначала добавьте персонажа в разделе «Персонажи».</small>'}`
    : config.date
    ? `<input id="collection-meta" type="date" value="${escapeHtml(entry?.[config.meta] || new Date().toISOString().slice(0,10))}">`
    : `<input id="collection-meta" value="${escapeHtml(entry?.[config.meta] || '')}" placeholder="Необязательно">`;
  const bookmarkField = config.bookmarkPage ? `<div class="form-group"><label>Закладки · страницы</label><div class="collection-bookmark-list" id="collection-bookmarks">${(entry?.bookmarkPages?.length ? entry.bookmarkPages : ['']).map(page => `<div class="collection-bookmark-row"><input class="collection-bookmark-page" type="number" min="1" step="1" value="${escapeHtml(page)}" placeholder="Например, 125" aria-label="Номер страницы закладки"><button class="collection-bookmark-remove" type="button" aria-label="Удалить закладку" onclick="removeCollectionBookmark(this)">×</button></div>`).join('')}</div><button class="collection-add-bookmark" type="button" onclick="addCollectionBookmark()">＋ Добавить закладку</button></div>` : '';
  const coverField = config.cover ? `<div class="form-group"><label>Обложка видео · необязательно</label><div class="collection-cover-control"><img id="collection-cover-preview" src="${escapeHtml(entry?.cover || '')}" alt="Предпросмотр обложки" ${entry?.cover ? '' : 'hidden'}><input id="collection-cover" type="file" accept="image/*" onchange="previewCollectionCover(event)"><button class="btn btn-ghost btn-sm" type="button" onclick="document.getElementById('collection-cover').click()">${entry?.cover ? 'Изменить обложку' : 'Выбрать обложку'}</button>${entry?.cover ? '<button class="btn btn-ghost btn-sm" id="collection-cover-remove" type="button" onclick="removeCollectionCover()">Убрать</button>' : ''}<small class="form-hint">Загрузите изображение с устройства.</small></div></div>` : '';
  profileCollectionCoverRemoved = false;
  if (profileCollectionCoverObjectUrl) URL.revokeObjectURL(profileCollectionCoverObjectUrl);
  profileCollectionCoverObjectUrl = '';
  const root = document.getElementById('modal-root');
  root.innerHTML = `<div class="modal-backdrop" onclick="closeModal(event)"><div class="modal-form profile-book-modal" role="dialog" aria-modal="true" aria-labelledby="profile-book-title" onclick="event.stopPropagation()"><h2 id="profile-book-title">${escapeHtml(title)} · ${escapeHtml(config.title.toLowerCase())}</h2>${config.optionalPrimary ? '' : `<div class="form-group"><label for="collection-primary">${escapeHtml(config.primaryLabel)}</label>${primaryField}</div>`}${config.optionalPrimary ? `<div class="form-group"><label for="collection-primary">${escapeHtml(config.primaryLabel)} · необязательно</label>${primaryField}</div>` : ''}<div class="form-group"><label for="collection-meta">${escapeHtml(config.metaLabel)}</label>${metaField}</div>${bookmarkField}${coverField}${config.body ? `<div class="form-group"><label for="collection-body">${escapeHtml(config.bodyLabel)}</label><textarea id="collection-body" rows="5" placeholder="${escapeHtml(config.bodyPlaceholder || 'Напишите текст…')}">${escapeHtml(entry?.[config.body] || '')}</textarea></div>` : ''}${config.link ? `<div class="form-group"><label for="collection-url">${escapeHtml(config.linkLabel)}</label><input id="collection-url" type="url" value="${escapeHtml(entry?.url || '')}" placeholder="https://"></div>` : ''}<div class="modal-form-actions"><button class="btn btn-ghost" type="button" onclick="closeModal()">Отмена</button><button class="btn btn-primary" id="collection-save" type="button" onclick="saveProfileCollectionEntry('${type}','${escapeHtml(entry?.id || '')}')">Сохранить</button></div></div></div>`;
  document.body.style.overflow = 'hidden';
}
function addCollectionBookmark(value = '') {
  const list = document.getElementById('collection-bookmarks');
  if (!list) return;
  const row = document.createElement('div');
  row.className = 'collection-bookmark-row';
  row.innerHTML = `<input class="collection-bookmark-page" type="number" min="1" step="1" placeholder="Например, 125" aria-label="Номер страницы закладки"><button class="collection-bookmark-remove" type="button" aria-label="Удалить закладку" onclick="removeCollectionBookmark(this)">×</button>`;
  const input = row.querySelector('input');
  input.value = String(value);
  list.append(row);
  input.focus();
}
function removeCollectionBookmark(button) {
  const list = document.getElementById('collection-bookmarks');
  const row = button?.closest('.collection-bookmark-row');
  if (!list || !row) return;
  if (list.children.length === 1) row.querySelector('input').value = '';
  else row.remove();
}
function previewCollectionCover(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) { alert('Выберите файл изображения'); event.target.value = ''; return; }
  if (file.size > 25 * 1024 * 1024) { alert('Размер изображения не должен превышать 25 МБ'); event.target.value = ''; return; }
  if (profileCollectionCoverObjectUrl) URL.revokeObjectURL(profileCollectionCoverObjectUrl);
  profileCollectionCoverObjectUrl = URL.createObjectURL(file);
  const preview = document.getElementById('collection-cover-preview');
  preview.src = profileCollectionCoverObjectUrl;
  preview.hidden = false;
  profileCollectionCoverRemoved = false;
}
function removeCollectionCover() {
  profileCollectionCoverRemoved = true;
  const preview = document.getElementById('collection-cover-preview');
  if (preview) { preview.removeAttribute('src'); preview.hidden = true; }
  const input = document.getElementById('collection-cover');
  if (input) input.value = '';
  const button = document.getElementById('collection-cover-remove');
  if (button) button.hidden = true;
}
async function saveProfileCollectionEntry(type, entryId = '') {
  if (state.user !== 'admin') return;
  const config = PROFILE_COLLECTION_CONFIG[type];
  if (!config) return;
  const primary = document.getElementById('collection-primary')?.value.trim() || '';
  const meta = document.getElementById('collection-meta')?.value.trim() || '';
  const bookmarkPages = config.bookmarkPage ? [...document.querySelectorAll('.collection-bookmark-page')].map(input => input.value.trim()).filter(Boolean) : [];
  const body = config.body ? document.getElementById('collection-body')?.value.trim() || '' : '';
  const url = config.link ? document.getElementById('collection-url')?.value.trim() || '' : '';
  if (!primary && !config.optionalPrimary) { alert(`Заполните поле «${config.primaryLabel}»`); return; }
  if (config.bodyRequired && !body) { alert('Введите текст заметки'); return; }
  if (bookmarkPages.some(page => !Number.isInteger(Number(page)) || Number(page) < 1)) { alert('Укажите корректный номер страницы для каждой закладки'); return; }
  if (url && !safeExternalUrl(url)) { alert('Укажите корректную ссылку, начинающуюся с http:// или https://'); return; }
  const entries = normalizeProfileCollection(type, state[type]);
  const id = entryId || (globalThis.crypto?.randomUUID ? crypto.randomUUID() : `${type}-${Date.now()}`);
  const saveButton = document.getElementById('collection-save');
  if (saveButton) { saveButton.disabled = true; saveButton.textContent = 'Сохраняю…'; }
  let cover = entries.find(entry => entry.id === id)?.cover || '';
  const coverFile = config.cover ? document.getElementById('collection-cover')?.files?.[0] : null;
  if (coverFile) {
    const [uploaded] = await uploadFiles([coverFile], 'public');
    if (!uploaded?.url) { if (saveButton) { saveButton.disabled = false; saveButton.textContent = 'Сохранить'; } alert('Не удалось загрузить обложку. Попробуйте ещё раз.'); return; }
    cover = uploaded.url;
  } else if (profileCollectionCoverRemoved) cover = '';
  const next = { id, [config.primary]: primary, ...(config.characterField ? { [config.characterField]: meta } : { [config.meta]: meta }), ...(config.link ? { url } : {}), ...(config.body ? { [config.body]: body } : {}), ...(config.bookmarkPage ? { bookmarkPages: [...new Set(bookmarkPages.map(Number))] } : {}), ...(config.cover ? { cover } : {}) };
  const index = entries.findIndex(entry => entry.id === id);
  if (index >= 0) entries[index] = next; else entries.push(next);
  state[type] = entries;
  if (state.publicAuthor) state.publicAuthor[type] = entries;
  closeModal(); render();
}
function clearProfileCollectionPreview() {
  if (profileCollectionCoverObjectUrl) URL.revokeObjectURL(profileCollectionCoverObjectUrl);
  profileCollectionCoverObjectUrl = '';
  profileCollectionCoverRemoved = false;
}
function deleteProfileCollectionEntry(type, entryId) {
  const config = PROFILE_COLLECTION_CONFIG[type];
  if (state.user !== 'admin' || !config || !confirm(`Удалить запись из раздела «${config.title}»?`)) return;
  state[type] = normalizeProfileCollection(type, state[type]).filter(entry => entry.id !== String(entryId));
  if (state.publicAuthor) state.publicAuthor[type] = state[type];
  render();
}
function previewProfilePhoto(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  if (!['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(file.type)) { alert('Выберите фото в формате JPG, PNG, WebP или GIF'); event.target.value = ''; return; }
  if (file.size > 25 * 1024 * 1024) { alert('Размер фото не должен превышать 25 МБ'); event.target.value = ''; return; }
  if (profilePhotoObjectUrl) URL.revokeObjectURL(profilePhotoObjectUrl);
  profilePhotoObjectUrl = URL.createObjectURL(file);
  document.getElementById('pf-photo-preview').innerHTML = `<img src="${profilePhotoObjectUrl}" alt="Предпросмотр фото профиля">`;
  document.getElementById('pf-crop-frame').innerHTML = `<img id="pf-crop-image" draggable="false" src="${profilePhotoObjectUrl}" alt="Выбранный кадр профиля">`;
  document.getElementById('pf-photo-position').style.display = '';
  document.getElementById('pf-remove-photo').hidden = false;
  document.getElementById('pf-photo-x').value = '50';
  document.getElementById('pf-photo-y').value = '50';
  document.getElementById('pf-photo-zoom').value = '100';
  profileCropTouched = true;
  const cropImage = document.getElementById('pf-crop-image');
  cropImage.addEventListener('load', () => updateProfilePhotoPosition(false), { once: true });
  updateProfilePhotoPosition(false);
}
function getProfilePhotoPosition(profile) {
  const position = profile.photoPosition || {};
  const clamp = value => Math.max(0, Math.min(100, Number.isFinite(Number(value)) ? Number(value) : 50));
  return { x: clamp(position.x), y: clamp(position.y), zoom: Math.max(100, Math.min(300, Number(position.zoom) || 100)) };
}
function profilePhotoImageStyle(profile) {
  const position = getProfilePhotoPosition(profile);
  const scale = position.zoom / 100;
  const panX = (scale - 1) * (50 - position.x);
  const panY = (scale - 1) * (50 - position.y);
  return `object-position:${position.x}% ${position.y}%;transform:translate(${panX}%,${panY}%) scale(${scale});transform-origin:center`;
}
function initProfileCropper() {
  profileCropTouched = false;
  const image = document.getElementById('pf-crop-image');
  if (image && image.complete) updateProfilePhotoPosition(false);
  else if (image) image.addEventListener('load', () => updateProfilePhotoPosition(false), { once: true });
}
function updateProfilePhotoPosition(markTouched = true) {
  const xInput = document.getElementById('pf-photo-x');
  const yInput = document.getElementById('pf-photo-y');
  const zoomInput = document.getElementById('pf-photo-zoom');
  if (!xInput || !yInput || !zoomInput) return;
  const x = Number(xInput.value), y = Number(yInput.value), zoom = Number(zoomInput.value) || 100;
  const zoomValue = document.getElementById('pf-photo-zoom-value');
  if (zoomValue) zoomValue.textContent = `${zoom}%`;
  const scale = zoom / 100;
  const style = `object-position:${x}% ${y}%;transform:translate(${(scale - 1) * (50 - x)}%,${(scale - 1) * (50 - y)}%) scale(${scale});transform-origin:center`;
  const avatarImage = document.querySelector('#pf-photo-preview img');
  if (avatarImage) avatarImage.style.cssText = style;
  const image = document.getElementById('pf-crop-image');
  const frame = document.getElementById('pf-crop-frame');
  if (image && frame && image.naturalWidth && image.naturalHeight) {
    const width = frame.clientWidth, height = frame.clientHeight;
    const cover = Math.max(width / image.naturalWidth, height / image.naturalHeight) * zoom / 100;
    const renderedWidth = image.naturalWidth * cover, renderedHeight = image.naturalHeight * cover;
    image.style.width = `${renderedWidth}px`;
    image.style.height = `${renderedHeight}px`;
    image.style.left = `${-(renderedWidth - width) * x / 100}px`;
    image.style.top = `${-(renderedHeight - height) * y / 100}px`;
    image.style.transform = 'none';
  }
  if (markTouched) profileCropTouched = true;
}
function startProfilePhotoPan(event) {
  const image = document.getElementById('pf-crop-image');
  if (!image || !image.naturalWidth) return;
  event.preventDefault();
  profileCropDrag = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, posX: Number(document.getElementById('pf-photo-x').value), posY: Number(document.getElementById('pf-photo-y').value) };
  event.currentTarget.setPointerCapture(event.pointerId);
  event.currentTarget.classList.add('dragging');
}
function moveProfilePhotoPan(event) {
  if (!profileCropDrag || profileCropDrag.pointerId !== event.pointerId) return;
  event.preventDefault();
  const image = document.getElementById('pf-crop-image');
  const frame = document.getElementById('pf-crop-frame');
  if (!image || !frame) return;
  const zoom = Number(document.getElementById('pf-photo-zoom').value) / 100;
  const cover = Math.max(frame.clientWidth / image.naturalWidth, frame.clientHeight / image.naturalHeight) * zoom;
  const overflowX = Math.max(0, image.naturalWidth * cover - frame.clientWidth);
  const overflowY = Math.max(0, image.naturalHeight * cover - frame.clientHeight);
  if (overflowX) document.getElementById('pf-photo-x').value = String(Math.max(0, Math.min(100, profileCropDrag.posX - (event.clientX - profileCropDrag.x) / overflowX * 100)));
  if (overflowY) document.getElementById('pf-photo-y').value = String(Math.max(0, Math.min(100, profileCropDrag.posY - (event.clientY - profileCropDrag.y) / overflowY * 100)));
  updateProfilePhotoPosition();
}
function endProfilePhotoPan(event) {
  if (!profileCropDrag || profileCropDrag.pointerId !== event.pointerId) return;
  profileCropDrag = null;
  document.getElementById('pf-crop-frame')?.classList.remove('dragging');
}
async function createProfilePhotoCrop(sourceValue, x, y, zoom) {
  const isFile = sourceValue instanceof Blob;
  const source = isFile ? URL.createObjectURL(sourceValue) : String(sourceValue);
  const image = new Image();
  image.src = source;
  try { await image.decode(); } catch { if (isFile) URL.revokeObjectURL(source); throw new Error('Не удалось прочитать фото'); }
  const size = 640;
  const scale = Math.max(size / image.naturalWidth, size / image.naturalHeight) * zoom / 100;
  const width = image.naturalWidth * scale, height = image.naturalHeight * scale;
  const canvas = document.createElement('canvas');
  canvas.width = size; canvas.height = size;
  const context = canvas.getContext('2d');
  context.fillStyle = '#fff'; context.fillRect(0, 0, size, size);
  context.drawImage(image, -(width - size) * x / 100, -(height - size) * y / 100, width, height);
  const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', .92));
  if (isFile) URL.revokeObjectURL(source);
  if (!blob) throw new Error('Не удалось подготовить кадр фото');
  return new File([blob], 'profile-photo.jpg', { type: 'image/jpeg' });
}
function removeProfilePhoto() {
  document.getElementById('pf-photo').value = '';
  if (profilePhotoObjectUrl) URL.revokeObjectURL(profilePhotoObjectUrl);
  profilePhotoObjectUrl = '';
  const preview = document.getElementById('pf-photo-preview');
  preview.textContent = (document.getElementById('pf-name').value.trim() || 'P').charAt(0).toUpperCase();
  document.getElementById('pf-crop-frame').innerHTML = '<span>Загрузите фото, чтобы выбрать кадр</span>';
  document.getElementById('pf-photo-position').style.display = 'none';
  document.getElementById('pf-remove-photo').hidden = true;
  profileCropTouched = true;
}
function updateProfileInitial(name) {
  const preview = document.getElementById('pf-photo-preview');
  if (!document.getElementById('pf-photo').files.length && !preview.querySelector('img')) {
    preview.textContent = (name.trim() || 'P').charAt(0).toUpperCase();
  }
}
async function saveProfile() {
  const name = document.getElementById('pf-name').value.trim();
  const bio = document.getElementById('pf-bio').value.trim();
  const current = state.profile || {};
  let photo = current.photo || '';
  const fileInput = document.getElementById('pf-photo');
  const saveButton = document.getElementById('pf-save');
  const hasPreviewPhoto = Boolean(document.querySelector('#pf-photo-preview img'));
  saveButton.disabled = true;
  let cropped = false;
  if (hasPreviewPhoto && ((fileInput.files && fileInput.files[0]) || (photo && profileCropTouched))) {
    try {
      const source = fileInput.files && fileInput.files[0] ? fileInput.files[0] : current.photo;
      const cropFile = await createProfilePhotoCrop(source, Number(document.getElementById('pf-photo-x').value), Number(document.getElementById('pf-photo-y').value), Number(document.getElementById('pf-photo-zoom').value));
      const uploaded = await uploadFiles([cropFile], 'public');
      if (!uploaded.length || !uploaded[0].url) throw new Error('Не удалось загрузить фото');
      photo = uploaded[0].url;
      cropped = true;
    } catch (error) { saveButton.disabled = false; alert(error.message || 'Не удалось загрузить фото'); return; }
  } else if (!hasPreviewPhoto) {
    photo = '';
  }
  const photoPosition = photo ? (cropped ? { x: 50, y: 50, zoom: 100 } : {
    x: Number(document.getElementById('pf-photo-x').value),
    y: Number(document.getElementById('pf-photo-y').value),
    zoom: Number(document.getElementById('pf-photo-zoom').value),
  }) : { x: 50, y: 50, zoom: 100 };
  state.profile = { ...current, name, bio, photo, photoPosition };
  state.publicAuthor = { ...state.profile, books: state.books, login: state.userLogin || (state.publicAuthor && state.publicAuthor.login) || 'admin' };
  if (profilePhotoObjectUrl) URL.revokeObjectURL(profilePhotoObjectUrl);
  profilePhotoObjectUrl = '';
  closeModal(); render();
}
function openPasswordModal() {
  const root = document.getElementById('modal-root');
  root.innerHTML = `
    <div class="modal-backdrop" onclick="closeModal(event)">
      <div class="modal-form" onclick="event.stopPropagation()">
        <h2>Сменить пароль</h2>
        <div class="form-group" style="margin-top:20px;">
          <label>Текущий пароль</label>
          <input id="pw-current" type="password" placeholder="Текущий пароль" autofocus>
        </div>
        <div class="form-group">
          <label>Новый пароль</label>
          <input id="pw-next" type="password" placeholder="Минимум 6 символов">
        </div>
        <div class="modal-form-actions">
          <button class="btn btn-ghost" onclick="closeModal()">Отмена</button>
          <button class="btn btn-primary" onclick="savePassword()">Сохранить</button>
        </div>
      </div>
    </div>
  `;
  document.body.style.overflow = 'hidden';
}
async function savePassword() {
  const current = document.getElementById('pw-current').value;
  const next = document.getElementById('pw-next').value;
  if (next.length < 6) { alert('Новый пароль должен быть минимум 6 символов'); return; }
  let res;
  try {
    res = await fetch('/api/me/password', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ current, next }) });
  } catch (e) { alert('Нет соединения с сервером'); return; }
  const data = await res.json();
  if (!data.ok) { alert(data.error || 'Ошибка'); return; }
  closeModal();
  alert('Пароль изменён');
}

/* ============ LOGIN ============ */
function viewLogin() {
  if (needsSetup) return viewSetup();
  return `
    <div class="login-wrap">
      <div class="login-card">
        <h2>Вход</h2>
        <div class="form-group"><label>Логин</label><input id="login-input" placeholder="Введите логин"></div>
        <div class="form-group"><label>Пароль</label><input id="pass-input" type="password" placeholder="Введите пароль"></div>
        <button class="btn btn-primary" style="width:100%; padding:12px; margin-top:6px;" onclick="doLogin()">Войти</button>
      </div>
    </div>
  `;
}
function viewSetup() {
  return `
    <div class="login-wrap">
      <div class="login-card">
        <h2>Первый запуск</h2>
        <div style="color:var(--text-2); font-size:13px; margin-bottom:20px; text-align:center;">Создайте учётную запись администратора</div>
        <div class="form-group"><label>Логин</label><input id="su-login" placeholder="Логин администратора" autofocus></div>
        <div class="form-group"><label>Пароль</label><input id="su-pass" type="password" placeholder="Минимум 6 символов"></div>
        <div class="form-group"><label>Повторите пароль</label><input id="su-pass2" type="password" placeholder="Ещё раз"></div>
        <button class="btn btn-primary" style="width:100%; padding:12px; margin-top:6px;" onclick="doSetup()">Создать</button>
      </div>
    </div>
  `;
}
async function doSetup() {
  const login = document.getElementById('su-login').value.trim();
  const pass = document.getElementById('su-pass').value;
  const pass2 = document.getElementById('su-pass2').value;
  if (!login) { document.getElementById('su-login').focus(); return; }
  if (pass.length < 6) { alert('Пароль должен быть минимум 6 символов'); return; }
  if (pass !== pass2) { alert('Пароли не совпадают'); return; }
  let res;
  try {
    res = await fetch('/api/setup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ login, password: pass }) });
  } catch (e) { alert('Нет соединения с сервером'); return; }
  const data = await res.json();
  if (!data.ok) { alert(data.error || 'Ошибка'); return; }
  needsSetup = false;
  state.user = data.role;
  await refreshData();
  state.page = 'dashboard';
  render();
}
async function doLogin() {
  const l = document.getElementById('login-input').value.trim();
  const p = document.getElementById('pass-input').value;
  if (!l || !p) { alert('Введите логин и пароль'); return; }
  let res;
  try {
    res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ login: l, password: p }),
    });
  } catch (e) {
    alert('Нет соединения с сервером');
    return;
  }
  const data = await res.json();
  if (!data.ok) { alert(data.error || 'Ошибка входа'); return; }
  state.user = data.role;
  state.guestMode = false;
  await refreshData();
  state.page = data.role === 'admin' ? 'dashboard' : 'home';
  render();
}

/* ============ MODALS ============ */
function askDeleteTask(id) {
  const t = state.tasks.find(x => String(x.id) === String(id)); if (!t) return;
  const root = document.getElementById('modal-root');
  root.innerHTML = `
    <div class="modal-backdrop" onclick="closeModal(event)">
      <div class="modal-confirm" onclick="event.stopPropagation()">
        <div class="confirm-icon">×</div>
        <h3>Удалить задачу?</h3>
        <p>«${t.title}» будет удалена навсегда. Это действие нельзя отменить.</p>
        <div class="actions">
          <button class="btn btn-ghost" onclick="closeModal()">Отмена</button>
          <button class="btn btn-danger" onclick="confirmDeleteTask('${t.id}')">Удалить</button>
        </div>
      </div>
    </div>
  `;
  document.body.style.overflow = 'hidden';
}
function confirmDeleteTask(id) {
  state.tasks = state.tasks.filter(x => String(x.id) !== String(id));
  state.currentTask = null; closeModal(); go('tasks');
}
function openPhotoModal(name, url) {
  const root = document.getElementById('modal-root');
  root.innerHTML = `
    <div class="modal-backdrop" onclick="closeModal(event)">
      <button class="modal-close" onclick="closeModal()">×</button>
      <div class="modal-photo" onclick="event.stopPropagation()">${url ? `<img src="${url}" alt="${name.replace(/"/g,'&quot;')}">` : name}</div>
    </div>
  `;
  document.body.style.overflow = 'hidden';
}
function openFileModal(name, size, url) {
  const ext = ((name || '').split('.').pop() || '?').toUpperCase();
  const root = document.getElementById('modal-root');
  root.innerHTML = `
    <div class="modal-backdrop" onclick="closeModal(event)">
      <button class="modal-close" onclick="closeModal()">×</button>
      <div class="modal-file" onclick="event.stopPropagation()">
        <div class="modal-file-icon">${ext}</div>
        <div class="modal-file-name">${name}</div>
        <div class="modal-file-size">${size || ''}</div>
        <div class="modal-file-actions">
          ${url ? `<a class="btn btn-primary" href="${url}" target="_blank" rel="noopener">Открыть</a>
          <a class="btn btn-ghost" href="${url}" download>Скачать</a>` : `<button class="btn btn-primary" onclick="alert('Файл недоступен')">Открыть</button>`}
        </div>
      </div>
    </div>
  `;
  document.body.style.overflow = 'hidden';
}
function openSettings() {
  state.settingsOpen = true;
  const root = document.getElementById('modal-root');
  root.innerHTML = `
    <div class="modal-backdrop" onclick="closeModal(event)">
      <div class="modal-settings" onclick="event.stopPropagation()">
        <h2>Что показывать гостям</h2>
        <div class="hint">Переключай — изменения сразу видны на фоне за этим окном</div>
        <div id="settings-body"></div>
        <div class="modal-form-actions" style="margin-top:20px;">
          <button class="btn btn-primary" onclick="closeModal()">Готово</button>
        </div>
      </div>
    </div>
  `;
  document.body.style.overflow = 'hidden';
  renderSettingsBody();
}
function renderSettingsBody() {
  const el = document.getElementById('settings-body'); if (!el) return;
  el.innerHTML = state.posts.map(p => `
    <div class="vis-row">
      <div class="vis-thumb">${String(postPhotoList(p).length).padStart(2,'0')}p</div>
      <div class="vis-info">
        <div class="vis-title">${p.title}</div>
        <div class="vis-desc">${p.desc}</div>
        <div class="vis-status ${p.visible ? 'on' : 'off'}">${p.visible ? '● Видно гостям' : '○ Скрыто'}</div>
      </div>
      <label class="switch">
        <input type="checkbox" ${p.visible?'checked':''} onchange="toggleVisibleGuest(${p.id}, this)">
        <span class="slider"></span>
      </label>
    </div>
  `).join('');
}
function toggleVisibleGuest(id, checkbox) {
  const p = state.posts.find(x => x.id === id); if (!p) return;
  p.visible = !p.visible;
  if (checkbox) checkbox.checked = p.visible;
  renderPageBehind(); renderSettingsBody();
  queueSync();
}
function renderPageBehind() {
  const main = document.querySelector('.main'); if (!main) return;
  main.innerHTML = `${state.user === 'admin' && !['materials', 'author-profile'].includes(state.page) ? renderGuestViewSwitch() : ''}${renderPage()}`;
  if (state.page === 'post') initViewer();
}
function closeModal() {
  const photoPreview = document.getElementById('post-photo-preview-overlay');
  if (photoPreview) { photoPreview.remove(); return; }
  if (profilePhotoObjectUrl) URL.revokeObjectURL(profilePhotoObjectUrl);
  profilePhotoObjectUrl = '';
  clearProfileCollectionPreview();
  profileCropDrag = null;
  state.settingsOpen = false;
  state.pickerOpen = false;
  state.pickerTargetField = null;
  state.pickerQuery = '';
  state.pickerNewMode = false;
  shareDialogItemId = null; shareDialogSelected = ''; shareDialogQr = ''; shareDialogMessage = '';
  if (typeof siteItemDraftPreviewUrls !== 'undefined') { siteItemDraftPreviewUrls.forEach(url=>URL.revokeObjectURL(url)); siteItemDraftPreviewUrls = []; siteItemDraftPhotoPreviewUrls = []; siteItemDraftFiles = { cover: null, photos: [] }; siteItemDraftExistingPhotos = []; }
  if (typeof sitePendingPublish !== 'undefined') sitePendingPublish = null;
  if (typeof sitePendingSectionPublish !== 'undefined') sitePendingSectionPublish = '';
  postDraft = null;
  document.getElementById('modal-root').innerHTML = '';
  document.body.style.overflow = '';
}
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

/* ============ CREATE TASK MODAL ============ */
function openTaskModal() {
  state.draftPhotos = []; state.draftFiles = [];
  const root = document.getElementById('modal-root');
  root.innerHTML = `
    <div class="modal-backdrop" onclick="closeModal(event)">
      <div class="modal-form" onclick="event.stopPropagation()">
        <h2>Новая задача</h2>
        <div class="form-group" style="margin-top:20px;">
          <label>Название</label>
          <input id="nt-title" type="text" placeholder="Что нужно сделать" autofocus>
        </div>
        <div class="form-group"><label>Описание</label><textarea id="nt-desc" placeholder="Детали, контекст..."></textarea></div>
        <div class="form-group"><label>Срок</label><input id="nt-deadline" type="date"></div>
        <div class="form-group"><label>Срочность</label><select id="nt-urgent"><option value="false">Обычная</option><option value="true">Срочная</option></select></div>
        <div class="form-group">
          <label>Материалы</label>
          <div class="attach-kind">
            <label class="kind-btn">+ Фото<input type="file" accept="image/*" multiple onchange="draftAddPhotos(event)"></label>
            <label class="kind-btn">+ Файлы<input type="file" multiple onchange="draftAddFiles(event)"></label>
          </div>
          <div class="attached-list" id="draft-list"></div>
        </div>
        <div class="modal-form-actions">
          <button class="btn btn-ghost" onclick="closeModal()">Отмена</button>
          <button class="btn btn-primary" onclick="createTaskFromModal()">Создать</button>
        </div>
      </div>
    </div>
  `;
  document.body.style.overflow = 'hidden';
  setTimeout(() => {
    const inp = document.getElementById('nt-title'); if (inp) inp.focus();
  }, 30);
  renderDraftList();
}
function draftAddPhotos(event) { Array.from(event.target.files).forEach(f => state.draftPhotos.push({ name: f.name, size: f.size, file: f })); event.target.value = ''; renderDraftList(); }
function draftAddFiles(event) {
  Array.from(event.target.files).forEach(f => state.draftFiles.push({ name: f.name, size: f.size, file: f }));
  event.target.value = ''; renderDraftList();
}
function draftRemove(kind, idx) {
  if (kind === 'photo') state.draftPhotos.splice(idx, 1); else state.draftFiles.splice(idx, 1);
  renderDraftList();
}
function renderDraftList() {
  const el = document.getElementById('draft-list'); if (!el) return;
  const items = [
    ...state.draftPhotos.map((p, i) => ({ kind: 'photo', name: p.name || p, size: 'фото', idx: i })),
    ...state.draftFiles.map((f, i) => ({ kind: 'file', name: f.name, size: f.size, idx: i })),
  ];
  if (items.length === 0) { el.innerHTML = ''; return; }
  el.innerHTML = items.map(it => `
    <div class="attached-item">
      <div class="file-icon" style="width:28px;height:28px;font-size:9px;">${it.kind === 'photo' ? 'IMG' : (it.name.split('.').pop() || '?').toUpperCase().slice(0,3)}</div>
      <div class="name">${it.name}</div>
      <div class="size">${it.size}</div>
      <button class="rm" onclick="draftRemove('${it.kind}', ${it.idx})" title="Убрать">×</button>
    </div>
  `).join('');
}
async function createTaskFromModal() {
  const title = document.getElementById('nt-title').value.trim();
  if (!title) { document.getElementById('nt-title').focus(); return; }
  const photos = (await uploadFiles(state.draftPhotos.map(x => x.file || x))).map(u => ({ name: u.name, url: u.url }));
  const files = await uploadFiles(state.draftFiles.map(x => x.file));
  state.tasks.unshift({
    id: Date.now(), title,
    desc: document.getElementById('nt-desc').value.trim(),
    urgent: document.getElementById('nt-urgent').value === 'true',
    deadline: document.getElementById('nt-deadline').value,
    done: false, reason: '',
    photos, files, comments: []
  });
  state.draftPhotos = []; state.draftFiles = [];
  closeModal(); render();
}

boot();
