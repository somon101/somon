let siteItemDraftFiles = { cover: null, photos: [] };
let siteItemDraftExistingPhotos = [];
let siteItemDraftPhotoPreviewUrls = [];
let siteItemDraftCoverPreviewUrl = '';
let siteItemDraftRemoveCover = false;
let siteItemDraftPreviewUrls = [];
let sitePendingPublish = null;
let sitePendingSectionPublish = '';
let siteEditorUndoStack = [];
let siteEditorRedoStack = [];
let siteEditorVersionPreview = -1;

const SITE_EDITOR_ITEM_SECTIONS = new Set(['phrases','story','ideas','current','principles']);
const SITE_EDITOR_SECTION_META = {
  intro: ['Главная сцена','Имя и портрет берутся из профиля. Здесь можно настроить короткое вступление и слова вокруг него.'],
  projects: ['Избранные проекты','Выбери работы из существующей галереи. Их карточки и подробный просмотр останутся прежними.'],
  phrases: ['Обо мне в нескольких словах','Короткие мысли, которые появятся до истории.'],
  story: ['Моя история','События на публичной странице автоматически располагаются по датам.'],
  ideas: ['Мир моих идей','Замыслы и возможные будущие проекты.'],
  current: ['Чем я сейчас живу','Реальные текущие занятия, обучение и цели.'],
  principles: ['Мои принципы и взгляды','Опубликуй только те принципы, которые действительно тебе близки.'],
  contacts: ['Контакты','Указывай только реальные контакты и ссылки.'],
};

function viewSiteEditor() {
  if (state.user !== 'admin') return '<div class="empty">Редактор доступен только администратору.</div>';
  state.siteContent = normalizeSiteContent(state.siteContent);
  const section = SITE_EDITOR_SECTION_META[state.siteEditorSection] ? state.siteEditorSection : 'intro';
  const meta = SITE_EDITOR_SECTION_META[section];
  return `<div class="site-editor-page"><header class="site-editor-header"><div><button class="breadcrumb" type="button" onclick="go('home')">← К публичной странице</button><h1>Редактор личной страницы</h1><p>Содержимое редактируется отдельно от менеджера проектов.</p></div><div class="site-editor-header-actions"><span class="site-save-state" id="site-save-state" aria-live="polite">Изменения сохраняются автоматически</span><button class="btn btn-ghost" type="button" onclick="undoSiteEditor()" aria-label="Отменить последнее изменение" ${siteEditorUndoStack.length?'':'disabled'}>↶</button><button class="btn btn-ghost" type="button" onclick="redoSiteEditor()" aria-label="Повторить изменение" ${siteEditorRedoStack.length?'':'disabled'}>↷</button><button class="btn btn-ghost" type="button" onclick="saveSiteContentManually()">Сохранить версию</button></div></header><div class="site-editor-layout"><aside class="site-editor-sections" aria-label="Разделы личной страницы">${Object.entries(SITE_EDITOR_SECTION_META).map(([key,[title]])=>`<button class="site-editor-section ${section===key?'active':''}" type="button" onclick="selectSiteEditorSection('${key}')"><span>${escapeHtml(title)}</span>${SITE_EDITOR_ITEM_SECTIONS.has(key)?`<small>${(state.siteContent[key]||[]).length}</small>`:''}</button>`).join('')}<div class="site-editor-version-box"><strong>Версии</strong><p>История появляется после ручного сохранения.</p>${renderSiteVersionList()}</div></aside><section class="site-editor-controls"><div class="site-editor-panel-head"><div><span class="portfolio-kicker">НАСТРОЙКИ</span><h2>${escapeHtml(meta[0])}</h2><p>${escapeHtml(meta[1])}</p></div></div>${renderSiteEditorControls(section)}</section><section class="site-editor-preview-panel"><div class="site-preview-toolbar"><div><strong>Предпросмотр</strong><span id="site-preview-note">Показывает черновики только в редакторе</span></div><div class="site-preview-device-switch" role="group" aria-label="Размер предпросмотра">${[['desktop','Компьютер'],['tablet','Планшет'],['phone','Телефон']].map(([key,label])=>`<button type="button" class="${state.sitePreviewDevice===key?'active':''}" aria-pressed="${state.sitePreviewDevice===key}" onclick="setSitePreviewDevice('${key}')">${label}</button>`).join('')}</div></div><div class="site-preview-stage"><div class="site-preview-frame ${state.sitePreviewDevice}" id="site-preview-frame"><div class="site-preview-scroll" id="site-editor-preview">${renderPortfolioSections(true,true)}</div></div></div></section></div></div>`;
}

