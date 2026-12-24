---
version: "1.0"
status: "m11.1e"
updated: "2026-11-23"
owner: "姜睿 / yunyanfpv.cn"
principle: "深色产品 + 电影感 signature；单 UI 强调色；不新增字体/依赖"
fonts:
  display: "\"Instrument Serif\", \"Noto Serif SC\", Georgia, serif"
  sans: "Inter, \"PingFang SC\", \"Microsoft YaHei\", system-ui, -apple-system, sans-serif"
  mono: "\"JetBrains Mono\", \"SFMono-Regular\", Consolas, monospace"
colors:
  canvas: "#0a0b0c"
  surface-1: "#101316"
  surface-2: "#161a1e"
  surface-3: "#1d2227"
  ink: "#f4f6f7"
  muted: "#b9c1c8"
  subtle: "#8f9ba3"
  hairline: "rgba(255,255,255,.12)"
  primary: "#e8ecef"
  on-primary: "#0a0b0c"
  success: "#7ed6a5"
  warning: "#e8c07a"
  danger: "#e88a8a"
  info: "#8fb6dc"
typography:
  hero-display: { size: "clamp(42px, 8.2vw, 160px)", line: "1.04", tracking: "-0.01em", weight: "400" }
  display: { size: "clamp(34px, 5.6vw, 68px)", line: "1.08", tracking: "0", weight: "400" }
  title: { size: "clamp(26px, 3.6vw, 40px)", line: "1.1", tracking: "0", weight: "400" }
  heading: { size: "clamp(20px, 1.8vw, 24px)", line: "1.2", tracking: "0", weight: "500" }
  body: { size: "16px", line: "1.7", tracking: "0", weight: "400" }
  body-sm: { size: "14px", line: "1.6", tracking: "0", weight: "400" }
  caption: { size: "12px", line: "1.5", tracking: "0.02em", weight: "400" }
space: { "0": "0", "1": "4px", "2": "8px", "3": "12px", "4": "16px", "5": "24px", "6": "32px", "7": "48px", "8": "64px", "9": "96px", "20": "20px", "28": "28px" }
radius: { sm: "8px", md: "12px", lg: "16px", pill: "999px" }
z-index:
  media: "0"
  content: "2"
  particles: "3"
  cards: "4"
  reveal: "5"
  scrim: "6"
  lanyard: "7"
  narrative: "8"
  frame: "9"
  nav: "10"
  overlay: "500"
  modal: "1000"
  toast: "2000"
motion: { fast: "120ms", base: "180ms", slow: "240ms", slower: "320ms", easing: "cubic-bezier(.16,1,.3,1)" }
breakpoints: { mobile: "375px", tablet: "768px", narrow: "899px", desktop: "1280px", wide: "1440px" }
---

# DESIGN.md · 个人网站视觉与设计系统

> 本文件是设计的**单一真源**：颜色、字体、间距、圆角、层级、动效、组件都以 token 为准。
> 代码中禁止出现未登记的裸色值/裸间距；新增样式必须引用本文件 token。
> 施工顺序：M11.0 本文档 → M11.1 P0（字号/focus/token/灰阶/局部底）→ M11.2 P1（组件）→ M11.3 P2（动效收尾）。

## 1. Overview · 定调与原则

- **调性**：深色产品（Dark Product）+ 电影感（cinematic signature）。背景影像负责氛围，内容层负责可读性。
- **强调色**：UI 只保留 off-white 主按钮（`primary`/`on-primary`）+ 语义色（success/warning/danger/info）；不引入第二个品牌色。
- **字体**：不新增外部字体/CDN；自托管 Instrument Serif + Inter，中文回退 Noto Serif SC / PingFang SC / 微软雅黑；中文标题不做负字距，全大写拉丁 +0.08em。
- **可读性优先**：正文 ≥4.5:1、大字/UI ≥3:1、focus ring ≥3:1，按最亮帧实测；不达标先加局部卡底/局部 scrim，不整页压暗。
- **动效**：只动 `opacity`/`transform`；reduced-motion 全静态；单主 rAF，30fps 节流；离屏 cancel。
- **边界**：不改轮播/详情/Lanyard/滚动叙事/背景视频/粒子交互；**移动视频保留 hero+reveal，不 poster-only、不压缩**；首屏（载入到 window.load 且未滚动）仅 hero.mp4 一条、实际传输 ≤7.0MB（文件 6.85MB 仅登记）；reveal.mp4 不属首屏（滚到 reveal 前才请求、单文件 ≤4.0MB）；hero+reveal 两文件合计 ≤11.0MB（仅登记）；无其他首屏 mp4；reduced/无 JS 用 poster；详情区背景仍按 M10E 断点（≤600 poster / 601–899 lite / ≥900 full），不混主页预算；FPS≥55、CLS≤0.1；`noindex` 保持到用户确认发布。

