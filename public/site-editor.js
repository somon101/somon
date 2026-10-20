/* ============ РЕДАКТОР ПУБЛИЧНОЙ СТРАНИЦЫ ============
   Отдельный интерфейс администратора. Пишет только в /api/site/* и не трогает проекты. */

const SE_SECTIONS = [
  { id: 'hero', label: 'Главная сцена' },
  { id: 'ring', label: 'Кольцо на главной' },
  { id: 'projects', label: 'Избранные проекты' },
  { id: 'about', label: 'Обо мне' },
  { id: 'story', label: 'Моя история' },
  { id: 'ideas', label: 'Мир моих идей' },
  { id: 'now', label: 'Чем я сейчас живу' },
  { id: 'principles', label: 'Мои принципы' },
  { id: 'contacts', label: 'Контакты' },
];
// Где лежит список элементов раздела и как называется новый элемент.
const SE_LISTS = {
  hero: { key: 'characteristics', noun: 'характеристику', blank: () => ({ text: '' }) },
  ring: { key: 'items', noun: 'панель', blank: () => ({ kind: 'section', section: 'projects', projectId: '', label: '', sub: '', symbol: 'sphere', image: '', imageAlt: '', url: '' }) },
  about: { key: 'phrases', noun: 'фразу', blank: () => ({ text: '' }) },
  story: { key: 'events', noun: 'событие', blank: () => ({ date: '', dateEnd: '', period: '', title: '', summary: '', details: '', image: '', imageAlt: '', images: [] }) },
  ideas: { key: 'items', noun: 'идею', blank: () => ({ title: '', summary: '', details: '', category: '', symbol: 'sphere', image: '', imageAlt: '', ideaStatus: 'conceived' }) },
  now: { key: 'items', noun: 'занятие', blank: () => ({ title: '', summary: '', details: '', symbol: 'prism', image: '', imageAlt: '', activity: '', updatedAt: '' }) },
  principles: { key: 'items', noun: 'принцип', blank: () => ({ title: '', statement: '', details: '', symbol: 'compass' }) },
  contacts: { key: 'items', noun: 'контакт', blank: () => ({ kind: 'email', label: '', value: '' }) },
};
const SE_STATUS = { draft: 'Черновик', published: 'Опубликовано', hidden: 'Скрыто' };
const SE_DEVICES = { desktop: { label: 'Компьютер', w: 1280 }, tablet: { label: 'Планшет', w: 820 }, phone: { label: 'Телефон', w: 390 } };
const SE_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const SE_IMAGE_MAX = 8 * 1024 * 1024;

const se = {
  loaded: false, loading: false, content: null, published: null, publishedAt: '', updatedAt: '',
  section: 'hero', open: {}, past: [], future: [], lastPush: 0,
  status: 'saved', error: '', timer: null, device: 'desktop', versions: [], viewingVersion: null, dragFrom: null,
};
const seClone = value => JSON.parse(JSON.stringify(value));
const seUid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

async function seLoad() {
  if (se.loading) return;
  se.loading = true;
  try {
    const res = await fetch('/api/site/draft');
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || 'Не удалось загрузить');
    se.content = data.content; se.published = data.published; se.publishedAt = data.publishedAt || ''; se.updatedAt = data.updatedAt;
    se.loaded = true; se.status = 'saved'; se.error = '';
  } catch (e) {
    se.status = 'error'; se.error = e.message || 'Нет связи с сервером';
  }
  se.loading = false;
  if (state.page === 'site-editor') render();
}

/* ---------- история правок ---------- */
function seSnapshot(coalesce) {
  const now = Date.now();
  // Быстрый ввод в одном поле — одна запись отмены.
  if (coalesce && now - se.lastPush < 900) { se.lastPush = now; return; }
  se.past.push(seClone(se.content));
  if (se.past.length > 80) se.past.shift();
  se.future = [];
  se.lastPush = coalesce ? now : 0;
}
function seChanged(rerender) {
  se.status = 'dirty';
  clearTimeout(se.timer);
  se.timer = setTimeout(() => seSave(false), 1500);
  sePushPreview();
  if (rerender) seRender(); else seRenderBar();
}
function seUndo() { if (!se.past.length) return; se.future.push(seClone(se.content)); se.content = se.past.pop(); se.lastPush = 0; seChanged(true); }
function seRedo() { if (!se.future.length) return; se.past.push(seClone(se.content)); se.content = se.future.pop(); se.lastPush = 0; seChanged(true); }

/* ---------- сохранение ---------- */
async function seSave(manual) {
  if (!se.content) return;
  clearTimeout(se.timer);
  se.status = 'saving'; seRenderBar();
  try {
    const res = await fetch('/api/site/draft', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ content: se.content, manual: Boolean(manual) }) });
    const data = await res.json();
    if (!res.ok || !data.ok) throw new Error(data.error || 'Сервер отклонил сохранение');
    se.updatedAt = data.updatedAt; se.status = 'saved'; se.error = '';
    if (manual) se.versions = [];
  } catch (e) {
    se.status = 'error'; se.error = e.message || 'Нет связи с сервером';
  }
  seRenderBar();
}
function siteEditorLeave() { if (se.status === 'dirty') seSave(false); }
window.addEventListener('beforeunload', e => { if (se.status === 'dirty' || se.status === 'saving') { e.preventDefault(); e.returnValue = ''; } });

/* ---------- правки содержимого ---------- */
function seList(section) { const cfg = SE_LISTS[section]; return cfg ? se.content[section][cfg.key] : []; }
function seItem(section, id) { return seList(section).find(item => item.id === id); }
function seSetItem(section, id, field, value, rerender = false) {
  const item = seItem(section, id); if (!item) return;
  seSnapshot(!rerender); item[field] = value; seChanged(rerender);
  if (!rerender) seRefreshItemHead(section, id);
}
function seSetSection(section, field, value) { seSnapshot(true); se.content[section][field] = value; seChanged(false); }
function seAdd(section) {
  const cfg = SE_LISTS[section];
  seSnapshot(false);
  const item = { id: seUid(), ...cfg.blank(), status: 'draft' };
  se.content[section][cfg.key].push(item);
  se.open[item.id] = true;
  seChanged(true);
  requestAnimationFrame(() => document.querySelector(`[data-se-item="${item.id}"] input, [data-se-item="${item.id}"] textarea`)?.focus());
}
function seRemove(section, id) {
  const item = seItem(section, id); if (!item) return;
  if (!confirm('Удалить этот элемент? Действие можно отменить кнопкой «Отменить».')) return;
  seSnapshot(false);
  se.content[section][SE_LISTS[section].key] = seList(section).filter(x => x.id !== id);
  seChanged(true);
}
function seMove(section, from, to) {
  const list = seList(section);
  if (to < 0 || to >= list.length || from === to) return;
  seSnapshot(false);
  const [item] = list.splice(from, 1); list.splice(to, 0, item);
  seChanged(true);
  requestAnimationFrame(() => document.querySelector(`[data-se-item="${item.id}"] .se-move-${to > from ? 'down' : 'up'}`)?.focus());
}
function seToggleOpen(id) { se.open[id] = !se.open[id]; }