function renderSiteEditorControls(section) {
  const content = state.siteContent;
  if (section === 'intro') return `<div class="site-editor-field"><label for="site-intro-kicker">Надпись над именем</label><input id="site-intro-kicker" value="${escapeHtml(content.intro.kicker)}" maxlength="80" oninput="setSiteIntroField('kicker',this.value)"></div><div class="site-editor-field"><label for="site-intro-lead">Короткое вступление</label><textarea id="site-intro-lead" rows="4" maxlength="500" placeholder="Можно оставить описание из профиля" oninput="setSiteIntroField('lead',this.value)">${escapeHtml(content.intro.lead)}</textarea></div><div class="site-editor-field"><label for="site-intro-keywords">Короткие слова и направления</label><textarea id="site-intro-keywords" rows="5" placeholder="Каждое слово или фраза — с новой строки" oninput="setSiteIntroKeywords(this.value)">${escapeHtml(content.intro.keywords.join('\n'))}</textarea><small>Портрет берётся из профиля и редактируется там же.</small></div><div class="site-section-publish-row"><span>${content.introPublished?'Есть опубликованная версия':'Пока не опубликовано'}</span><button type="button" onclick="requestSiteSectionPublish('intro')">Опубликовать изменения</button></div>`;
  if (section === 'projects') {
    const projects=orderedProjects(state.posts.filter(project=>project.visible));
    const selected=content.featuredProjectIds.length?content.featuredProjectIds:projects.slice(0,4).map(project=>String(project.id));
    return `<p class="site-editor-note">Отметь одну или несколько работ. Первая отмеченная станет крупной карточкой.</p>${projects.length?`<div class="site-featured-picker">${projects.map((project,index)=>`<label class="site-featured-option"><input type="checkbox" value="${escapeHtml(project.id)}" ${selected.includes(String(project.id))?'checked':''} onchange="setFeaturedProjects()"><span class="site-featured-thumb">${projectCover(project)?.url?`<img src="${escapeHtml(projectCover(project).url)}" alt="" loading="lazy">`:''}</span><span><strong>${escapeHtml(project.title)}</strong><small>${escapeHtml(project.desc||'')}</small></span>${index===0&&selected.includes(String(project.id))?'<em>Крупная карточка</em>':''}</label>`).join('')}</div><div class="site-section-publish-row"><span>${content.featuredProjectIdsPublished?'Есть опубликованный выбор':'Пока используется порядок галереи'}</span><button type="button" onclick="requestSiteSectionPublish('projects')">Опубликовать выбор</button></div>`:'<div class="site-editor-empty">Сначала добавь опубликованные проекты в существующем разделе «Публикации».</div>'}`;
  }
  if (section === 'contacts') {
    const c=content.contacts;
    return `<div class="site-editor-field"><label for="site-contacts-heading">Заголовок</label><input id="site-contacts-heading" value="${escapeHtml(c.heading)}" oninput="setSiteContactField('heading',this.value)"></div><div class="site-editor-field"><label for="site-contacts-text">Текст</label><textarea id="site-contacts-text" rows="4" placeholder="Необязательно" oninput="setSiteContactField('text',this.value)">${escapeHtml(c.text)}</textarea></div><div class="site-editor-field"><label for="site-contacts-email">Электронная почта</label><input id="site-contacts-email" type="email" value="${escapeHtml(c.email)}" placeholder="name@example.com" oninput="setSiteContactField('email',this.value)"></div><div class="site-editor-field"><label>Ссылки</label><div id="site-contact-links">${c.links.map((link,index)=>renderSiteContactLink(link,index)).join('')}</div><button class="site-editor-add-link" type="button" onclick="addSiteContactLink()">＋ Добавить ссылку</button></div><div class="site-section-publish-row"><span>${content.contactsPublished?'Есть опубликованная версия':'Пока не опубликовано'}</span><button type="button" onclick="requestSiteSectionPublish('contacts')">Опубликовать изменения</button></div>`;
  }
  if (SITE_EDITOR_ITEM_SECTIONS.has(section)) {
    const items=orderedProjects(content[section]||[]);
    const addLabel=section==='story'?'Добавить событие':section==='phrases'?'Добавить фразу':section==='current'?'Добавить занятие':section==='ideas'?'Добавить идею':'Добавить принцип';
    return `<div class="site-editor-item-list">${items.length?items.map((item,index)=>renderSiteEditorItem(section,item,index,items.length)).join(''):'<div class="site-editor-empty">Пока здесь ничего нет. Добавь свой материал и выбери статус публикации.</div>'}</div><button class="btn btn-primary site-editor-add-item" type="button" onclick="openSiteItemEditor('${section}')">＋ ${addLabel}</button>`;
  }
  return '';
}

