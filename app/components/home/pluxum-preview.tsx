import { useId, useState } from 'react';
import type { Locale } from '@/lib/i18n';

type FeedTab = 'latest' | 'top' | 'following';

interface PreviewThread {
  id: string;
  title: string;
  category: string;
  author: string;
  authorInitial: string;
  replies: number;
  time: string;
  pinned?: boolean;
  solved?: boolean;
  following?: boolean;
  openingBody: string;
  codeBlock?: {
    lang: string;
    content: string;
  };
  quote?: string;
  reply: {
    author: string;
    authorInitial: string;
    time: string;
    bodyBefore: string;
    inlineCode?: string;
    bodyAfter: string;
  };
}

function PluxumLogoMark({ className }: { className?: string }) {
  const id = `pluxum-mark-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const bars = [
    { x: 123.5, y: 151, width: 265, from: '#ECEFF4', to: '#8FBCBB', opacity: 1 },
    { x: 181, y: 233.5, width: 170, from: '#8FBCBB', to: '#81A1C1', opacity: 0.9 },
    { x: 181, y: 316, width: 110, from: '#81A1C1', to: '#5E81AC', opacity: 0.85 },
  ] as const;

  return (
    <svg viewBox="0 0 512 512" fill="none" aria-hidden="true" className={className}>
      <rect width="512" height="512" rx="256" className="fill-fd-foreground dark:fill-fd-secondary" />
      {bars.map((bar, i) => (
        <rect
          key={bar.y}
          x={bar.x}
          y={bar.y}
          width={bar.width}
          height="45"
          rx="22.5"
          fill={`url(#${id}-${i})`}
          fillOpacity={bar.opacity}
        />
      ))}
      <defs>
        {bars.map((bar, i) => (
          <linearGradient
            key={bar.y}
            id={`${id}-${i}`}
            x1={bar.x}
            x2={bar.x + bar.width}
            y1="0"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor={bar.from} />
            <stop offset="1" stopColor={bar.to} />
          </linearGradient>
        ))}
      </defs>
    </svg>
  );
}