// Перетаскивание (компьютер). На телефоне — кнопки вверх/вниз.
function seDragStart(e, index) { se.dragFrom = index; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', String(index)); e.currentTarget.closest('.se-item').classList.add('is-dragging'); }
function seDragOver(e) { if (se.dragFrom == null) return; e.preventDefault(); e.currentTarget.classList.add('is-drop'); }
function seDragLeave(e) { e.currentTarget.classList.remove('is-drop'); }
function seDrop(e, section, index) { e.preventDefault(); e.currentTarget.classList.remove('is-drop'); const from = se.dragFrom; se.dragFrom = null; if (from != null) seMove(section, from, index); }
function seDragEnd() { se.dragFrom = null; document.querySelectorAll('.se-item.is-dragging, .se-item.is-drop').forEach(el => el.classList.remove('is-dragging', 'is-drop')); }

/* ---------- изображения ---------- */
async function seUpload(file) {
  if (!file) return null;
  if (!SE_IMAGE_TYPES.includes(file.type)) throw new Error('Допустимы JPEG, PNG, WebP или GIF');
  if (file.size > SE_IMAGE_MAX) throw new Error('Изображение больше 8 МБ');
  const fd = new FormData(); fd.append('file', file);
  const res = await fetch('/api/site/upload', { method: 'POST', body: fd });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.ok) throw new Error(data.error || 'Не удалось загрузить изображение');
  return data.url;
}
async function seUploadField(input, section, id, field) {
  const note = input.closest('.se-image')?.querySelector('.se-image-note');
  const file = input.files[0]; input.value = '';
  try {
    if (note) note.textContent = 'Загрузка…';
    const url = await seUpload(file);
    seSetItem(section, id, field, url, true);
  } catch (e) { if (note) { note.textContent = e.message; note.classList.add('is-error'); } }
}
async function seUploadGallery(input, section, id) {
  const note = input.closest('.se-image')?.querySelector('.se-image-note');
  const files = Array.from(input.files); input.value = '';
  const item = seItem(section, id); if (!item) return;
  const added = [];
  for (const file of files) {
    try { if (note) note.textContent = `Загрузка ${added.length + 1} из ${files.length}…`; added.push({ url: await seUpload(file), alt: '' }); }
    catch (e) { if (note) { note.textContent = `${file.name}: ${e.message}`; note.classList.add('is-error'); } }
  }
  if (added.length) seSetItem(section, id, 'images', [...(item.images || []), ...added].slice(0, 12), true);
}
function seRemoveGalleryImage(section, id, index) {
  const item = seItem(section, id); if (!item) return;
  seSetItem(section, id, 'images', item.images.filter((_, i) => i !== index), true);
}
function seSetGalleryAlt(section, id, index, value) {
  const item = seItem(section, id); if (!item) return;
  seSnapshot(true); item.images[index].alt = value; seChanged(false);
}

/* ---------- предпросмотр ---------- */
function sePreviewContent() { return se.viewingVersion ? se.viewingVersion.content : se.content; }
function sePushPreview(frame) {
  const targets = frame ? [frame] : Array.from(document.querySelectorAll('iframe.se-preview-frame'));
  targets.forEach(f => {
    const content = f.dataset.source === 'version' && se.viewingVersion ? se.viewingVersion.content : sePreviewContent();
    try { f.contentWindow.postMessage({ type: 'site-preview', content }, location.origin); } catch {}
  });
}
window.addEventListener('message', e => {
  if (e.origin !== location.origin || !e.data || e.data.type !== 'site-preview-ready') return;
  const frame = Array.from(document.querySelectorAll('iframe.se-preview-frame')).find(f => f.contentWindow === e.source);
  if (frame) sePushPreview(frame);
});
function seSetDevice(device) { se.device = device; seRender(); }
function seFitPreview() {
  document.querySelectorAll('.se-preview-viewport').forEach(viewport => {
    const frame = viewport.querySelector('iframe'); if (!frame) return;
    const device = SE_DEVICES[viewport.dataset.device] || SE_DEVICES.desktop;
    const scale = Math.min(1, viewport.clientWidth / device.w);
    frame.style.width = device.w + 'px';
    frame.style.height = (viewport.clientHeight / scale) + 'px';
    frame.style.transform = `scale(${scale})`;
  });
}
window.addEventListener('resize', () => { if (state.page === 'site-editor') seFitPreview(); }, { passive: true });