function renderSiteEditorItem(section,item,index,total) {
  const label=item.status==='published'?'Опубликовано':item.status==='hidden'?'Скрыто':'Черновик';
  return `<article class="site-editor-item"><div class="site-editor-item-copy"><span class="site-status-dot ${escapeHtml(item.status)}"></span><div><strong>${escapeHtml(item.title||item.text||'Без названия')}</strong><small>${escapeHtml(section==='story'?formatPortfolioDate(item.date):item.summary||label)}</small></div></div><span class="site-editor-status ${escapeHtml(item.status)}">${label}</span><div class="site-editor-item-actions"><button type="button" onclick="moveSiteItem('${section}','${escapeHtml(item.id)}',-1)" ${index===0||section==='story'?'disabled':''} aria-label="Переместить вверх">↑</button><button type="button" onclick="moveSiteItem('${section}','${escapeHtml(item.id)}',1)" ${index===total-1||section==='story'?'disabled':''} aria-label="Переместить вниз">↓</button><button type="button" onclick="openSiteItemEditor('${section}','${escapeHtml(item.id)}')">Изменить</button><button type="button" class="danger" onclick="deleteSiteItem('${section}','${escapeHtml(item.id)}')">Удалить</button></div></article>`;
}

function renderSiteContactLink(link,index) {
  return `<div class="site-contact-link-row"><label><span class="sr-only">Название ссылки</span><input value="${escapeHtml(link.label)}" placeholder="Название" oninput="setSiteContactLink(${index},'label',this.value)"></label><label><span class="sr-only">Адрес ссылки</span><input type="url" value="${escapeHtml(link.url)}" placeholder="https://" oninput="setSiteContactLink(${index},'url',this.value)"></label><button type="button" onclick="removeSiteContactLink(${index})" aria-label="Удалить ссылку">×</button></div>`;
}