function getThreads(isZh: boolean): PreviewThread[] {
  if (isZh) {
    return [
      {
        id: 'install-review',
        title: '在线安装模块与静态安全审查流程',
        category: '公告发布',
        author: 'admin',
        authorInitial: 'A',
        replies: 18,
        time: '2 小时前',
        pinned: true,
        following: true,
        openingBody:
          '现在可以直接在管理后台的模块目录浏览并安装社区模块，无需重新构建镜像。确认安装前不会执行任何模块代码，系统会完整展示能力声明、SQL 迁移与 Sigstore 来源证明。',
        codeBlock: {
          lang: 'sql · 0000_baseline.sql',
          content: `CREATE SCHEMA IF NOT EXISTS mod_guestbook;\nCREATE TABLE mod_guestbook.entries (\n  id uuid PRIMARY KEY,\n  author_id uuid NOT NULL,\n  body text NOT NULL\n);`,
        },
        reply: {
          author: 'sora',
          authorInitial: 'S',
          time: '42 分钟前',
          bodyBefore: '刚在测试站装了留言板模块，静态审阅面板把 ',
          inlineCode: 'home.sidebar',
          bodyAfter: ' 插槽和迁移脚本列得很清楚，启用即生效。',
        },
      },
      {
        id: 'guestbook-release',
        title: '留言板模块 v0.1.1：插槽、独立页面与表隔离',
        category: '模块生态',
        author: 'sora',
        authorInitial: 'S',
        replies: 11,
        time: '5 小时前',
        solved: true,
        following: true,
        openingBody:
          '留言板参考模块已同步至模块目录。它完整演示了首页侧栏插槽、独立页面路由、隔离的 PostgreSQL Schema，以及通过 Zod 自动生成的后台配置表单。',
        quote:
          '所有内置模块与第三方模块共享同一套 TypeScript SDK、生命周期与存储隔离约定，无需特殊补丁。',
        reply: {
          author: 'lin',
          authorInitial: 'L',
          time: '3 小时前',
          bodyBefore: '卸载后默认保留 Schema 数据这点很稳妥，升级 ',
          inlineCode: 'v0.1.1',
          bodyAfter: ' 时来源证明也自动通过校验。',
        },
      },
      {
        id: 'pg-upgrade',
        title: '单进程 Docker Compose 升级指南（PG 19 + Caddy）',
        category: '自托管运维',
        author: 'kai',
        authorInitial: 'K',
        replies: 9,
        time: '1 天前',
        following: false,
        openingBody:
          'Pluxum 将 SSR、API 与模块运行时合并在单一 Node.js 进程中，配合 PostgreSQL 19、Valkey 和内置 Caddy profile，几条命令即可完成零配置 HTTPS 部署。',
        codeBlock: {
          lang: 'shell',
          content: `docker compose --profile caddy pull\ndocker compose --profile caddy up -d`,
        },
        reply: {
          author: 'admin',
          authorInitial: 'A',
          time: '18 小时前',
          bodyBefore: '补充一下：升级前记得保留 ',
          inlineCode: '.env',
          bodyAfter: ' 中的密钥配置，现有模块的加密凭据会自动无缝解密。',
        },
      },
    ];
  }

  return [
    {
      id: 'install-review',
      title: 'Online module installs with static security review',
      category: 'Announcements',
      author: 'admin',
      authorInitial: 'A',
      replies: 18,
      time: '2h ago',
      pinned: true,
      following: true,
      openingBody:
        'Browse the Module Catalog and install extensions directly from Admin without rebuilding your container. Zero module code runs before approval — inspect declared capabilities, SQL migrations, and Sigstore provenance up front.',
      codeBlock: {
        lang: 'sql · 0000_baseline.sql',
        content: `CREATE SCHEMA IF NOT EXISTS mod_guestbook;\nCREATE TABLE mod_guestbook.entries (\n  id uuid PRIMARY KEY,\n  author_id uuid NOT NULL,\n  body text NOT NULL\n);`,
      },
      reply: {
        author: 'sora',
        authorInitial: 'S',
        time: '42m ago',
        bodyBefore: 'Tested on staging — the review panel listed the ',
        inlineCode: 'home.sidebar',
        bodyAfter: ' slot and SQL diff cleanly, and it went live right after approval.',
      },
    },
    {
      id: 'guestbook-release',
      title: 'Guestbook module v0.1.1: slots, pages & isolated schema',
      category: 'Modules',
      author: 'sora',
      authorInitial: 'S',
      replies: 11,
      time: '5h ago',
      solved: true,
      following: true,
      openingBody:
        'The reference Guestbook module is live in the Module Catalog. It demonstrates a sidebar slot, a dedicated page route, an isolated PostgreSQL schema, and Zod-generated admin settings.',
      quote:
        'Built-in and external modules share the exact same TypeScript SDK, lifecycle hooks, and schema isolation.',
      reply: {
        author: 'lin',
        authorInitial: 'L',
        time: '3h ago',
        bodyBefore: 'Nice touch keeping table data intact on uninstall — upgrading to ',
        inlineCode: 'v0.1.1',
        bodyAfter: ' verified Sigstore provenance automatically.',
      },
    },
    {
      id: 'pg-upgrade',
      title: 'Single-process Docker Compose guide (PG 19 + Caddy)',
      category: 'Self-hosting',
      author: 'kai',
      authorInitial: 'K',
      replies: 9,
      time: '1d ago',
      following: false,
      openingBody:
        'Pluxum runs SSR, API, and the module runtime inside one Node.js process alongside PostgreSQL 19, Valkey, and an optional Caddy profile for automatic HTTPS.',
      codeBlock: {
        lang: 'shell',
        content: `docker compose --profile caddy pull\ndocker compose --profile caddy up -d`,
      },
      reply: {
        author: 'admin',
        authorInitial: 'A',
        time: '18h ago',
        bodyBefore: 'Keep your existing ',
        inlineCode: '.env',
        bodyAfter: ' key material in place so encrypted module secrets decrypt seamlessly.',
      },
    },
  ];
}

