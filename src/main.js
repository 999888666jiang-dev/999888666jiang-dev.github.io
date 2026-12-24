import { siteContent as content } from './content/site-content.js';
import { initNarrative } from './scroll/narrative.js';
import { initOrientationPrompt } from './ui/orientation-prompt.js';

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

/* M19 移动 lite（≤767 / saveData / prefers-reduced-motion）：无 Lanyard 3D、无轮播（用静态 11 卡）、无详情粒子、无进度点；桌面全量 */
const saveData = !!navigator.connection?.saveData;
const prefersReduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const lite = innerWidth <= 767 || saveData || prefersReduced;
if (lite) document.documentElement.classList.add('lite');

function setMeta() {
  const { meta } = content;
  document.documentElement.lang = meta.lang;
  document.title = meta.title;
  $('meta[name="description"]')?.setAttribute('content', meta.description);
  $('meta[name="robots"]')?.setAttribute('content', meta.robots);
  $('meta[name="theme-color"]')?.setAttribute('content', meta.themeColor);
  $('meta[property="og:image"]')?.setAttribute('content', meta.ogImage);
}

function setBrand() {
  const { brand, cap } = content.identity;
  for (const role of ['main', 'alt', 'crew']) {
    const lines = brand[role];
    const nodes = $$(`[data-brand-line="${role}"]`);
    nodes.forEach((node, i) => {
      if (lines[i]) node.textContent = lines[i];
    });
  }
  $$('[data-cap]').forEach((node) => {
    const i = Number(node.dataset.cap);
    if (cap[i]) node.textContent = cap[i];
  });
}

function setHero() {
  const lede = $('[data-lede]');
  if (lede) lede.textContent = content.hero.lede;
  $$('[data-foot]').forEach((node) => {
    const i = Number(node.dataset.foot);
    if (content.hero.foot[i]) node.textContent = content.hero.foot[i];
  });
  const zone = $('[data-clock-zone]');
  if (zone) {
    zone.textContent = '';
    content.clock.zoneLabel.forEach((line, i) => {
      if (i) zone.append(document.createElement('br'));
      zone.append(document.createTextNode(line));
    });
  }
}

function setSections() {
  const statement = $('[data-statement]');
  if (statement) statement.textContent = content.section2.statement;
  $$('[data-note]').forEach((node) => {
    const i = Number(node.dataset.note);
    if (content.section3.notes[i]) node.textContent = content.section3.notes[i];
  });
  const closing = $('[data-closing]');
  if (closing) {
    // 静态模式直接给可读文本；叙事模式由 narrative.js 拆成逐组 span
    closing.textContent = content.section3.closing.join('\n');
    closing.style.whiteSpace = 'pre-line';
  }
}

function setClock() {
  const el = $('[data-clock]');
  if (!el) return;
  const paint = () => {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: content.clock.timeZone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).formatToParts(now);
    const get = (type) => parts.find((part) => part.type === type)?.value ?? '00';
    el.textContent = `[ ${get('hour')}:${get('minute')} ]`;
    el.setAttribute('datetime', now.toISOString());
  };
  paint();
  setInterval(paint, 30_000);
}

function markContentState() {
  document.documentElement.dataset.content = content.placeholders.length ? 'placeholder' : 'final';
  document.documentElement.dataset.placeholders = content.placeholders.join(',');
}

/* ===== P0：区块独立 render + enabled/order 配置（M6.1） ===== */
const SECTION_DEFAULTS = {
  about: { enabled: true, order: 10 },
  experience: { enabled: true, order: 20 },
  projects: { enabled: true, order: 30 },
  honors: { enabled: true, order: 40 },
  contact: { enabled: true, order: 50 }
};

const STATUS_LABEL = { live: '在线演示', wip: '进行中', archived: '已归档', nda: 'NDA' };
const SOURCE_LABEL = { experiment: '实验', local: '本地项目', 'case-study': '复盘', nda: 'NDA' };