function setSiteEditorSection(section) { if (!SITE_EDITOR_SECTION_META[section]) return; state.siteEditorSection=section; render(); }
function setSitePreviewDevice(device) { if (!['desktop','tablet','phone'].includes(device)) return; state.sitePreviewDevice=device; render(); }
function updatePortfolioPreview() {
  const preview=document.getElementById('site-editor-preview');
  if (!preview) return;
  const scroll=preview.scrollTop;
  preview.innerHTML=renderPortfolioSections(true,true);
  preview.scrollTop=scroll;
}
function siteEditorChanged() {
  queueSync(); updatePortfolioPreview();
  const indicator=document.getElementById('site-save-state');
  if(indicator){indicator.textContent='Сохраняю черновик…';indicator.classList.add('saving')}
}
function pushSiteEditorUndo() {
  siteEditorUndoStack.push(JSON.stringify(state.siteContent));
  if(siteEditorUndoStack.length>30)siteEditorUndoStack.shift();
  siteEditorRedoStack=[];
}
function setSiteIntroField(field,value) { pushSiteEditorUndo();state.siteContent.intro[field]=value;siteEditorChanged(); }
function setSiteIntroKeywords(value) { pushSiteEditorUndo();state.siteContent.intro.keywords=value.split('\n').map(word=>word.trim()).filter(Boolean).slice(0,12);siteEditorChanged(); }
function setSiteContactField(field,value) { pushSiteEditorUndo();state.siteContent.contacts[field]=value;siteEditorChanged(); }
function setSiteContactLink(index,field,value) { pushSiteEditorUndo();if(!state.siteContent.contacts.links[index])return;state.siteContent.contacts.links[index][field]=value;siteEditorChanged(); }
function addSiteContactLink() { pushSiteEditorUndo();state.siteContent.contacts.links.push({label:'',url:''});render(); }
function removeSiteContactLink(index) { pushSiteEditorUndo();state.siteContent.contacts.links.splice(index,1);render(); }
function setFeaturedProjects() { pushSiteEditorUndo();state.siteContent.featuredProjectIds=[...document.querySelectorAll('.site-featured-option input:checked')].map(input=>String(input.value));siteEditorChanged(); }
function requestSiteSectionPublish(section) {
  if(state.user!=='admin'||!['intro','contacts','projects'].includes(section))return;
  sitePendingSectionPublish=section;
  const titles={intro:'Главная сцена',contacts:'Контакты',projects:'Избранные проекты'};
  let preview='';let changes=[];
  if(section==='intro'){
    const data=state.siteContent.intro;const author=getPublicAuthor();
    preview=`<strong>${escapeHtml(author.name||author.login||'Портфолио')}</strong>${data.lead?`<p>${escapeHtml(data.lead)}</p>`:''}${data.keywords.length?`<small>${escapeHtml(data.keywords.join(' · '))}</small>`:''}`;
    changes=['Текст вступления','Короткие фразы'];
  } else if(section==='contacts'){
    const c=state.siteContent.contacts;
    preview=`<strong>${escapeHtml(c.heading||'Контакты')}</strong>${c.text?`<p>${escapeHtml(c.text)}</p>`:''}${c.email?`<small>${escapeHtml(c.email)}</small>`:''}${c.links.map(link=>`<small>${escapeHtml(link.label||link.url)}</small>`).join('')}`;
    changes=['Заголовок и текст','Контактные данные','Ссылки'];
  } else {
    const selected=state.siteContent.featuredProjectIds.map(id=>state.posts.find(project=>String(project.id)===id&&project.visible)).filter(Boolean);
    preview=selected.map((project,index)=>`<small>${index===0?'Главная карточка: ':''}${escapeHtml(project.title)}</small>`).join('')||'<small>Будет использоваться порядок галереи.</small>';
    changes=['Состав избранных проектов','Порядок карточек'];
  }
  const root=document.getElementById('modal-root');
  root.innerHTML=`<div class="modal-backdrop"><div class="modal-form site-publish-confirm" role="dialog" aria-modal="true" aria-labelledby="site-section-publish-title"><button class="site-modal-close" type="button" onclick="cancelSiteSectionPublish()" aria-label="Отмена">×</button><span class="portfolio-kicker">ПРЕДПУБЛИКАЦИОННАЯ ПРОВЕРКА</span><h2 id="site-section-publish-title">Опубликовать изменения?</h2><p>Раздел: ${escapeHtml(titles[section])}</p><ul>${changes.map(change=>`<li>${escapeHtml(change)}</li>`).join('')}</ul><div class="site-publish-preview">${preview}</div><div class="modal-form-actions"><button class="btn btn-ghost" type="button" onclick="cancelSiteSectionPublish()">Отмена</button><button class="btn btn-primary" type="button" onclick="confirmSiteSectionPublish()">Опубликовать</button></div></div></div>`;
  document.body.style.overflow='hidden';
}
function cancelSiteSectionPublish(){sitePendingSectionPublish='';closeModal();}
function confirmSiteSectionPublish(){
  const section=sitePendingSectionPublish;if(!section||state.user!=='admin')return;
  pushSiteEditorUndo();
  if(section==='intro')state.siteContent.introPublished=JSON.parse(JSON.stringify(state.siteContent.intro));
  if(section==='contacts')state.siteContent.contactsPublished=JSON.parse(JSON.stringify(state.siteContent.contacts));
  if(section==='projects')state.siteContent.featuredProjectIdsPublished=state.siteContent.featuredProjectIds.slice();
  sitePendingSectionPublish='';closeModal();siteEditorChanged();render();
}
function moveSiteItem(section,id,direction) {
  if(section==='story')return;
  const items=state.siteContent[section]||[];const index=items.findIndex(item=>item.id===id);const next=index+direction;
  if(index<0||next<0||next>=items.length)return;
  pushSiteEditorUndo();[items[index],items[next]]=[items[next],items[index]];items.forEach((item,i)=>item.order=i);siteEditorChanged();render();
}