## 2. Colors · 颜色

基础色（全部登记于 frontmatter `colors`）：

| Token | 值 | 用途 |
| --- | --- | --- |
| canvas | #0a0b0c | 页面底、视频/背景层底色 |
| surface-1 | #101316 | 卡片底、输入区 |
| surface-2 | #161a1e | 悬浮卡、次级容器 |
| surface-3 | #1d2227 | 高亮容器、代码块 |
| ink | #f4f6f7 | 主文字、标题 |
| muted | #b9c1c8 | 正文、说明 |
| subtle | #8f9ba3 | 元信息、mono 小标（UI 用途，需 ≥3:1） |
| hairline | rgba(255,255,255,.12) | 1px 分割线/描边 |
| primary | #e8ecef | 主按钮底 |
| on-primary | #0a0b0c | 主按钮文字 |

语义色独立：`success #7ed6a5`、`warning #e8c07a`、`danger #e88a8a`、`info #8fb6dc`，只用于状态/提示，不用于正文。

**使用规则**

- 正文/标题只用 `ink`/`muted`；`subtle` 仅限 mono 小标、时间、编号等 UI 文本（≥3:1）。
- 卡片底用 `surface-1/2` 或 `rgba(5,7,8,.55)` 局部底；禁止在黑底上直接放 14px 以下灰字。
- 局部底：文字列/卡加横向渐变到透明的 scrim（`rgba(5,7,8,.55)` 起，不足调 `.58/.62`）。
- 玻璃卡：`backdrop-filter: blur(10px)` + `surface-2` 半透明；正文不依赖玻璃对比度，必须有实底。
- **落地（M11.1d）**：`site.css` + 4 个 islands CSS 的颜色/间距/圆角/z-index 全部 token 化；token 定义行之外的裸色、裸间距、裸圆角、裸层级 = **0**（Node 审计，见 verification §8.26）。灰阶只用 4 档：`ink`（主）/`muted`（次）/`subtle`（UI 弱）/`canvas+surface-1..3`（底）。
- **alpha 值**：半透明遮罩/局部底统一写 `color-mix(in srgb, var(--color-*) P%, transparent)`（与原 `rgba(...)` 等值）；M10D 局部底裁定值登记为 `overlay.scrim-detail` + alpha（.55 起，不足调 .58/.62）。
- **遮罩/纹理 token（登记，非第五档灰）**：`overlay.black/white`、`scrim-detail #050708`、`scrim-doc #060708`、`scrim-video #080a0c`、`scrim-panel #0a0c0e`、`sheet #08090a`；Lanyard 金属扣 `texture.metal-*` 5 值（组件纹理，不改视觉）。

**验收**：正文 ≥4.5:1、大字/UI ≥3:1、focus ring ≥3:1；最亮帧采样（详情 p=0–.25、首页 hero 首帧）。

## 3. Typography · 字体 7 级

| 角色 | 字号 | 行高 | 字距 | 用途 | 1440 / 375 实测 |
| --- | --- | --- | --- | --- | --- |
| hero-display | clamp(42px, 8.2vw, 160px) | 1.04 | -0.01em | 首屏品牌字（拉丁） | 118.08 / 42 |
| display | clamp(34px, 5.6vw, 68px) | 1.08 | 0 | 章节标题、三章陈述句 | 68 / 34 |
| title | clamp(26px, 3.6vw, 40px) | 1.1 | 0 | mission/contact 陈述、大标题变体 | 40 / 26 |
| heading | clamp(20px, 1.8vw, 24px) | 1.2 | 0 | 卡片标题、公司名、弹层标题 | 24 / 20 |
| body | 16px | 1.7 | 0 | 正文/说明 | 16 / 16 |
| body-sm | 14px | 1.6 | 0 | 次要说明、tagline、卡片要点 | 14 / 14 |
| caption | 12px | 1.5 | 0.02em | 元信息、日期、脚注、mono 小标 | 12 / 12 |

**规则**

