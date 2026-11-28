export type Lang = 'zh' | 'en';

export const LANGUAGES: Lang[] = ['zh', 'en'];

export function isValidLang(value: string | undefined): value is Lang {
  return value === 'zh' || value === 'en';
}

export function switchLangPath(currentPathname: string, targetLang: Lang): string {
  const cleaned = currentPathname.replace(/^\/(zh|en)(?=\/|$)/, '');
  const normalized = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
  return `/${targetLang}${normalized === '/' ? '/' : normalized}`;
}

export const uiCopy = {
  zh: {
    siteTitle: 'Furina-he / NeverGiveUp — 开源作品集与工程笔记',
    siteDescription:
      'Furina-he (NeverGiveUp) 的个人开发者门户与双语工程博客：CloudLink、GitSkins、OpenPet 三款 MIT 开源产品与架构实践。',
    nav: {
      projects: '作品',
      writing: '工程笔记',
      about: '关于',
      github: 'GitHub',
      skipToContent: '跳至正文',
      languageLabel: '切换语言',
      themeToggle: '切换深色 / 浅色主题'
    },
    hero: {
      headline: '把 AI Agent 做成可控、可靠、有生命力的产品。',
      lead: 'Furina-he (NeverGiveUp) · 独立开发者与系统工程实践者。三款已上线的 MIT 开源作品，横跨 Rust 桌面护栏、确定性 SVG 视觉引擎与多进程 AI 伙伴。',
      primaryCta: '探索三款旗舰作品',
      secondaryCta: '访问 GitHub',
      stageHint: '实时切换三款已上线作品'
    },
    stage: {
      openLive: '访问线上站点',
      caseStudy: '阅读深度拆解',
      githubRepo: '查看源码',
      starsLabel: 'Stars',
      licenseLabel: '开源协议',
      releaseLabel: '最新版本',
      stackLabel: '核心技术栈'
    },
    chapters: {
      heading: '三款已上线旗舰作品',
      sub: '每一款都拥有独立线上站点、可验证的开源仓库与清晰的工程边界。',
      openLive: '线上体验',
      readCaseStudy: '深度案例',
      viewSource: 'GitHub 源码',
      previewTabsLabel: '切换界面截图',
      skinTabsLabel: '实时切换 GitSkins 暗色主题',
      openpetStatic: 'Hub 总览截图',
      openpetDemo: '播放流式交互录屏',
      highlightsLabel: '关键工程实现'
    },
    capabilities: {
      heading: '工程纵深与实证',
      sub: '不画虚构的技能进度条，只列已在公开仓库交付的能力维度。',
      provenBy: '实证项目',
      items: [
        {
          title: '系统边界与桌面安全护栏',
          description:
            '用 Rust 与 Tauri v2 构建本地优先原生桌面端，设计一次性审批票据、命令路由校验、防密钥泄露编译与多 Agent 文件所有权检查。',
          stack: ['Rust', 'Tauri v2', 'OpenSSH', 'SQLite', 'minisign', 'WSL2'],
          proofSlug: 'cloudlink',
          proofName: 'CloudLink'
        },
        {
          title: '确定性设计系统与零后端工坊',
          description:
            '建立语义化多主题 Token 契约，以零依赖 Python 标准库 + GitHub Actions 输出 242 枚严格 XML 校验的亮/暗双模 SVG 与零 503 实时组件。',
          stack: ['TypeScript', 'React 19', 'Vite', 'Python stdlib', 'SVG', 'Node CLI'],
          proofSlug: 'gitskins',
          proofName: 'GitSkins'
        },
        {
          title: '多进程 AI 运行时与具身交互',
          description:
            '在 Electron 沙箱与 worker_threads 隔离模型下，实现流式行为标签增量解析、VRM/Live2D/帧动画三渲染后端、MCP 授权门与 Obsidian 兼容记忆库。',
          stack: ['Electron', 'Vue 3', 'Three-VRM', 'Pixi', 'Zod', 'SQLite WAL'],
          proofSlug: 'openpet',
          proofName: 'OpenPet'
        }
      ]
    },
    writing: {
      heading: '工程笔记',
      sub: '围绕三款真实项目的架构决策、边界权衡与底层拆解。',
      viewAll: '查看全部笔记',
      readArticle: '阅读全文',
      minRead: '分钟阅读',
      backToList: '返回工程笔记',
      relatedProject: '对应开源项目',
      publishedOn: '发布于',
      onThisPage: '目录'
    },
    projectPage: {
      backHome: '返回首页',
      liveSite: '打开线上站点',
      github: '查看 GitHub 仓库',
      release: '最新版本',
      whyBuilt: '为什么做这个项目',
      architecture: '核心架构与工程取舍',
      boundariesTitle: '诚实的工程边界',
      guaranteesCol: '明确保证',
      nonClaimsCol: '主动声明的不越界范围',
      galleryTitle: '真实界面与产物预览',
      relatedWriting: '相关深度工程笔记',
      nextProject: '继续浏览下一件作品'
    },
    aboutPage: {
      title: '关于 Furina-he / NeverGiveUp',
      lead: '独立开发者，专注把 AI Agent 工具链与桌面软件做到边界清晰、细节扎实、开箱可用。',
      philosophyHeading: '我的工程信条',
      philosophy: [
        {
          title: '实证先于口号',
          body: '所有架构想法最终都要落到可运行的桌面安装包、可打开的线上工坊与可复现的 MIT 仓库里，而不是停留在概念图或 PPT。'
        },
        {
          title: '说清边界才能建立信任',
          body: '在 CloudLink 中明确区分本地护栏与 OS 沙箱，在 OpenPet 中严格约束主进程与 Worker 隔离——诚实说明软件能做什么、不承诺什么，比堆叠宣传词更重要。'
        },
        {
          title: '确定性与克制的审美',
          body: '无论是 242 枚零 503 的静态 SVG，还是面向 23 款本地 Agent 的零密钥 Skill 编译，我偏爱结构简洁、长期可维护且对使用者体贴的系统。'
        }
      ],
      portalsHeading: '在线产品矩阵',
      portalsNote:
        '目前公开联络与源码交流均通过 GitHub 进行；如需了解每个项目的完整代码、Issue 讨论与发布记录，请直接访问以下入口。',
      openGithub: '前往 GitHub 主页'
    },
    footer: {
      statement: 'Furina-he (NeverGiveUp) · 基于 Astro 静态构建，面向 me.blessc.com。',
      allMit: '三款旗舰作品均以 MIT 协议开源。',
      portals: '线上作品',
      navigation: '站点导航'
    },
    notFound: {
      title: '页面不存在',
      body: '你访问的路径没有对应内容，可以从中文或英文首页重新开始浏览。',
      goZh: '前往中文首页',
      goEn: 'Go to English Home'
    }
  },
  en: {
    siteTitle: 'Furina-he / NeverGiveUp — Open-Source Portfolio & Engineering Notes',
    siteDescription:
      'Personal engineering portal and bilingual writing of Furina-he (NeverGiveUp): CloudLink, GitSkins, and OpenPet — MIT-licensed AI agent & developer products.',
    nav: {
      projects: 'Projects',
      writing: 'Writing',
      about: 'About',
      github: 'GitHub',
      skipToContent: 'Skip to content',
      languageLabel: 'Switch language',
      themeToggle: 'Toggle dark and light theme'
    },
    hero: {
      headline: 'Crafting AI agents into controllable, durable, living software.',
      lead: 'Furina-he (NeverGiveUp) — indie developer & systems engineer shipping MIT-licensed tools across Rust desktop guardrails, deterministic SVG systems, and desktop AI companions.',
      primaryCta: 'Explore Flagship Work',
      secondaryCta: 'Visit GitHub',
      stageHint: '3 shipped open-source products'
    },
    stage: {
      openLive: 'Open Live Site',
      caseStudy: 'Read Case Study',
      githubRepo: 'Source Code',
      starsLabel: 'Stars',
      licenseLabel: 'License',
      releaseLabel: 'Latest Release',
      stackLabel: 'Core Stack'
    },
    chapters: {
      heading: 'Three Shipped Flagships',
      sub: 'Each product runs live on its own domain, backed by public MIT source code and explicit engineering boundaries.',
      openLive: 'Live Site',
      readCaseStudy: 'Case Study',
      viewSource: 'GitHub',
      previewTabsLabel: 'Switch product screenshot',
      skinTabsLabel: 'Preview live GitSkins dark themes',
      openpetStatic: 'Hub Overview',
      openpetDemo: 'Play Streaming Demo',
      highlightsLabel: 'Engineering Highlights'
    },
    capabilities: {
      heading: 'Engineering Depth, Backed by Code',
      sub: 'No synthetic skill bars — only capabilities proven directly in shipped public repositories.',
      provenBy: 'Proven in',
      items: [
        {
          title: 'Systems & Desktop Security Guardrails',
          description:
            'Local-first Rust and Tauri v2 native desktop engineering featuring one-time approval tickets, command route verification, zero-secret Skill compilation, and safe cross-agent delivery.',
          stack: ['Rust', 'Tauri v2', 'OpenSSH', 'SQLite', 'minisign', 'WSL2'],
          proofSlug: 'cloudlink',
          proofName: 'CloudLink'
        },
        {
          title: 'Deterministic Design Systems & Zero-Backend Studios',
          description:
            'Semantic Light & Dark token contracts generating 242 strictly XML-validated SVGs via zero-dependency Python stdlib, GitHub Actions, a Node CLI, and a React live studio.',
          stack: ['TypeScript', 'React 19', 'Vite', 'Python stdlib', 'SVG', 'Node CLI'],
          proofSlug: 'gitskins',
          proofName: 'GitSkins'
        },
        {
          title: 'Multi-Process AI Runtimes & Embodied Interfaces',
          description:
            'Sandboxed Electron architecture with isolated worker threads, incremental streaming behavior parsing, VRM/Live2D/sprite rendering, MCP tool gates, and an Obsidian-compatible memory wiki.',
          stack: ['Electron', 'Vue 3', 'Three-VRM', 'Pixi', 'Zod', 'SQLite WAL'],
          proofSlug: 'openpet',
          proofName: 'OpenPet'
        }
      ]
    },
    writing: {
      heading: 'Engineering Notes',
      sub: 'Architecture trade-offs, security boundaries, and implementation deep dives behind the three flagship projects.',
      viewAll: 'All Notes',
      readArticle: 'Read note',
      minRead: 'min read',
      backToList: 'Back to Writing',
      relatedProject: 'Related Open-Source Project',
      publishedOn: 'Published',
      onThisPage: 'On this page'
    },
    projectPage: {
      backHome: 'Back Home',
      liveSite: 'Open Live Site',
      github: 'View on GitHub',
      release: 'Release',
      whyBuilt: 'Why This Exists',
      architecture: 'Architecture & Key Trade-Offs',
      boundariesTitle: 'Honest Engineering Boundaries',
      guaranteesCol: 'Guaranteed by Design',
      nonClaimsCol: 'Explicitly Out of Scope',
      galleryTitle: 'Shipped Interface & Artifact Gallery',
      relatedWriting: 'Deep-Dive Engineering Note',
      nextProject: 'Continue to Next Project'
    },
    aboutPage: {
      title: 'About Furina-he / NeverGiveUp',
      lead: 'Independent developer focused on turning AI agent tooling and desktop software into clear, reliable, high-craft products.',
      philosophyHeading: 'Engineering Principles',
      philosophy: [
        {
          title: 'Shipped proof over claims',
          body: 'Every architectural thesis belongs inside a runnable desktop installer, a live web studio, and a public MIT repository — never stranded in slide decks.'
        },
        {
          title: 'Trust starts with honest boundaries',
          body: 'CloudLink explicitly separates local guardrails from an OS sandbox; OpenPet strictly isolates workers and keys from renderers. Stating what a system does not claim earns lasting trust.'
        },
        {
          title: 'Deterministic craft that ages well',
          body: 'From 242 zero-503 static SVGs to zero-secret Skill delivery across 23 local AI agents, I favor small, legible architectures that remain reliable long after launch.'
        }
      ],
      portalsHeading: 'Live Product Matrix',
      portalsNote:
        'Public discussion, issues, and releases live on GitHub. Explore the source repositories and live product sites directly below.',
      openGithub: 'Open GitHub Profile'
    },
    footer: {
      statement: 'Furina-he (NeverGiveUp) · Statically built with Astro for me.blessc.com.',
      allMit: 'All three flagship projects are open-sourced under the MIT License.',
      portals: 'Live Products',
      navigation: 'Navigation'
    },
    notFound: {
      title: 'Page Not Found',
      body: 'The requested path does not exist on me.blessc.com. Start from the Chinese or English home page.',
      goZh: '前往中文首页',
      goEn: 'Go to English Home'
    }
  }
} as const;