function openSiteItemEditor(section,id='',draftOverride=null) {
  if(state.user!=='admin'||!SITE_EDITOR_ITEM_SECTIONS.has(section))return;
  const original=(state.siteContent[section]||[]).find(item=>item.id===id);
  const item=draftOverride?{...draftOverride}:original?{...original,photos:Array.isArray(original.photos)?original.photos.slice():[]}:{id:`${section}-${Date.now()}`,title:'',text:'',date:'',summary:'',body:'',image:'',photos:[],category:'',status:'draft',order:(state.siteContent[section]||[]).length};
  siteItemDraftFiles={cover:null,photos:[]};siteItemDraftExistingPhotos=Array.isArray(item.photos)?item.photos.slice():[];siteItemDraftRemoveCover=false;siteItemDraftPreviewUrls.forEach(URL.revokeObjectURL);siteItemDraftPreviewUrls=[];siteItemDraftPhotoPreviewUrls=[];siteItemDraftCoverPreviewUrl='';
  const isStory=section==='story';const isPhrase=section==='phrases';const isScene=['ideas','current','principles'].includes(section);
  const root=document.getElementById('modal-root');
  root.innerHTML=`<div class="modal-backdrop" onclick="closeModal(event)"><div class="modal-form site-item-modal" data-item-id="${escapeHtml(item.id)}" role="dialog" aria-modal="true" aria-labelledby="site-item-title" onclick="event.stopPropagation()"><div class="site-item-modal-head"><div><span class="portfolio-kicker">${escapeHtml(SITE_EDITOR_SECTION_META[section][0])}</span><h2 id="site-item-title">${original?'Редактировать':'Добавить'} материал</h2></div><button type="button" class="site-modal-close" onclick="closeModal()" aria-label="Закрыть">×</button></div>${isPhrase?`<div class="form-group"><label for="site-item-title-value">Фраза</label><input id="site-item-title-value" maxlength="180" value="${escapeHtml(item.title||item.text||'')}" placeholder="Например: исследую возможности"></div>`:`<div class="form-group"><label for="site-item-title-value">Название</label><input id="site-item-title-value" maxlength="160" value="${escapeHtml(item.title||'')}" placeholder="Название"></div>`}${isStory?`<div class="form-group"><label for="site-item-date">Дата или период</label><input id="site-item-date" type="date" value="${escapeHtml(item.date||'')}"></div>`:''}${isScene?`<div class="form-group"><label for="site-item-category">Категория · необязательно</label><input id="site-item-category" maxlength="80" value="${escapeHtml(item.category||'')}" placeholder="Тема"></div>`:''}${!isPhrase?`<div class="form-group"><label for="site-item-summary">Короткое описание</label><textarea id="site-item-summary" rows="2" maxlength="400" placeholder="Короткий рассказ, видимый сразу">${escapeHtml(item.summary||'')}</textarea></div><div class="form-group"><label for="site-item-body">Подробности</label><textarea id="site-item-body" rows="5" placeholder="Расскажи подробнее">${escapeHtml(item.body||'')}</textarea></div>`:''}${!isPhrase?`<div class="form-group"><label>Главное изображение · необязательно</label>${item.image?`<div class="site-cover-existing"><img class="site-item-existing-cover" src="${escapeHtml(siteSafeImage(item.image)||'')}" alt="Предпросмотр" ${siteSafeImage(item.image)?'':'hidden'}><button type="button" onclick="removeSiteItemCover()">Убрать обложку</button></div>`:''}<label class="upload-btn">Выбрать изображение<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onchange="previewSiteItemFiles(event,'cover')"></label><span class="site-item-files" id="site-item-cover-files"></span></div>`:''}${isStory?`<div class="form-group"><label>Дополнительные фотографии</label><div class="site-story-photo-list" id="site-story-photo-list">${renderSiteStoryPhotos()}</div><label class="upload-btn">Добавить фотографии<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple onchange="previewSiteItemFiles(event,'photos')"></label><span class="site-item-files" id="site-item-photo-files"></span><small>Перемещай фотографии кнопками ↑ и ↓; порядок сохраняется.</small></div>`:''}<div class="form-group"><label for="site-item-status">Состояние</label><select id="site-item-status"><option value="draft" ${item.status==='draft'?'selected':''}>Черновик</option><option value="published" ${item.status==='published'?'selected':''}>Опубликовано</option><option value="hidden" ${item.status==='hidden'?'selected':''}>Скрыто</option></select><small>Публикация материала потребует отдельного подтверждения.</small></div><div class="modal-form-actions"><button class="btn btn-ghost" type="button" onclick="closeModal()">Отмена</button><button class="btn btn-primary" id="site-item-save" type="button" onclick="submitSiteItemEditor('${section}','${escapeHtml(id)}')">Сохранить</button></div></div></div>`;
  document.body.style.overflow='hidden';
}

function renderSiteStoryPhotos() {
  return siteItemDraftExistingPhotos.map((photo,index)=>{const url=siteSafeImage(photo.url||photo);return `<div class="site-story-photo-row"><span class="site-story-photo-thumb">${url?`<img src="${escapeHtml(url)}" alt="${escapeHtml(photo.alt||`Фотография ${index+1}`)}">`:''}</span><span>Фото ${String(index+1).padStart(2,'0')}</span><div><button type="button" onclick="moveSiteStoryPhoto(${index},-1)" ${index===0?'disabled':''} aria-label="Переместить фото вверх">↑</button><button type="button" onclick="moveSiteStoryPhoto(${index},1)" ${index===siteItemDraftExistingPhotos.length-1?'disabled':''} aria-label="Переместить фото вниз">↓</button><button type="button" onclick="removeSiteStoryPhoto(${index})" aria-label="Убрать фото">×</button></div></div>`}).join('')||'<span class="site-story-photo-empty">Дополнительных фото пока нет.</span>';
}
function moveSiteStoryPhoto(index,direction) { const next=index+direction;if(next<0||next>=siteItemDraftExistingPhotos.length)return;[siteItemDraftExistingPhotos[index],siteItemDraftExistingPhotos[next]]=[siteItemDraftExistingPhotos[next],siteItemDraftExistingPhotos[index]];const list=document.getElementById('site-story-photo-list');if(list)list.innerHTML=renderSiteStoryPhotos(); }
function removeSiteStoryPhoto(index) { siteItemDraftExistingPhotos.splice(index,1);const list=document.getElementById('site-story-photo-list');if(list)list.innerHTML=renderSiteStoryPhotos(); }

