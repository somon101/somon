/* ============ ПУБЛИЧНАЯ СТРАНИЦА «ДЛЯ ГОСТЕЙ» ============
   Рендер разделов, навигация и лёгкие CSS 3D-сцены без сторонних библиотек.
   Данные: state.site (только опубликованное), state.posts (проекты), state.publicAuthor (профиль). */

const SITE_SECTIONS = [
  { id: 'top', label: 'Главная' },
  { id: 'projects', label: 'Проекты' },
  { id: 'about', label: 'Обо мне' },
  { id: 'story', label: 'Моя история' },
  { id: 'ideas', label: 'Мир моих идей' },
  { id: 'now', label: 'Чем я сейчас живу' },
  { id: 'principles', label: 'Мои принципы' },
  { id: 'contacts', label: 'Контакты' },
];
const SITE_SYMBOLS = {
  sphere: 'Сфера', prism: 'Призма', ring: 'Кольцо', compass: 'Компас', book: 'Книга', sprout: 'Росток',
  light: 'Свет', bridge: 'Мост', key: 'Ключ', mountain: 'Гора', wave: 'Волна', spark: 'Искра',
};
const IDEA_STATUS_LABELS = { conceived: 'Задумана', exploring: 'Исследую', planned: 'Планирую' };
const CONTACT_KIND_LABELS = { email: 'Почта', phone: 'Телефон', link: 'Ссылка', social: 'Соцсеть', project: 'Проект', instagram: 'Instagram', telegram: 'Telegram', youtube: 'YouTube', tiktok: 'TikTok', vk: 'ВКонтакте', facebook: 'Facebook', x: 'X (Twitter)', github: 'GitHub', linkedin: 'LinkedIn', whatsapp: 'WhatsApp' };
const SITE_SOCIAL_KINDS = ['instagram', 'telegram', 'youtube', 'tiktok', 'vk', 'facebook', 'x', 'github', 'linkedin', 'whatsapp', 'social'];
// Простые однотонные иконки соцсетей (currentColor), без внешних запросов.
const SITE_SOCIAL_ICONS = {
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>',
  telegram: '<path d="M21 4 3 11l6 2 2 6 3-4 5 4z"/><path d="M9 13 21 4"/>',
  youtube: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.5v5l4.5-2.5z" fill="currentColor"/>',
  tiktok: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.5 2.5 2.5 4 5 4"/>',
  vk: '<path d="M3 7h3c1 4 3 6 4 6V7h3v3c1.5 0 3-1.5 4-3h3c-1 2.5-2.5 4-4 5 1.5.8 3.2 2.5 4 5h-3c-.8-1.8-2.3-3-4-3v3h-1c-5 0-8-4-9-10z"/>',
  facebook: '<path d="M14 21v-8h3l.5-3.5H14V7.5c0-1 .4-1.7 1.8-1.7H18V2.7A22 22 0 0 0 15.3 2.5C12.6 2.5 11 4 11 6.9v2.6H8V13h3v8"/>',
  x: '<path d="M4 4l16 16M20 4 4 20"/>',
  github: '<path d="M9 19c-4 1.3-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
  whatsapp: '<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 1c-1 0-2.5-1.5-2.5-2.5l1-1-1-2z" fill="currentColor" stroke="none"/>',
  social: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
};
const siteSocialIcon = kind => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SITE_SOCIAL_ICONS[kind] || SITE_SOCIAL_ICONS.social}</svg>`;

// Состояние сцен живёт между перерисовками render().
const sx = { yaw: 0, pitch: -18, zoom: 1, idea: '', now: '', principle: '', event: '', eventReturnY: 0, eventOpener: null, cleanup: null, menuOpen: false };

const sxReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const sxLite = () => sxReduced() || (navigator.connection && navigator.connection.saveData) || (navigator.hardwareConcurrency || 8) <= 4;
const sxStore = {
  get(key) { try { return window.localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { window.localStorage.setItem(key, value); } catch {} },
};

// Та же фильтрация, что на сервере: в предпросмотре черновика показываем только «Опубликовано».
function sitePublicView(content) {
  if (!content) return null;
  const pub = items => (Array.isArray(items) ? items : []).filter(item => item && item.status === 'published');
  return {
    hero: { variant: content.hero?.variant === 'halo' ? 'halo' : 'classic', characteristics: pub(content.hero?.characteristics) },
    ring: { items: pub(content.ring?.items) },
    projects: content.projects || { featuredId: '', otherIds: [], stickers: [] },
    about: { phrases: pub(content.about?.phrases) },
    story: { events: pub(content.story?.events).filter(e => e.title || e.summary) },
    ideas: { items: pub(content.ideas?.items).filter(x => x.title) },
    now: { items: pub(content.now?.items).filter(x => x.title) },
    principles: { items: pub(content.principles?.items).filter(x => x.title) },
    contacts: { heading: content.contacts?.heading || '', items: pub(content.contacts?.items).filter(x => x.url) },
  };
}

function siteData() {
  const site = state.site || {};
  return {
    // ?hero=halo / ?hero=classic — быстрый просмотр варианта без публикации
    heroVariant: ['classic', 'halo'].includes(new URLSearchParams(location.search).get('hero')) ? new URLSearchParams(location.search).get('hero') : (site.hero?.variant === 'halo' ? 'halo' : 'classic'),
    ring: site.ring?.items || [],
    characteristics: site.hero?.characteristics || [],
    projects: site.projects || { featuredId: '', otherIds: [] },
    phrases: site.about?.phrases || [],
    events: siteSortedEvents(site.story?.events || []),
    ideas: site.ideas?.items || [],
    now: site.now?.items || [],
    principles: site.principles?.items || [],
    contacts: site.contacts || { heading: '', items: [] },
  };
}
function siteSortedEvents(events) {
  return events.map((event, index) => ({ event, index })).sort((a, b) => {
    if (a.event.date && b.event.date) return a.event.date.localeCompare(b.event.date) || a.index - b.index;
    if (a.event.date) return -1;
    if (b.event.date) return 1;
    return a.index - b.index;
  }).map(entry => entry.event);
}

function siteFeaturedProjects(selection) {
  const visible = orderedProjects(state.posts.filter(project => project.visible));
  const byId = id => visible.find(project => String(project.id) === String(id));
  let main = selection.featuredId ? byId(selection.featuredId) : null;
  let others = (selection.otherIds || []).map(byId).filter(project => project && project !== main);
  // Если автор ещё ничего не выбрал — берём проекты в их собственном порядке.
  if (!main && !others.length) { main = visible[0] || null; others = visible.slice(1, 4); }
  const shown = others.slice(0, 4);
  const rest = visible.filter(project => project !== main && !shown.includes(project));
  return { main, others: shown, rest, total: visible.length };
}

function siteFormatDate(value) {
  if (!value) return '';
  const [y, m, d] = value.split('-').map(Number);
  const months = ['январь', 'февраль', 'март', 'апрель', 'май', 'июнь', 'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'];
  const monthsGen = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  if (d) return `${d} ${monthsGen[m - 1]} ${y}`;
  if (m) return `${months[m - 1]} ${y}`;
  return String(y);
}
function siteEventWhen(event) {
  if (event.period) return event.period;
  const start = siteFormatDate(event.date);
  const end = siteFormatDate(event.dateEnd);
  return start && end ? `${start} — ${end}` : start;
}
const sxText = value => escapeHtml(value).replace(/\n/g, '<br>');

/* ---------- символы: стекло, металл, бумага ---------- */
function siteSymbol(type, uidSeed = '') {
  const g = `sxg-${type}-${uidSeed}`;
  const defs = `<defs>
    <linearGradient id="${g}-m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f4f2"/><stop offset=".45" stop-color="#a9aaa8"/><stop offset=".55" stop-color="#d9dad7"/><stop offset="1" stop-color="#6f706e"/></linearGradient>
    <linearGradient id="${g}-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#dfe6ea" stop-opacity=".35"/></linearGradient>
  </defs>`;
  const m = `url(#${g}-m)`, gl = `url(#${g}-g)`;
  const shapes = {
    sphere: `<circle cx="50" cy="50" r="34" fill="${gl}" stroke="rgba(30,30,30,.25)"/><ellipse cx="40" cy="38" rx="12" ry="7" fill="#fff" opacity=".8"/><ellipse cx="50" cy="88" rx="26" ry="4" fill="rgba(0,0,0,.08)"/>`,
    prism: `<path d="M50 12 84 78H16Z" fill="${gl}" stroke="rgba(30,30,30,.3)"/><path d="M50 12 62 78H38Z" fill="#fff" opacity=".55"/><ellipse cx="50" cy="88" rx="30" ry="4" fill="rgba(0,0,0,.08)"/>`,
    ring: `<ellipse cx="50" cy="50" rx="34" ry="34" fill="none" stroke="${m}" stroke-width="9"/><ellipse cx="50" cy="50" rx="34" ry="34" fill="none" stroke="#fff" stroke-width="1.5" opacity=".7" stroke-dasharray="30 180"/>`,
    compass: `<circle cx="50" cy="50" r="34" fill="#fbfaf7" stroke="${m}" stroke-width="5"/><path d="M50 22 57 50 50 78 43 50Z" fill="#2a2a2a"/><path d="M50 22 57 50H43Z" fill="#b5462f"/><circle cx="50" cy="50" r="3" fill="${m}"/>`,
    book: `<path d="M14 26c12-4 24-3 36 4v50c-12-7-24-8-36-4Z" fill="#f6f2e9" stroke="rgba(30,30,30,.35)"/><path d="M86 26c-12-4-24-3-36 4v50c12-7 24-8 36-4Z" fill="#efe9dc" stroke="rgba(30,30,30,.35)"/><path d="M22 38c8-2 15-1 22 2M22 48c8-2 15-1 22 2M56 40c7-3 14-4 22-2" stroke="rgba(30,30,30,.25)" fill="none"/>`,
    sprout: `<path d="M50 84V46" stroke="#4b6b3a" stroke-width="3" fill="none"/><path d="M50 52C34 50 26 38 28 26c14 0 22 10 22 26Z" fill="#7c9a5c"/><path d="M50 46c4-14 16-20 26-18-2 14-12 20-26 18Z" fill="#9db77b"/><ellipse cx="50" cy="86" rx="22" ry="5" fill="#8a7a62" opacity=".55"/>`,
    light: `<circle cx="50" cy="44" r="22" fill="${gl}" stroke="rgba(30,30,30,.25)"/><circle cx="50" cy="44" r="10" fill="#f3d27a" opacity=".85"/><rect x="40" y="66" width="20" height="14" rx="3" fill="${m}"/>`,
    bridge: `<path d="M8 70H92" stroke="${m}" stroke-width="6"/><path d="M14 70C30 36 70 36 86 70" fill="none" stroke="${m}" stroke-width="4"/><path d="M30 70V52M50 70V44M70 70V52" stroke="${m}" stroke-width="2.5"/>`,
    key: `<circle cx="32" cy="50" r="16" fill="none" stroke="${m}" stroke-width="7"/><path d="M48 50H88M76 50v12M86 50v9" stroke="${m}" stroke-width="7" stroke-linecap="round"/>`,
    mountain: `<path d="M8 82 40 30 56 54 66 40 92 82Z" fill="#e9e7e1" stroke="rgba(30,30,30,.3)"/><path d="M40 30 48 43 40 40 34 46Z" fill="#fff"/>`,
    wave: `<path d="M8 56c12-14 22-14 32 0s20 14 30 0 16-12 22-4" fill="none" stroke="#3f6f8f" stroke-width="5" stroke-linecap="round"/><path d="M8 72c12-14 22-14 32 0s20 14 30 0 16-12 22-4" fill="none" stroke="#9cbccd" stroke-width="4" stroke-linecap="round"/>`,
    spark: `<path d="M50 10 58 42 90 50 58 58 50 90 42 58 10 50 42 42Z" fill="${m}"/>`,
  };
  return `<svg class="sx-symbol" viewBox="0 0 100 100" aria-hidden="true" focusable="false">${defs}${shapes[type] || shapes.sphere}</svg>`;
}
function siteVisual(item, seed) {
  return item.image
    ? `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.imageAlt || '')}" loading="lazy" decoding="async">`
    : siteSymbol3d(item.symbol);
}
// Символы заранее отрендерены в 3D со светом и отражениями (public/img/3d) — браузеру ничего не нужно считать.
function siteSymbol3d(type) {
  const safe = Object.hasOwn(SITE_SYMBOLS, type) ? type : 'sphere';
  return `<img class="sx-symbol-3d" src="img/3d/${safe}.webp" alt="" loading="lazy" decoding="async">`;
}