/* ---------- публикация ---------- */
function seDiff() {
  const before = sitePublicView(se.published || {}) || {};
  const after = sitePublicView(se.content) || {};
  const label = item => item.title || item.text || item.label || item.value || 'Без названия';
  const groups = [
    ['Характеристики', 'hero', 'characteristics'], ['Фразы «Обо мне»', 'about', 'phrases'], ['События истории', 'story', 'events'],
    ['Кольцо на главной', 'ring', 'items'], ['Идеи', 'ideas', 'items'], ['Текущие занятия', 'now', 'items'], ['Принципы', 'principles', 'items'], ['Контакты', 'contacts', 'items'],
  ];
  const changes = [];
  for (const [name, section, key] of groups) {
    const a = (before[section] && before[section][key]) || [], b = (after[section] && after[section][key]) || [];
    const added = b.filter(x => !a.some(y => y.id === x.id));
    const removed = a.filter(x => !b.some(y => y.id === x.id));
    const edited = b.filter(x => { const old = a.find(y => y.id === x.id); return old && JSON.stringify(old) !== JSON.stringify(x); });
    const moved = !added.length && !removed.length && a.map(x => x.id).join() !== b.map(x => x.id).join();
    const lines = [
      ...added.map(x => `появится: «${label(x)}»`),
      ...removed.map(x => `исчезнет: «${label(x)}»`),
      ...edited.map(x => `изменится: «${label(x)}»`),
      ...(moved ? ['изменится порядок'] : []),
    ];
    if (lines.length) changes.push({ name, lines });
  }
  if (JSON.stringify(before.projects || {}) !== JSON.stringify(after.projects || {})) changes.push({ name: 'Избранные проекты', lines: ['изменится подборка'] });
  if ((before.contacts?.heading || '') !== (after.contacts?.heading || '')) changes.push({ name: 'Контакты', lines: ['изменится заголовок'] });
  return changes;
}
function seOpenPublish() {
  const changes = seDiff();
  const hidden = SE_SECTIONS.reduce((n, s) => n + (SE_LISTS[s.id] ? seList(s.id).filter(x => x.status !== 'published').length : 0), 0);
  const root = document.getElementById('modal-root');
  root.innerHTML = `<div class="modal-backdrop" onclick="closeModal(event)">
    <div class="modal-form se-publish" role="dialog" aria-modal="true" aria-labelledby="se-publish-title" onclick="event.stopPropagation()">
      <h2 id="se-publish-title">Опубликовать страницу?</h2>
      <div class="se-publish-grid">
        <div>
          <p class="se-muted">${se.published ? 'Изменения относительно опубликованной версии:' : 'Страница будет опубликована впервые.'}</p>
          ${changes.length ? `<ul class="se-changes">${changes.map(c => `<li><b>${escapeHtml(c.name)}</b><ul>${c.lines.slice(0, 6).map(l => `<li>${escapeHtml(l)}</li>`).join('')}${c.lines.length > 6 ? `<li>и ещё ${c.lines.length - 6}</li>` : ''}</ul></li>`).join('')}</ul>` : '<p class="se-muted">Видимых изменений нет.</p>'}
          ${hidden ? `<p class="se-note">Черновики и скрытые элементы (${hidden}) посетители не увидят.</p>` : ''}
        </div>
        <div class="se-preview-viewport se-publish-preview" data-device="phone"><iframe class="se-preview-frame" title="Предпросмотр перед публикацией" src="/?site-preview=1" tabindex="-1"></iframe></div>
      </div>
      <div class="modal-form-actions">
        <button class="btn btn-ghost" type="button" onclick="closeModal()">Отмена</button>
        <button class="btn btn-primary" type="button" id="se-publish-confirm" onclick="sePublish()">Опубликовать</button>
      </div>
    </div></div>`;
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => { seFitPreview(); document.getElementById('se-publish-confirm')?.focus(); });
}
async function sePublish() {
  const button = document.getElementById('se-publish-confirm');
  if (button) { button.disabled = true; button.textContent = 'Публикация…'; }
  try {
    const res = await fetch('/api/site/publish', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ content: se.content, confirm: true }) });
    const data = await res.json();
    if (!res.ok || !data.ok) throw new Error(data.error || 'Не удалось опубликовать');
    clearTimeout(se.timer);
    se.content = data.content; se.published = seClone(data.content); se.publishedAt = data.publishedAt; se.status = 'saved'; se.error = ''; se.versions = [];
    state.site = sitePublicView(data.content);
    closeModal(); seRender();
    seFlash('Страница опубликована');
  } catch (e) {
    if (button) { button.disabled = false; button.textContent = 'Опубликовать'; }
    alert(e.message);
  }
}
function seFlash(text) {
  const el = document.getElementById('se-flash'); if (!el) return;
  el.textContent = text; el.classList.add('is-on');
  setTimeout(() => el.classList.remove('is-on'), 2600);
}

/* ---------- версии ---------- */
async function seOpenVersions() {
  const root = document.getElementById('modal-root');
  root.innerHTML = `<div class="modal-backdrop" onclick="closeModal(event)"><div class="modal-form se-versions" role="dialog" aria-modal="true" aria-labelledby="se-versions-title" onclick="event.stopPropagation()"><h2 id="se-versions-title">История версий</h2><div id="se-versions-body" class="se-muted">Загрузка…</div><div class="modal-form-actions"><button class="btn btn-ghost" type="button" onclick="closeModal()">Закрыть</button></div></div></div>`;
  document.body.style.overflow = 'hidden';
  try {
    const data = await (await fetch('/api/site/versions')).json();
    if (!data.ok) throw new Error(data.error);
    se.versions = data.versions;
    const body = document.getElementById('se-versions-body'); if (!body) return;
    body.innerHTML = se.versions.length
      ? `<p class="se-note">Версия создаётся при ручном сохранении и при публикации. Хранятся последние 30.</p><ul class="se-version-list">${se.versions.map(v => `<li><span><b>${v.kind === 'publish' ? 'Публикация' : 'Сохранение'}</b><small>${escapeHtml(new Date(v.createdAt).toLocaleString('ru-RU'))}</small></span><button class="btn btn-ghost btn-sm" type="button" onclick="sePreviewVersion(${v.id})">Предпросмотр</button></li>`).join('')}</ul>`
      : '<p>Сохранённых версий пока нет. Нажмите «Сохранить» или опубликуйте страницу.</p>';
  } catch (e) {
    const body = document.getElementById('se-versions-body'); if (body) body.textContent = 'Не удалось загрузить историю: ' + (e.message || 'ошибка');
  }
}
async function sePreviewVersion(id) {
  try {
    const data = await (await fetch('/api/site/versions/' + id)).json();
    if (!data.ok) throw new Error(data.error);
    se.viewingVersion = data.version;
    closeModal(); seRender();
  } catch (e) { alert('Не удалось открыть версию: ' + (e.message || 'ошибка')); }
}
function seRestoreVersion() {
  if (!se.viewingVersion) return;
  if (!confirm('Заменить текущий черновик этой версией? Публичная страница не изменится, пока вы не опубликуете.')) return;
  seSnapshot(false);
  se.content = seClone(se.viewingVersion.content);
  se.viewingVersion = null;
  seChanged(true);
  seFlash('Версия восстановлена в черновик');
}
function seCloseVersion() { se.viewingVersion = null; seRender(); }