function previewSiteItemFiles(event,kind) {
  const files=Array.from(event.target.files||[]);if(!files.length)return;
  const invalid=files.find(file=>!/^image\/(jpeg|png|webp|gif)$/.test(file.type)||file.size>25*1024*1024);
  if(invalid){alert('Используй JPG, PNG, WebP или GIF размером до 25 МБ.');event.target.value='';return;}
  if(kind==='cover'){if(siteItemDraftCoverPreviewUrl){URL.revokeObjectURL(siteItemDraftCoverPreviewUrl);siteItemDraftPreviewUrls=siteItemDraftPreviewUrls.filter(url=>url!==siteItemDraftCoverPreviewUrl);}siteItemDraftFiles.cover=files[0];siteItemDraftCoverPreviewUrl=URL.createObjectURL(files[0]);siteItemDraftPreviewUrls.push(siteItemDraftCoverPreviewUrl);siteItemDraftRemoveCover=false;}else {siteItemDraftFiles.photos.push(...files);for(const file of files){const url=URL.createObjectURL(file);siteItemDraftPreviewUrls.push(url);siteItemDraftPhotoPreviewUrls.push(url);}}
  const host=document.getElementById(kind==='cover'?'site-item-cover-files':'site-item-photo-files');
  if(host){host.innerHTML=kind==='cover'?`<span class="site-selected-file"><img src="${siteItemDraftCoverPreviewUrl}" alt=""><span>${escapeHtml(files[0].name)}</span><button type="button" onclick="removeSiteItemCover()" aria-label="Убрать обложку">×</button></span>`:renderNewSitePhotos();}
}
function renderNewSitePhotos(){return siteItemDraftFiles.photos.map((file,index)=>`<span class="site-selected-file"><img src="${siteItemDraftPhotoPreviewUrls[index]||''}" alt=""><span>${escapeHtml(file.name)}</span><button type="button" onclick="moveSiteDraftPhoto(${index},-1)" ${index===0?'disabled':''} aria-label="Переместить вверх">↑</button><button type="button" onclick="moveSiteDraftPhoto(${index},1)" ${index===siteItemDraftFiles.photos.length-1?'disabled':''} aria-label="Переместить вниз">↓</button><button type="button" onclick="removeSiteDraftPhoto(${index})" aria-label="Убрать">×</button></span>`).join('');}
function moveSiteDraftPhoto(index,direction){const next=index+direction;if(next<0||next>=siteItemDraftFiles.photos.length)return;[siteItemDraftFiles.photos[index],siteItemDraftFiles.photos[next]]=[siteItemDraftFiles.photos[next],siteItemDraftFiles.photos[index]];[siteItemDraftPhotoPreviewUrls[index],siteItemDraftPhotoPreviewUrls[next]]=[siteItemDraftPhotoPreviewUrls[next],siteItemDraftPhotoPreviewUrls[index]];const host=document.getElementById('site-item-photo-files');if(host)host.innerHTML=renderNewSitePhotos();}
function removeSiteDraftPhoto(index){siteItemDraftFiles.photos.splice(index,1);const url=siteItemDraftPhotoPreviewUrls.splice(index,1)[0];if(url){URL.revokeObjectURL(url);siteItemDraftPreviewUrls=siteItemDraftPreviewUrls.filter(item=>item!==url);}const host=document.getElementById('site-item-photo-files');if(host)host.innerHTML=renderNewSitePhotos();}
function removeSiteItemCover(){siteItemDraftRemoveCover=true;siteItemDraftFiles.cover=null;if(siteItemDraftCoverPreviewUrl){URL.revokeObjectURL(siteItemDraftCoverPreviewUrl);siteItemDraftPreviewUrls=siteItemDraftPreviewUrls.filter(url=>url!==siteItemDraftCoverPreviewUrl);siteItemDraftCoverPreviewUrl='';}const preview=document.querySelector('.site-item-existing-cover');if(preview)preview.hidden=true;const files=document.getElementById('site-item-cover-files');if(files)files.innerHTML='';}