- 全站无 <12px 文本；正文固定 16/1.7。
- 中文标题不做负字距（`-0.01em` 只给拉丁 hero-display）；
- 字体栈加 `system-ui` 兜底；不新增字体文件/依赖。
- 大字数重量：标题 400（Instrument Serif）/500（Inter），正文 400；不合成粗体。
- **落地（M11.1d / v5.2）**：字号硬收敛 **7 角色**——所有 `font-size` 声明只允许 `var(--fs-hero-display|display|title|heading|body|body-sm|caption)`；clamp 的 min/max 已归入角色边界；**mono 只作为字体家族**（`--font-mono`），不再有第 8 个字号档。grep 实测：声明档数 **7**；375 与 1440 computed 去重均 **7**（`[12,14,16,20,26,34,42]` / `[12,14,16,24,40,68,118.08]`），无 11px。
- **原值映射（v5.2）**：118→hero-display；68→display；40/38/34→title；26→title min；24/22→heading；16/14/12 不变。旧 token `--fs-display/--fs-statement/--fs-cap/--fs-micro/--fs-lede/--display-xl/--fs-mono` 已删除。
- **motion token**：过渡/动画时长只用 `--dur-fast 120ms / --dur-base 180ms / --dur-slow 240ms / --dur-slower 320ms`（28 处裸时长已映射；仅 0ms 保留）；缓动 `cubic-bezier(.16,1,.3,1)` → `var(--ease-expo)`。
- 移动端回落：`.brand__cap` ≤767 → caption；`.lede` 与 narrative `.s3-note` ≤767 → body（中文正文 16/1.7 保持）。

## 4. Layout · 布局与间距

- 栅格（M11.2）：内容最大宽 **1200px**（`--content-w`）、阅读列 **720px**（`--read-w`）；章节节奏 `--section-gap: var(--space-9)`（≤899 为 space-8、≤640 为 space-7，均 4 倍数）；移动内边距 20–24px，桌面 6vw 或 64px。
- 间距（v5.3 裁定）：`margin/padding/gap` 一律 `var(--space-*)`；非 4 倍数按「**最近 4 倍数、半数向上**」收敛：`6→8、10→12、14→16、18→20、22→24、26→28`。允许集合 **4/8/12/16/20/24/28/32/48/64/96**；其中 **20/28 是 4-grid 例外（非 8-grid），登记为合法 token**（`--space-20`/`--space-28`）。禁止裸 6/10/14/18/22/26。
- 相对单位（em/vh/%）与负偏移保留（属于排版/布局相对量，不是间距 token）。
- 章节结构：kicker（mono）→ 标题（section）→ 内容；章节间距 ≥64px。
- 卡片网格：桌面 3 列（≥1200 允许 4 列/2×2 视内容），768 2×2，移动 1 列；**等高**。
- 技能卡（M11.1d/v5.2）：≥1200 **4 列**、768 2×2、≤640 1 列；`grid-auto-rows:1fr` 保证等高，卡内 padding **24px**（`--space-5`）；1440 不再单卡落单。
- 固定/粘性层不占内容高度；`position:fixed` 层必须 `pointer-events:none`（交互层单独设）。
- 详情页背景层不参与布局；背景层/粒子层永远在文字之下（z 见第 6 章）。

## 5. Elevation · 层级与阴影

- 阴影只用于模态/悬浮：`0 24px 80px rgba(0,0,0,.45)`；静态卡不加大阴影。
- 玻璃卡阴影：`0 8px 32px rgba(0,0,0,.25)` + hairline 描边。
- **全局档（v5.3）**：`0` 背景 / `10` 导航 / `500` 覆盖·遮罩 / `1000` 模态 / `2000` toast·skip。
- **detail compositing band 0–9（例外，顺序固定）**：`--z-media 0`（detail-bg/video）→ `--z-content 2`（content-flow）→ `--z-particles 3` → `--z-cards 4`（fixed-cards）→ `--z-reveal 5` → `--z-scrim 6` → `--z-lanyard 7` → `--z-narrative 8` → `--z-frame 9` → `--z-nav 10`（导航/时钟）；**花瓣永远在内容（文字）下；模态永远在导航上**。
- **局部 stacking context（用字面值，不映射全局 token）**：Lanyard 内部 card `2` / strap `3` / clip `4` / hit `5`（宿主 `.lanyard-layer` 为 band 7）；ReflectiveCard 内部 `1`/`2`。
- 旧 `.bloom-act`/`.cards-trigger` 等 z 已并入 band token；`40/41/55/60/99` 等散落值全部删除；遮挡层 `--z-overlay 500`、模态 `--z-modal 1000`、skip/toast `--z-toast 2000`。