/* ---------- разметка ---------- */
const seAttr = value => escapeHtml(value == null ? '' : value);
function seInput(section, item, field, label, opts = {}) {
  const id = `se-${item.id}-${field}`;
  const common = `id="${id}" ${opts.max ? `maxlength="${opts.max}"` : ''} ${opts.placeholder ? `placeholder="${seAttr(opts.placeholder)}"` : ''}`;
  const handler = `oninput="seSetItem('${section}','${item.id}','${field}',this.value)"`;
  const control = opts.textarea
    ? `<textarea ${common} rows="${opts.rows || 3}" ${handler}>${seAttr(item[field])}</textarea>`
    : `<input ${common} type="${opts.type || 'text'}" value="${seAttr(item[field])}" ${opts.list ? `list="${opts.list}"` : ''} ${handler}>`;
  return `<div class="form-group"><label for="${id}">${label}</label>${control}${opts.hint ? `<small class="se-hint">${opts.hint}</small>` : ''}</div>`;
}
function seSelect(section, item, field, label, options) {
  const id = `se-${item.id}-${field}`;
  return `<div class="form-group"><label for="${id}">${label}</label><select id="${id}" onchange="seSetItem('${section}','${item.id}','${field}',this.value,true)">${Object.entries(options).map(([value, text]) => `<option value="${value}" ${item[field] === value ? 'selected' : ''}>${escapeHtml(text)}</option>`).join('')}</select></div>`;
}
function seSymbolPicker(section, item) {
  return `<fieldset class="se-symbols"><legend>Визуальный объект</legend><div class="se-symbol-grid">${Object.entries(SITE_SYMBOLS).map(([key, name]) => `<label class="se-symbol ${item.symbol === key ? 'is-on' : ''}"><input type="radio" name="sym-${item.id}" value="${key}" ${item.symbol === key ? 'checked' : ''} onchange="seSetItem('${section}','${item.id}','symbol','${key}',true)"><span class="se-symbol-art">${siteSymbol(key, 'e' + item.id)}</span><span>${name}</span></label>`).join('')}</div><small class="se-hint">Используется, если не загружено изображение.</small></fieldset>`;
}
function seImageField(section, item, field, label, altField) {
  const url = item[field];
  return `<div class="se-image"><span class="se-label">${label}</span>
    <div class="se-image-row">
      ${url ? `<img src="${seAttr(url)}" alt="">` : '<span class="se-image-empty">Нет изображения</span>'}
      <div class="se-image-actions">
        <label class="btn btn-ghost btn-sm">${url ? 'Заменить' : 'Загрузить'}<input type="file" accept="${SE_IMAGE_TYPES.join(',')}" hidden onchange="seUploadField(this,'${section}','${item.id}','${field}')"></label>
        ${url ? `<button class="btn btn-ghost btn-sm" type="button" onclick="seSetItem('${section}','${item.id}','${field}','',true)">Убрать</button>` : ''}
      </div>
    </div>
    <small class="se-image-note se-hint">JPEG, PNG, WebP или GIF, до 8 МБ.</small>
    ${url && altField ? seInput(section, item, altField, 'Описание изображения (для незрячих)', { max: 200 }) : ''}
  </div>`;
}
function seGalleryField(section, item) {
  const images = item.images || [];
  return `<div class="se-image"><span class="se-label">Дополнительные фотографии</span>
    ${images.length ? `<div class="se-gallery">${images.map((img, i) => `<div class="se-gallery-item"><img src="${seAttr(img.url)}" alt=""><input type="text" maxlength="200" placeholder="Описание" aria-label="Описание фотографии ${i + 1}" value="${seAttr(img.alt)}" oninput="seSetGalleryAlt('${section}','${item.id}',${i},this.value)"><button class="btn btn-ghost btn-sm" type="button" onclick="seRemoveGalleryImage('${section}','${item.id}',${i})" aria-label="Убрать фотографию ${i + 1}">Убрать</button></div>`).join('')}</div>` : ''}
    <label class="btn btn-ghost btn-sm">Добавить фотографии<input type="file" multiple accept="${SE_IMAGE_TYPES.join(',')}" hidden onchange="seUploadGallery(this,'${section}','${item.id}')"></label>
    <small class="se-image-note se-hint">До 12 фотографий, каждая до 8 МБ.</small>
  </div>`;
}
function seContactCheck(item) {
  const v = String(item.value || '').trim();
  if (!v) return 'Пустой контакт не показывается.';
  if (item.kind === 'email') return /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(v.replace(/^mailto:/, '')) ? '' : 'Похоже, адрес почты введён с ошибкой — контакт не покажется.';
  if (item.kind === 'phone') return /^\+?\d{5,16}$/.test(v.replace(/^tel:/, '').replace(/[^\d+]/g, '')) ? '' : 'Укажите телефон цифрами, можно с + в начале.';
  if (item.kind === 'whatsapp' && !/^https?:/i.test(v)) return /^\d{6,16}$/.test(v.replace(/[^\d]/g, '')) ? '' : 'Укажите номер WhatsApp цифрами, например +992…';
  if (['instagram', 'telegram', 'youtube', 'tiktok', 'vk', 'facebook', 'x', 'github', 'linkedin'].includes(item.kind) && !/^https?:/i.test(v)) return /^@?[A-Za-z0-9._-]{1,64}$/.test(v) ? '' : 'Введите @имя (латиница, цифры, точка, _ и -) или полную ссылку.';
  try { const u = new URL(v); return ['http:', 'https:'].includes(u.protocol) ? '' : 'Ссылка должна начинаться с http:// или https://'; } catch { return 'Ссылка должна начинаться с http:// или https://'; }
}

