// 单一内容源（R-17）：真实简历 + 作品集数据；M6 渲染内容区与静态作品网格。
// 定位（v1.8）：大模型应用开发 / Agent 工作流。联系方式 B：邮箱 + GitHub，无手机号。
// 扩展方式：加作品只改 projects 数据 + 放图片；加区块只加数据字段 + 区块组件（不改其它区块）。

const BASE = import.meta.env.BASE_URL;

export const siteContent = {
  meta: {
    lang: 'zh-CN',
    title: '姜睿 · 大模型应用开发 / AI Agent',
    description: '姜睿（JIANG RUI）· 软件工程 2027 届 · 深圳 / 广州。约 1.5 年 Coze / Dify 实践：RAG / Agent 工作流、Coze 知识库问诊助手、证据约束与质量门禁；方向大模型应用开发 / AI Agent。',
    themeColor: '#0a0b0c',
    ogImage: 'https://yunyanfpv.cn/media/poster.jpg',
    robots: 'noindex,nofollow'
  },

  identity: {
    nameZh: '姜睿',
    nameLatin: 'JIANG RUI',
    role: '大模型应用开发 / AI Agent',
    tagline: '软件工程 2027 届 · 深圳 / 广州 · 约 1.5 年 Coze / Dify 实践',
    brand: { main: ['JIANG', 'RUI'], alt: ['AI AGENT', 'WORKFLOW'], crew: ['SOFTWARE', '2027'] },
    cap: ['软件工程 2027 届 · 深圳 / 广州 · 约 1.5 年 Coze / Dify 实践', 'PORTFOLIO 2026']
  },

  clock: { timeZone: 'Asia/Shanghai', zoneLabel: ['ASIA', 'SHANGHAI'] },

  nav: [
    { label: '首页', target: '#top' },
    { label: '关于', target: '#about' },
    { label: '作品', target: '#projects' },
    { label: '联系', target: '#contact' }
  ],

  // P0：区块独立配置（缺省值在 main.js 合并；老数据不填也能渲染）
  sections: {
    act: {
    kicker: 'BLOOM · OPENING',
    items: [
      '把 AI 实验做成能上线的作品。',
      'Agent 工作流 · Prompt 调试 · Dify 本地化部署',
      '软件工程 2027 届 · 深圳 · 求职中'
    ]
  },
  about: { enabled: true, order: 10 },
    experience: { enabled: true, order: 20 },
    projects: { enabled: true, order: 30 },
    honors: { enabled: true, order: 40 },
    contact: { enabled: true, order: 50 }
  },

  // P0：组件岛开关（坏一个不影响主叙事；M6.2/M6.3 预留）
  islands: {
    gooeyNav: true,
    lanyard: true,
    gallery: true,
    reflectiveCard: true
  },

  hero: {
    lede: '约 1.5 年 Coze 智能体与工作流实践：做过中医 AI 问诊助手（Coze + 知识库 RAG）、ThesisFlow 证据约束型 AI 论文工作台与可测试 RAG 复刻；熟悉检索→证据→引用→门禁、DeepSeek 分级路由与 Token 预算/频控；用 Vibe Coding 把 AI 实验做成上线网站。方向：大模型应用开发 / AI Agent。',
    foot: ['©2026', 'SCROLL']
  },

  section2: { statement: '用证据约束把 AI 工作流做成可运行的系统。', label: '方向陈述' },

  section3: {
    notes: [
      '约 1.5 年 Coze 实践：智能体与工作流搭建、Prompt 调试、效果验证及异常记录。',
      '做过 Dify 本地化部署、Vibe Coding 网站上线、Python 整理 200+ 份用户反馈。'
    ],
    closing: ['AGENT', 'WORKFLOW', '2027'],
    label: '补充说明'
  },

  contact: {
    email: 'JiangRui_cd@qq.com',
    github: 'https://github.com/999888666jiang-dev',
    note: '实习 / 校招机会欢迎邮件联系。',
    mission: '如果你也在把 AI 实验变成可上线的产品，欢迎邮件聊聊。',
    pills: ['实习 / 校招', 'RAG / Agent', 'Python / Vue 3', '深圳 / 广州']
  },

  act: {
    kicker: 'BLOOM · OPENING',
    items: [
      '把 AI 实验做成能上线的作品。',
      'Agent 工作流 · Prompt 调试 · Dify 本地化部署',
      '软件工程 2027 届 · 深圳 · 求职中'
    ]
  },
  about: {
    summary: '广州新华学院软件工程本科（2023.09—2027.07，2027 届），方向大模型应用开发 / AI Agent：约 1.5 年 Coze 智能体与工作流实践，做过中医 AI 问诊助手（Coze + 知识库 RAG）、ThesisFlow 证据约束型 AI 论文工作台、可测试 RAG 服务复刻与 Dify 本地化。',
    mission: '用证据约束与质量门禁，把 AI 能力做成可复核、可验证、能上线的系统。',
    pills: ['大模型应用 / RAG / Agent', 'Coze 智能体 + 知识库 RAG', 'DeepSeek 分级路由', '证据约束 / 质量门禁'],
    approach: [
      '技术跟进：持续跟进大模型 API、Agent 编排与知识库检索的新变化，先做最小 Demo 验证（RAG、Agent 工作流）再引入项目。',
      '学习与解决问题：面对不确定问题先做对照实验并记录证据，再定方案；能独立完成从需求拆解、资料整理到工程落地与维护迭代的闭环。'
    ]
  },

  skills: [
    { title: '大模型应用 / RAG / Agent', detail: '检索增强生成（检索 → 证据 → 引用绑定 → 门禁）、多阶段 Agent 工作流、DeepSeek 分级路由、Prompt 设计 / 调试、Token 预算与频控；Coze 智能体 + 知识库 RAG（企业级问诊助手 · 项目合作）、Dify 本地化部署。' },
    { title: '工程能力', detail: 'Python（熟练，主力）、Linux、MySQL；FastAPI、PostgreSQL / Redis / MinIO、Docker Compose；Vue 3 / React 19 / TypeScript / Vite；pytest、Playwright、Git。' }
  ],

  experience: [
    {
      company: '广州极飞科技股份有限公司',
      role: '无人机实验员（实习）',
      period: '2026.06—2026.08',
      highlights: [
        '参与无人机、智能农用无人车、智能灌溉等多型号部件质量测试，按需设计临时测试方案。',
        '分析飞行日志，按“现象—复现条件—结论”定位异常、炸机与固件问题；负责固件更新烧录、设备维护与维修。',
        '在复杂设备测试场景中做问题记录、异常归类与验证闭环，适应多任务推进。'
      ]
    },
    {
      company: '憨睡博士（深圳）科技有限公司',
      role: '智能止鼾新品 · 产品设计（实习）',
      period: '2024.07—2024.09',
      highlights: [
        '主导智能止鼾新品的产品设计与需求调研，对应项目见「智能止鼾新品（憨睡博士实习项目）」。',
        '完成 5 款竞品功能分析，提出 3 项差异化建议并获采纳。',
        '用 Python 整理 200+ 份用户反馈并输出需求文档；参与原型验证，协助解决 2 个关键性能问题。'
      ]
    }
  ],

  campus: [
    { title: '专业班长 / 创业协会会长 / 创业团队队长', period: '在校期间', detail: '组织班级事务与创业交流活动，负责项目分工与进度管理。' },
    { title: '“她轻创”直播电商赛 · 团队核心成员', period: '2024', detail: '负责直播选品、脚本编写与直播数据分析；综合奖省级银奖。' },
    { title: '“东宝杯”创新创业大赛 · 负责人', period: '在校期间', detail: '主导校级主题活动策划，协调社团资源整合与执行落地。' }
  ],

  education: { school: '广州新华学院', major: '软件工程', degree: '本科在读', period: '2023—2027', note: '2027 届' },

  honors: [
    '第十四届“挑战杯”广东大学生创业计划竞赛 省级银奖（团队，AI 问诊 · 智能灸）',
    '广东女大学生创新创业大赛“她轻创” 综合奖省级银奖（团队）'
  ],

  certificates: [
    '软件著作权：《神经网络荧光检测系统 V1.0》第一著作权人，登记号 2025SR0482968（2025.03）',
    'CAAC 多旋翼教员',
    'CAAC 中型超视距多旋翼机长',
    'CAAC 中型超视距直升机机长'
  ],

  // 作品集：按 order 排序；M17 全量展示 11 张（静态网格 + 轮播一致）；AI Flight Lab 为本站前代；provenance 见 docs/content-provenance.md
  // 状态色：live #22c55e / experiment #f59e0b / local #9ca3af / case-study #94a3b8
  projects: [
    {
      sourceType: 'external', externalUrl: 'https://999888666jiang-dev.github.io/star-and-candle/',
      slug: 'star-and-candle', title: '星烛 Star & Candle',
      value: '中文塔罗自我对话网站：78 张牌义、hash 路由、本地记录与可选 DeepSeek 解析；原生 HTML/CSS/JS，无框架、无 CDN',
      role: '作者', stack: ['HTML', 'CSS', 'JavaScript', 'WebGL2'],
      period: '2026.11–12',
      links: { live: 'https://999888666jiang-dev.github.io/star-and-candle/', repo: 'https://github.com/999888666jiang-dev/star-and-candle' },
      cover: 'media/projects/star-and-candle/cover.webp', images: [],
      status: 'live', category: 'web', featured: true, order: 1, alt: '星烛 Star & Candle 首屏截图',
      rightsNote: '公开仓库/在线演示；牌面公版 RWS，字体 OFL，HoloCard 参考 MIT+Commons Clause；不宣称算命/预测', detailPath: null
    },
    {
      sourceType: 'external', externalUrl: 'https://yunyanfpv.cn/jiangrui-ai-flight-lab/',
      slug: 'ai-flight-lab', title: 'AI Flight Lab · 个人作品集（前代）',
      value: '个人作品集站：Vite 8 + React 19 岛屿架构；三档媒体 + CDN/Releases 兜底，SW 跳过媒体缓存；字体自托管、0 外部请求；五视口/CLS/FPS/可达性验收；本站前代版本。',
      role: '作者 / 维护者', stack: ['Vite 8', 'React 19', 'TypeScript', 'Three.js', 'GSAP'],
      period: '2026.06–2026.12',
      links: { live: 'https://yunyanfpv.cn/jiangrui-ai-flight-lab/', repo: 'https://github.com/999888666jiang-dev/jiangrui-ai-flight-lab' },
      cover: 'media/projects/ai-flight-lab/cover.webp', images: [],
      status: 'live', category: 'web', featured: true, order: 2, alt: 'AI Flight Lab 前代个人作品集首屏截图',
      rightsNote: '本站前代版本 / 公开仓库；未附 LICENSE，代码版权归作者', detailPath: null
    },
    {
      sourceType: 'case-study', externalUrl: null,
      slug: 'thesisflow', title: 'ThesisFlow · 证据约束型 AI 论文工作台',
      value: '证据约束型 AI 论文工作台：要求档案→资料检索→证据片段→章节初稿→质量门禁→DOCX 导出；DeepSeek Flash/Pro 分级路由、token 预算与频控、服务端二次校验；私有代码，仅公开概述',
      role: '独立开发', stack: ['Vue 3', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Redis', 'MinIO', 'Docker Compose'],
      period: '2026.08–至今',
      links: {}, cover: 'media/projects/thesisflow/cover.webp', images: [],
      status: 'wip', category: 'case-study', featured: false, order: 3,
      alt: 'ThesisFlow 文字封面（非项目截图）',
      rightsNote: '私有代码/截图不公开；仅公开简历级概述；不声称已上线', detailPath: null
    },
    {
      sourceType: 'external', externalUrl: 'https://tiefanwan.online/',
      slug: 'tiefanwan', title: '铁饭碗 · 全国公职岗位查询',
      value: '结构化查询公务员/事业编/军队文职/央国企/铁路/空乘等岗位与地市人才周；每条保留官方原文/报名截止/考试时间/来源；线上可用，数据覆盖持续扩充（partial，T-08 未完成）',
      role: '作者', stack: ['HTML', 'CSS', 'JavaScript', 'Python 云函数采集'],
      period: '2026.11–至今',
      links: { live: 'https://tiefanwan.online/' },
      cover: 'media/projects/tiefanwan/cover.webp', images: [],
      status: 'live', category: 'tool', featured: false, order: 4, alt: '铁饭碗 · 全国公职岗位查询 首屏截图（线上）',
      rightsNote: '数据来自官方公告；历史职位不标为当前可报；线上可用但覆盖 partial（T-08 未完成）；未核验 repo 不填', detailPath: null
    },
    {
      sourceType: 'external', externalUrl: 'https://999888666jiang-dev.github.io/daliuren/',
      slug: 'daliuren', title: '观象 · 大六壬',
      value: '可复核的大六壬排盘、古籍溯源与 AI 解读，已上线',
      role: '作者', stack: ['TypeScript', 'React', 'Vite', 'Vitest', 'Playwright'],
      period: '2026.09',
      links: { live: 'https://999888666jiang-dev.github.io/daliuren/', repo: 'https://github.com/999888666jiang-dev/daliuren' },
      cover: 'media/projects/daliuren/cover.webp', images: [],
      status: 'live', category: 'web', featured: true, order: 5, alt: '观象 · 大六壬 首屏截图',
      rightsNote: '公开仓库，未附 LICENSE；仅作作品展示', detailPath: null
    },
    {
      sourceType: 'external', externalUrl: 'https://999888666jiang-dev.github.io/qzfs-reader/',
      slug: 'qzfs-reader', title: '全职法师 · 阅读站',
      value: 'React/Vite 个人静态阅读站；展示阅读界面与前端实现，不展示小说正文',
      role: '作者', stack: ['JavaScript', 'React', 'Vite', 'GSAP'],
      period: '2026.11',
      links: { live: 'https://999888666jiang-dev.github.io/qzfs-reader/', repo: 'https://github.com/999888666jiang-dev/qzfs-reader' },
      cover: 'media/projects/qzfs-reader/cover.webp', images: [],
      status: 'live', category: 'reader', featured: false, order: 6, alt: '全职法师阅读站 UI 框架截图（不展示正文）',
      rightsNote: '仅展示阅读界面与前端实现；小说正文版权归原作者，不展示正文', detailPath: null
    },
    {
      sourceType: 'experiment', externalUrl: null,
      slug: 'tcm-rag', title: '中医问诊助手 · 自研复刻',
      value: '把 2025 年 Coze 原型重写为可测试 RAG 服务（Python / FastAPI）：中文二元组 + IDF 检索证据片段，入上下文并带引用，无证据直接拒答；unittest 覆盖检索、拒答与拼装（8 用例）',
      role: '独立开发（AI 辅助编程）', stack: ['Python', 'FastAPI', '中文二元组', 'IDF', 'unittest'],
      period: '2026.12',
      links: {}, cover: 'media/projects/tcm-rag/cover.webp', images: [],
      status: 'wip', category: 'tool', featured: false, order: 7,
      alt: '中医问诊助手 · 自研复刻 文字封面（非项目截图）',
      rightsNote: '个人自研复刻（众康联方案）；仅本地代码与验证，无公开链接；不宣称已上线', detailPath: null
    },
    {
      sourceType: 'local', externalUrl: null,
      slug: 'zkly-tcm', title: '众康联 · 中医 AI 问诊助手',
      value: '基于扣子（Coze）从 0 搭建中医 AI 问诊助手：整合用户问答、门店设备「望 / 闻 / 切」检测结果与知识库（中医资料、公司数据库、产品手册），输出健康状况分析；知识库 RAG 约束回答依据，为智能艾灸舱生成「一人一方」参考条件',
      role: '项目合作 · Coze 原型 + 知识库 RAG', stack: ['Coze', '知识库 RAG', 'Prompt', '对话流程'],
      period: '2025.04–2025.12',
      links: {}, cover: 'media/projects/zkly-tcm/cover.webp', images: [],
      status: 'archived', category: 'tool', featured: false, order: 8,
      alt: '众康联 · 中医 AI 问诊助手 文字封面（非项目截图）',
      rightsNote: '项目合作产物；无公开链接/截图；仅公开简历级概述；不展示公司内部资料', detailPath: null
    },
    {
      sourceType: 'local', externalUrl: null,
      slug: 'smart-snore', title: '智能止鼾新品',
      value: '憨睡博士实习项目：完成 5 款竞品功能分析，提出 3 项差异化建议并获采纳；用 Python 整理 200+ 份用户反馈并输出需求文档；参与原型验证，协助解决 2 个关键性能问题',
      role: '产品设计（实习项目）', stack: ['竞品分析', '用户调研', '需求文档', 'Python', '原型验证'],
      period: '2024.07–2024.09',
      links: {}, cover: 'media/projects/smart-snore/cover.webp', images: [],
      status: 'archived', category: 'product', featured: false, order: 9,
      alt: '智能止鼾新品 文字封面（非项目截图）',
      rightsNote: '实习项目；无公开链接/截图；仅公开简历级概述；产品细节不公开', detailPath: null
    },
    {
      sourceType: 'experiment', externalUrl: null,
      slug: 'yunyanfpv', title: '云烟 FPV · 飞控日志分析',
      value: 'React 19 + TypeScript + Vite + ECharts + Tailwind；实现 Betaflight/ArduPilot 黑盒日志解析与 PID/滤波分析路径；PID 分析准确性与可用性待验证',
      role: '作者', stack: ['React 19', 'TypeScript', 'Vite', 'ECharts', 'Tailwind CSS'],
      period: '2026.06',
      links: {}, cover: 'media/projects/yunyanfpv/cover.webp', images: [],
      status: 'wip', category: 'tool', featured: false, order: 10, alt: '云烟 FPV 工作台截图（实验，PID 效果待验证）',
      rightsNote: '本地实验；PID 分析效果未验证；不宣称准确或专业', detailPath: null
    },
    {
      sourceType: 'case-study', externalUrl: null,
      slug: 'guwang-yuan-2', title: '源 · 蛊王源 2 代 — 设计复盘',
      value: '总设计方案 + 分层架构 + 为什么失败 + 复盘结论；非可用产品',
      role: '设计 / 开发', stack: ['Electron', 'JavaScript', 'DSH 插件', '本地 sidecar'],
      period: '2026.11',
      links: {}, cover: 'media/projects/guwang-yuan-2/cover.webp', images: [],
      status: 'archived', category: 'case-study', featured: false, order: 11, alt: '蛊王源 2 代窗口截图（过程证据）',
      rightsNote: '失败项目复盘；截图仅作过程证据，不宣称可用产品', detailPath: null
    }
  ],

  media: {
    hero: `${BASE}media/hero.mp4`,
    reveal: `${BASE}media/reveal.mp4`,
    poster: `${BASE}media/poster.jpg`,
    posterWebp: `${BASE}media/poster.webp`,
    lanyardFront: `${BASE}media/lanyard/front.jpg`,
    lanyardBack: `${BASE}media/lanyard/back.png`
  },

  placeholders: []
};