## 6. Shapes · 圆角与描边

- 圆角：`8px`（小控件/标签）、`12px`（卡片）、`16px`（大卡/模态）、`pill`（按钮/标签）。
- 描边：1px `hairline`；focus 可见时 2px `ink` 环 + 2px offset（见 Components）。
- 头像/图标容器用 pill 或 12px；不混用 6px/10px 等非 token 值。
- **落地（M11.1d）**：`border-radius` 全站（含 islands）只用 `sm/md/lg/pill`；圆形用 `--radius-round: 50%`（CTA/头像点）。
- 分区线用 1px hairline，不用阴影做分割。
- **层级约束（v5.3）**：detail compositing band `0–9` 顺序固定（见 §5），新层不得插在 media 与 content 之间造成翻层；模态永远在导航上。

## 7. Components · 组件清单（≥10）

1. **TopNav**（`nav`）：玻璃 pill 容器 + 当前项 off-white 实底；`aria-current`；hover 120ms。
2. **GooeyNav**（React 岛）：canvas 2D 粒子；静态回退为 TopNav；`--z-nav`（10）。
3. **Hero**（电影感三章）：视频背景 + 品牌字 + 章节说明；文字必须局部底；hero 视频 brightness 1.18/scrim .78。
4. **SectionHeader**：mono kicker + section 标题 + hairline 分隔；编号 01–05 用 CSS counter。
5. **GlassCard**：`surface-2` 半透明 + blur(10px) + hairline；正文必须 ≥4.5:1。
6. **ExpCard / HonorCard（M11.2 统一卡片）**：经验与荣誉/证书共用同一卡片组件——padding **24px**、圆角 **12px**、`--color-sheet` 90%（color-mix）+ hairline；experience 单一 3 卡 grid（移动 1 列），honors 为荣誉+证书同一列表 7 卡（auto-fit，≥1200 4 列）；hover 120ms + `translateY(-1px)`、active、focus-visible（2px ring）；卡片标题 heading、正文 body-sm、meta caption/mono。
7. **ProjectCard**：静态项目卡 = **上下布局**（16:10 封面在上、实底 body 在下，body `--color-surface-1` + hairline 分隔，不叠字）；标题 1 行 ellipsis（`--fs-heading`/1.25/600）、value 2 行 clamp、stack ≤2 行（48px）、meta/links 1 行；body min-height 196（移动 padding 20）；静态网格随内容自然撑高、页面整体滚动（无内部滚动窗口）；hover 120ms + translateY(-1px)。**构图差异**：静态网格是“图像优先 + 实底信息区”上下卡；轮播（CircularGallery）是“图像优先 + 画布外 caption 行”（`showTitles={false}` + `.projects-selected`），二者共享 16:10 封面、20/14/12 字号层级、token、状态与链接，但**不强行像素一致**。
8. **CircularGallery**：3D 轮播岛；键盘 Enter/Space 开卡；离开视口暂停 autoScroll；**`showTitles={false}`（画布内不再绘制标题）**；当前标题改为外部 caption 行 `.projects-selected`（`--gallery-caption-h: 40px`，≤899 36px；stage 高 `calc(gallery-height + caption-h)`、gallery `inset:0 0 caption-h 0`；14px/1.4/单行省略/`aria-live=polite`），由 `onActiveChange` 同步点击/拖拽/方向键。
9. **DetailModal**（ReflectiveCard）：遮罩 `--z-overlay`（500）/ 面板 `--z-modal`（1000）；遮罩点击/关闭/Esc/返回四路径；关闭恢复 scrollY±2；焦点回 `.circular-gallery`。
10. **ContactCard**：邮箱/GitHub 按钮 + 联系说明；按钮 ≥4.5:1；不出现手机号。
11. **ButtonPrimary**：`primary` 底 + `on-primary` 文字 + pill；hover 亮度 +8%，focus ring 2px。
12. **Pill/Tag**：mono caption + hairline 描边 + 8px 圆角；可交互时 focus ring。
13. **FocusRing**：`:focus-visible` 2px `ink` ring + offset 2px；任何可交互元素必须有可见焦点。
14. **MediaScrim**：视频/图片上的局部底（线性 + 径向），保证文字 AA；不整屏压暗。

## 8. Do's · 可以做 / 不要做

**Do**