const SE_RING_SECTION_NAMES = { projects: 'Проекты', about: 'Обо мне', story: 'Моя история', ideas: 'Мир идей', now: 'Чем я сейчас живу', principles: 'Мои принципы', contacts: 'Контакты' };
function seItemTitle(section, item) {
  if (section === 'ring') return item.label || (item.kind === 'project' ? `Проект: ${(state.posts.find(p => String(p.id) === String(item.projectId)) || {}).title || 'не выбран'}` : item.kind === 'custom' ? 'Своя панель' : `Раздел: ${SE_RING_SECTION_NAMES[item.section] || ''}`);
  return item.title || item.text || item.label || item.value || `Новый элемент`;
}
function seItemFields(section, item) {
  switch (section) {
    case 'hero': return seInput(section, item, 'text', 'Характеристика', { max: 80, placeholder: 'Например: дизайнер интерфейсов' });
    case 'about': return seInput(section, item, 'text', 'Фраза', { max: 80 });
    case 'story': return `
      <div class="se-row">${seInput(section, item, 'date', 'Дата', { type: 'date', hint: 'По ней события сортируются' })}${seInput(section, item, 'dateEnd', 'Конец периода', { type: 'date', hint: 'Необязательно' })}</div>
      ${seInput(section, item, 'period', 'Подпись периода', { max: 60, placeholder: 'Например: Детство', hint: 'Если заполнено — показывается вместо дат' })}
      ${seInput(section, item, 'title', 'Заголовок', { max: 140 })}
      ${seInput(section, item, 'summary', 'Короткий рассказ (виден сразу)', { textarea: true, rows: 2, max: 400 })}
      ${seInput(section, item, 'details', 'Подробный рассказ (по нажатию)', { textarea: true, rows: 6, max: 6000 })}
      ${seImageField(section, item, 'image', 'Основная фотография', 'imageAlt')}
      ${seGalleryField(section, item)}`;
    case 'ideas': return `
      ${seInput(section, item, 'title', 'Название', { max: 100 })}
      ${seInput(section, item, 'summary', 'Короткое описание', { textarea: true, rows: 2, max: 300 })}
      ${seInput(section, item, 'details', 'Подробности', { textarea: true, rows: 5, max: 4000 })}
      <div class="se-row">${seInput(section, item, 'category', 'Категория', { max: 60, hint: 'Необязательно' })}${seSelect(section, item, 'ideaStatus', 'Статус идеи', IDEA_STATUS_LABELS)}</div>
      ${seSymbolPicker(section, item)}
      ${seImageField(section, item, 'image', 'Изображение (вместо символа)', 'imageAlt')}`;
    case 'now': return `
      ${seInput(section, item, 'title', 'Название', { max: 100 })}
      ${seInput(section, item, 'summary', 'Короткое описание', { textarea: true, rows: 2, max: 300 })}
      ${seInput(section, item, 'details', 'Подробности', { textarea: true, rows: 5, max: 4000 })}
      <div class="se-row">${seInput(section, item, 'activity', 'Статус занятия', { max: 40, list: 'se-activity-list', placeholder: 'Разрабатываю' })}${seInput(section, item, 'updatedAt', 'Дата обновления', { type: 'date', hint: 'Необязательно' })}</div>
      ${seSymbolPicker(section, item)}
      ${seImageField(section, item, 'image', 'Изображение (вместо символа)', 'imageAlt')}`;
    case 'principles': return `
      ${seInput(section, item, 'title', 'Название', { max: 100 })}
      ${seInput(section, item, 'statement', 'Краткая формулировка', { textarea: true, rows: 2, max: 300 })}
      ${seInput(section, item, 'details', 'Подробное объяснение', { textarea: true, rows: 5, max: 4000 })}
      ${seSymbolPicker(section, item)}`;
    case 'ring': {
      const kind = item.kind || 'section';
      const projectNames = { '': 'Выберите проект…' };
      state.posts.filter(p => p.visible).forEach(p => { projectNames[String(p.id)] = p.title || 'Без названия'; });
      return `${seSelect(section, item, 'kind', 'Что показать', { section: 'Раздел сайта', project: 'Проект', custom: 'Своя панель' })}
        ${kind === 'section' ? seSelect(section, item, 'section', 'Раздел', SE_RING_SECTION_NAMES) : ''}
        ${kind === 'project' ? seSelect(section, item, 'projectId', 'Проект (виден гостям)', projectNames) : ''}
        ${seInput(section, item, 'label', kind === 'custom' ? 'Название' : 'Название (необязательно)', { max: 40, hint: kind === 'custom' ? '' : 'Если пусто — возьмём название раздела или проекта.' })}
        ${seInput(section, item, 'sub', 'Подпись (необязательно)', { max: 60 })}
        ${kind === 'custom' ? `${seInput(section, item, 'url', 'Ссылка (необязательно)', { max: 600, type: 'url', placeholder: 'https://…' })}${seSymbolPicker(section, item)}${seImageField(section, item, 'image', 'Фото вместо значка', 'imageAlt')}` : ''}`;
    }
    case 'contacts': {
      const warn = seContactCheck(item);
      return `<div class="se-row">${seSelect(section, item, 'kind', 'Тип', CONTACT_KIND_LABELS)}${seInput(section, item, 'label', 'Подпись', { max: 80, placeholder: CONTACT_KIND_LABELS[item.kind] || '' })}</div>
        ${(() => {
          const social = ['instagram', 'telegram', 'youtube', 'tiktok', 'vk', 'facebook', 'x', 'github', 'linkedin'].includes(item.kind);
          const label = item.kind === 'email' ? 'Адрес почты' : item.kind === 'phone' || item.kind === 'whatsapp' ? 'Номер телефона' : social ? '@имя или ссылка' : 'Ссылка';
          const type = item.kind === 'email' ? 'email' : item.kind === 'phone' || item.kind === 'whatsapp' ? 'tel' : social ? 'text' : 'url';
          return seInput(section, item, 'value', label, { max: 600, type, placeholder: social ? '@username' : '' });
        })()}
        <small class="se-hint se-contact-warn ${warn ? 'is-error' : ''}" data-se-warn="${item.id}">${warn || 'Адрес выглядит правильно.'}</small>`;
    }
  }
  return '';
}
function seItemHTML(section, item, index, total) {
  const open = se.open[item.id];
  return `<li class="se-item ${open ? 'is-open' : ''}" data-se-item="${item.id}" ondragover="seDragOver(event)" ondragleave="seDragLeave(event)" ondrop="seDrop(event,'${section}',${index})">
    <div class="se-item-head">
      <span class="se-drag" draggable="true" ondragstart="seDragStart(event,${index})" ondragend="seDragEnd()" title="Перетащите, чтобы изменить порядок" aria-hidden="true">⋮⋮</span>
      <button class="se-item-toggle" type="button" aria-expanded="${Boolean(open)}" onclick="seToggleOpen('${item.id}');this.setAttribute('aria-expanded',this.getAttribute('aria-expanded')!=='true');this.closest('.se-item').classList.toggle('is-open')"><span class="se-item-title">${escapeHtml(seItemTitle(section, item))}</span></button>
      <label class="se-status-select se-status-${item.status}"><span class="sx-visually-hidden">Состояние</span><select onchange="seSetItem('${section}','${item.id}','status',this.value,true)">${Object.entries(SE_STATUS).map(([v, t]) => `<option value="${v}" ${item.status === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
      <span class="se-item-tools">
        <button class="se-icon se-move-up" type="button" onclick="seMove('${section}',${index},${index - 1})" ${index === 0 ? 'disabled' : ''} aria-label="Поднять выше">↑</button>
        <button class="se-icon se-move-down" type="button" onclick="seMove('${section}',${index},${index + 1})" ${index === total - 1 ? 'disabled' : ''} aria-label="Опустить ниже">↓</button>
        <button class="se-icon se-remove" type="button" onclick="seRemove('${section}','${item.id}')" aria-label="Удалить">×</button>
      </span>
    </div>
    <div class="se-item-body">${seItemFields(section, item)}</div>
  </li>`;
}
function seRefreshItemHead(section, id) {
  const item = seItem(section, id); if (!item) return;
  const title = document.querySelector(`[data-se-item="${id}"] .se-item-title`);
  if (title) title.textContent = seItemTitle(section, item);
  const warn = document.querySelector(`[data-se-warn="${id}"]`);
  if (warn) { const text = seContactCheck(item); warn.textContent = text || 'Адрес выглядит правильно.'; warn.classList.toggle('is-error', Boolean(text)); }
}

function seSectionPanel() {
  const section = se.section;
  const c = se.content;
  const intro = {
    hero: 'Имя, вступление и портрет берутся из вашего профиля. Здесь — короткие характеристики под именем.',
    projects: 'Выберите проекты для главной. Сами проекты, их фото и описания редактируются в разделе «Публикации».',
    about: 'Несколько коротких крупных фраз. Начальные фразы — пример: опубликуйте только те, что действительно про вас.',
    story: 'События жизни. На странице они сортируются по дате.',
    ideas: 'Идеи вокруг центральной скульптуры. Не дублируйте здесь текущие занятия.',
    now: 'Только реальные текущие занятия, проекты, обучение и цели.',
    principles: 'Символы-примеры — заготовки. Заполните их своими словами, прежде чем публиковать.',
    contacts: 'Пустые и неправильные контакты на странице не показываются.',
    ring: 'Панели вокруг портрета на главной (вариант «Портрет в кольце»). Кольцо крутится: посетитель может перетаскивать его, а клик по боковой панели выводит её вперёд. Можно добавить раздел, проект или свою панель.',
  }[section];
  let body = '';
  if (section === 'projects') {
    const visible = orderedProjects(state.posts.filter(p => p.visible));
    const hiddenCount = state.posts.length - visible.length;
    const opt = (p, selected) => `<option value="${seAttr(p.id)}" ${selected ? 'selected' : ''}>${escapeHtml(p.title || 'Без названия')}</option>`;
    const others = c.projects.otherIds.map(id => visible.find(p => String(p.id) === String(id))).filter(Boolean);
    body = visible.length ? `
      <div class="form-group"><label for="se-featured">Крупная карточка</label><select id="se-featured" onchange="seSetProject('featured',this.value)"><option value="">Автоматически — первый по порядку</option>${visible.map(p => opt(p, String(p.id) === String(c.projects.featuredId))).join('')}</select></div>
      <span class="se-label">Маленькие карточки (до 4)</span>
      <ul class="se-plain-list">${others.map((p, i) => `<li><span>${escapeHtml(p.title)}</span><span class="se-item-tools"><button class="se-icon" type="button" onclick="seSetProject('move',${i},-1)" ${i === 0 ? 'disabled' : ''} aria-label="Выше">↑</button><button class="se-icon" type="button" onclick="seSetProject('move',${i},1)" ${i === others.length - 1 ? 'disabled' : ''} aria-label="Ниже">↓</button><button class="se-icon" type="button" onclick="seSetProject('remove',${i})" aria-label="Убрать">×</button></span></li>`).join('') || '<li class="se-muted">Не выбрано — покажутся следующие проекты по порядку.</li>'}</ul>
      ${others.length < 4 ? `<div class="form-group"><label for="se-add-project">Добавить проект</label><select id="se-add-project" onchange="seSetProject('add',this.value)"><option value="">Выберите…</option>${visible.filter(p => !others.includes(p) && String(p.id) !== String(c.projects.featuredId)).map(p => opt(p, false)).join('')}</select></div>` : ''}
      ${hiddenCount ? `<p class="se-note">Скрытые проекты (${hiddenCount}) выбрать нельзя — они не видны гостям.</p>` : ''}`
      : '<p class="se-muted">Нет проектов, видимых гостям. Добавьте их в разделе «Публикации».</p>';
    const stickers = c.projects.stickers || (c.projects.stickers = []);
    body += `<h3 class="se-subtitle">Наклейки на папке</h3>
      <p class="se-muted">До 4 наклеек: эмодзи (например 🇹🇯 🦋 💻) или своя картинка — лучше PNG с прозрачным фоном.</p>
      <ul class="se-plain-list">${stickers.map((st, i) => `<li class="se-sticker-row">
        <span class="se-sticker-preview">${st.image ? `<img src="${seAttr(st.image)}" alt="">` : escapeHtml(st.emoji || '—')}</span>
        <input type="text" maxlength="16" placeholder="Эмодзи" aria-label="Эмодзи наклейки ${i + 1}" value="${seAttr(st.emoji)}" oninput="seSticker('emoji',${i},this.value)">
        <label class="btn btn-ghost btn-sm">${st.image ? 'Заменить' : 'Картинка'}<input type="file" hidden accept="${SE_IMAGE_TYPES.join(',')}" onchange="seStickerUpload(this,${i})"></label>
        <span class="se-item-tools"><button class="se-icon" type="button" onclick="seSticker('move',${i},-1)" ${i === 0 ? 'disabled' : ''} aria-label="Выше">↑</button><button class="se-icon" type="button" onclick="seSticker('move',${i},1)" ${i === stickers.length - 1 ? 'disabled' : ''} aria-label="Ниже">↓</button><button class="se-icon se-remove" type="button" onclick="seSticker('remove',${i})" aria-label="Удалить наклейку">×</button></span>
      </li>`).join('') || '<li class="se-muted">Наклеек нет — папка будет чистой.</li>'}</ul>
      <small class="se-hint" id="se-sticker-note"></small>
      ${stickers.length < 4 ? `<button class="btn btn-ghost" type="button" onclick="seSticker('add')">+ Добавить наклейку</button>` : ''}`;
  } else {
    const cfg = SE_LISTS[section];
    const list = c[section][cfg.key];
    const variant = c.hero.variant === 'halo' ? 'halo' : 'classic';
    const variantPicker = section === 'hero' ? `<fieldset class="se-variants"><legend>Вариант главной сцены</legend>
      <label class="se-variant ${variant === 'classic' ? 'is-on' : ''}"><input type="radio" name="hero-variant" value="classic" ${variant === 'classic' ? 'checked' : ''} onchange="seSetHeroVariant('classic')"><b>Классическая</b><small>Крупное имя слева, портрет справа.</small></label>
      <label class="se-variant ${variant === 'halo' ? 'is-on' : ''}"><input type="radio" name="hero-variant" value="halo" ${variant === 'halo' ? 'checked' : ''} onchange="seSetHeroVariant('halo')"><b>Портрет в кольце</b><small>Портрет по центру, вокруг — стеклянные панели с разделами и проектами.</small></label>
      <small class="se-hint">Выбор применится после «Опубликовать». Быстро посмотреть вариант на сайте: добавьте к адресу <code>?hero=halo</code> или <code>?hero=classic</code>.</small></fieldset>` : '';
    const ringTools = section === 'ring' && !list.length ? `<p class="se-note">Пока пусто — панели подбираются автоматически: разделы и фотографии избранных проектов. Нажмите, чтобы собрать такой же набор и затем править его.</p><button class="btn btn-ghost" type="button" onclick="seRingAutofill()" style="margin-bottom:14px">Собрать автоматически</button>` : '';
    body = `${variantPicker}${ringTools}${section === 'contacts' ? `<div class="form-group"><label for="se-contacts-heading">Крупная фраза</label><input id="se-contacts-heading" type="text" maxlength="120" placeholder="Будем на связи" value="${seAttr(c.contacts.heading)}" oninput="seSetSection('contacts','heading',this.value)"></div>` : ''}
      <ul class="se-items">${list.map((item, i) => seItemHTML(section, item, i, list.length)).join('')}</ul>
      ${list.length ? '' : '<p class="se-muted">Пока пусто — раздел не показывается посетителям.</p>'}
      <button class="btn btn-ghost" type="button" onclick="seAdd('${section}')">+ Добавить ${cfg.noun}</button>`;
  }
  const meta = SE_SECTIONS.find(s => s.id === section);
  return `<h2 class="se-panel-title">${meta.label}</h2><p class="se-muted se-intro">${intro}</p>${body}
    <datalist id="se-activity-list"><option value="Разрабатываю"><option value="Изучаю"><option value="Планирую"><option value="Читаю"><option value="Тренируюсь"></datalist>`;
}
function seSticker(action, i, value) {
  const list = se.content.projects.stickers || (se.content.projects.stickers = []);
  if (action === 'emoji') { seSnapshot(true); list[i].emoji = value; seChanged(false); return; }
  seSnapshot(false);
  if (action === 'add') list.push({ id: seUid(), emoji: '', image: '' });
  else if (action === 'remove') list.splice(i, 1);
  else if (action === 'image') list[i].image = value;
  else if (action === 'move') { const to = i + value; if (to >= 0 && to < list.length) { const [x] = list.splice(i, 1); list.splice(to, 0, x); } }
  seChanged(true);
}
async function seStickerUpload(input, i) {
  const note = document.getElementById('se-sticker-note');
  const file = input.files[0]; input.value = '';
  try { if (note) note.textContent = 'Загрузка…'; seSticker('image', i, await seUpload(file)); }
  catch (e) { if (note) { note.textContent = e.message; note.classList.add('is-error'); } }
}
function seRingAutofill() {
  seSnapshot(false);
  const c = se.content;
  const has = { projects: state.posts.some(p => p.visible), story: c.story.events.length, ideas: c.ideas.items.length, principles: c.principles.items.length };
  const make = props => ({ id: seUid(), kind: 'section', section: 'projects', projectId: '', label: '', sub: '', symbol: 'sphere', image: '', imageAlt: '', url: '', status: 'published', ...props });
  const sections = ['projects', 'story', 'ideas', 'principles'].filter(id => has[id]).map(id => make({ kind: 'section', section: id }));
  const visible = state.posts.filter(p => p.visible).map(p => String(p.id));
  const picks = [c.projects.featuredId, ...(c.projects.otherIds || [])].map(String).filter(id => visible.includes(id));
  const photos = [...new Set([...picks, ...visible])].slice(0, 2).map(id => make({ kind: 'project', projectId: id }));
  const items = [];
  while (sections.length || photos.length) { if (sections.length) items.push(sections.shift()); if (photos.length) items.push(photos.shift()); }
  c.ring.items = items;
  seChanged(true);
}
function seSetHeroVariant(value) {
  seSnapshot(false);
  se.content.hero.variant = value === 'halo' ? 'halo' : 'classic';
  seChanged(true);
}
function seSetProject(action, a, b) {
  const p = se.content.projects;
  seSnapshot(false);
  if (action === 'featured') { p.featuredId = a; p.otherIds = p.otherIds.filter(id => String(id) !== String(a)); }
  else if (action === 'add' && a) p.otherIds = [...p.otherIds, String(a)].slice(0, 4);
  else if (action === 'remove') p.otherIds.splice(a, 1);
  else if (action === 'move') { const to = a + b; if (to >= 0 && to < p.otherIds.length) { const [x] = p.otherIds.splice(a, 1); p.otherIds.splice(to, 0, x); } }
  seChanged(true);
}

function seBarHTML() {
  const text = { saved: se.updatedAt ? `Черновик сохранён · ${new Date(se.updatedAt).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}` : 'Черновик сохранён', dirty: 'Есть несохранённые изменения', saving: 'Сохранение…', error: `Ошибка сохранения: ${se.error}` }[se.status];
  return `<span class="se-save-state se-save-${se.status}" role="status"><i aria-hidden="true"></i>${escapeHtml(text)}</span>
    ${se.status === 'error' ? '<button class="btn btn-ghost btn-sm" type="button" onclick="seSave(false)">Повторить</button>' : ''}
    <span class="se-published">${se.publishedAt ? `Опубликовано ${escapeHtml(new Date(se.publishedAt).toLocaleString('ru-RU', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }))}` : 'Ещё не опубликовано'}</span>`;
}
function seRenderBar() {
  const bar = document.getElementById('se-bar-state'); if (bar) bar.innerHTML = seBarHTML();
  const undo = document.getElementById('se-undo'); if (undo) undo.disabled = !se.past.length;
  const redo = document.getElementById('se-redo'); if (redo) redo.disabled = !se.future.length;
}
// Перерисовываем только панель и шапку, а фрейм предпросмотра оставляем живым.
function seRender() {
  if (state.page !== 'site-editor' || !document.getElementById('se-panel')) { render(); return; }
  const scroll = document.getElementById('se-panel').scrollTop;
  document.getElementById('se-panel').innerHTML = seSectionPanel();
  document.getElementById('se-panel').scrollTop = scroll;
  document.querySelectorAll('.se-nav-item').forEach(b => { const on = b.dataset.section === se.section; b.classList.toggle('active', on); b.setAttribute('aria-current', on ? 'true' : 'false'); });
  document.querySelectorAll('.se-device').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.device === se.device)));
  const viewport = document.getElementById('se-viewport'); if (viewport) viewport.dataset.device = se.device;
  const banner = document.getElementById('se-version-banner'); if (banner) banner.outerHTML = seVersionBanner();
  seRenderBar(); seFitPreview(); sePushPreview();
}
function seVersionBanner() {
  return se.viewingVersion
    ? `<div class="se-version-banner" id="se-version-banner" role="status"><span>Предпросмотр версии от ${escapeHtml(new Date(se.viewingVersion.createdAt).toLocaleString('ru-RU'))}</span><span><button class="btn btn-primary btn-sm" type="button" onclick="seRestoreVersion()">Восстановить в черновик</button><button class="btn btn-ghost btn-sm" type="button" onclick="seCloseVersion()">К черновику</button></span></div>`
    : '<div id="se-version-banner" hidden></div>';
}
function seSelectSection(id) { se.section = id; seRender(); document.getElementById('se-panel')?.focus({ preventScroll: true }); }

function viewSiteEditor() {
  if (!se.loaded) {
    if (!se.loading) setTimeout(seLoad);
    return `<div class="page-head"><div class="page-head-left"><div class="page-title">Публичная страница</div><div class="page-sub">${se.status === 'error' ? `Ошибка: ${escapeHtml(se.error)} <button class="btn btn-ghost btn-sm" onclick="seLoad()">Повторить</button>` : 'Загрузка…'}</div></div></div>`;
  }
  return `<div class="se-editor">
    <div class="se-bar">
      <div class="se-bar-title"><div class="page-title">Публичная страница</div><div class="se-bar-state" id="se-bar-state">${seBarHTML()}</div></div>
      <div class="se-bar-actions">
        <button class="btn btn-ghost btn-sm" id="se-undo" type="button" onclick="seUndo()" ${se.past.length ? '' : 'disabled'} title="Ctrl+Z">Отменить</button>
        <button class="btn btn-ghost btn-sm" id="se-redo" type="button" onclick="seRedo()" ${se.future.length ? '' : 'disabled'} title="Ctrl+Shift+Z">Повторить</button>
        <button class="btn btn-ghost btn-sm" type="button" onclick="seOpenVersions()">Версии</button>
        <button class="btn btn-ghost btn-sm" type="button" onclick="seSave(true)">Сохранить</button>
        <button class="btn btn-primary btn-sm" type="button" onclick="seOpenPublish()">Опубликовать</button>
      </div>
      <span class="se-flash" id="se-flash" role="status" aria-live="polite"></span>
    </div>
    <div class="se-layout">
      <nav class="se-nav" aria-label="Разделы публичной страницы">${SE_SECTIONS.map(s => {
        const list = SE_LISTS[s.id] ? seList(s.id) : null;
        const count = list ? `<small>${list.filter(x => x.status === 'published').length}/${list.length}</small>` : '';
        return `<button class="se-nav-item ${se.section === s.id ? 'active' : ''}" data-section="${s.id}" aria-current="${se.section === s.id}" type="button" onclick="seSelectSection('${s.id}')"><span>${s.label}</span>${count}</button>`;
      }).join('')}</nav>
      <section class="se-panel" id="se-panel" tabindex="-1" aria-label="Настройки раздела">${seSectionPanel()}</section>
      <section class="se-preview" aria-label="Предпросмотр">
        <div class="se-preview-head"><span class="se-label">Предпросмотр</span><div class="se-devices" role="group" aria-label="Устройство">${Object.entries(SE_DEVICES).map(([key, d]) => `<button class="se-device" data-device="${key}" type="button" aria-pressed="${se.device === key}" onclick="seSetDevice('${key}')">${d.label}</button>`).join('')}</div></div>
        ${seVersionBanner()}
        <div class="se-preview-viewport" id="se-viewport" data-device="${se.device}"><iframe class="se-preview-frame" title="Предпросмотр публичной страницы" src="/?site-preview=1"></iframe></div>
        <p class="se-hint">Показывается то, что увидят гости после публикации: только элементы «Опубликовано».</p>
      </section>
    </div>
  </div>`;
}
function initSiteEditor() { requestAnimationFrame(seFitPreview); }
document.addEventListener('keydown', e => {
  if (state.page !== 'site-editor' || !(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== 'z') return;
  if (e.target.closest('input, textarea, select')) return; // в полях работает собственная отмена браузера
  e.preventDefault();
  if (e.shiftKey) seRedo(); else seUndo();
});