function readSiteItemDraft(section,id) {
  const original=(state.siteContent[section]||[]).find(item=>item.id===id);
  const phrase=section==='phrases';
  return {
    id:original?.id||document.querySelector('#modal-root .site-item-modal')?.dataset.itemId||`${section}-${Date.now()}`,
    title:document.getElementById('site-item-title-value')?.value.trim()||'',
    date:section==='story'?document.getElementById('site-item-date')?.value||'':'',
    summary:phrase?'':document.getElementById('site-item-summary')?.value.trim()||'',
    body:phrase?'':document.getElementById('site-item-body')?.value.trim()||'',
    category:['ideas','current','principles'].includes(section)?document.getElementById('site-item-category')?.value.trim()||'':'',
    image:siteItemDraftRemoveCover?'':original?.image||'',photos:siteItemDraftExistingPhotos.slice(),
    status:document.getElementById('site-item-status')?.value||'draft',order:original?.order??(state.siteContent[section]||[]).length,
  };
}

async function submitSiteItemEditor(section,id) {
  if(state.user!=='admin')return;
  const item=readSiteItemDraft(section,id);
  if(!item.title){alert('Добавь название материала.');document.getElementById('site-item-title-value')?.focus();return;}
  if(section==='story'&&!item.date){alert('Укажи дату или период события.');return;}
  const button=document.getElementById('site-item-save');if(button){button.disabled=true;button.textContent='Сохраняю…';}
  if(siteItemDraftFiles.cover){const [uploaded]=await uploadFiles([siteItemDraftFiles.cover],'public');if(!uploaded?.url){if(button){button.disabled=false;button.textContent='Сохранить';}alert('Не удалось загрузить изображение.');return;}item.image=uploaded.url;}
  if(siteItemDraftFiles.photos.length){const uploaded=await uploadFiles(siteItemDraftFiles.photos,'public');if(uploaded.some(photo=>!photo.url)){if(button){button.disabled=false;button.textContent='Сохранить';}alert('Не удалось загрузить одно или несколько фото.');return;}item.photos.push(...uploaded.map(photo=>({url:photo.url,alt:item.title})));}
  if(item.status==='published'){sitePendingPublish={section,id,item};renderSitePublishConfirmation();return;}
  commitSiteItem(section,id,item);
}

function renderSitePublishConfirmation() {
  const pending=sitePendingPublish;if(!pending)return;
  const item=pending.item;const section=SITE_EDITOR_SECTION_META[pending.section][0];
  const old=(state.siteContent[pending.section]||[]).find(entry=>entry.id===pending.id);
  const changes=old?['Название','Описание','Подробности','Изображение','Статус'].filter((label,index)=>{const keys=['title','summary','body','image','status'];return String(old[keys[index]]||'')!==String(item[keys[index]]||'')}):['Новая публикация','Название','Описание'];
  const root=document.getElementById('modal-root');
  root.innerHTML=`<div class="modal-backdrop"><div class="modal-form site-publish-confirm" role="dialog" aria-modal="true" aria-labelledby="site-publish-title"><button class="site-modal-close" type="button" onclick="cancelSitePublish()" aria-label="Отмена">×</button><span class="portfolio-kicker">ПРОВЕРКА ПУБЛИКАЦИИ</span><h2 id="site-publish-title">Опубликовать материал?</h2><p>Раздел: ${escapeHtml(section)}</p><ul>${changes.map(change=>`<li>${escapeHtml(change)}</li>`).join('')}</ul><div class="site-publish-preview"><strong>${escapeHtml(item.title)}</strong>${item.summary?`<p>${escapeHtml(item.summary)}</p>`:''}${item.body?`<small>${escapeHtml(truncate(item.body,180))}</small>`:''}</div><div class="modal-form-actions"><button class="btn btn-ghost" type="button" onclick="cancelSitePublish()">Отмена</button><button class="btn btn-primary" type="button" onclick="confirmSitePublish()">Опубликовать</button></div></div></div>`;
}
function cancelSitePublish() { const pending=sitePendingPublish;sitePendingPublish=null;if(pending)openSiteItemEditor(pending.section,pending.id,pending.item);else closeModal(); }
function confirmSitePublish() { const pending=sitePendingPublish;if(!pending)return;sitePendingPublish=null;commitSiteItem(pending.section,pending.id,pending.item); }
function commitSiteItem(section,id,item) {
  pushSiteEditorUndo();const items=state.siteContent[section]||[];const index=items.findIndex(entry=>entry.id===item.id);
  if(index>=0)items[index]=item;else items.push(item);state.siteContent[section]=items;
  siteItemDraftPreviewUrls.forEach(URL.revokeObjectURL);siteItemDraftPreviewUrls=[];siteItemDraftFiles={cover:null,photos:[]};
  document.getElementById('modal-root').innerHTML='';document.body.style.overflow='';siteEditorChanged();render();
}
function deleteSiteItem(section,id) {
  if(state.user!=='admin'||!confirm('Удалить этот материал?'))return;
  pushSiteEditorUndo();state.siteContent[section]=(state.siteContent[section]||[]).filter(item=>item.id!==id);siteEditorChanged();render();
}
function undoSiteEditor() { if(!siteEditorUndoStack.length)return;siteEditorRedoStack.push(JSON.stringify(state.siteContent));state.siteContent=normalizeSiteContent(JSON.parse(siteEditorUndoStack.pop()));siteEditorChanged();render(); }
function redoSiteEditor() { if(!siteEditorRedoStack.length)return;siteEditorUndoStack.push(JSON.stringify(state.siteContent));state.siteContent=normalizeSiteContent(JSON.parse(siteEditorRedoStack.pop()));siteEditorChanged();render(); }