- 先读本文件 token，再写样式；新增 token 必须登记本文件。
- 文字压在影像上时加局部底；对比度按最亮帧实测，不靠猜。
- 动效只动 opacity/transform；reduced-motion 全静态；离屏 cancel rAF。
- 交互元素有 hover/focus/active/disabled 四态；focus 必须可见。
- 四视口（375/768/1280/1440）与 200% 缩放验收；无横向溢出。

**Don't**

- 不新增字体/CDN/依赖；不引入第二个 UI 强调色。
- 不用 <12px 正文；不给中文标题负字距。
- 不用整页压暗换 AA；不把 fixed/sticky 层塞进内容流占位。
- 不在 `scroll` 回调里读布局；不在每帧重画路径/阴影。
- 不改 `noindex`（等用户确认发布）、不把手机号写进源码/文档。

## 9. Responsive · 响应式与降级

| 断点 | 布局 | 组件调整 |
| --- | --- | --- |
| ≥1280 | 内容 1200，3–4 列 | 完整动效/轮播/背景视频 |
| 900–1279 | 内容 100% 96vw，2–3 列 | 完整动效 |
| 768–899 | 2×2 卡 | 简化动效；背景视频按既有规则 |
| ≤767 | 1 列，内边距 20–24 | 详情区按 M10E 断点；hero/reveal 主叙事视频保留（不 poster-only、不压缩），reduced/无 JS 用 poster |

- `pointer:coarse` 与 `prefers-reduced-motion: reduce` 视为降级：不初始化 canvas/video 动画，只保留 poster + 静态五段。
- 无 JS：noscript 兜底 poster + 文案，500vh 类滚动区收起为普通高度，不制造空白滚动。
- 移动端禁止横向滚动；导航/轮播/详情/联系可点击。

## 10. Iteration · 迭代与验收