export function PluxumPreview({ locale }: { locale: Locale }) {
  const isZh = locale === 'zh';
  const threads = getThreads(isZh);
  const [feedTab, setFeedTab] = useState<FeedTab>('latest');
  const [activeId, setActiveId] = useState<string>(threads[0].id);

  const visibleThreads = (() => {
    if (feedTab === 'top') {
      return [...threads].sort((a, b) => b.replies - a.replies);
    }
    if (feedTab === 'following') {
      return threads.filter((t) => t.following);
    }
    return threads;
  })();

  const activeThread =
    visibleThreads.find((t) => t.id === activeId) ?? visibleThreads[0] ?? threads[0];

  const categories = isZh
    ? [
        { name: '公告发布', count: 14 },
        { name: '模块生态', count: 38 },
        { name: '自托管运维', count: 26 },
        { name: '建议反馈', count: 19 },
      ]
    : [
        { name: 'Announcements', count: 14 },
        { name: 'Modules', count: 38 },
        { name: 'Self-hosting', count: 26 },
        { name: 'Feedback', count: 19 },
      ];

  const tabs: Array<{ id: FeedTab; label: string }> = isZh
    ? [
        { id: 'latest', label: '最新' },
        { id: 'top', label: '热门' },
        { id: 'following', label: '关注' },
      ]
    : [
        { id: 'latest', label: 'Latest' },
        { id: 'top', label: 'Top' },
        { id: 'following', label: 'Following' },
      ];

  return (
    <div
      aria-label={isZh ? 'Pluxum 桌面界面预览' : 'Pluxum desktop interface preview'}
      className="rounded-[2px] border border-fd-border bg-fd-background overflow-hidden text-left select-none"
    >
      <div className="flex flex-col md:flex-row min-h-[500px] lg:min-h-[540px]">
        {/* Left Sunken ForumRail */}
        <aside className="hidden lg:flex w-[216px] shrink-0 flex-col bg-fd-muted border-r border-fd-border/70">
          {/* Rail Brand Header */}
          <div className="flex h-12 shrink-0 items-center justify-between px-3">
            <div className="flex items-center gap-2 px-1">
              <PluxumLogoMark className="size-6 shrink-0" />
              <span className="text-sm font-bold tracking-tight text-fd-foreground">Pluxum</span>
            </div>
            <span
              aria-hidden="true"
              className="inline-flex size-6 items-center justify-center rounded-[2px] text-fd-muted-foreground"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <rect width="18" height="18" x="3" y="3" rx="1" />
                <path d="M9 3v18" />
                <path d="m16 15-3-3 3-3" />
              </svg>
            </span>
          </div>

          {/* Search & New Thread Controls */}
          <div className="space-y-1.5 px-3 pb-3">
            <div className="flex h-8 w-full items-center gap-2 rounded-[2px] border border-fd-border bg-fd-background px-2 text-xs text-fd-muted-foreground">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <span className="min-w-0 flex-1 truncate">
                {isZh ? '搜索或输入命令' : 'Search or command'}
              </span>
              <kbd className="inline-flex h-4 items-center rounded-[2px] border border-fd-border px-1 font-mono text-[10px]">
                ⌘K
              </kbd>
            </div>
            <div className="flex h-8 w-full items-center gap-2 rounded-[2px] border border-fd-primary/40 bg-fd-primary/10 px-2 text-xs font-semibold text-fd-foreground">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-fd-primary">
                <path d="M12 20h9" />
                <path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z" />
              </svg>
              <span className="min-w-0 flex-1 truncate">
                {isZh ? '发布新主题' : 'New thread'}
              </span>
              <kbd className="inline-flex h-4 items-center rounded-[2px] border border-fd-border/80 px-1 font-mono text-[10px] font-normal text-fd-muted-foreground">
                C
              </kbd>
            </div>
          </div>

          {/* Primary Nav */}
          <div className="flex-1 px-3 pb-3 space-y-3 overflow-hidden">
            <ul className="space-y-0.5 text-xs">
              <li className="relative flex h-8 items-center gap-2 rounded-[2px] bg-fd-primary/15 px-2.5 font-semibold text-fd-foreground">
                <span className="absolute inset-y-1.5 left-0 w-0.5 rounded-r-[1px] bg-fd-primary" />
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-fd-primary">
                  <rect width="7" height="7" x="3" y="3" rx="1" />
                  <rect width="7" height="7" x="14" y="3" rx="1" />
                  <rect width="7" height="7" x="14" y="14" rx="1" />
                  <rect width="7" height="7" x="3" y="14" rx="1" />
                </svg>
                <span>{isZh ? '概览' : 'Overview'}</span>
              </li>
              <li className="flex h-8 items-center gap-2 rounded-[2px] px-2.5 text-fd-muted-foreground">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                  <path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4" />
                  <path d="M2 6h4" />
                  <path d="M2 10h4" />
                  <path d="M2 14h4" />
                  <path d="M2 18h4" />
                  <path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
                </svg>
                <span>{isZh ? '动态' : 'Notes'}</span>
              </li>
              <li className="flex h-8 items-center gap-2 rounded-[2px] px-2.5 text-fd-muted-foreground">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                  <rect width="7" height="7" x="14" y="3" rx="1" />
                  <path d="M10 21V8a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H3" />
                </svg>
                <span>{isZh ? '模块目录' : 'Module Catalog'}</span>
              </li>
            </ul>

            <div className="border-t border-fd-border/60 pt-3">
              <div className="mb-1.5 flex items-center justify-between px-2.5 text-[11px] font-bold tracking-[0.08em] uppercase text-fd-muted-foreground">
                <span>
                  {isZh ? '版块' : 'Categories'}
                  <span className="ml-1.5 font-normal tabular-nums opacity-75">4</span>
                </span>
              </div>
              <ul className="space-y-0.5 text-xs">
                {categories.map((cat) => (
                  <li
                    key={cat.name}
                    className="flex h-7 items-center gap-2 rounded-[2px] px-2.5 text-fd-muted-foreground"
                  >
                    <span className="font-mono text-[11px] opacity-70">#</span>
                    <span className="min-w-0 flex-1 truncate">{cat.name}</span>
                    <span className="text-[11px] tabular-nums opacity-70">{cat.count}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Compact User & Settings Bar */}
          <div className="flex items-center justify-between gap-2 border-t border-fd-border/60 px-3 py-2.5">
            <div className="flex min-w-0 items-center gap-2">
              <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-[2px] border border-fd-border bg-fd-secondary text-[11px] font-bold text-fd-foreground">
                L
              </span>
              <div className="min-w-0 leading-tight">
                <div className="truncate text-xs font-semibold text-fd-foreground">lin</div>
                <div className="truncate font-mono text-[10px] text-fd-muted-foreground">@lin</div>
              </div>
            </div>
            <span
              aria-hidden="true"
              className="inline-flex size-6 items-center justify-center rounded-[2px] text-fd-muted-foreground"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </span>
          </div>
        </aside>

        {/* Middle Thread List Pane */}
        <section className="flex w-full md:w-[310px] xl:w-[356px] shrink-0 flex-col border-b md:border-b-0 md:border-r border-fd-border/70 bg-fd-background">
          {/* PaneBar */}
          <div className="flex h-12 shrink-0 items-center justify-between border-b border-fd-border/60 px-4">
            <span className="text-sm font-bold text-fd-foreground">
              {isZh ? '概览' : 'Overview'}
            </span>
            <span className="font-mono text-[11px] text-fd-muted-foreground">
              discuss.pluxum.dev
            </span>
          </div>

          {/* SegmentNav */}
          <div
            role="tablist"
            aria-label={isZh ? '信息流筛选' : 'Feed tabs'}
            className="flex h-9 shrink-0 items-center gap-5 border-b border-fd-border/60 px-4"
          >
            {tabs.map((tab) => {
              const active = feedTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFeedTab(tab.id)}
                  className={`relative flex h-full items-center text-xs transition-colors cursor-pointer ${
                    active
                      ? 'font-bold text-fd-foreground'
                      : 'text-fd-muted-foreground hover:text-fd-foreground'
                  }`}
                >
                  {tab.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-px h-0.5 bg-fd-primary" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Flat Full-Width Thread Rows */}
          <ul className="flex-1 divide-y divide-fd-border/60 bg-fd-card">
            {visibleThreads.map((item) => {
              const isSelected = item.id === activeThread.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    aria-current={isSelected ? 'true' : undefined}
                    className={`w-full text-left border-l-2 px-4 py-3.5 transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-l-fd-primary bg-fd-primary/10'
                        : 'border-l-transparent hover:bg-fd-accent/50'
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-1.5">
                      {item.pinned && (
                        <span className="inline-flex h-[18px] items-center rounded-[2px] bg-fd-primary/15 px-1.5 text-[11px] font-medium text-fd-primary">
                          {isZh ? '置顶' : 'Pinned'}
                        </span>
                      )}
                      {item.solved && (
                        <span className="inline-flex h-[18px] items-center rounded-[2px] bg-emerald-500/15 px-1.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                          {isZh ? '已解决' : 'Solved'}
                        </span>
                      )}
                      <span className="text-[13px] font-bold leading-snug text-fd-foreground">
                        {item.title}
                      </span>
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2 text-[11px] text-fd-muted-foreground">
                      <div className="flex min-w-0 items-center gap-2.5 truncate">
                        <span className="font-semibold text-fd-foreground/90">{item.author}</span>
                        <span className="truncate">{item.category}</span>
                        <span className="shrink-0 opacity-80">{item.time}</span>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 tabular-nums">
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                        </svg>
                        {item.replies}
                      </span>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Right Thread Reading Pane */}
        <article className="flex min-w-0 flex-1 flex-col bg-fd-background">
          {/* PaneBar */}
          <div className="flex h-12 shrink-0 items-center justify-between border-b border-fd-border/60 px-5">
            <div className="flex min-w-0 items-center gap-1.5 text-xs text-fd-muted-foreground">
              <span>{isZh ? '版块' : 'Categories'}</span>
              <span aria-hidden="true">›</span>
              <span className="truncate font-medium text-fd-foreground">
                {activeThread.category}
              </span>
            </div>
            <div className="flex shrink-0 items-center gap-2 text-xs text-fd-muted-foreground">
              <span className="inline-flex h-7 items-center gap-1.5 rounded-[2px] border border-fd-border bg-fd-card px-2.5 text-fd-foreground">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 17 4 12 9 7" />
                  <path d="M20 18v-2a4 4 0 0 0-4-4H4" />
                </svg>
                {isZh ? '回复' : 'Reply'}
              </span>
            </div>
          </div>

          {/* Thread Header & Post Floors */}
          <div className="flex-1 px-5 py-4 space-y-4">
            <header className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold leading-snug text-fd-foreground">
                {activeThread.title}
              </h2>
              <div className="flex flex-wrap items-center gap-2.5 text-xs text-fd-muted-foreground">
                {activeThread.pinned && (
                  <span className="inline-flex h-5 items-center rounded-[2px] bg-fd-primary/15 px-1.5 text-[11px] font-medium text-fd-primary">
                    {isZh ? '置顶' : 'Pinned'}
                  </span>
                )}
                {activeThread.solved && (
                  <span className="inline-flex h-5 items-center rounded-[2px] bg-emerald-500/15 px-1.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                    {isZh ? '已解决' : 'Solved'}
                  </span>
                )}
                <span className="tabular-nums">
                  {isZh ? `${activeThread.replies} 回复` : `${activeThread.replies} replies`}
                </span>
              </div>
            </header>

            <ol className="divide-y divide-fd-border/60 border-t border-fd-border/60">
              {/* Floor #1 */}
              <li className="flex gap-3.5 py-4">
                <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-[2px] border border-fd-border bg-fd-secondary text-xs font-bold text-fd-foreground">
                  {activeThread.authorInitial}
                </span>
                <div className="min-w-0 flex-1 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-fd-foreground">{activeThread.author}</span>
                      <span className="inline-flex h-[18px] items-center rounded-[2px] bg-fd-secondary px-1.5 text-[10px] font-medium text-fd-muted-foreground">
                        {isZh ? '楼主' : 'OP'}
                      </span>
                      <span className="text-fd-muted-foreground">{activeThread.time}</span>
                    </div>
                    <span className="font-mono text-[11px] tabular-nums text-fd-muted-foreground">
                      #1
                    </span>
                  </div>
                  <p className="text-[13px] leading-relaxed text-fd-foreground/90">
                    {activeThread.openingBody}
                  </p>
                  {activeThread.codeBlock && (
                    <div className="rounded-[2px] border border-fd-border bg-fd-card overflow-hidden">
                      <div className="border-b border-fd-border/60 bg-fd-muted px-3 py-1 font-mono text-[10px] text-fd-muted-foreground">
                        {activeThread.codeBlock.lang}
                      </div>
                      <pre className="overflow-x-auto px-3 py-2.5 font-mono text-[11px] leading-relaxed text-fd-foreground">
                        <code>{activeThread.codeBlock.content}</code>
                      </pre>
                    </div>
                  )}
                  {activeThread.quote && (
                    <blockquote className="border-l-2 border-fd-primary/70 bg-fd-card px-3 py-2 text-xs leading-relaxed text-fd-muted-foreground">
                      {activeThread.quote}
                    </blockquote>
                  )}
                </div>
              </li>

              {/* Floor #2 */}
              <li className="flex gap-3.5 py-4">
                <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-[2px] border border-fd-border bg-fd-secondary text-xs font-bold text-fd-foreground">
                  {activeThread.reply.authorInitial}
                </span>
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-fd-foreground">
                        {activeThread.reply.author}
                      </span>
                      <span className="text-fd-muted-foreground">{activeThread.reply.time}</span>
                    </div>
                    <span className="font-mono text-[11px] tabular-nums text-fd-muted-foreground">
                      #2
                    </span>
                  </div>
                  <p className="text-[13px] leading-relaxed text-fd-foreground/90">
                    {activeThread.reply.bodyBefore}
                    {activeThread.reply.inlineCode && (
                      <code className="rounded-[2px] bg-fd-secondary px-1.5 py-0.5 font-mono text-[11px] text-fd-foreground">
                        {activeThread.reply.inlineCode}
                      </code>
                    )}
                    {activeThread.reply.bodyAfter}
                  </p>
                </div>
              </li>
            </ol>
          </div>

          {/* Bottom Compact Reply Dock */}
          <div className="mt-auto flex items-center gap-2.5 border-t border-fd-border/70 bg-fd-card px-5 py-3">
            <div className="flex h-8 min-w-0 flex-1 items-center rounded-[2px] border border-fd-border bg-fd-background px-3 text-xs text-fd-muted-foreground">
              <span className="truncate">
                {isZh ? '写下你的回复…（支持 Markdown）' : 'Write a reply… (Markdown supported)'}
              </span>
            </div>
            <span className="inline-flex h-8 shrink-0 items-center rounded-[2px] bg-fd-primary px-3 text-xs font-medium text-fd-primary-foreground">
              {isZh ? '发送回复' : 'Post reply'}
            </span>
          </div>
        </article>
      </div>
    </div>
  );
}