function make(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function sectionConfig() {
  const merged = {};
  for (const [key, defaults] of Object.entries(SECTION_DEFAULTS)) {
    merged[key] = { ...defaults, ...(content.sections?.[key] ?? {}) };
  }
  // P0 验收用：仅在 dev 下通过 URL 参数测试配置（生产构建会被移除）
  if (import.meta.env.DEV) {
    const params = new URLSearchParams(location.search);
    const hide = params.get('p0hide');
    if (hide && merged[hide]) merged[hide].enabled = false;
    if (params.get('p0rev') === '1') {
      for (const cfg of Object.values(merged)) cfg.order = 1000 - cfg.order;
    }
  }
  return merged;
}

function renderAbout() {
  const summary = $('[data-about-summary]');
  if (summary) summary.textContent = content.about?.summary ?? '';
  const mission = $('[data-about-mission]');
  if (mission) mission.textContent = content.about?.mission ?? '';
  const pills = $('[data-about-pills]');
  if (pills) for (const pill of content.about?.pills ?? []) pills.append(make('li', null, pill));
  const approach = $('[data-about-approach]');
  if (approach) {
    for (const line of content.about?.approach ?? []) {
      const li = make('li', null);
      const cut = String(line).indexOf('：');
      if (cut > 0) li.append(make('strong', null, String(line).slice(0, cut)), document.createTextNode(String(line).slice(cut)));
      else li.textContent = line;
      approach.append(li);
    }
  }
  const skills = $('[data-skills]');
  if (!skills) return;
  for (const skill of content.skills ?? []) {
    const li = make('li', 'skill-card');
    li.append(make('h3', 'skill-card__title', skill.title ?? ''), make('p', 'skill-card__detail', skill.detail ?? ''));
    skills.append(li);
  }
}

function renderExperience() {
  const exp = $('[data-experience]');
  if (exp) {
    for (const job of content.experience ?? []) {
      const card = make('article', 'exp-card');
      const head = make('div', 'exp-card__head');
      head.append(make('h3', 'exp-card__company', job.company ?? ''), make('span', 'exp-card__period', job.period ?? ''));
      card.append(head, make('p', 'exp-card__role', job.role ?? ''));
      const ul = make('ul', 'exp-card__list');
      for (const line of job.highlights ?? []) ul.append(make('li', null, line));
      card.append(ul);
      exp.append(card);
    }
  }
}

function renderProjects() {
  const BASE = import.meta.env.BASE_URL;
  const projectsEl = $('[data-projects]');
  if (!projectsEl) return;
  // M17：按 order 排序；静态网格与轮播一致，全部 11 张（不再截断，无加载更多）
  const ordered = (content.projects ?? []).slice().sort((x, y) => (x.order ?? 999) - (y.order ?? 999));
  // M18：静态卡（降级 / 无 WebGL）打开详情——统一入口；失败必须带 slug 输出到 console，不得静默
  const openStaticDetail = (project, trigger) => {
    const modal = document.querySelector('.detail-modal:not([hidden])');
    if (modal) {
      if (document.documentElement.classList.contains('detail-lock')) {
        console.warn('[detail] 已有详情打开，忽略重复触发', project.slug);
        return;
      }
      modal.hidden = true;
      console.warn('[detail] 清除 stale 详情遮罩后重开', project.slug);
    }
    import('./islands/reflective-card-mount.jsx')
      .then(({ openProjectDetail }) => {
        try {
          const ok = openProjectDetail(project.slug, { trigger });
          if (!ok) console.error('[detail] 打开详情失败（未找到作品）', project.slug);
        } catch (error) {
          console.error('[detail] 打开详情失败', project.slug, error);
        }
      })
      .catch((error) => console.error('[detail] 详情卡加载失败', project.slug, error));
  };
  for (const project of ordered) {
    // P0 向后兼容：缺字段给默认值，老数据不填也能渲染
    const status = project.status ?? 'live';
    const source = project.sourceType ?? 'external';
    const stack = project.stack ?? [];
    const links = project.links ?? {};
    const card = make('article', 'project-card');
    card.dataset.status = status;
    card.dataset.source = source;
    // M18: 封面不再外链——封面/标题/空白都走整卡详情按钮；外链只保留显式「在线演示 / 公开仓库」a
    const cover = make('div', 'project-card__media');
    if (project.cover) {
      const img = document.createElement('img');
      img.src = `${BASE}${project.cover}`;
      img.alt = project.alt || project.title || '作品封面';
      img.width = 1600;
      img.height = 1000;
      img.loading = 'lazy';
      img.decoding = 'async';
      cover.append(img);
    }
    // M18: 整卡 button 语义（降级/无 WebGL 时逐卡 Tab，Enter/Space 打开详情；外链/详情按钮在上层）
    const hit = make('button', 'project-card__hit');
    hit.type = 'button';
    hit.setAttribute('aria-label', `查看 ${project.title ?? '作品'} 详情`);
    hit.addEventListener('click', () => openStaticDetail(project, hit));
    card.append(hit, cover);

    const body = make('div', 'project-card__body');
    const titleRow = make('div', 'project-card__title-row');
    const suffix = status === 'live' ? '' : ` · ${SOURCE_LABEL[source] ?? ''}`;
    titleRow.append(
      make('h3', 'project-card__title', `${project.title ?? '未命名作品'}${suffix}`),
      make('span', 'project-card__status', STATUS_LABEL[status] ?? status)
    );
    const chips = make('ul', 'project-card__stack');
    for (const tech of stack) chips.append(make('li', null, tech));
    const meta = make('p', 'project-card__meta', `${project.role ?? ''}${project.role && project.period ? ' · ' : ''}${project.period ?? ''}`);
    const linksEl = make('div', 'project-card__links');
    if (links.live) {
      const live = make('a', 'project-card__link', '在线演示');
      live.href = links.live;
      live.target = '_blank';
      live.rel = 'noopener noreferrer';
      linksEl.append(live);
    }
    if (links.repo) {
      const repo = make('a', 'project-card__link', '公开仓库');
      repo.href = links.repo;
      repo.target = '_blank';
      repo.rel = 'noopener noreferrer';
      linksEl.append(repo);
    }
    if (!links.live && !links.repo) {
      linksEl.append(make('span', 'project-card__link project-card__link--muted', SOURCE_LABEL[source] ?? '本地'));
    }
    // M6.3：静态网格回退路径——点击「详情」打开同一个详情卡（HTML 降级或 3D）
    const detailBtn = make('button', 'project-card__detail', '详情');
    detailBtn.type = 'button';
    detailBtn.setAttribute('aria-label', `查看 ${project.title ?? '作品'} 详情`);
    detailBtn.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      detailBtn.click();
    });
    detailBtn.addEventListener('click', () => openStaticDetail(project, detailBtn));
    linksEl.append(detailBtn);
    body.append(titleRow, make('p', 'project-card__value', project.value ?? ''), chips, meta, linksEl);
    if (project.note) body.append(make('p', 'project-card__note', project.note));
    card.append(body);
    projectsEl.append(card);
  }
}