- **M19 补差（2026-12-25）**：viewport gate 收紧——记录 lastWidth/lastOrientation，仅宽度/方向变化处理；**仅 scrollY<=span+1** 才用 progress*span 做 `viewport-remap`，内容区与叙事中段（>span）只 measure()+apply()；四档视频重编 **24fps**（190/192 帧，7.9167/8.0s，faststart/无音轨；hero 3.95/1.91MB、reveal 1.93/1.17MB）；**mobile-lite 加入 prefers-reduced-motion**（reduced → 静态 11 卡、静态挂绳、无粒子、无进度点、详情仍可开）；dist **11.19MB**（≤14MB）。
- **M19 性能与移动体验（2026-12-24）**：跳顶根因修复——onViewportChange 只在宽度/方向变化时处理、内容区绝不 scrollTo、地址栏高度变化直接忽略；所有 scrollTo 加 `window.__scrollTrace`。首屏 0 mp4：hero preload=none + 首次滚动/触摸意图加载（桌面 load 后 600ms+idle，手机仅意图）；reveal 进前 300px 才加载；≤899 移动源 hero 1.91MB/reveal 1.20MB，桌面 3.93MB/1.95MB（原 7.18/3.50MB）。移动 lite ≤767 或 saveData：跳过 Lanyard three/3D（静态卡）、跳过轮播（静态 11 卡）、跳过详情粒子、不显示进度点；桌面全量。删除 bloom 死资产 6 个（6.55MB）与 .bloom-act/--doc-bg-poster/--detail-bg-poster 死 CSS；保留 veldara-loop/poster。poster 改用 webp + preload，deferred hero 不再抢首屏；移动 4G LCP 2752→1516ms、TBT 124→45ms、首屏传输 7.94MB→383KB。
- **M18 交互审计（2026-12-24）**：卡=详情——轮播单击、静态整卡 button、详情按钮均开详情；静态封面不再外链（media 改 div）；外链只剩显式「在线演示/公开仓库」a（_blank + noopener noreferrer），无外链只留「详情」+ muted 文案。静态卡加整卡 button 语义：降级/无 WebGL 时逐卡 Tab（hit → 外链 → 详情），Enter/Space 可开，2px focus；正常模式首 Tab 预挂载轮播，Tab 唯一路径 skip→nav×4→CTA×2→gallery→contact；隐藏列表按钮 tabIndex=-1。DRAG_START=6px + CLICK_SLOP=12px（P0 抖动容差）；openDetail 缺 slug / openProjectDetail 返回 false / 异常 / 载入失败均带 slug 打日志，stale 遮罩清理后重开；详情补 rightsNote（3D + HTML 降级）；812×375 关闭按钮移入屏内；11 张逐张点击、四路径、焦点陷阱、滚轮/拖拽/降级全过。
- **M17-P0 全站交互修复（2026-12-24）**：轮播点击/拖拽阈值 6→**12px**（真实鼠标/触控板 7–11px 抖动不再被吞成拖拽）；pointerdown 记下 **downCard**，pointerup 以按下卡片为准（当前 index 对应卡）+ 按下/抬起两点 hit 回退（out-and-back 抖动回起点也按点击）；静态网格**整卡可点开详情**（链接/按钮保留自身行为，cursor:pointer）；skip link 落焦 **#about**（tabindex=-1，去巨框 outline）；懒挂载隐藏静态网格时把**当前**焦点交还 .circular-gallery（Tab 不再掉到 BODY）。全站巡检通过（nav/CTA/11 详情/四路径/触屏/链接）。
- **M17 经历放回 + 全量 11 张作品（2026-12-24）**：极飞回 experience（极飞 2026.06—2026.08 在前、憨睡博士 2024.07—2024.09 在后；两条实习卡 ≥768 两列、≤767 单列；校园与教育卡整行保留）；软著回 certificates 第 1 条（2025SR0482968，2025.03，后接 CAAC 三证）；AI Flight Lab 回 projects order 2（`AI Flight Lab · 个人作品集（前代）`，live `yunyanfpv.cn/jiangrui-ai-flight-lab/`、repo、旧封面）；**all 11 张**（删 slice6；轮播 11 + 静态网格 11，无加载更多）；网格 ≥1024 三列 / 768–1023 两列 / ≤767 单列；proof 5 个在线作品；简历外内容不下徽章，provenance 见 `docs/content-provenance.md`。
- **M16 深度交互与美感（2026-12-24）**：P0：① `motion-ready` 配对类才隐藏章节 reveal——IO once、opacity 0→1 + translateY 12→0、420ms、子项 stagger 40ms；② 作品卡 hover translateY(-2px) + 封面 scale(1.02)、140ms、active 0、focus 2px、触屏/reduced 关、无 shadow；③ CTA -1px/active 0（120ms）+ 链接下划线 scaleX 展开（120ms）+ nav active 胶囊 180ms（animationTime=180/timeVariance=0）；④ caption 140ms opacity 淡入、不位移。P1：① ≥1200 右侧 5×8px 进度点（aria-hidden、不抢焦点、active 240ms，<1200 隐藏）；② SCROLL 20px 线 1.8s translateY 0→6 循环；③ kicker 线 scaleX .4→1、240ms；④ 详情/遮罩 160/220ms opacity + scale .98→1（四路径/焦点不变）；⑤ 荣誉/技术标签 stagger 40ms、最多 6 项；⑥ hero 白色径向光 7.5%（78%/26%，避开 brand cap AA）。P2 count-up/4px 视差本轮未做（可选）。实测 FPS 240.2、CLS 0.0007、hero 最小 AA p95 4.51、reduced/no-JS 可见、四路径/轮播/详情/背景回归通过。
- **M15 12-11 版简历内容同步（2026-12-24）**：邮箱 JiangRui_cd@qq.com；经历仅憨睡博士（极飞归档 docs/content-archive.md）；projects 10 条（AI Flight Lab 归档），初始 6 = star / ThesisFlow / 铁饭碗 / 大六壬 / qzfs / 中医自研；新增 中医自研（wip）、众康联·中医 AI 问诊（local/archived）、智能止鼾新品（local/archived），三张新卡与 ThesisFlow 用深色文字型 typographic cover（1600×1000 WebP）；技能 2 组（大模型应用 / RAG / Agent；工程能力），≥768 两列、<768 单列、等高 padding24；honors 2 银奖 + CAAC 三证（软著归档）；about.approach 两条（技术跟进 / 学习与解决问题）；proof 4 个在线作品；旧邮箱全站清零。
- **M14 静态作品卡上下布局（2026-12-04）**：修复静态网格文字压在封面亮部（星烛/铁饭碗浅色封面不可读、AI 标题与封面内文字重叠）；`.project-card` flex column + overflow hidden，`__media` 16:10 图像、`__body` 实底 `--color-surface-1` + hairline + min-height 196，禁止透明/负 margin/absolute 铺满；标题 20/1.25/600 单行 ellipsis、value 2 行 clamp、stack 48px、meta/links 单行；6 卡等高、value 不撑高；静态网格**随内容自然撑高、页面整体滚动**（无内部滚动窗口/滚动条）；移动单列同布局 padding 20。**构图差异见 §7 ProjectCard**：静态网格上下卡 vs 轮播图像+caption，共享 16:10/字号/token，不强行像素一致。
- **M11.0（本文档）**：只出 DESIGN.md，不改样式。验收：YAML 可解析、8 章齐、token 表完整、components ≥10、无散落裸色值（颜色集中在 Colors 章）。
- **M11.1 P0**：字号收敛 7 级（正文 16/1.7、无 <12px、中文无负字距、system-ui）、`:focus-visible` 2px+offset2、颜色/间距/圆角/z-index 走 token、灰阶收敛 4 档、文字列局部底 AA；清理 `index.html` 字面量 `\n`；OG/canonical 改 `https://yunyanfpv.cn/`。
  - **进度（2026-11-23，M11.1c）**：site.css 颜色/间距/圆角 token 化（98/54/27 处）；灰阶收敛 4 档；字号下限 12px、正文 16/1.7、中文 tracking ≥ -0.01em；`:focus-visible` 2px+2px；AA 复测 p95：正文 ≥6.74、大字 ≥5.93（品牌字 p95）、hero caption 4.28→5.39（局部暗光晕，不改布局/不整页压暗）、focus ring 11.76；技能 4 卡 4/2/1 列等高；`index.html` 字面量 `\n` 清理、canonical/og 统一 yunyanfpv.cn（含运行时 `site-content.js`，修 main.js 覆盖回 github.io）；修复 `lastFlight` 未声明导致 strict-mode ReferenceError（M10 遗留）。
  - **已解决（M11.1e/M11.1f）**：字号 7 档（computed 去重 7）；islands CSS 全量 token；z-index v5.3 裁定落地（§5）；非 4 倍数间距 v5.3 收敛（§4）。残留：轮播运行时内联字号与 Lanyard/Reflective 局部 stacking context 按边界保留。
