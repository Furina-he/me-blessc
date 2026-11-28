import type { Lang } from './i18n';
import githubStats from './github-stats.json';

export type ProjectSlug = 'cloudlink' | 'gitskins' | 'openpet';

export interface ProjectMedia {
  id: string;
  src: string;
  lightSrc?: string;
  label: Record<Lang, string>;
  alt: Record<Lang, string>;
  kind: 'screenshot' | 'svg' | 'gif';
}

export interface ProjectBoundaryRow {
  guarantee: Record<Lang, string>;
  nonClaim: Record<Lang, string>;
}

export interface ProjectArchitecturePoint {
  title: Record<Lang, string>;
  detail: Record<Lang, string>;
}

export interface FlagshipProject {
  slug: ProjectSlug;
  name: string;
  accentVar: string;
  stars: number;
  license: string;
  primaryLanguage: string;
  stack: string[];
  liveUrl: string;
  liveDomain: string;
  repoUrl: string;
  relatedArticleSlug: string;
  tagline: Record<Lang, string>;
  summary: Record<Lang, string>;
  whyBuilt: Record<Lang, string[]>;
  highlights: Record<Lang, string[]>;
  architecture: ProjectArchitecturePoint[];
  boundaries: ProjectBoundaryRow[];
  heroMedia: ProjectMedia;
  gallery: ProjectMedia[];
}

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    slug: 'cloudlink',
    name: 'CloudLink',
    accentVar: 'var(--accent-cloudlink)',
    stars: githubStats.repos.cloudlink.stars,
    license: 'MIT',
    primaryLanguage: 'Rust',
    stack: ['Rust', 'Tauri v2', 'React 19', 'TypeScript', 'SQLite', 'OpenSSH', 'WSL2'],
    liveUrl: 'https://cloudlink.blessc.com',
    liveDomain: 'cloudlink.blessc.com',
    repoUrl: 'https://github.com/Furina-he/cloudlink',
    relatedArticleSlug: 'cloudlink-guardrails',
    tagline: {
      zh: '面向 AI Coding Agent 的本地基础设施总闸与实时审批护栏',
      en: 'Local infrastructure switchboard & live command guardrail for AI coding agents'
    },
    summary: {
      zh: '一次接入 Linux SSH 服务器与 Cloudflare / Vercel / Oracle Cloud / GitHub CLI，将其编译为一份零密钥的统一 Agent Skill（cloudlink-servers），安全分发给 23 款本地 AI Agent，并通过桌面端一次性审批拦截高危变更。',
      en: 'Connect SSH servers and Cloudflare, Vercel, Oracle Cloud, and GitHub CLIs once. CloudLink compiles them into a single zero-secret Agent Skill synced across 23 local AI agents on Windows & WSL2, guarding sensitive changes with one-time desktop approvals.'
    },
    whyBuilt: {
      zh: [
        '在多款 AI Coding Agent 之间切换操作真实服务器和云账号时，开发者反复面临三类痛点：每次新会话都要重讲 SSH 别名与部署拓扑、一条幻觉命令（如 docker compose down -v 或读取 .env）就可能打坏生产环境或泄露凭据、不同 Agent 摸清的运维经验彼此孤立。',
        'CloudLink 把这些问题收束进一个安静的本地原生桌面窗口：只读探测服务器与云平台拓扑，编译零凭据上下文，通过 cloudlink-guard 执行通道实施策略分层与一次性桌面审批，并把经审核的 Agent 运维笔记重新并回所有已授权 Agent 的 Skill 中。'
      ],
      en: [
        'Using multiple AI coding agents against real VPS hosts and cloud accounts repeats the same three failures: re-explaining SSH aliases and deploy topology in every session, risking destructive or credential-leaking commands on a single hallucination, and losing operational lessons between tools.',
        'CloudLink unifies this inside a quiet local-first desktop app: it probes infrastructure read-only, compiles zero-secret Skills, routes commands through cloudlink-guard with Confirm Changes / Auto-Ops policies and live one-time desktop approvals, and merges vetted ops notes back to every authorized agent.'
      ]
    },
    highlights: {
      zh: [
        '统一纳管 OpenSSH 与 cf / vercel / oci / gh 四大云 CLI，支持动态作用域跟随与稳定项排除',
        '单份零密钥 cloudlink-servers Skill 安全分发至 Claude Code、Codex、Cursor、Antigravity 等 23 款 Agent',
        'Confirm Changes / Auto-Ops 双模式 + 5 分钟过期一次性审批票据 + 密钥与强制推送硬红线拦截',
        '跨 Agent 运维笔记收件箱内建 gitleaks 规则与 Prompt Injection 扫描，审核通过后自动重编译分发'
      ],
      en: [
        'Unifies OpenSSH plus Cloudflare, Vercel, Oracle Cloud, and GitHub CLIs with dynamic scope tracking',
        'Compiles one zero-secret cloudlink-servers Skill delivered cleanly across 23 recognized AI agents on Windows & WSL2',
        'Confirm Changes / Auto-Ops per resource with 5-minute single-use approval tickets and hard credential redlines',
        'Cross-agent ops memory inbox scanned against gitleaks secret rules and prompt-injection patterns before merging'
      ]
    },
    architecture: [
      {
        title: {
          zh: 'Tauri v2 + Rust 原生内核与独立 Guard Sidecar',
          en: 'Tauri v2 + Rust Core with Standalone Guard Sidecar'
        },
        detail: {
          zh: '桌面主程序负责只读探测、SQLite 本地存储与实时审批队列；所有 Agent 发起的运维调用均通过捆绑的 cloudlink-guard 通道（含 Claude Code PreToolUse Bash Hook）二次核验路由与策略版本后再启动进程。',
          en: 'The desktop core owns read-only probing, local SQLite state, and the live approval queue; every agent execution passes through the bundled cloudlink-guard runner (plus an automatic Claude Code PreToolUse Bash hook) that re-verifies route and policy revisions right before spawning.'
        }
      },
      {
        title: {
          zh: '可预测的跨 Agent 文件所有权交付',
          en: 'Predictable Cross-Agent Skill Delivery'
        },
        detail: {
          zh: '支持 Windows 与 WSL2 路径；写入前严格校验 .cloudlink.json 所有权、符号链接与 Windows 重解析点，共享目录只发布显式交集，并保留冲突备份与一键撤销。',
          en: 'Handles both Windows and WSL2 targets. Before writing, CloudLink checks .cloudlink.json ownership, symlinks, and Windows reparse points, publishes only explicit intersections in shared skill directories, and keeps backups with undo.'
        }
      },
      {
        title: {
          zh: '全链路零账号、零遥测与签名更新',
          en: 'Local-First, Zero Telemetry & Minisign Updates'
        },
        detail: {
          zh: '全部状态保存在本地 SQLite，不经第三方中转，通过 GitHub Releases + minisign 校验分发桌面更新。',
          en: 'All operational state remains in local SQLite with zero accounts or telemetry, paired with minisign-verified in-app updates via GitHub Releases.'
        }
      }
    ],
    boundaries: [
      {
        guarantee: {
          zh: 'Skill 零密钥：密码、私钥正文与云 API Token 绝不写入 SKILL.md 或 references/*.md',
          en: 'Zero secrets in Skill: passwords, private keys, and cloud API tokens are never written into SKILL.md or references/*.md'
        },
        nonClaim: {
          zh: '不是操作系统级安全沙箱：同一系统用户下绕过执行入口的裸命令不由 CloudLink 隔离',
          en: 'Not an OS security sandbox: direct commands executed outside the runner under the same OS user are not isolated by CloudLink'
        }
      },
      {
        guarantee: {
          zh: '窗口与托盘常驻期间持续执行实时检查、一次性审批与真实调用者日志归因',
          en: 'Active checks, one-time approvals, and honest caller attribution stay live while open or resident in the system tray'
        },
        nonClaim: {
          zh: '完全退出程序后实时拦截停止（历史过期票据绝不自动放行）',
          en: 'Fully quitting the app stops active checks (stale approval tickets never auto-approve)'
        }
      },
      {
        guarantee: {
          zh: '文件接管与笔记合并提供备份与撤销，且不伪造远端副作用回滚',
          en: 'File takeovers and merged notes support backup and undo without pretending to roll back remote side effects'
        },
        nonClaim: {
          zh: '不能替代远端最小权限账户、IAM 策略隔离或生产环境权限治理',
          en: 'Not a replacement for remote non-root accounts, IAM scoping, or production infrastructure isolation'
        }
      }
    ],
    heroMedia: {
      id: 'resources',
      src: '/media/cloudlink/resources-dark.png',
      lightSrc: '/media/cloudlink/resources-light.png',
      label: { zh: '基础设施总览', en: 'Resources' },
      alt: {
        zh: 'CloudLink 资源总览界面：统一纳管 Linux SSH 服务器与 Cloudflare / GitHub / Vercel 云平台',
        en: 'CloudLink Resources overview managing Linux SSH servers alongside Cloudflare, GitHub, and Vercel'
      },
      kind: 'screenshot'
    },
    gallery: [
      {
        id: 'resources',
        src: '/media/cloudlink/resources-dark.png',
        lightSrc: '/media/cloudlink/resources-light.png',
        label: { zh: '基础设施总览', en: 'Resources' },
        alt: {
          zh: 'CloudLink 统一纳管 Linux SSH 服务器与云平台的资源列表视图',
          en: 'CloudLink Resources view managing Linux SSH servers alongside Cloudflare, GitHub, and Vercel'
        },
        kind: 'screenshot'
      },
      {
        id: 'activity',
        src: '/media/cloudlink/activity-dark.png',
        lightSrc: '/media/cloudlink/activity-light.png',
        label: { zh: '实时审批', en: 'Live Approvals' },
        alt: {
          zh: 'CloudLink 实时命令审批与操作审计界面',
          en: 'CloudLink Activity view with pending command approvals and execution history'
        },
        kind: 'screenshot'
      },
      {
        id: 'agents',
        src: '/media/cloudlink/agents-dark.png',
        lightSrc: '/media/cloudlink/agents-light.png',
        label: { zh: 'Agent 分发', en: 'Agent Delivery' },
        alt: {
          zh: 'CloudLink 多 AI Agent 授权与护栏状态视图',
          en: 'CloudLink Agents view displaying authorized local AI coding agents and guardrail status'
        },
        kind: 'screenshot'
      },
      {
        id: 'skill',
        src: '/media/cloudlink/skill-preview-dark.png',
        lightSrc: '/media/cloudlink/skill-preview-light.png',
        label: { zh: 'Skill 编译预览', en: 'Compiled Skill' },
        alt: {
          zh: 'CloudLink 编译生成的零密钥 cloudlink-servers SKILL.md 文件树与源码预览',
          en: 'CloudLink compiled zero-secret SKILL.md preview modal with file tree'
        },
        kind: 'screenshot'
      }
    ]
  },
  {
    slug: 'gitskins',
    name: 'GitSkins',
    accentVar: 'var(--accent-gitskins)',
    stars: githubStats.repos.gitskins.stars,
    license: 'MIT',
    primaryLanguage: 'TypeScript',
    stack: ['TypeScript', 'React', 'Vite', 'Python stdlib', 'Node 18+ CLI', 'SVG', 'GitHub Actions'],
    liveUrl: 'https://gitskins.blessc.com',
    liveDomain: 'gitskins.blessc.com',
    repoUrl: 'https://github.com/Furina-he/gitskins',
    relatedArticleSlug: 'gitskins-zero-503',
    tagline: {
      zh: '11 套亮/暗确定性 SVG 主题、22 枚零 503 实时组件与 AI Agent SKILL 工坊',
      en: 'Deterministic Light & Dark SVG theme systems, 22 Zero-503 live widgets & AI Agent SKILL.md'
    },
    summary: {
      zh: '把 GitHub 主页与仓库 README 当作零运行时设计系统：11 套成对亮/暗视觉皮肤（242 枚严格 XML 静态 SVG）、4 列 846px Bento 组件引擎、GitHub Actions 零 503 定时刷新脚本、零依赖 Node CLI 与 30 秒在线预览工坊。',
      en: 'Treats GitHub Profile and Repo READMEs as deterministic zero-runtime design systems: 11 paired Light & Dark skins (242 XML-validated static SVGs), a 4-column 846px Bento engine, Zero-503 GitHub Actions live widgets, zero-dep CLI, and a 30s live studio.'
    },
    whyBuilt: {
      zh: [
        '大多数 GitHub 主页与项目 README 高度依赖第三方动态统计 API，动辄遭遇 Vercel 冷启动或限流 503 裂图，不同徽章混搭导致视觉割裂，切换暗黑模式后更是经常失效。',
        'GitSkins 反向设计了整套方案：所有视觉模块全部在构建期或仓库自身的 GitHub Actions 中用纯 Python 标准库生成静态 SVG，共享同一套 14 项语义化 Token 契约，通过原生 <picture> 适配亮/暗双模，并内置标准 SKILL.md 让 AI Coding Agent 一键按规范生成不重叠、无 <script> 的安全 SVG。'
      ],
      en: [
        'Most GitHub Profiles and READMEs depend on fragile third-party stat servers that frequently fail with 503 rate limits, clash visually across mismatched badges, and break in Dark Mode.',
        'GitSkins flips the architecture into a deterministic static pipeline: every module compiles into XML-validated Light & Dark SVGs driven by a 14-token semantic contract, refreshed inside your own repo via zero-dependency Python stdlib + GitHub Actions, and paired with a standard SKILL.md for AI coding agents.'
      ]
    },
    highlights: {
      zh: [
        '11 套风格迥异的亮/暗双模皮肤（Swiss-Bauhaus、Blueprint CAD、Synth Hardware、CRT Terminal 等），共 242 枚严格校验静态 SVG',
        '22 款主题自适应组件（W01–W12 静态 DIY Bento + L01–L10 零 503 Actions 实时组件），精准对齐 846px 四列网格',
        '零后端在线预览工坊（gitskins.blessc.com）：输入任意 GitHub 账号或 owner/repo，30 秒导出完整 ZIP 与工作流',
        '提供零依赖 Node 18+ CLI（list / init / validate）与标准 Agent SKILL.md，无缝接入 Claude Code / Codex / Cursor / Antigravity'
      ],
      en: [
        '11 cohesive Light & Dark visual skins (Swiss-Bauhaus, Blueprint CAD, Synth Hardware, CRT Terminal, and more) shipping 242 validated static SVGs',
        '22 theme-adaptive widgets (W01–W12 static Bento + L01–L10 Zero-503 Actions live widgets) snapped onto an exact 846px 4-column grid',
        'Zero-backend live studio at gitskins.blessc.com: enter any GitHub handle or owner/repo for live preview and one-click ZIP export',
        'Ships a zero-dependency Node 18+ CLI (list / init / validate) and standard Agent SKILL.md for Claude Code, Codex, Cursor, and Antigravity'
      ]
    },
    architecture: [
      {
        title: {
          zh: '14 项语义化 Token 契约与确定性构建管线',
          en: '14-Token Semantic Contract & Deterministic Build Pipeline'
        },
        detail: {
          zh: '每个主题包以自包含目录（meta.json、SPEC、PROMPT、generator.py）组织，build_all.py 一键构建全部 11 套皮肤并验证 220 枚实时组件 SVG，同步产物到前端工坊。',
          en: 'Each theme lives as a self-contained pack (meta.json, SPEC, PROMPT, generator.py). scripts/build_all.py deterministically builds all 11 skins, validates 220 live widget SVGs, and syncs outputs directly into the static web studio.'
        }
      },
      {
        title: {
          zh: '零依赖 Python 标准库实现零 503 实时刷新',
          en: 'Zero-503 Live Widgets with Python Stdlib Only'
        },
        detail: {
          zh: '单文件 generate_live_widgets.py 仅使用 Python 标准库与仓库自带 GITHUB_TOKEN，每 6 小时经 GitHub Actions 拉取真实提交节律、天际线、连续提交、RSS 与天气，仅在内容有变更时提交回仓库。',
          en: 'A single stdlib-only Python script runs on a 6-hour GitHub Actions schedule using only the built-in GITHUB_TOKEN — generating stats, coding rhythm, 3D contribution skylines, streaks, RSS feeds, and weather with zero external hosting.'
        }
      },
      {
        title: {
          zh: '严格安全与无障碍校验器',
          en: 'Strict XML, Zero-Script & Reduced-Motion Validator'
        },
        detail: {
          zh: 'CLI 内置 validate 子命令，强制校验 XML 合法性、禁止任何 <script> 注入，并确保所有 CSS 动画遵守 prefers-reduced-motion。',
          en: 'The zero-dependency CLI validates strict XML well-formedness, guarantees zero <script> tags for GitHub sanitization safety, and checks prefers-reduced-motion compliance.'
        }
      }
    ],
    boundaries: [
      {
        guarantee: {
          zh: '100% 静态 SVG 托管在用户自身仓库，无第三方服务器冷启动与 503 故障面',
          en: '100% static SVGs stored in the user repository — zero third-party cold starts or 503 rate-limit outages'
        },
        nonClaim: {
          zh: '数据按 GitHub Actions 周期刷新（默认 6 小时），不追求毫秒级实时动态图像流',
          en: 'Metrics refresh on scheduled GitHub Actions intervals (6h default) rather than per-second live request rendering'
        }
      },
      {
        guarantee: {
          zh: '所有 SVG 禁止 <script>、通过严格 XML 解析校验并在亮/暗主题保持一致语义对比度',
          en: 'Zero <script> tags, strict XML validation, and paired Light & Dark contrast parity across every theme'
        },
        nonClaim: {
          zh: '受限于 GitHub Markdown 渲染安全策略，静态 SVG 内不承载点击事件脚本或外部字体外链',
          en: 'Bound by GitHub Markdown security rules — SVGs intentionally avoid interactive JS handlers or external webfont requests'
        }
      }
    ],
    heroMedia: {
      id: 'repo-hero',
      src: '/media/gitskins/repo-hero-dark.svg',
      lightSrc: '/media/gitskins/repo-hero-light.svg',
      label: { zh: 'Repo Skin 海报', en: 'Repo Skin' },
      alt: {
        zh: 'GitSkins 自身采用的 Swiss-Bauhaus Pixel Repo Skin SVG',
        en: 'GitSkins Swiss-Bauhaus Pixel Poster Repo Skin SVG'
      },
      kind: 'svg'
    },
    gallery: [
      {
        id: 'repo-hero',
        src: '/media/gitskins/repo-hero-dark.svg',
        lightSrc: '/media/gitskins/repo-hero-light.svg',
        label: { zh: 'Repo Skin', en: 'Repo Skin' },
        alt: {
          zh: 'GitSkins 仓库封面 SVG',
          en: 'GitSkins repository hero skin SVG'
        },
        kind: 'svg'
      },
      {
        id: 'swiss',
        src: '/media/gitskins/swiss-bauhaus-dark.svg',
        lightSrc: '/media/gitskins/swiss-bauhaus-light.svg',
        label: { zh: 'Swiss-Bauhaus', en: 'Swiss-Bauhaus' },
        alt: {
          zh: 'GitSkins Swiss-Bauhaus Pixel Poster 皮肤预览',
          en: 'GitSkins Swiss-Bauhaus Pixel Poster theme SVG'
        },
        kind: 'svg'
      },
      {
        id: 'blueprint',
        src: '/media/gitskins/blueprint-cad-dark.svg',
        lightSrc: '/media/gitskins/blueprint-cad-light.svg',
        label: { zh: 'Blueprint CAD', en: 'Blueprint CAD' },
        alt: {
          zh: 'GitSkins Architectural Blueprint CAD 皮肤预览',
          en: 'GitSkins Architectural Blueprint CAD theme SVG'
        },
        kind: 'svg'
      },
      {
        id: 'synth',
        src: '/media/gitskins/synth-hardware-dark.svg',
        lightSrc: '/media/gitskins/synth-hardware-light.svg',
        label: { zh: 'Synth Hardware', en: 'Synth Hardware' },
        alt: {
          zh: 'GitSkins Tactile Industrial Synth 皮肤预览',
          en: 'GitSkins Tactile Industrial Synth theme SVG'
        },
        kind: 'svg'
      },
      {
        id: 'crt',
        src: '/media/gitskins/crt-terminal-dark.svg',
        lightSrc: '/media/gitskins/crt-terminal-light.svg',
        label: { zh: 'CRT Terminal', en: 'CRT Terminal' },
        alt: {
          zh: 'GitSkins Retro CRT Terminal TUI 皮肤预览',
          en: 'GitSkins Retro CRT Terminal TUI theme SVG'
        },
        kind: 'svg'
      },
      {
        id: 'arch',
        src: '/media/gitskins/repo-arch-dark.svg',
        lightSrc: '/media/gitskins/repo-arch-light.svg',
        label: { zh: '系统管线图', en: 'Pipeline SVG' },
        alt: {
          zh: 'GitSkins 架构管线矢量图',
          en: 'GitSkins architecture pipeline SVG'
        },
        kind: 'svg'
      }
    ]
  },
  {
    slug: 'openpet',
    name: 'OpenPet',
    accentVar: 'var(--accent-openpet)',
    stars: githubStats.repos.openpet.stars,
    license: 'MIT',
    primaryLanguage: 'TypeScript',
    stack: ['TypeScript', 'Electron', 'Vue 3', 'Three-VRM', 'Pixi', 'SQLite WAL', 'Zod', 'MCP'],
    liveUrl: 'https://openpet.myfurina.top',
    liveDomain: 'openpet.myfurina.top',
    repoUrl: 'https://github.com/Furina-he/OpenPet',
    relatedArticleSlug: 'openpet-soul-body-voice',
    tagline: {
      zh: '常驻桌面的 AI 角色伙伴：灵魂 / 肉体 / 声音分层与可扩展插件生态',
      en: 'Resident desktop AI character companion with layered Soul / Body / Voice architecture'
    },
    summary: {
      zh: '让 AI 不只停留在聊天框里，而是常驻桌面、拥有实时表情与动作的伙伴。统一支持 VRM 3D / Live2D / 2D 帧动画三种形象，具备流式行为标签解析、Obsidian 兼容长期记忆库、SQLite RAG + MCP 工具授权门，以及 QQ / Telegram IM 通道。',
      en: 'Brings AI out of the chat box into a resident desktop companion that reacts live with expressions and motion. Supports VRM 3D, Live2D, and 2D sprite atlases, incremental streaming behavior tags, an Obsidian-compatible Markdown memory wiki, SQLite RAG + MCP tool gates, and QQ/Telegram IM bridges.'
    },
    whyBuilt: {
      zh: [
        '大多数 AI 桌面助手只是套壳网页聊天窗，而传统桌宠又缺乏真正的记忆、工具与多模型能力。OpenPet 试图从底层把“角色灵魂（怎么说话）、角色肉体（怎么动）、角色声音（怎么响）”三层清晰解耦。',
        '通过 packages/protocol 里的单一 Zod 契约，更换 3D VRM / Live2D / 2D 像素形象时无需更换 characterId，全部长期记忆与会话原地保留；同时通过透明穿透窗口、增量流式标签解析和 Worker 沙箱，把高表现力交互与系统稳定性同时稳住。'
      ],
      en: [
        'Most desktop AI assistants are thin webview wrappers around a text box, while classic desktop pets lack real memory, tools, and multi-provider intelligence. OpenPet cleanly separates Soul (how a character thinks and speaks), Body (how it moves), and Voice (how it sounds).',
        'Anchored on a single Zod source of truth in packages/protocol, swapping between VRM 3D, Live2D, and 2D frame-atlas bodies preserves character identity, sessions, and long-term Markdown memory untouched, while isolated worker threads keep rendering smooth and secrets safely separated.'
      ]
    },
    highlights: {
      zh: [
        'VRM 3D（three-vrm）/ Live2D / 2D 逐帧图集三渲染后端统一接入，跨类型热换形象且保留全部记忆与人设',
        '增量流式行为解析器（<emo/>、<act/>、<wait/>）：回复文字流式输出瞬间同步驱动表情、动作、嘴型与 MCP 工具回灌',
        '可读可编辑的 Markdown 长期记忆 wiki，目录本身即标准 Obsidian 仓库，支持双链图谱、溯源对话与主动回想',
        'Electron Renderer 全沙箱 + Provider / 插件独立 worker_threads 监督重启 + QQ（OneBot v11）/ Telegram 双端桥接'
      ],
      en: [
        'Unified behavior interface across VRM 3D (three-vrm), Live2D, and 2D frame-atlas renderers — hot-swap bodies while preserving memory and persona',
        'Incremental streaming parser for <emo/>, <act/>, and <wait/> tags drives expressions and gestures live alongside MCP tool invocations',
        'Human-editable Markdown long-term memory wiki that doubles as an Obsidian vault with backlink graph, conversation provenance, and active recall',
        'Sandboxed Electron renderers, crash-supervised worker threads for providers and plugins, plus QQ (OneBot v11) and Telegram IM bridges'
      ]
    },
    architecture: [
      {
        title: {
          zh: '三层解耦契约：packages/protocol 单一真源',
          en: 'Single Source of Truth in packages/protocol'
        },
        detail: {
          zh: '本地 IPC 采用 JSON-RPC 2.0，LLM 输出采用流式行为标签协议，插件采用 @openpet/plugin-sdk；三套协议与灵魂包（.dssoul）/ 形象包（.dsbody）切分线全部以 Zod schema 统一定义，Main / Renderer / Worker 共享同一类型。',
          en: 'Local IPC uses JSON-RPC 2.0, LLM output uses inline streaming behavior tags, and plugins use @openpet/plugin-sdk. All schemas plus .dssoul / .dsbody boundaries live in packages/protocol with Zod validation shared across Main, Renderer, and Workers.'
        }
      },
      {
        title: {
          zh: '薄主进程 + 隔离 Worker 崩溃监督',
          en: 'Thin Main Process & Crash-Supervised Workers'
        },
        detail: {
          zh: 'Renderer 全部开启 sandbox 与 contextIsolation，角色窗口保持为“哑播放器”；LLM Provider 适配器、第三方插件与 MCP 子进程全部运行在独立隔离进程/线程中，异常按指数退避自动恢复且密钥永不进入 Worker。',
          en: 'Renderers run with sandbox and contextIsolation enabled, keeping the character window a pure presentation player. LLM providers, plugins, and MCP servers execute in isolated workers/subprocesses with exponential-backoff supervision and zero secret leakage into plugin workers.'
        }
      },
      {
        title: {
          zh: '双轨消息流水线与本地优先记忆图谱',
          en: 'Dual-Track Streaming Pipeline & Local-First Memory Wiki'
        },
        detail: {
          zh: 'ContextPipeline 并行检索 SQLite 知识库向量、记忆 wiki、世界设定与会话摘要；回复 token 流同步分轨进入聊天气泡与 BehaviorParser，轮末异步提炼事实记忆并持久化到本地 SQLite WAL 与 Markdown 文件。',
          en: 'ContextPipeline retrieves SQLite RAG vectors, memory wiki notes, worldbook entries, and summaries in parallel. Streaming tokens split cleanly into bubble text and real-time character cues, with post-turn memory consolidation persisted locally to SQLite WAL and Markdown.'
        }
      }
    ],
    boundaries: [
      {
        guarantee: {
          zh: '配置、对话、记忆 wiki、角色与知识库向量全部本地优先存储，记忆目录可直接用 Obsidian 打开编辑',
          en: 'Configs, chats, memory wiki, characters, and RAG vectors stay local-first — the memory folder opens directly as an Obsidian vault'
        },
        nonClaim: {
          zh: '当前桌面主平台聚焦 Windows 10/11，macOS / Linux 支持仍在后续评估路线图中',
          en: 'Desktop runtime currently focuses on Windows 10/11; macOS and Linux support remains on the roadmap'
        }
      },
      {
        guarantee: {
          zh: '桌面插件运行在每插件独立 worker 线程并附带权限确认门，MCP 工具执行前必须经授权门校验',
          en: 'Desktop plugins run in per-plugin worker sandboxes with explicit permission gates, and MCP tools pass through authorization checks'
        },
        nonClaim: {
          zh: '模型推理与部分语音引擎依赖用户自行配置的外部或本地 API（OpenAI / Anthropic / Gemini / Ollama 等）',
          en: 'LLM inference and TTS/ASR rely on user-configured local or cloud providers (OpenAI, Anthropic, Gemini, Ollama, etc.)'
        }
      }
    ],
    heroMedia: {
      id: 'desktop-stage',
      src: '/media/openpet/desktop-stage.png',
      label: { zh: '桌面伴侣实景', en: 'Desktop Stage' },
      alt: {
        zh: 'OpenPet 桌面实景：左侧 Hub 对话与控制台窗口，右侧常驻桌面的 VRM 角色芙宁娜',
        en: 'OpenPet desktop stage showing the Hub chat console alongside the resident VRM character standing directly on the desktop'
      },
      kind: 'screenshot'
    },
    gallery: [
      {
        id: 'desktop-stage',
        src: '/media/openpet/desktop-stage.png',
        label: { zh: '桌面伴侣实景', en: 'Desktop Stage' },
        alt: {
          zh: 'OpenPet 桌面实景：Hub 对话与控制台配合右侧透明常驻桌面 VRM 角色',
          en: 'OpenPet desktop stage pairing the Hub console with the transparent always-on-top VRM desktop companion'
        },
        kind: 'screenshot'
      },
      {
        id: 'demo',
        src: '/media/openpet/demo.gif',
        label: { zh: '播放流式录屏', en: 'Play Streaming Demo' },
        alt: {
          zh: 'OpenPet 真实录屏：角色随流式输出实时变换表情并调用 MCP 天气工具',
          en: 'OpenPet live recording showing real-time streaming expression changes and MCP tool invocation'
        },
        kind: 'gif'
      },
      {
        id: 'hub',
        src: '/media/openpet/hub-overview.png',
        label: { zh: 'Hub 统计总览', en: 'Hub Telemetry' },
        alt: {
          zh: 'OpenPet Hub 总览页：左侧 VRM 角色实时渲染，右侧消息与连接仪表盘',
          en: 'OpenPet Hub overview with real-time VRM character and usage metrics'
        },
        kind: 'screenshot'
      }
    ]
  }
];

export function getProjectBySlug(slug: string): FlagshipProject | undefined {
  return FLAGSHIP_PROJECTS.find((p) => p.slug === slug);
}