function renderHonors() {
  const list = $('[data-honors]');
  if (!list) return;
  const add = (items, kind) => {
    for (const item of items ?? []) {
      const li = make('li', 'honor-card');
      li.append(make('span', 'honor-card__kind', kind));
      li.append(make('span', 'honor-card__text', item));
      list.append(li);
    }
  };
  add(content.honors, '荣誉');
  add(content.certificates, '证书');
}

function renderContact() {
  const note = $('[data-contact-note]');
  if (note) note.textContent = content.contact?.note ?? '';
  const mission = $('[data-contact-mission]');
  if (mission) mission.textContent = content.contact?.mission ?? '';
  const pills = $('[data-contact-pills]');
  if (pills) for (const pill of content.contact?.pills ?? []) pills.append(make('li', null, pill));
  const cta = $('[data-contact-cta]');
  if (cta && content.contact?.email) cta.href = `mailto:${content.contact.email}`;
  const email = $('[data-contact-email]');
  if (email && content.contact?.email) {
    email.href = `mailto:${content.contact.email}`;
    email.textContent = content.contact.email;
  }
  const github = $('[data-contact-github]');
  if (github && content.contact?.github) github.href = content.contact.github;
}

const SECTION_RENDERERS = {
  about: renderAbout,
  experience: renderExperience,
  projects: renderProjects,
  honors: renderHonors,
  contact: renderContact
};

function renderContentFlow() {
  const config = sectionConfig();
  const flow = $('[data-content-flow]');
  if (!flow) return;
  const ordered = Object.entries(config)
    .filter(([, cfg]) => cfg.enabled !== false)
    .sort((a, b) => a[1].order - b[1].order);
  for (const [key] of ordered) {
    const section = document.getElementById(key);
    if (!section) continue;
    SECTION_RENDERERS[key]?.();
    flow.append(section); // 按配置顺序重排，其它区块不受影响
  }
  // 被禁用的区块从 DOM 移除（仅影响该区块）
  for (const key of Object.keys(config)) {
    const cfg = config[key];
    if (cfg.enabled === false) document.getElementById(key)?.remove();
  }
}