- **M11.1d（B 批次，v5.2 终版规格，2026-11-23）**：7 角色字号（hero-display/display/title/heading/body/body-sm/caption，1440≈118/68/40/24/16/14/12）；颜色/间距/圆角/z-index/motion 全量 token（裸值 0）；灰阶 4 档；技能卡 4/2/1 等高、padding 24；AA 复测通过（1440 正文 p95 ≥6.71、375 ≥5.43；大字 ≥15.57；focus ring 12.2）；**移动视频保留 hero+reveal（v5.4 口径）**：首屏仅 hero.mp4 一条、传输 ≤7.0MB；reveal.mp4 非首屏、单文件 ≤4.0MB；两文件合计 ≤11.0MB（登记）；reduced/无 JS 用 poster；详情区按 M10E 断点。
  - 实测（v5.4，375 冷启动不滚动）：首屏仅 hero.mp4 一条（load 前已传 0.5MB、完整传输 6.85MB，≤7.0MB；文件 6.85MB 登记）；reveal.mp4 于滚动至 1400px（reveal 段）才请求（传输 3.34MB，≤4.0MB）；两文件合计 10.19MB（≤11.0MB，仅登记）；无其他首屏 mp4；reduced/no-JS 0 条 mp4（poster）。
- **M11.1e（7 角色锁定映射收尾，2026-11-23）**：字号与提示词助手锁定表逐项对齐（见 §3）：`--fs-hero-display/display/title/heading/body/body-sm/caption`；118→hero-display、68→display、40/38/34→title、26→title min、24/22→heading；mono 仅字体家族（无第 8 档）。375/1440 computed 去重均 **7**（`[12,14,16,20,26,34,42]` / `[12,14,16,24,40,68,118.08]`），无 <12px，正文 16/1.7。islands（gooey-nav/lanyard/circular-gallery/reflective-card）颜色/圆角/间距已 token 化，仅替换原值（`reflective-card` badge 6px gap 用 calc 精确保留 6px）。
  - **v5.3 已裁定并落地（M11.1f）**：z-index 按「全局档 0/10/500/1000/2000 + detail compositing band 0–9」重映射（见 §5），Lanyard/ReflectiveCard 内部局部 stacking context 保留字面值；旧 40/41/55/60/99 与 bloom-act 散落值删除。非 4 倍数间距按「最近 4 倍数、半数向上」收敛（6→8/10→12/14→16/18→20/22→24/26→28，20/28 登记 4-grid 例外），详见 §4。