/* ---------- разделы ---------- */
function siteNav(sections) {
  const extra = viewRole() === 'guest' && !state.sitePreview
    ? `${state.user ? '' : `<button class="sx-nav-extra sx-nav-login" type="button" onclick="go('login')">Войти</button>`}`
    : '';
  const links = sections.map(s => `<a href="#site-${s.id}" data-sx-link="${s.id}" onclick="siteGoTo(event,'${s.id}')">${s.label}</a>`).join('');
  return `<nav class="sx-nav ${sx.menuOpen ? 'is-open' : ''}" aria-label="Разделы страницы">
    <div class="sx-nav-bar"><span class="sx-route" aria-hidden="true"></span>
      <div class="sx-nav-links">${links}</div>
      <button class="sx-nav-toggle" type="button" aria-expanded="${sx.menuOpen}" aria-controls="sx-nav-menu" onclick="siteToggleMenu()"><span class="sx-burger" aria-hidden="true"><i></i><i></i></span><span class="sx-nav-current">Разделы</span></button>
      ${extra ? `<div class="sx-nav-extras">${extra}</div>` : ''}
    </div>
    <div class="sx-nav-menu" id="sx-nav-menu">${links}${extra}</div>
  </nav>`;
}

// Вариант «Портрет в кольце»: портрет по центру, вокруг — вращающееся кольцо стеклянных панелей.
const SITE_RING_SECTIONS = {
  projects: { sym: 'prism', label: 'Проекты' }, about: { sym: 'sphere', label: 'Обо мне' }, story: { sym: 'book', label: 'Моя история' },
  ideas: { sym: 'spark', label: 'Мир идей' }, now: { sym: 'sprout', label: 'Чем живу' }, principles: { sym: 'compass', label: 'Принципы' }, contacts: { sym: 'key', label: 'Контакты' },
};
function siteRingSectionInfo(id, d) {
  const n = { projects: state.posts.filter(p => p.visible).length, about: d.phrases.length, story: d.events.length, ideas: d.ideas.length, now: d.now.length, principles: d.principles.length, contacts: (d.contacts.items || []).length }[id] || 0;
  const subs = {
    projects: `${n} ${plural(n, 'проект', 'проекта', 'проектов')}`, story: `${n} ${plural(n, 'событие', 'события', 'событий')}`, ideas: `${n} ${plural(n, 'идея', 'идеи', 'идей')}`,
    principles: `${n} ${plural(n, 'принцип', 'принципа', 'принципов')}`, now: `${n} ${plural(n, 'занятие', 'занятия', 'занятий')}`, about: '', contacts: '',
  };
  return { present: n > 0, sub: subs[id] || '' };
}
// Панели кольца: то, что выбрал автор; если ничего не выбрано — подбираем автоматически.
function siteHaloPanels(d) {
  const visible = state.posts.filter(p => p.visible);
  const manual = (d.ring || []).map(item => {
    if (item.kind === 'project') {
      const p = visible.find(x => String(x.id) === String(item.projectId));
      const cover = p && projectCover(p);
      return p && cover ? { type: 'photo', go: `project:${p.id}`, title: item.label || p.title, sub: item.sub, image: cover.url } : null;
    }
    if (item.kind === 'section') {
      const meta = SITE_RING_SECTIONS[item.section];
      const info = siteRingSectionInfo(item.section, d);
      return meta && info.present ? { type: 'link', go: `section:${item.section}`, sym: meta.sym, title: item.label || meta.label, sub: item.sub || info.sub } : null;
    }
    if (!item.label && !item.image) return null;
    const go = item.url ? `url:${item.url}` : '';
    return item.image ? { type: 'photo', go, url: item.url, title: item.label, sub: item.sub, image: item.image } : { type: 'link', go, url: item.url, sym: item.symbol, title: item.label, sub: item.sub };
  }).filter(Boolean);
  if (manual.length) return manual;
  const sections = ['projects', 'story', 'ideas', 'principles'].map(id => ({ id, info: siteRingSectionInfo(id, d) })).filter(x => x.info.present)
    .map(x => ({ type: 'link', go: `section:${x.id}`, sym: SITE_RING_SECTIONS[x.id].sym, title: SITE_RING_SECTIONS[x.id].label, sub: x.info.sub }));
  const { main, others } = siteFeaturedProjects(d.projects);
  const photos = [main, ...others].filter(Boolean).map(p => ({ p, cover: projectCover(p) })).filter(x => x.cover).slice(0, 2)
    .map(x => ({ type: 'photo', go: `project:${x.p.id}`, title: x.p.title, image: x.cover.url }));
  const auto = [];
  while (sections.length || photos.length) { if (sections.length) auto.push(sections.shift()); if (photos.length) auto.push(photos.shift()); }
  return auto;
}
function siteHaloPanelHTML(p, i, step, dup) {
  const style = `style="--a:${(step * i).toFixed(2)}deg"`;
  const aria = p.type === 'photo' ? `aria-label="${escapeHtml(p.title || 'Панель')}"` : '';
  const inner = p.type === 'photo'
    ? `<img src="${escapeHtml(p.image)}" alt="" decoding="async">${p.title ? `<span class="sx-halo-cap"><b>${escapeHtml(p.title)}</b>${p.sub ? `<small>${escapeHtml(p.sub)}</small>` : ''}</span>` : ''}`
    : `<img class="sx-halo-obj" src="img/3d/${Object.hasOwn(SITE_SYMBOLS, p.sym) ? p.sym : 'sphere'}.webp" alt="" decoding="async"><span><b>${escapeHtml(p.title || '')}</b>${p.sub ? `<small>${escapeHtml(p.sub)}</small>` : ''}</span>`;
  const cls = `sx-halo-panel ${p.type === 'photo' ? 'sx-halo-photo' : ''}`;
  const common = `class="${cls}" data-i="${i}" data-go="${escapeHtml(p.go || '')}" ${style} onclick="siteHaloClick(event,this)" ${dup ? 'aria-hidden="true" tabindex="-1"' : aria}`;
  if (p.go && p.go.startsWith('url:')) return `<a ${common} href="${escapeHtml(p.go.slice(4))}" target="_blank" rel="noopener noreferrer">${inner}</a>`;
  if (p.go) return `<a ${common} href="#">${inner}</a>`;
  return `<div ${common}>${inner}</div>`;
}
function siteHeroHalo(d) {
  const author = getPublicAuthor();
  const name = (state.publicAuthor && state.publicAuthor.name) || '';
  const words = name.trim().split(/\s+/).filter(Boolean);
  const nameHTML = words.length > 1
    ? `${escapeHtml(words.slice(0, -1).join(' '))} <em>${escapeHtml(words[words.length - 1])}</em>`
    : escapeHtml(words[0] || 'Портфолио');
  const visibleProjects = state.posts.filter(p => p.visible);
  const panels = siteHaloPanels(d);
  // Чтобы кольцо выглядело полным, добиваем круг копиями панелей до 12 мест (копии скрыты от читалок и фокуса).
  const slotCount = panels.length ? Math.ceil(12 / panels.length) * panels.length : 0;
  const step = slotCount ? 360 / slotCount : 0;
  const ring = Array.from({ length: slotCount }, (_, i) => siteHaloPanelHTML(panels[i % panels.length], i, step, i >= panels.length)).join('');
  const cards = d.characteristics.slice(0, 2);
  const hint = !sxStore.get('sx-visited') ? `<div class="sx-scroll-hint" id="sx-scroll-hint"><span>Прокрутите, чтобы исследовать</span><svg viewBox="0 0 12 40" aria-hidden="true"><path d="M6 0V38M1 33l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1"/></svg></div>` : '';
  return `<section class="sx-section sx-hero sx-halo" id="site-top" data-sx-section="top" aria-labelledby="sx-hero-title">
    <div class="sx-halo-head">
      <p class="sx-eyebrow">Портфолио</p>
      <h1 class="sx-halo-name" id="sx-hero-title">${nameHTML}</h1>
      ${author.bio ? `<p class="sx-halo-lead">${escapeHtml(author.bio)}</p>` : ''}
      <div class="sx-halo-cta">
        ${visibleProjects.length ? `<a class="sx-pill" href="#site-projects" onclick="siteGoTo(event,'projects')"><span>Смотреть проекты</span><span class="sx-pill-icon" aria-hidden="true">→</span></a>` : ''}
        ${d.events.length ? `<a class="sx-pill sx-pill-ghost" href="#site-story" onclick="siteGoTo(event,'story')"><span>Моя история</span><span class="sx-pill-icon" aria-hidden="true">→</span></a>` : ''}
      </div>
    </div>
    <div class="sx-halo-stage" tabindex="${panels.length > 1 ? 0 : -1}" role="group" aria-label="Карусель быстрых переходов. Перетаскивайте или используйте стрелки.">
      ${cards.length ? `<svg class="sx-halo-lines" viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true"><path d="M250 120C330 170 380 260 440 330"/><path d="M750 190C690 230 640 280 590 340"/></svg>` : ''}
      ${cards[0] ? `<div class="sx-halo-card sx-halo-card-l"><i aria-hidden="true"></i><p>${escapeHtml(cards[0].text)}</p></div>` : ''}
      ${cards[1] ? `<div class="sx-halo-card sx-halo-card-r"><i aria-hidden="true"></i><p>${escapeHtml(cards[1].text)}</p></div>` : ''}
      <div class="sx-halo-world">
        ${author.photo ? `<div class="sx-halo-portrait"><img src="${escapeHtml(author.photo)}" alt="${escapeHtml(name ? `Портрет: ${name}` : 'Портрет автора')}" style="object-position:${getProfilePhotoPosition(author).x}% ${getProfilePhotoPosition(author).y}%" fetchpriority="high"></div>` : ''}
        <nav class="sx-halo-ring" aria-label="Быстрые переходы">${ring}</nav>
      </div>
      ${panels.length > 1 ? `<div class="sx-halo-arrows"><button type="button" onclick="siteHaloStep(-1)" aria-label="Предыдущая панель">‹</button><button type="button" onclick="siteHaloStep(1)" aria-label="Следующая панель">›</button></div>` : ''}
    </div>
    ${hint}
  </section>`;
}
// Клик по панели: боковая выезжает вперёд, передняя — открывается.
function siteHaloClick(event, el) {
  const ctl = sx.haloCtl;
  if (ctl && ctl.active && !el.classList.contains('is-front')) { event.preventDefault(); ctl.focusPanel(el); return; }
  const go = el.dataset.go || '';
  if (go.startsWith('section:')) siteGoTo(event, go.slice(8));
  else if (go.startsWith('project:')) { event.preventDefault(); openPost(go.slice(8)); }
  else if (!go) event.preventDefault();
}
function siteHaloStep(dir) { if (sx.haloCtl) sx.haloCtl.step(dir, true); }

// Вращение кольца: перетаскивание, кнопки, стрелки, автопрокрутка (только на мощных устройствах).
function siteInitHalo(page, signal, lite) {
  sx.haloCtl = null;
  const stage = page.querySelector('.sx-halo-stage');
  const ring = page.querySelector('.sx-halo-ring');
  if (!stage || !ring) return;
  const panels = [...ring.querySelectorAll('.sx-halo-panel')];
  const n = panels.length;
  const mq = window.matchMedia('(max-width: 860px)');
  if (!n) return;
  const stepDeg = 360 / n;
  let yaw = 0, dragging = false, moved = false, startX = 0, startYaw = 0, lastX = 0, lastT = 0, vel = 0, pausedUntil = 0;
  const ctl = { active: !mq.matches };
  const frontIndex = () => ((Math.round(-yaw / stepDeg) % n) + n) % n;
  const mark = () => { const f = frontIndex(); panels.forEach((p, i) => p.classList.toggle('is-front', i === f)); };
  const apply = animate => {
    ring.style.transition = animate && !sxReduced() ? 'transform 0.8s cubic-bezier(0.32, 0.72, 0, 1)' : 'none';
    ring.style.transform = `rotateX(-7deg) rotateY(${yaw}deg)`;
    mark();
  };
  const snapTo = i => { // ближайший оборот к нужной панели
    let target = -i * stepDeg;
    while (target - yaw > 180) target -= 360;
    while (target - yaw < -180) target += 360;
    yaw = target;
  };
  ctl.step = (dir, user) => { yaw = (Math.round(yaw / stepDeg) - dir) * stepDeg; if (user) pausedUntil = Date.now() + 12000; apply(true); };
  ctl.focusPanel = el => { snapTo(panels.indexOf(el)); pausedUntil = Date.now() + 12000; apply(true); };
  sx.haloCtl = ctl;
  const refresh = () => { ctl.active = !mq.matches; if (!ctl.active) { ring.style.transform = ''; ring.style.transition = ''; } else apply(false); };
  mq.addEventListener('change', refresh, { signal });
  if (ctl.active) apply(false);

  stage.addEventListener('pointerdown', e => {
    if (!ctl.active || e.target.closest('.sx-halo-arrows')) return;
    dragging = true; moved = false; startX = lastX = e.clientX; startYaw = yaw; vel = 0; lastT = performance.now();
  }, { signal });
  stage.addEventListener('pointermove', e => {
    if (!dragging || !ctl.active) return;
    const dx = e.clientX - startX;
    if (!moved && Math.abs(dx) < 6) return;
    if (!moved) { moved = true; try { stage.setPointerCapture(e.pointerId); } catch {} stage.classList.add('is-dragging'); }
    const now = performance.now();
    vel = (e.clientX - lastX) / Math.max(1, now - lastT) * 0.4; lastX = e.clientX; lastT = now;
    yaw = startYaw + dx * 0.4;
    apply(false);
  }, { signal });
  const end = () => {
    if (!dragging) return;
    dragging = false; stage.classList.remove('is-dragging');
    if (moved) { yaw += Math.max(-stepDeg, Math.min(stepDeg, vel * 120)); yaw = Math.round(yaw / stepDeg) * stepDeg; pausedUntil = Date.now() + 12000; apply(true); }
  };
  stage.addEventListener('pointerup', end, { signal });
  stage.addEventListener('pointercancel', end, { signal });
  // После перетаскивания клик по панели не срабатывает.
  stage.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, { signal, capture: true });
  stage.addEventListener('keydown', e => {
    if (!ctl.active) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); ctl.step(-1, true); } else if (e.key === 'ArrowRight') { e.preventDefault(); ctl.step(1, true); }
  }, { signal });
  // Табуляцией можно дойти до любой панели — кольцо само повернётся к ней.
  ring.addEventListener('focusin', e => { const el = e.target.closest('.sx-halo-panel'); if (el && ctl.active && !el.classList.contains('is-front')) ctl.focusPanel(el); }, { signal });
  // Мягкая автопрокрутка: раз в 5 с на шаг, пока раздел виден и посетитель ничего не трогает.
  if (!lite && !sxReduced() && n > 2) {
    const timer = setInterval(() => {
      if (!ctl.active || dragging || Date.now() < pausedUntil || !page.querySelector('.sx-hero.is-visible') || stage.matches(':hover, :focus-within')) return;
      ctl.step(1, false);
    }, 5000);
    signal.addEventListener('abort', () => clearInterval(timer));
  }
}
function siteHero(d) {
  if (d.heroVariant === 'halo') return siteHeroHalo(d);
  const author = getPublicAuthor();
  const name = (state.publicAuthor && state.publicAuthor.name) || '';
  const words = name.trim().split(/\s+/).filter(Boolean);
  const nameHTML = words.length ? words.map((w, i) => `<span class="sx-name-line" style="--i:${i}">${escapeHtml(w)}</span>`).join('') : '<span class="sx-name-line">Портфолио</span>';
  const photo = author.photo ? `<figure class="sx-portrait"><div class="sx-portrait-inner"><img src="${escapeHtml(author.photo)}" alt="${escapeHtml(name ? `Портрет: ${name}` : 'Портрет автора')}" style="object-position:${getProfilePhotoPosition(author).x}% ${getProfilePhotoPosition(author).y}%" fetchpriority="high"></div></figure>` : '';
  const traits = d.characteristics.length ? `<ul class="sx-traits">${d.characteristics.map(t => `<li>${escapeHtml(t.text)}</li>`).join('')}</ul>` : '';
  const showHint = !sxStore.get('sx-visited');
  return `<section class="sx-section sx-hero ${photo ? '' : 'no-photo'}" id="site-top" data-sx-section="top" aria-labelledby="sx-hero-title">
    <div class="sx-hero-forms" aria-hidden="true"><span class="sx-form sx-form-disc"></span><span class="sx-form sx-form-rod"></span><span class="sx-form sx-form-orb"></span></div>
    <div class="sx-hero-copy">
      <p class="sx-eyebrow">Портфолио</p>
      <h1 class="sx-name" id="sx-hero-title">${nameHTML}</h1>
      ${author.bio ? `<p class="sx-lead">${escapeHtml(author.bio)}</p>` : ''}
      ${traits}
    </div>
    ${photo}
    ${showHint ? `<div class="sx-scroll-hint" id="sx-scroll-hint"><span>Прокрутите, чтобы исследовать</span><svg viewBox="0 0 12 40" aria-hidden="true"><path d="M6 0V38M1 33l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1"/></svg></div>` : ''}
  </section>`;
}

// Windows не рисует эмодзи-флаги (показывает буквы), поэтому флаг Таджикистана рисуем сами.
const SITE_FLAG_SVGS = {
  '\u{1F1F9}\u{1F1EF}': '<svg viewBox="0 0 70 42"><path fill="#cc0000" d="M0 0h70v12H0z"/><path fill="#fff" d="M0 12h70v18H0z"/><path fill="#006600" d="M0 30h70v12H0z"/><g fill="#f8c300"><path d="M31 25.5h8l-1-3c-1 .8-2 1.2-3 1.2s-2-.4-3-1.2z"/><circle cx="35" cy="20" r="2"/><circle cx="29" cy="17.5" r=".9"/><circle cx="31.5" cy="15.6" r=".9"/><circle cx="35" cy="14.8" r=".9"/><circle cx="38.5" cy="15.6" r=".9"/><circle cx="41" cy="17.5" r=".9"/><circle cx="28.5" cy="20.6" r=".9"/><circle cx="41.5" cy="20.6" r=".9"/></g></svg>',
};
function siteSticker(st, i) {
  const flag = !st.image && SITE_FLAG_SVGS[String(st.emoji || '').trim()];
  if (flag) return `<span class="sx-sticker sx-sticker-${i}" aria-hidden="true">${flag}</span>`;
  const inner = st.image ? `<img src="${escapeHtml(st.image)}" alt="" loading="lazy" decoding="async">` : `<span>${escapeHtml(st.emoji)}</span>`;
  return `<span class="sx-sticker sx-sticker-${i}" aria-hidden="true">${inner}</span>`;
}
// Форма передней стенки папки: вкладка слева и плавный спуск к правой части.
const SITE_FOLDER_FRONT = 'M0 44A44 44 0 0 1 44 0H236C262 0 270 50 300 50H556A44 44 0 0 1 600 94V426A44 44 0 0 1 556 470H44A44 44 0 0 1 0 426Z';
// Папка справа — кнопка «Все проекты» (чистая, без обложек).
function siteFolder(total) {
  const count = `${total} ${plural(total, 'проект', 'проекта', 'проектов')}`;
  return `<button class="sx-folder" type="button" onclick="go('gallery')" aria-label="Все проекты: ${count}">
    <span class="sx-folder-art" aria-hidden="true">
      <span class="sx-folder-front">
        <svg class="sx-folder-shape" viewBox="0 0 600 470" preserveAspectRatio="none"><defs><linearGradient id="sx-folder-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9dde6" stop-opacity="0.34"/><stop offset="0.55" stop-color="#8d93a1" stop-opacity="0.2"/><stop offset="1" stop-color="#5c616d" stop-opacity="0.3"/></linearGradient></defs><path d="${SITE_FOLDER_FRONT}" fill="url(#sx-folder-fill)" stroke="rgba(255,255,255,0.3)" stroke-width="1.5"/></svg>
        <span class="sx-folder-lines"></span>
      </span>
    </span>
    <span class="sx-folder-title">Все проекты</span>
    <span class="sx-folder-count">${count}</span>
  </button>`;
}
// По центру — веер обложек проектов, которых нет в избранном, с наклейками.
function siteFan(d, covers, restCount) {
  if (!covers.length) return '';
  const stickers = (d.projects.stickers || []).slice(0, 4);
  const count = `ещё ${restCount} ${plural(restCount, 'проект', 'проекта', 'проектов')}`;
  return `<button class="sx-fan" type="button" onclick="go('gallery')" aria-label="Остальные проекты: ${count}. Открыть все проекты">
    <span class="sx-folder-art" aria-hidden="true">
      <span class="sx-folder-photos">${covers.map((c, i) => `<span class="sx-folder-photo sx-folder-photo-${covers.length === 1 ? 1 : i}"><img src="${escapeHtml(c.url)}" alt="" decoding="async"></span>`).join('')}</span>
      <span class="sx-fan-stickers">${stickers.map(siteSticker).join('')}</span>
    </span>
    <span class="sx-folder-title">Остальные проекты</span>
    <span class="sx-folder-count">${count}</span>
  </button>`;
}
// Технологии берём из самих проектов (поле «технологии»), ничего не придумываем.
function siteProjectTechnologies() {
  const counts = new Map();
  state.posts.filter(p => p.visible).forEach(p => {
    const list = Array.isArray(p.technologies) ? p.technologies : String(p.technologies || '').split(',');
    list.map(t => String(t).trim()).filter(Boolean).forEach(t => counts.set(t, (counts.get(t) || 0) + 1));
  });
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 8).map(e => e[0]);
}
function siteProjectsSummary(total, restCount) {
  const tech = siteProjectTechnologies();
  return `<div class="sx-proj-summary">
    <p class="sx-proj-lead">Выше — избранное${restCount ? ', в центре — остальные работы' : ''}. Все ${total} ${plural(total, 'проект', 'проекта', 'проектов')} с фотографиями и описаниями — в папке «Все проекты».</p>
    ${tech.length ? `<ul class="sx-proj-tech" aria-label="Технологии в моих проектах">${tech.map(t => `<li>${escapeHtml(t)}</li>`).join('')}</ul>` : ''}
  </div>`;
}
function siteProjects(d) {
  const { main, others, rest, total } = siteFeaturedProjects(d.projects);
  if (!main && !others.length) return '';
  // В папке — только те проекты, которых нет в избранном, чтобы ничего не повторялось.
  const covers = rest.map(p => projectCover(p)).filter(Boolean).slice(0, 3);
  return `<section class="sx-section sx-projects" id="site-projects" data-sx-section="projects" aria-labelledby="sx-projects-title">
    <header class="sx-head sx-reveal"><p class="sx-eyebrow">Избранное</p><h2 id="sx-projects-title">Избранные проекты</h2></header>
    <div class="sx-proj-grid ${others.length ? '' : 'single'}">
      ${main ? `<div class="sx-proj-main sx-reveal">${cardHTML(main, 0)}</div>` : ''}
      ${others.length ? `<div class="sx-proj-side">${others.map((p, i) => `<div class="sx-reveal" style="--d:${i}">${cardHTML(p, i + 1)}</div>`).join('')}</div>` : ''}
    </div>
    <div class="sx-proj-more sx-reveal">
      <div class="sx-proj-row ${covers.length ? '' : 'no-fan'}"><span class="sx-proj-gap"></span>${siteFan(d, covers, rest.length)}${siteFolder(total)}</div>
      ${siteProjectsSummary(total, rest.length)}
    </div>
  </section>`;
}

function siteAbout(d) {
  if (!d.phrases.length) return '';
  return `<section class="sx-section sx-about" id="site-about" data-sx-section="about" aria-labelledby="sx-about-title">
    <h2 class="sx-visually-hidden" id="sx-about-title">Обо мне в нескольких словах</h2>
    <p class="sx-eyebrow sx-reveal" aria-hidden="true">Обо мне в нескольких словах</p>
    <ul class="sx-phrases">${d.phrases.map((p, i) => `<li class="sx-reveal" style="--i:${i}">${escapeHtml(p.text)}</li>`).join('')}</ul>
  </section>`;
}

function siteStory(d) {
  if (!d.events.length) return '';
  const events = d.events.map((e, i) => {
    const hasMore = Boolean(e.details || (e.images && e.images.length));
    const open = sx.event === e.id;
    const when = siteEventWhen(e);
    const media = e.image ? `<button class="sx-event-media" type="button" ${hasMore ? `onclick="siteOpenEvent('${e.id}', this)"` : 'tabindex="-1"'} aria-label="${escapeHtml(hasMore ? `Открыть историю: ${e.title}` : e.title)}"><img src="${escapeHtml(e.image)}" alt="${escapeHtml(e.imageAlt || e.title)}" decoding="async"></button>` : '';
    const cloud = open && e.image && e.images && e.images.length
      ? `<div class="sx-event-cloud" aria-label="Дополнительные фотографии">${e.images.slice(0, 6).map((img, k) => `<img class="sx-cloud-${k}" src="${escapeHtml(img.url)}" alt="${escapeHtml(img.alt || '')}" decoding="async">`).join('')}</div>` : '';
    return `<article class="sx-event ${i % 2 ? 'is-right' : 'is-left'} ${e.image ? '' : 'no-media'} ${open ? 'is-open' : ''}" style="--plane:${[0, 1, -0.6, 0.6][i % 4]}" data-event="${e.id}" aria-labelledby="sx-ev-${e.id}">
      <span class="sx-event-dot" aria-hidden="true"></span>
      ${e.image ? `<div class="sx-event-media-wrap">${media}${cloud}</div>` : ''}
      <div class="sx-event-copy">
        ${when ? `<p class="sx-event-when">${e.date ? `<time datetime="${escapeHtml(e.date)}">${escapeHtml(when)}</time>` : escapeHtml(when)}</p>` : ''}
        ${e.title ? `<h3 id="sx-ev-${e.id}">${escapeHtml(e.title)}</h3>` : ''}
        ${e.summary ? `<p class="sx-event-summary">${sxText(e.summary)}</p>` : ''}
        ${hasMore ? `<button class="sx-link" type="button" aria-expanded="${open}" aria-controls="sx-ev-more-${e.id}" onclick="siteToggleEvent('${e.id}', this)">${open ? 'Свернуть' : 'Читать полностью'}</button>` : ''}
      </div>
      ${hasMore ? `<div class="sx-event-more" id="sx-ev-more-${e.id}" ${open ? '' : 'hidden'}>
        <button class="sx-close" type="button" onclick="siteCloseEvent()"><span aria-hidden="true">×</span>Закрыть</button>
        ${e.details ? `<div class="sx-event-details">${sxText(e.details)}</div>` : ''}
        ${e.images && e.images.length ? `<div class="sx-event-gallery">${e.images.map(img => `<img src="${escapeHtml(img.url)}" alt="${escapeHtml(img.alt || '')}" loading="lazy" decoding="async">`).join('')}</div>` : ''}
      </div>` : ''}
    </article>`;
  }).join('');
  return `<section class="sx-section sx-story ${sx.event ? 'has-open' : ''}" id="site-story" data-sx-section="story" aria-labelledby="sx-story-title">
    <header class="sx-head sx-reveal"><p class="sx-eyebrow">Хроника</p><h2 id="sx-story-title">Моя история</h2></header>
    <div class="sx-timeline" id="sx-timeline">
      <svg class="sx-timeline-line" id="sx-timeline-line" aria-hidden="true" preserveAspectRatio="none"><path class="sx-line-base" d=""/><path class="sx-line-live" d="" pathLength="1"/></svg>
      ${events}
    </div>
  </section>`;
}

function siteDetailPanel(kind, item, extraMeta = '') {
  if (!item) return '';
  return `<div class="sx-detail" role="region" aria-live="polite" aria-labelledby="sx-${kind}-detail-title">
    <button class="sx-close" type="button" onclick="siteSelect('${kind}','')" aria-label="Закрыть"><span aria-hidden="true">×</span></button>
    ${extraMeta}
    <h3 id="sx-${kind}-detail-title">${escapeHtml(item.title)}</h3>
    ${item.summary || item.statement ? `<p class="sx-detail-lead">${sxText(item.summary || item.statement)}</p>` : ''}
    ${item.details ? `<div class="sx-detail-body">${sxText(item.details)}</div>` : ''}
  </div>`;
}

function siteIdeas(d) {
  if (!d.ideas.length) return '';
  const n = d.ideas.length;
  const selected = d.ideas.find(x => x.id === sx.idea) || null;
  const nodes = d.ideas.map((idea, i) => {
    const angle = (360 / n) * i;
    const lift = n > 6 ? (i % 2 ? -1 : 1) * 46 : 0;
    const active = selected && selected.id === idea.id;
    return `<button class="sx-node ${active ? 'is-active' : ''}" type="button" style="--a:${angle}deg;--lift:${lift}px" data-idea="${idea.id}" data-symbol="${idea.image ? '' : idea.symbol}" aria-pressed="${Boolean(active)}" onclick="siteSelect('idea','${idea.id}')">
      <span class="sx-node-face">
        <span class="sx-node-visual">${siteVisual(idea, 'i' + i)}</span>
        <span class="sx-node-title">${escapeHtml(idea.title)}</span>
        <span class="sx-status sx-status-${idea.ideaStatus}"><i aria-hidden="true"></i>${IDEA_STATUS_LABELS[idea.ideaStatus] || ''}</span>
      </span>
    </button>`;
  }).join('');
  const meta = selected ? `<p class="sx-detail-meta"><span class="sx-status sx-status-${selected.ideaStatus}"><i aria-hidden="true"></i>${IDEA_STATUS_LABELS[selected.ideaStatus] || ''}</span>${selected.category ? `<span>${escapeHtml(selected.category)}</span>` : ''}</p>` : '';
  return `<section class="sx-section sx-ideas" id="site-ideas" data-sx-section="ideas" aria-labelledby="sx-ideas-title">
    <header class="sx-head sx-reveal"><p class="sx-eyebrow">Пространство</p><h2 id="sx-ideas-title">Мир моих идей</h2><p class="sx-head-note">Поверните сцену мышью или пальцем, выберите идею. С клавиатуры: стрелки — поворот, + и − — масштаб, 0 — исходный вид.</p></header>
    <div class="sx-orbit ${selected ? 'has-selection' : ''}" id="sx-orbit" tabindex="0" role="group" aria-label="Сцена идей" aria-describedby="sx-ideas-title">
      <div class="sx-orbit-stage" id="sx-orbit-stage">
        <img class="sx-sculpture-img" src="img/3d/sculpture.webp" alt="" aria-hidden="true" loading="lazy" decoding="async">
        <div class="sx-orbit-world" id="sx-orbit-world">
                    <span class="sx-orbit-ring" aria-hidden="true"></span>${d.ideas.map((x, i) => `<span class="sx-spoke" aria-hidden="true" style="--a:${(360 / n) * i}deg;--lift:${n > 6 ? (i % 2 ? -1 : 1) * 46 : 0}px"></span>`).join('')}
                    ${nodes}
        </div>
      </div>
      <div class="sx-scene-controls">
        <button type="button" onclick="siteCamera(0,0,-0.1)" aria-label="Уменьшить">−</button>
        <button type="button" onclick="siteCamera(0,0,0.1)" aria-label="Увеличить">+</button>
        <button type="button" onclick="siteResetCamera()" aria-label="Вернуть исходный вид">Сбросить вид</button>
      </div>
      ${siteDetailPanel('idea', selected, meta)}
    </div>
  </section>`;
}

function siteField(kind, items, title, eyebrow, id, metaFn) {
  if (!items.length) return '';
  const selected = items.find(x => x.id === sx[kind]) || null;
  const nodes = items.map((item, i) => {
    const active = selected && selected.id === item.id;
    return `<button class="sx-object ${active ? 'is-active' : ''}" type="button" style="--i:${i};--z:${[0, 70, -60, 40, -30, 90, -80, 20, -40][i % 9]}px" data-${kind}="${item.id}" aria-pressed="${Boolean(active)}" onclick="siteSelect('${kind}','${item.id}')">
      <span class="sx-object-visual" data-symbol="${item.image ? '' : item.symbol}">${siteVisual(item, kind[0] + i)}</span>
      <span class="sx-object-copy"><span class="sx-object-title">${escapeHtml(item.title)}</span>${metaFn(item, false)}${item.summary || item.statement ? `<span class="sx-object-sub">${escapeHtml(item.summary || item.statement)}</span>` : ''}</span>
    </button>`;
  }).join('');
  return `<section class="sx-section sx-${id}" id="site-${id}" data-sx-section="${id}" aria-labelledby="sx-${id}-title">
    <header class="sx-head sx-reveal"><p class="sx-eyebrow">${eyebrow}</p><h2 id="sx-${id}-title">${title}</h2></header>
    <div class="sx-field ${selected ? 'has-selection' : ''}" data-count="${Math.min(items.length, 9)}">
      <div class="sx-field-scene" data-field="${kind}" tabindex="0" role="group" aria-label="Сцена «${title}». Перетаскивайте, чтобы повернуть. Стрелки — поворот, + и − — масштаб, 0 — исходный вид.">
        <div class="sx-field-stage"><div class="sx-field-objects sx-field-world">${nodes}</div></div>
        <div class="sx-scene-controls">
          <button type="button" onclick="siteFieldCamera('${kind}',0,0,-0.1)" aria-label="Уменьшить">−</button>
          <button type="button" onclick="siteFieldCamera('${kind}',0,0,0.1)" aria-label="Увеличить">+</button>
          <button type="button" onclick="siteFieldReset('${kind}')" aria-label="Вернуть исходный вид">Сбросить вид</button>
        </div>
      </div>
      ${siteDetailPanel(kind, selected, selected ? metaFn(selected, true) : '')}
    </div>
  </section>`;
}
function siteNowMeta(item, detail) {
  const parts = [];
  if (item.activity) parts.push(`<span class="sx-activity"><i aria-hidden="true"></i>${escapeHtml(item.activity)}</span>`);
  if (detail && item.updatedAt) parts.push(`<span>Обновлено: <time datetime="${escapeHtml(item.updatedAt)}">${escapeHtml(siteFormatDate(item.updatedAt))}</time></span>`);
  if (!parts.length) return '';
  return detail ? `<p class="sx-detail-meta">${parts.join('')}</p>` : `<span class="sx-object-meta">${parts.join('')}</span>`;
}

function siteContacts(d) {
  const author = getPublicAuthor();
  const name = (state.publicAuthor && state.publicAuthor.name) || '';
  const all = d.contacts.items || [];
  const socials = all.filter(c => SITE_SOCIAL_KINDS.includes(c.kind));
  const items = all.filter(c => !SITE_SOCIAL_KINDS.includes(c.kind));
  const heading = d.contacts.heading || 'Будем на связи';
  const socialHTML = socials.length ? `<ul class="sx-socials" aria-label="Соцсети">${socials.map(c => `<li><a class="sx-social sx-social-${c.kind}" href="${escapeHtml(c.url)}" target="_blank" rel="noopener noreferrer">${siteSocialIcon(c.kind)}<span>${escapeHtml(c.label || CONTACT_KIND_LABELS[c.kind] || 'Соцсеть')}</span></a></li>`).join('')}</ul>` : '';
  const materialsCard = viewRole() === 'guest' && !state.sitePreview ? `<button class="sx-materials-card" type="button" onclick="go('materials')"><span class="sx-materials-icon" aria-hidden="true">${IC.chain}</span><span><b>Обмен материалами</b><small>Файлы, ссылки и важная информация</small></span><span class="sx-pill-icon" aria-hidden="true">→</span></button>` : '';
  return `<section class="sx-section sx-contacts" id="site-contacts" data-sx-section="contacts" aria-labelledby="sx-contacts-title">
    <div class="sx-contacts-copy sx-reveal">
      <p class="sx-eyebrow">Контакты</p>
      <h2 id="sx-contacts-title">${escapeHtml(heading)}</h2>
      ${items.length ? `<ul class="sx-contact-list">${items.map(c => {
        const external = /^https?:/.test(c.url);
        const label = c.label || CONTACT_KIND_LABELS[c.kind] || 'Ссылка';
        const shown = c.url.replace(/^mailto:|^tel:/, '').replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
        return `<li><a href="${escapeHtml(c.url)}" ${external ? 'target="_blank" rel="noopener noreferrer"' : ''}><span class="sx-contact-label">${escapeHtml(label)}</span><span class="sx-contact-value">${escapeHtml(shown)}</span><span class="sx-contact-arrow" aria-hidden="true">↗</span></a></li>`;
      }).join('')}</ul>` : ''}
      ${socialHTML}
      ${materialsCard}
      ${state.posts.some(p => p.visible) ? `<button class="sx-pill sx-pill-ghost" type="button" onclick="go('gallery')"><span>Посмотреть проекты</span><span class="sx-pill-icon" aria-hidden="true">→</span></button>` : ''}
    </div>
    ${author.photo ? `<figure class="sx-contacts-photo sx-reveal"><img src="${escapeHtml(author.photo)}" alt="${escapeHtml(name ? `Фотография: ${name}` : 'Фотография автора')}" loading="lazy" decoding="async"></figure>` : ''}
    <p class="sx-footer">${escapeHtml(name || 'Портфолио')} · ${new Date().getFullYear()}</p>
  </section>`;
}

function viewSitePage() {
  const d = siteData();
  const html = {
    top: siteHero(d),
    projects: siteProjects(d),
    about: siteAbout(d),
    story: siteStory(d),
    ideas: siteIdeas(d),
    now: siteField('now', d.now, 'Чем я сейчас живу', 'Сейчас', 'now', siteNowMeta),
    principles: siteField('principle', d.principles, 'Мои принципы и взгляды', 'Опоры', 'principles', () => ''),
    contacts: siteContacts(d),
  };
  const present = SITE_SECTIONS.filter(s => html[s.id]);
  // Переход к следующей сцене связывает разделы в одно путешествие.
  present.forEach((s, i) => {
    const next = present[i + 1];
    if (!next || s.id === 'top') return;
    const link = `<a class="sx-next" href="#site-${next.id}" onclick="siteGoTo(event,'${next.id}')"><span>Дальше</span><b>${next.label}</b><i aria-hidden="true">↓</i></a>`;
    const at = html[s.id].lastIndexOf('</section>');
    html[s.id] = html[s.id].slice(0, at) + link + html[s.id].slice(at);
  });
  const materials = viewRole() === 'guest' && !state.sitePreview ? `<button class="sx-materials-fab" type="button" onclick="go('materials')"><span class="sx-materials-icon" aria-hidden="true">${IC.chain}</span><span>Материалы</span></button>` : '';
  return `<div class="sx-page ${sxLite() ? 'is-lite' : ''} ${materials ? 'has-materials' : ''}">${materials}${siteNav(present)}<main class="sx-main">${present.map(s => html[s.id]).join('')}</main></div>`;
}

/* ---------- взаимодействие ---------- */
function siteGoTo(event, id) {
  if (event) event.preventDefault();
  sx.menuOpen = false;
  document.querySelector('.sx-nav')?.classList.remove('is-open');
  document.querySelector('.sx-nav-toggle')?.setAttribute('aria-expanded', 'false');
  const target = document.getElementById('site-' + id);
  if (!target) return;
  target.scrollIntoView({ behavior: sxReduced() ? 'auto' : 'smooth', block: 'start' });
  const heading = target.querySelector('h1, h2');
  if (heading) { heading.setAttribute('tabindex', '-1'); heading.focus({ preventScroll: true }); }
}
function siteToggleMenu() {
  sx.menuOpen = !sx.menuOpen;
  document.querySelector('.sx-nav')?.classList.toggle('is-open', sx.menuOpen);
  document.querySelector('.sx-nav-toggle')?.setAttribute('aria-expanded', String(sx.menuOpen));
}

// Перерисовываем только саму секцию, чтобы не терять положение страницы.
function siteRerenderSection(id) {
  const d = siteData();
  const builders = { story: () => siteStory(d), ideas: () => siteIdeas(d), now: () => siteField('now', d.now, 'Чем я сейчас живу', 'Сейчас', 'now', siteNowMeta), principles: () => siteField('principle', d.principles, 'Мои принципы и взгляды', 'Опоры', 'principles', () => '') };
  const old = document.getElementById('site-' + id);
  if (!old || !builders[id]) return null;
  const wrap = document.createElement('div');
  wrap.innerHTML = builders[id]();
  const fresh = wrap.firstElementChild;
  fresh.querySelectorAll('.sx-reveal').forEach(el => el.classList.add('is-in'));
  fresh.classList.add('is-visible');
  old.replaceWith(fresh);
  if (sx.observe) sx.observe(fresh);
  if (id === 'ideas' && sx.gl) sx.gl.attach(fresh.querySelector('#sx-orbit'));
  return fresh;
}

function siteSelect(kind, itemId) {
  const section = { idea: 'ideas', now: 'now', principle: 'principles' }[kind];
  const previous = sx[kind];
  sx[kind] = previous === itemId ? '' : itemId;
  const fresh = siteRerenderSection(section);
  if (!fresh) return;
  if (kind === 'idea') { siteInitOrbit(); if (sx.idea) siteFaceIdea(sx.idea); }
  else { siteInitField(fresh.querySelector('.sx-field-scene')); siteFocusField(kind); }
  const focusTarget = sx[kind]
    ? fresh.querySelector('.sx-detail .sx-close')
    : fresh.querySelector(`[data-${kind}="${previous}"]`);
  focusTarget?.focus({ preventScroll: true });
  if (sx[kind]) fresh.querySelector('.sx-detail')?.scrollIntoView({ behavior: sxReduced() ? 'auto' : 'smooth', block: 'nearest' });
}

function siteToggleEvent(id, opener) { if (sx.event === id) siteCloseEvent(); else siteOpenEvent(id, opener); }
function siteOpenEvent(id, opener) {
  sx.eventReturnY = window.scrollY;
  sx.eventOpener = opener ? (opener.closest('[data-event]')?.querySelector('.sx-link') || opener) : null;
  const before = document.querySelector(`[data-event="${id}"] .sx-event-media`)?.getBoundingClientRect();
  sx.event = id;
  const fresh = siteRerenderSection('story');
  siteDrawTimeline();
  const el = fresh && fresh.querySelector(`[data-event="${id}"]`);
  if (!el) return;
  siteFlip(el.querySelector('.sx-event-media'), before);
  el.scrollIntoView({ behavior: sxReduced() ? 'auto' : 'smooth', block: 'start' });
  el.querySelector('.sx-event-more .sx-close')?.focus({ preventScroll: true });
}
function siteCloseEvent() {
  if (!sx.event) return;
  const id = sx.event;
  const before = document.querySelector(`[data-event="${id}"] .sx-event-media`)?.getBoundingClientRect();
  const beforeY = window.scrollY;
  sx.event = '';
  const fresh = siteRerenderSection('story');
  siteDrawTimeline();
  window.scrollTo({ top: sx.eventReturnY, behavior: 'auto' });
  if (before) siteFlip(fresh && fresh.querySelector(`[data-event="${id}"] .sx-event-media`), { left: before.left, top: before.top - (window.scrollY - beforeY), width: before.width, height: before.height });
  (fresh && fresh.querySelector(`[data-event="${id}"] .sx-link`))?.focus({ preventScroll: true });
}

function siteFlip(el, from) {
  if (!el || !from || sxReduced() || typeof el.animate !== 'function') return;
  const to = el.getBoundingClientRect();
  if (!to.width || !to.height) return;
  const dx = from.left - to.left, dy = from.top - to.top, sx_ = from.width / to.width, sy_ = from.height / to.height;
  el.animate([{ transformOrigin: '0 0', transform: `translate(${dx}px, ${dy}px) scale(${sx_}, ${sy_})` }, { transformOrigin: '0 0', transform: 'none' }], { duration: 650, easing: 'cubic-bezier(0.32, 0.72, 0, 1)' });
}

// Извилистая линия: плавные кривые через точки событий, по очереди отклоняясь в стороны.
function siteDrawTimeline() {
  const box = document.getElementById('sx-timeline');
  const svg = document.getElementById('sx-timeline-line');
  if (!box || !svg) return;
  const w = box.clientWidth, h = box.scrollHeight;
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  svg.style.height = h + 'px';
  const mobile = w < 760;
  const cx = mobile ? 18 : w / 2;
  const swing = mobile ? 0 : Math.min(36, w * 0.025);
  const points = [[cx, 0]];
  box.querySelectorAll('.sx-event-dot').forEach((dot, i) => {
    const r = dot.getBoundingClientRect(), b = box.getBoundingClientRect();
    points.push([cx + (i % 2 ? swing : -swing), r.top - b.top + r.height / 2]);
  });
  points.push([cx, h]);
  let d = `M${points[0][0]} ${points[0][1]}`;
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1], [x1, y1] = points[i];
    const my = (y0 + y1) / 2;
    d += ` C${x0} ${my} ${x1} ${my} ${x1} ${y1}`;
  }
  svg.querySelectorAll('path').forEach(path => path.setAttribute('d', d));
  // Точки садятся прямо на линию.
  box.querySelectorAll('.sx-event-dot').forEach((dot, i) => { dot.style.setProperty('--dx', `${cx + (i % 2 ? swing : -swing)}px`); });
}

/* ---------- сцена идей ---------- */
function siteApplyCamera() {
  const world = document.getElementById('sx-orbit-world');
  if (!world) return;
  world.style.setProperty('--yaw', `${sx.yaw}deg`);
  world.style.setProperty('--pitch', `${sx.pitch}deg`);
  world.style.setProperty('--zoom', sx.zoom);
}
function siteCamera(dYaw, dPitch, dZoom) {
  sx.yaw = (sx.yaw + dYaw) % 360;
  sx.pitch = Math.max(-24, Math.min(16, sx.pitch + dPitch));
  sx.zoom = Math.max(0.75, Math.min(1.35, +(sx.zoom + dZoom).toFixed(2)));
  siteApplyCamera();
}
function siteResetCamera() { sx.yaw = 0; sx.pitch = -18; sx.zoom = 1; siteApplyCamera(); }
function siteFaceIdea(id) {
  const node = document.querySelector(`.sx-node[data-idea="${id}"]`);
  if (!node) return;
  const angle = parseFloat(node.style.getPropertyValue('--a')) || 0;
  // Поворачиваем по кратчайшему пути, чтобы выбранная идея оказалась спереди.
  let target = -angle;
  while (target - sx.yaw > 180) target -= 360;
  while (target - sx.yaw < -180) target += 360;
  sx.yaw = target;
  siteApplyCamera();
}

function siteInitOrbit(signal = sx.signal) {
  const orbit = document.getElementById('sx-orbit');
  if (!orbit || !signal) return;
  siteApplyCamera();
  const pointers = new Map();
  let start = null, pinch = 0, moved = false;
  orbit.addEventListener('pointerdown', e => {
    if (e.target.closest('.sx-scene-controls, .sx-detail')) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    start = { x: e.clientX, y: e.clientY, yaw: sx.yaw, pitch: sx.pitch };
    moved = false;
    if (pointers.size === 2) { const [a, b] = [...pointers.values()]; pinch = Math.hypot(a.x - b.x, a.y - b.y); }
  }, { signal });
  orbit.addEventListener('pointermove', e => {
    if (!pointers.has(e.pointerId) || !start) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinch) siteCamera(0, 0, (dist - pinch) / 400);
      pinch = dist; moved = true; return;
    }
    const dx = e.clientX - start.x, dy = e.clientY - start.y;
    if (!moved && Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
    if (!moved) { moved = true; orbit.setPointerCapture(e.pointerId); orbit.classList.add('is-dragging'); }
    sx.yaw = start.yaw + dx * 0.35;
    sx.pitch = Math.max(-24, Math.min(16, start.pitch - dy * 0.15));
    siteApplyCamera();
  }, { signal });
  const end = e => {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinch = 0;
    if (!pointers.size) { orbit.classList.remove('is-dragging'); start = null; setTimeout(() => { moved = false; }); }
  };
  orbit.addEventListener('pointerup', end, { signal });
  orbit.addEventListener('pointercancel', end, { signal });
  // Перетаскивание не должно превращаться в клик по объекту.
  orbit.addEventListener('click', e => { if (moved && e.target.closest('.sx-node')) { e.stopPropagation(); e.preventDefault(); moved = false; } }, { signal, capture: true });
  orbit.addEventListener('keydown', e => {
    if (e.target !== orbit && !e.target.closest('.sx-node')) return;
    const map = { ArrowLeft: [-15, 0, 0], ArrowRight: [15, 0, 0], ArrowUp: [0, 4, 0], ArrowDown: [0, -4, 0], '+': [0, 0, 0.1], '=': [0, 0, 0.1], '-': [0, 0, -0.1] };
    if (map[e.key]) { e.preventDefault(); siteCamera(...map[e.key]); }
    else if (e.key === '0') { e.preventDefault(); siteResetCamera(); }
  }, { signal });
}

/* ---------- камера сцен «Сейчас» и «Принципы» ---------- */
const SX_FIELD_HOME = { yaw: -8, pitch: 12, zoom: 1, tx: 0, ty: 0 };
sx.cams = sx.cams || { now: { ...SX_FIELD_HOME }, principle: { ...SX_FIELD_HOME } };
function siteFieldApply(kind) {
  const world = document.querySelector(`.sx-field-scene[data-field="${kind}"] .sx-field-world`);
  const c = sx.cams[kind];
  if (!world || !c) return;
  world.style.setProperty('--yaw', `${c.yaw}deg`);
  world.style.setProperty('--pitch', `${c.pitch}deg`);
  world.style.setProperty('--zoom', c.zoom);
  world.style.setProperty('--tx', `${c.tx}px`);
  world.style.setProperty('--ty', `${c.ty}px`);
  world.closest('.sx-field-scene')?.classList.toggle('is-close', c.zoom >= 1.1);
}
function siteFieldCamera(kind, dYaw, dPitch, dZoom) {
  const c = sx.cams[kind]; if (!c) return;
  c.yaw = Math.max(-32, Math.min(32, c.yaw + dYaw));
  c.pitch = Math.max(-6, Math.min(26, c.pitch + dPitch));
  c.zoom = Math.max(0.8, Math.min(1.4, +(c.zoom + dZoom).toFixed(2)));
  siteFieldApply(kind);
}
function siteFieldReset(kind) { sx.cams[kind] = { ...SX_FIELD_HOME }; siteFieldApply(kind); }
// Камера наезжает на выбранный предмет; при закрытии возвращается.
function siteFocusField(kind) {
  const c = sx.cams[kind]; if (!c) return;
  const scene = document.querySelector(`.sx-field-scene[data-field="${kind}"]`);
  const target = scene && sx[kind] && scene.querySelector(`[data-${kind}="${sx[kind]}"]`);
  if (!target) { c.tx = 0; c.ty = 0; c.zoom = SX_FIELD_HOME.zoom; c.yaw = SX_FIELD_HOME.yaw; c.pitch = SX_FIELD_HOME.pitch; siteFieldApply(kind); return; }
  const stage = scene.querySelector('.sx-field-stage');
  const world = scene.querySelector('.sx-field-world');
  const ox = target.offsetLeft + target.offsetWidth / 2 - world.offsetWidth / 2;
  const oy = target.offsetTop + target.offsetHeight / 2 - world.offsetHeight / 2;
  c.zoom = 1.15; c.yaw = 0; c.pitch = 4;
  c.tx = Math.round(-ox * c.zoom * 0.8); c.ty = Math.round(-oy * c.zoom * 0.6);
  if (stage.offsetWidth < 600) { c.tx = 0; c.ty = 0; c.zoom = 1.04; }
  siteFieldApply(kind);
}
function siteInitField(scene, signal = sx.signal) {
  if (!scene || !signal) return;
  const kind = scene.dataset.field;
  siteFieldApply(kind);
  const pointers = new Map();
  let start = null, pinch = 0, moved = false;
  scene.addEventListener('pointerdown', e => {
    if (e.target.closest('.sx-scene-controls')) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    start = { x: e.clientX, y: e.clientY, yaw: sx.cams[kind].yaw, pitch: sx.cams[kind].pitch };
    moved = false;
    if (pointers.size === 2) { const [a, b] = [...pointers.values()]; pinch = Math.hypot(a.x - b.x, a.y - b.y); }
  }, { signal });
  scene.addEventListener('pointermove', e => {
    if (!pointers.has(e.pointerId) || !start) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()]; const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinch) siteFieldCamera(kind, 0, 0, (dist - pinch) / 400);
      pinch = dist; moved = true; return;
    }
    const dx = e.clientX - start.x, dy = e.clientY - start.y;
    // На телефоне вертикальный жест остаётся прокруткой страницы.
    if (!moved && (Math.abs(dx) < 8 || (e.pointerType === 'touch' && Math.abs(dy) > Math.abs(dx)))) return;
    if (!moved) { moved = true; scene.setPointerCapture(e.pointerId); scene.classList.add('is-dragging'); }
    const c = sx.cams[kind];
    c.yaw = Math.max(-32, Math.min(32, start.yaw + dx * 0.12));
    c.pitch = Math.max(-6, Math.min(26, start.pitch - dy * 0.08));
    siteFieldApply(kind);
  }, { signal });
  const end = e => {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinch = 0;
    if (!pointers.size) { scene.classList.remove('is-dragging'); start = null; setTimeout(() => { moved = false; }); }
  };
  scene.addEventListener('pointerup', end, { signal });
  scene.addEventListener('pointercancel', end, { signal });
  scene.addEventListener('click', e => { if (moved && e.target.closest('.sx-object')) { e.stopPropagation(); e.preventDefault(); } }, { signal, capture: true });
  scene.addEventListener('keydown', e => {
    if (e.target !== scene) return;
    const map = { ArrowLeft: [-6, 0, 0], ArrowRight: [6, 0, 0], ArrowUp: [0, 4, 0], ArrowDown: [0, -4, 0], '+': [0, 0, 0.1], '=': [0, 0, 0.1], '-': [0, 0, -0.1] };
    if (map[e.key]) { e.preventDefault(); siteFieldCamera(kind, ...map[e.key]); }
    else if (e.key === '0') { e.preventDefault(); siteFieldReset(kind); }
  }, { signal });
}

/* ---------- жизненный цикл ---------- */
function initSitePage() {
  destroySitePage();
  const page = document.querySelector('.sx-page');
  if (!page) return;
  const controller = new AbortController();
  const { signal } = controller;
  sx.signal = signal;
  const observers = [];
  let raf = 0, idleRaf = 0;
  const lite = sxLite();

  // Плавное появление; без IntersectionObserver всё сразу видно.
  if ('IntersectionObserver' in window && !sxReduced()) {
    page.classList.add('sx-animate');
    const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-in'); reveal.unobserve(entry.target); }
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    page.querySelectorAll('.sx-reveal').forEach(el => reveal.observe(el));
    observers.push(reveal);
  }
  // Активный пункт навигации и пауза анимаций вне экрана.
  if ('IntersectionObserver' in window) {
    const visibility = new IntersectionObserver(entries => entries.forEach(entry => {
      entry.target.classList.toggle('is-visible', entry.isIntersecting);
    }), { threshold: 0 });
    const active = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = entry.target.dataset.sxSection;
      page.querySelectorAll('[data-sx-link]').forEach(a => {
        const on = a.dataset.sxLink === id;
        a.classList.toggle('is-active', on);
        if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
      const label = SITE_SECTIONS.find(s => s.id === id);
      const current = page.querySelector('.sx-nav-current');
      if (current && label) current.textContent = label.label;
    }), { rootMargin: '-45% 0px -50% 0px' });
    sx.observe = s => { visibility.observe(s); active.observe(s); };
    page.querySelectorAll('[data-sx-section]').forEach(sx.observe);
    observers.push(visibility, active);
  }

  // Подсказка прокрутки: только при первом посещении, исчезает при начале прокрутки.
  const hint = document.getElementById('sx-scroll-hint');
  if (hint) {
    const onScroll = () => {
      if (window.scrollY < 24) return;
      hint.classList.add('is-gone');
      sxStore.set('sx-visited', '1');
      window.removeEventListener('scroll', onScroll);
    };
    window.addEventListener('scroll', onScroll, { passive: true, signal });
  }

  // Деликатная реакция портрета и имени на указатель (только мышь, без уменьшения движения).
  const hero = page.querySelector('.sx-hero');
  if (hero && !lite && window.matchMedia('(pointer: fine)').matches) {
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => { hero.style.setProperty('--px', x.toFixed(3)); hero.style.setProperty('--py', y.toFixed(3)); });
    }, { signal });
    hero.addEventListener('pointerleave', () => { hero.style.setProperty('--px', 0); hero.style.setProperty('--py', 0); }, { signal });
  }

  // Портрет уезжает вправо, освобождая место карточкам. Без поддержки scroll-timeline — через rAF.
  const portrait = page.querySelector('.sx-portrait');
  if (portrait && !sxReduced() && !CSS.supports('animation-timeline: view()')) {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const progress = Math.max(0, Math.min(1, window.scrollY / Math.max(1, hero.offsetHeight)));
        portrait.style.setProperty('--exit', progress.toFixed(3));
      });
    }, { passive: true, signal });
  }

  // Медленное вращение сцены идей, только когда она на экране и с ней не работают.
  const orbit = document.getElementById('sx-orbit');
  if (orbit) {
    siteInitOrbit(signal);
    if (!lite) {
      let last = 0;
      const tick = time => {
        idleRaf = requestAnimationFrame(tick);
        const section = document.getElementById('site-ideas');
        const live = document.getElementById('sx-orbit');
        if (!section || !live || !section.classList.contains('is-visible') || sx.idea || live.matches(':hover, :focus-within, .is-dragging')) { last = time; return; }
        if (last) { sx.yaw = (sx.yaw + (time - last) * 0.004) % 360; siteApplyCamera(); }
        last = time;
      };
      idleRaf = requestAnimationFrame(tick);
    }
  }

  page.querySelectorAll('.sx-field-scene').forEach(scene => siteInitField(scene, signal));
  siteInitHalo(page, signal, lite);
  siteDrawTimeline();
  let resizeRaf = 0;
  window.addEventListener('resize', () => { cancelAnimationFrame(resizeRaf); resizeRaf = requestAnimationFrame(siteDrawTimeline); }, { passive: true, signal });
  page.querySelectorAll('.sx-event img').forEach(img => { if (!img.complete) img.addEventListener('load', siteDrawTimeline, { once: true, signal }); });

  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || document.getElementById('modal-root')?.children.length) return;
    if (sx.event) siteCloseEvent();
    else if (sx.idea) siteSelect('idea', '');
    else if (sx.now) siteSelect('now', '');
    else if (sx.principle) siteSelect('principle', '');
    else if (sx.menuOpen) siteToggleMenu();
  }, { signal });
  document.addEventListener('click', e => { if (sx.menuOpen && !e.target.closest('.sx-nav')) siteToggleMenu(); }, { signal });

  // Настоящее 3D: грузим модуль, только когда сцена приближается к экрану.
  const orbitEl = document.getElementById('sx-orbit');
  if (orbitEl && !lite && (navigator.hardwareConcurrency || 0) >= 8 && (navigator.deviceMemory || 8) >= 8 && siteWebGL()) {
    const near = new IntersectionObserver(async entries => {
      if (!entries.some(e => e.isIntersecting)) { if (sx.gl) sx.gl.stop(); return; }
      if (sx.gl) { sx.gl.start(); return; }
      try {
        const mod = await import('./site-3d.js');
        if (sx.signal !== signal) return;
        sx.gl = mod.mountOrbit(document.getElementById('sx-orbit'), { lite, reduced: sxReduced(), getCamera: () => ({ yaw: sx.yaw, pitch: sx.pitch, zoom: sx.zoom, selected: sx.idea }) });
        sx.gl.start();
      } catch (e) { console.warn('3D недоступно, остаётся облегчённая сцена', e); }
    }, { rootMargin: '200px 0px' });
    near.observe(document.getElementById('site-ideas'));
    observers.push(near);
  }

  sx.cleanup = () => {
    if (sx.gl) { sx.gl.dispose(); sx.gl = null; }
    controller.abort();
    observers.forEach(o => o.disconnect());
    cancelAnimationFrame(raf); cancelAnimationFrame(idleRaf); cancelAnimationFrame(resizeRaf);
    sx.signal = null;
    sx.observe = null;
  };
}
function siteWebGL() {
  try { const c = document.createElement('canvas'); return Boolean(window.WebGL2RenderingContext && c.getContext('webgl2')); } catch { return false; }
}
function destroySitePage() { if (sx.cleanup) { sx.cleanup(); sx.cleanup = null; } }