/* P0 验收用假数据（仅 dev；生产构建不会包含） */
function applyP0Fixtures() {
  if (!import.meta.env.DEV) return;
  const params = new URLSearchParams(location.search);
  if (params.get('p0fake') === '1') {
    content.projects = [
      ...(content.projects ?? []),
      { slug: 'p0-fake', title: 'P0 假作品', cover: 'media/projects/ai-flight-lab/cover.webp' }
    ];
  }
  if (params.get('p0nonav') === '1' && content.islands) content.islands.gooeyNav = false;
  if (params.get('p0nolanyard') === '1' && content.islands) content.islands.lanyard = false;
  if (params.get('p0nogallery') === '1' && content.islands) content.islands.gallery = false;
  if (params.get('p0nocard') === '1' && content.islands) content.islands.reflectiveCard = false;
}
setMeta();
setBrand();
setHero();
setSections();
setClock();
markContentState();
applyP0Fixtures();
renderContentFlow();
document.documentElement.dataset.lanyardState = 'static'; // 加载中/降级默认静态卡 + CSS 挂绳

let navApi = null;

const narrative = initNarrative({
  statement: $('[data-statement]'),
  closing: content.section3.closing,
  onActive: (index) => navApi?.setActive(index)
});
document.documentElement.dataset.motion = narrative.reduced ? 'reduce' : 'narrative';
initOrientationPrompt();

/* M6.2：CircularGallery 懒加载（projects 前 300px 才请求；失败/无 WebGL2 回退静态网格） */
function initProjectsGallery() {
  if (content.islands?.gallery === false || content.islands?.circularGallery === false) return;
  const section = document.getElementById('projects');
  if (!section) return;
  if (lite) { section.dataset.view = 'grid'; return; }
  let started = false;
  let prevFocus = null;
  const focusVisibleDetail = () => {
    const btn = section.querySelector('.project-card__detail');
    if (btn) btn.focus({ preventScroll: true });
  };
  const fallback = () => {
    section.dataset.view = 'grid';
    // M12-A: if the lazy mount/downgrade hid the focused grid item, return focus to a visible detail button
    if (prevFocus && prevFocus !== document.body && document.activeElement === document.body) focusVisibleDetail();
  };
  const start = () => {
    if (started) return;
    started = true;
    prevFocus = document.activeElement;
    let ok = false;
    try { ok = !!document.createElement('canvas').getContext('webgl2'); } catch { ok = false; }
    if (!ok) { fallback(); return; }
    const timer = setTimeout(() => { if (section.dataset.view !== 'gallery') fallback(); }, 2500);
    import('./islands/circular-gallery-mount.jsx')
      .then(({ mountGallery, buildGalleryItems }) => {
        const items = buildGalleryItems();
        const selected = section.querySelector('[data-gallery-selected]');
        const syncCaption = (index) => {
          if (!selected) return;
          selected.textContent = items[index]?.text ?? '';
          selected.classList.remove('caption-enter');
          void selected.offsetWidth;
          selected.classList.add('caption-enter');
        };
        /* M17-P0: keyboard focus may land inside the static grid while the lazy gallery is loading;
           the mount hides the grid, so capture the *current* focus before it is replaced. */
        const activeAtMount = document.activeElement;
        const api = mountGallery({ reduced: narrative.reduced, onActiveChange: syncCaption });
        clearTimeout(timer);
        if (!api) { fallback(); return; }
        syncCaption(0);
        // M12-A / M17-P0: restoring focus after lazy mount (no wrapper) when a grid/stage item held focus
        const relFocus = () => {
          const galleryRoot = section.querySelector('.circular-gallery');
          if (!galleryRoot) return;
          const held = [prevFocus, activeAtMount].find((el) => el && el !== document.body && (el.closest?.('.project-grid') || el.closest?.('.projects-stage')));
          if (held && document.activeElement === document.body) galleryRoot.focus({ preventScroll: true });
        };
        requestAnimationFrame(() => requestAnimationFrame(relFocus));
      })
      .catch((error) => {
        clearTimeout(timer);
        fallback();
        console.warn('[gallery] 轮播加载失败，回退静态网格', error);
      });
  };
  // M18: 键盘用户从顶部 Tab 进来时提前挂载轮播，避免先落入静态卡再被隐藏（正常模式只保留轮播一条路径）
  addEventListener('keydown', (event) => {
    if (event.key === 'Tab' && !started) start();
  }, { capture: true, once: true });
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        io.disconnect();
        start();
      }
    }, { rootMargin: '300px 0px' });
    io.observe(section);
  } else {
    const onScroll = () => {
      if (innerHeight + scrollY >= section.offsetTop - 300) {
        removeEventListener('scroll', onScroll);
        start();
      }
    };
    addEventListener('scroll', onScroll, { passive: true });
  }
}
initProjectsGallery();