async function saveSiteContentManually() {
  if(state.user!=='admin')return;
  clearTimeout(syncTimer);
  const snapshot=JSON.parse(JSON.stringify(state.siteContent));snapshot.versions=[];
  state.siteContent.versions=[...(state.siteContent.versions||[]),{createdAt:new Date().toISOString(),content:snapshot}].slice(-20);
  const payload=JSON.parse(dataKey());
  const indicator=document.getElementById('site-save-state');if(indicator)indicator.textContent='Сохраняю версию…';
  try{const response=await fetch('/api/state',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});const result=await response.json();if(!response.ok||!result.ok)throw new Error(result.error||'Не удалось сохранить');lastSynced=JSON.stringify(payload);if(indicator){indicator.textContent='Версия сохранена';indicator.classList.remove('saving');}render();}
  catch(error){if(indicator)indicator.textContent='Ошибка сохранения: '+error.message;alert('Не удалось сохранить версию. Проверь соединение и попробуй ещё раз.');}
}

function renderSiteVersionList() {
  const versions=state.siteContent.versions||[];if(!versions.length)return '<div class="site-version-empty">Версий пока нет</div>';
  return `<div class="site-version-list">${versions.map((version,index)=>`<button type="button" onclick="previewSiteVersion(${index})"><span>${new Intl.DateTimeFormat('ru-RU',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}).format(new Date(version.createdAt))}</span><small>Предпросмотр ↗</small></button>`).reverse().join('')}</div>`;
}
function previewSiteVersion(index) {
  const version=state.siteContent.versions?.[index];if(!version)return;siteEditorVersionPreview=index;
  const content=normalizeSiteContent(version.content||{});const saved=state.siteContent;state.siteContent=content;
  const preview=renderPortfolioSections(true,true);state.siteContent=saved;
  const root=document.getElementById('modal-root');root.innerHTML=`<div class="modal-backdrop"><div class="modal-form site-publish-confirm" role="dialog" aria-modal="true" aria-labelledby="site-version-title"><button class="site-modal-close" type="button" onclick="closeModal()" aria-label="Закрыть">×</button><span class="portfolio-kicker">ИСТОРИЯ ИЗМЕНЕНИЙ</span><h2 id="site-version-title">Предпросмотр сохранённой версии</h2><p>${new Intl.DateTimeFormat('ru-RU',{dateStyle:'long',timeStyle:'short'}).format(new Date(version.createdAt))}</p><div class="site-version-preview">${preview}</div><div class="modal-form-actions"><button class="btn btn-ghost" type="button" onclick="closeModal()">Закрыть</button><button class="btn btn-primary" type="button" onclick="restoreSiteVersion(${index})">Восстановить эту версию</button></div></div></div>`;document.body.style.overflow='hidden';
}
function restoreSiteVersion(index) {
  if(state.user!=='admin')return;const version=state.siteContent.versions?.[index];if(!version)return;
  if(!confirm('Восстановить эту версию? Текущие материалы останутся в истории сохранённых версий.'))return;
  pushSiteEditorUndo();const versions=state.siteContent.versions;state.siteContent={...normalizeSiteContent(version.content),versions};closeModal();siteEditorChanged();render();
}

document.addEventListener('keydown',event=>{if(event.key==='Escape'&&state.siteContentOpen.story){state.siteContentOpen.story='';render();}});