- **M10H（移除花瓣拼合，v5.7，2026-11-23）**：**彻底删除花瓣拼合层**（`detail-petals` DOM/CSS/JS、fragment 预渲染、sector 飞行、qRaw、fade、assembled crop、`--z-petals` token 全删，页面不再有 `detail-petals`）；背景视频里的花 = 唯一的花，`detail-bg` 为唯一背景层（`fixed; inset:0; width:100vw; height:100vh; overflow:hidden`，video/poster `absolute; inset:0; 100%; object-fit:cover`，无 top 负数/高度放大/clip/mask）；背景生命周期：`fadeStart = honorsTop - vh*1.0`、`fadeEnd = honorsTop - vh*0.5`（M12-A 定稿；M10I 曾用 0.55）、`bgAlpha = 1 - smoothstep(fadeStart, fadeEnd, scrollY)`，同时作用于 `detail-bg` 与粒子层（粒子密度 ×0.6），荣誉前归零、联系区纯画布底、回滚同函数淡入不闪。
- **M10G（已由 M10H 取代，v5.5 历史）**：保留 28 径向扇区；fragment 预渲染时加 **1.35px 高斯羽化** + 相邻扇区重叠 **1.75°**（运行时不 blur）；飞行单碎片 alpha `t=0 .22 → t≥.9 .90 → 落位 .92–.96`，拖尾 .06/.03；生命周期用**不 clamp 的 qRaw**：`fadeOut = 1 - smoothstep(1.0,1.12,qRaw)`、`flowerAlpha = 0.78 * fadeOut`，`qRaw ≥ 1.12` 清空 canvas 且停止绘制（荣誉标题 qRaw≈1.18 已完全无花），回滚 <1.12 重出无残影；拼合抠黑用**阈值重映射** `alpha = clamp((lum-24)*1.8, 0, 255) * 0.9`，并**删除 drawCropBlend**（不再叠加 ≤15% 整图，接缝由羽化+重叠解决）；花 `--z-petals`(1)、内容 `--z-content`(2)；移动/ reduced /无 JS 不画。
- **M10I（收尾修复，2026-12-02）**：① 轮播卡片标题完整可见——底部渐隐改为 **0**，island 用旋转感知的 bbox 把标题钳制在 gallery 裁剪框内（默认/聚焦态全部 inside，1440 标题 bottom 787/788 < clip 793，375 bottom 518 < clip 551，无滚动条）；② 背景淡出收紧：`fadeEnd = honorsTop - vh*0.55`，`honorsTop-450` 处 bgAlpha **0**（原 0.26），荣誉/联系纯画布，回滚同函数淡入。
- **M12-A（轮播标题/字号/Tab/背景淡出，2026-12-02）**：① 轮播标题改外部 caption 行（`showTitles={false}`；`--gallery-caption-h:40px`/≤899 36px；`.projects-stage` 高 +caption、`.projects-gallery` 底部让位；`.projects-selected` 绝对底部、14px、单行省略、aria-live；onActiveChange 同步）；画布内无标题、无可见 15–22px 标签。② Tab：不加 wrapper；`mountGallery` 挂载前记录 activeElement，原焦点在 grid/stage 且挂载后为 BODY 时 `galleryRoot.focus({preventScroll:true})`；降级焦点回可见“详情”按钮；初始无焦点不抢。③ `fadeEnd = honorsTop - vh*0.5`，`honorsTop-450` 处 bgAlpha=0。
- **M11.2 P1（已落地）**：experience/honors 各统一为一种卡片组件（experience 3 卡单组件、honors 荣誉+证书同一列表 7 卡）；内容 1200/阅读 720；卡 padding 24/圆角 12（pill 除外）/tag pill；hover 120ms + `translateY(-1px)`、active、focus-visible、disabled 四态；触控目标 移动 ≥44px / 桌面 ≥32px；chapter 节奏 `--section-gap` token 化。未动轮播/详情卡/Lanyard/滚动叙事/粒子/花瓣。
- **M11.3 P2**：动效 token 分档、z-index/阴影收敛、图标 16/20/24、数字 tabular、375/768/1280 + 200% 缩放、死 token 清零、渐变/噪点限量。
- **每轮验收**：build + 404；四视口截图（无溢出/截断）；CLS≤0.1、FPS≥55；**首屏仅 hero.mp4 一条、实际传输 ≤7.0MB；reveal 非首屏、单文件 ≤4.0MB；两文件合计 ≤11.0MB（登记）；无其他首屏 mp4**；0 外部请求、0 console error；AA 数值（正文≥4.5、大字/UI≥3、focus ring≥3）；7 角色 token（375/1440 computed 去重 ≤7、无 11px）；技能卡不落单；详情四路径 + 键盘回归；`noindex` 保持。