// M4：React GooeyNav 岛屿按需加载；失败/降级/配置关闭时保留 HTML 里的普通 <a> 导航
if (!narrative.reduced && content.islands?.gooeyNav !== false) {
  import('./islands/nav-mount.jsx')
    .then(({ mountNav }) => {
      navApi = mountNav({
        items: content.nav,
        onSelect: (index) => narrative.scrollToSection(content.nav[index].target)
      });
    })
    .catch((error) => {
      console.warn('[nav] GooeyNav 加载失败，保留普通导航', error);
    });
}

// M5：three Lanyard 岛屿按需加载。reduced-motion / 无 WebGL / 省流 / 加载失败 → 保持静态 front.jpg 卡
const canUseLanyard = (() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  if (lite) return false;
  if (!('requestIdleCallback' in window)) return true;
  try {
    return !!document.createElement('canvas').getContext('webgl2');
  } catch {
    return false;
  }
})();

if (content.islands?.lanyard !== false && canUseLanyard) {
  const startLanyard = () => {
    import('./islands/lanyard-mount.jsx')
      .then(({ mountLanyard }) =>
        mountLanyard({
          front: content.media.lanyardFront,
          back: content.media.lanyardBack
        })
      )
      .catch((error) => {
        console.warn('[lanyard] three 岛加载失败，保留静态卡', error);
        document.documentElement.dataset.lanyardState = 'static';
      });
  };
  if ('requestIdleCallback' in window) requestIdleCallback(startLanyard, { timeout: 2200 });
  else setTimeout(startLanyard, 1400);
}

/* M16 P0：章节 reveal —— motion-ready 才隐藏；IO once；opacity 0→1 + translateY 12→0；420ms；子项 stagger 40ms（最多 6 项） */
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window)) return;
  const selector = [
    '.doc-kicker', '.doc-title', '.doc-lede', '.about-mission',
    '#about .about-pills li', '#about .about-approach li', '#about .skill-card',
    '#honors .honor-list > li', '#contact .contact-mission', '#contact .contact-card',
    '#projects .project-card'
  ].join(',');
  const targets = [...document.querySelectorAll(selector)];
  if (!targets.length) return;
  document.documentElement.classList.add('motion-ready');
  const counts = new Map();
  for (const el of targets) {
    const key = el.parentElement;
    const i = counts.get(key) || 0;
    counts.set(key, i + 1);
    el.style.setProperty('--reveal-i', String(Math.min(i, 5)));
  }
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-inview');
      io.unobserve(entry.target);
    }
  }, { threshold: 0.12 });
  for (const el of targets) io.observe(el);
})();
/* M9 详情区单一状态源：video 背景 + 粒子；离开即移除 class / pause / cancel rAF，tick 不得回写 */
function initDetailScene() {
  const layer = $('[data-detail-bg]');
  const about = document.getElementById('about');
  const video = $('[data-detail-video]');
  const pCanvas = $('[data-detail-particles]');
  if (!layer || !about || !video) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarse = matchMedia('(pointer: coarse)').matches || innerWidth < 900;
  let aboutTop = 0;
  let honorsTop = 0;
  let fadeStart = 0;
  let fadeEnd = 0;
  let bgAlpha = 1;
  let active = false;
  let started = false;
  let videoRaf = 0;
  let partRaf = 0;
  let current = 0;
  let currentParticles = [];
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const pctx = pCanvas ? pCanvas.getContext('2d') : null;
  const honors = document.getElementById('honors');
  const clamp01 = (t) => Math.min(1, Math.max(0, t));
  const smoothstep = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  const measure = () => {
    aboutTop = about.getBoundingClientRect().top + scrollY;
    honorsTop = honors ? honors.getBoundingClientRect().top + scrollY : document.documentElement.scrollHeight;
    fadeStart = honorsTop - innerHeight;
    fadeEnd = honorsTop - innerHeight * 0.5;
  };
  const dur = () => (Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 10);
  const seek = (t) => {
    if (video.seeking || Math.abs(video.currentTime - t) < 0.08) return;
    try { if (typeof video.fastSeek === 'function') video.fastSeek(t); else video.currentTime = t; } catch { /* ignore */ }
  };
  const videoTick = () => {
    videoRaf = 0;
    if (!active) return;
    const p = Math.min(1, Math.max(0, (scrollY - aboutTop) / Math.max(1, document.documentElement.scrollHeight - innerHeight - aboutTop)));
    const target = p * Math.max(0, dur() - 0.05);
    current += (target - current) * 0.12;
    seek(current);
    videoRaf = requestAnimationFrame(videoTick);
  };
  const startVideo = () => { if (!videoRaf) videoRaf = requestAnimationFrame(videoTick); };
  const stopVideo = () => { if (videoRaf) { cancelAnimationFrame(videoRaf); videoRaf = 0; } video.pause(); };
  const buildParticles = () => {
    if (!pCanvas || !pctx || lite) { if (pCanvas) pCanvas.dataset.particles = '0'; return; }
    pCanvas.width = Math.max(1, Math.round(innerWidth * dpr));
    pCanvas.height = Math.max(1, Math.round(innerHeight * dpr));
    const count = Math.max(11, Math.round((innerWidth * innerHeight) / 20000)); /* M10H: density x0.6 */
    currentParticles = Array.from({ length: count }, () => ({
      x: Math.random() * pCanvas.width,
      y: Math.random() * pCanvas.height,
      r: (0.5 + Math.random() * 1.5) * dpr,
      vy: (0.08 + Math.random() * 0.22) * dpr,
      a: 0.18 + Math.random() * 0.5
    }));
    pCanvas.dataset.particles = String(count);
  };
  let lastP = 0;
  const particleTick = (now) => {
    partRaf = 0;
    if (!active || !pctx || lite) return;
    if (now - lastP < 1000 / 30) { partRaf = requestAnimationFrame(particleTick); return; }
    lastP = now;
    pctx.clearRect(0, 0, pCanvas.width, pCanvas.height);
    for (const p of currentParticles) {
      p.y -= p.vy;
      if (p.y < -4) { p.y = pCanvas.height + 4; p.x = Math.random() * pCanvas.width; }
      pctx.beginPath();
      pctx.fillStyle = `rgba(255,255,255,${p.a})`;
      pctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      pctx.fill();
    }
    partRaf = requestAnimationFrame(particleTick);
  };
  const startParticles = () => { if (pctx && !partRaf && !lite) { lastP = 0; partRaf = requestAnimationFrame(particleTick); } };
  const stopParticles = () => { if (partRaf) { cancelAnimationFrame(partRaf); partRaf = 0; } if (pctx) pctx.clearRect(0, 0, pCanvas.width, pCanvas.height); };
  const load = () => {
    if (reduced || coarse) return;
    if (started) return;
    started = true;
    video.src = '/media/detail/veldara-loop.mp4';
    video.load();
    video.addEventListener('loadeddata', () => { layer.classList.add('is-ready'); layer.dataset.duration = dur().toFixed(2); seek(0); }, { once: true });
    video.addEventListener('error', () => { started = false; layer.dataset.error = 'video-error'; });
  };
  const setActive = (on) => {
    if (on === active) return;
    active = on;
    document.documentElement.classList.toggle('detail-bg-on', on);
    if (on) {
      if (!started && scrollY + innerHeight >= aboutTop - 600) load();
      startVideo();
      startParticles();
    } else {
      stopVideo();
      stopParticles();
      document.documentElement.classList.remove('detail-bg-on');
    }
    layer.dataset.active = on ? '1' : '0';
  };
  const applyBgAlpha = () => {
    bgAlpha = 1 - smoothstep(fadeStart, fadeEnd, scrollY);
    const on = scrollY + innerHeight >= aboutTop;
    layer.style.opacity = on ? String(bgAlpha) : '0';
    if (pCanvas) pCanvas.style.opacity = on ? String(bgAlpha) : '0';
  };
  const onScroll = () => { measure(); setActive(scrollY + innerHeight >= aboutTop); applyBgAlpha(); };
  buildParticles(); measure(); onScroll();
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => { measure(); buildParticles(); onScroll(); });
  addEventListener('pagehide', () => { stopVideo(); stopParticles(); });
}
initDetailScene();
/* M9 fixed cards：内容来自 site-content.experience，滚动 fadeIn/fadeOut，移动/无 JS 回退原列表 */
/* M9 静态三卡：复用经验数据，普通 grid + IO reveal（无 JS 时正常文档流可见） */
function initExpCards() {
  const list = document.querySelector('[data-experience]');
  if (!list) return;
  if (!list.querySelector('.exp-card--campus') && (content.campus ?? []).length) {
    const card = document.createElement('article');
    card.className = 'exp-card exp-card--campus';
    const head = document.createElement('div');
    head.className = 'exp-card__head';
    const h3 = document.createElement('h3');
    h3.className = 'exp-card__company';
    h3.textContent = '校园与教育';
    const period = document.createElement('span');
    period.className = 'exp-card__period';
    period.textContent = content.education?.period ?? '2023—2027';
    head.append(h3, period);
    const role = document.createElement('p');
    role.className = 'exp-card__role';
    role.textContent = [content.education?.school, content.education?.major].filter(Boolean).join(' · ');
    const ul = document.createElement('ul');
    ul.className = 'exp-card__list';
    for (const item of content.campus) {
      const li = document.createElement('li');
      li.textContent = [item.title, item.detail].filter(Boolean).join('：');
      ul.append(li);
    }
    card.append(head, role, ul);
    list.append(card);
  }
  document.documentElement.classList.add('exp-reveal');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('motion-ready');
  const cards = [...list.querySelectorAll('.exp-card')];
  cards.forEach((card, i) => card.style.setProperty('--reveal-i', String(Math.min(i, 5))));
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-inview');
      io.unobserve(entry.target);
    }
  }, { threshold: 0.12 });
  for (const card of cards) io.observe(card);
}
initExpCards();
/* M16 P1：右侧 5 个章节进度点（只读装饰；不抢焦点） */
(() => {
  const dots = [...document.querySelectorAll('[data-section-dots] > span')];
  if (!dots.length || !('IntersectionObserver' in window)) return;
  const sections = ['about', 'experience', 'projects', 'honors', 'contact'].map((id) => document.getElementById(id));
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const i = sections.indexOf(entry.target);
      if (i < 0) continue;
      if (entry.isIntersecting) dots.forEach((dot, j) => dot.classList.toggle('is-active', i === j));
      else if (dots[i].classList.contains('is-active')) dots[i].classList.remove('is-active');
    }
  }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });
  for (const section of sections) if (section) io.observe(section);
})();
/* M9 收尾：hero 只淡出 #about；section-three IO 加 visible；只动 opacity/transform */
function initM9Outro() {
  const about = document.getElementById('about');
  const contact = document.getElementById('contact');
  // M11.1b：字号变化后 about 位置改变，强制在 about 进入视口前退出三章固定层
  const syncPast = () => {
    if (!about) return;
    const top = about.getBoundingClientRect().top;
    if (top < innerHeight * 0.85) document.documentElement.classList.add('past-narrative');
    else if (scrollY < about.getBoundingClientRect().top + scrollY - innerHeight) document.documentElement.classList.remove('past-narrative');
  };
  if (about) {
    let ticking = false;
    const fadeAbout = () => {
      ticking = false;
      const top = about.getBoundingClientRect().top + scrollY;
      const h = Math.max(1, about.offsetHeight);
      const fade = Math.min(1, Math.max(0, 1 - (scrollY - top) / Math.max(1, h * 0.9)));
      about.style.opacity = String(fade);
    };
    const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(fadeAbout); } };
    addEventListener('scroll', () => { syncPast(); req(); }, { passive: true });
    addEventListener('resize', () => { syncPast(); req(); });
    syncPast(); fadeAbout();
  }
  if (contact && 'IntersectionObserver' in window) {
    contact.classList.add('sec-io');
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) entry.target.classList.toggle('is-visible', entry.isIntersecting);
    }, { threshold: 0.15 });
    io.observe(contact);
  }
}
initM9Outro();
