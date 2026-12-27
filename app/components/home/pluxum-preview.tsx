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
  unread?: boolean;
  following?: boolean;
  openingBody: string;
  codeBlock?: string;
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
      <rect width="512" height="512" rx="256" className="fill-[#1b2535] dark:fill-[#434c5e]" />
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

function PanelLeftCloseIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M9 3v18" />
      <path d="m16 15-3-3 3-3" />
    </svg>
  );
}

function PanelLeftOpenIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M9 3v18" />
      <path d="m14 9 3 3-3 3" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg
      width="11"
      height="11"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 17v5" />
      <path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" />
    </svg>
  );
}

function getThreads(isZh: boolean): PreviewThread[] {
  if (isZh) {
    return [
      {
        id: 'install-review',
        title: '装模块不用重打镜像了，但也别什么都装',
        category: '公告',
        author: 'admin',
        authorInitial: 'A',
        replies: 18,
        time: '2小时前',
        pinned: true,
        following: true,
        openingBody:
          '后台点一下就能装。批准之前模块代码一行都不会跑，能力声明、SQL 迁移和签名来源全在审阅页上。看不懂 SQL 的可以先盯三十秒再点，本站尊重这一传统。',
        codeBlock: `CREATE SCHEMA IF NOT EXISTS mod_guestbook;\nCREATE TABLE mod_guestbook.entries (\n  id uuid PRIMARY KEY,\n  author_id uuid NOT NULL,\n  body text NOT NULL\n);`,
        reply: {
          author: 'sora',
          authorInitial: 'S',
          time: '42分钟前',
          bodyBefore: '在测试站装了留言板。审阅页说它要用 ',
          inlineCode: 'home.sidebar',
          bodyAfter: '，我对着迁移 SQL 盯了三十秒，批准，然后它就好了。什么事故都没出，好不习惯。',
        },
      },
      {
        id: 'guestbook-release',
        title: '留言板 v0.1.1：现在可以在论坛里发言了',
        category: '模块',
        author: 'sora',
        authorInitial: 'S',
        replies: 11,
        time: '5小时前',
        unread: true,
        following: true,
        openingBody:
          '本模块实现了在发言软件里发言。附带侧栏插槽、独立页面、一个专为存“到此一游”准备的独立 PostgreSQL Schema 和 Zod 生成的后台表单，主要用来证明模块系统是真的。',
        quote: '内置模块和第三方模块走同一套 SDK。亲儿子没有后门，亲儿子对此很有意见。',
        reply: {
          author: 'lin',
          authorInitial: 'L',
          time: '3小时前',
          bodyBefore: '卸载默认保留数据，很稳妥，装回来黑历史原地复活。顺便升了 ',
          inlineCode: 'v0.1.1',
          bodyAfter: '，签名居然一次性自己过了，令人蒙古。',
        },
      },
      {
        id: 'compose-deploy',
        title: '14 个微服务迁到 1 个进程的事故报告',
        category: '运维',
        author: 'kai',
        authorInitial: 'K',
        replies: 9,
        time: '1天前',
        unread: true,
        following: false,
        openingBody:
          '网页、API 和模块跑在同一个 Node.js 进程里，旁边摆上 PostgreSQL 19、Valkey 和 Caddy，五分钟通了 HTTPS。迁移过程无故障，事故是运维组收工太早没活干，只好把端口又检查了三遍。',
        codeBlock: `docker compose --profile caddy pull\ndocker compose --profile caddy up -d`,
        reply: {
          author: 'admin',
          authorInitial: 'A',
          time: '18小时前',
          bodyBefore: '升级镜像别删 ',
          inlineCode: '.env',
          bodyAfter: '。模块凭据的密钥在里面，删了之后凭据会非常安全，安全到你自己也打不开。',
        },
      },
    ];
  }

  return [
    {
      id: 'install-review',
      title: "No more image rebuilds for modules. Please don't take that as encouragement",
      category: 'Announcements',
      author: 'admin',
      authorInitial: 'A',
      replies: 18,
      time: '2h ago',
      pinned: true,
      following: true,
      openingBody:
        "Install from the admin panel. No module code runs before you approve, and the review screen shows capabilities, SQL migrations, and provenance. If you can't read SQL, stare at it for thirty seconds before clicking. We honor that tradition here.",
      codeBlock: `CREATE SCHEMA IF NOT EXISTS mod_guestbook;\nCREATE TABLE mod_guestbook.entries (\n  id uuid PRIMARY KEY,\n  author_id uuid NOT NULL,\n  body text NOT NULL\n);`,
      reply: {
        author: 'sora',
        authorInitial: 'S',
        time: '42m ago',
        bodyBefore: 'Installed Guestbook on staging. The review screen said it wanted ',
        inlineCode: 'home.sidebar',
        bodyAfter:
          ', I stared at the migration for thirty seconds, approved, and it just worked. No incident. Very unsettling.',
      },
    },
    {
      id: 'guestbook-release',
      title: 'Guestbook v0.1.1: you can now post on the forum',
      category: 'Modules',
      author: 'sora',
      authorInitial: 'S',
      replies: 11,
      time: '5h ago',
      unread: true,
      following: true,
      openingBody:
        'This module adds posting to the posting software. It ships a sidebar slot, its own page, a dedicated PostgreSQL schema engineered specifically to store "first post," and a Zod-generated settings form, mainly to prove the module system is real.',
      quote:
        'Built-in and third-party modules use the same SDK. The favorite children get no back door, and have filed a complaint.',
      reply: {
        author: 'lin',
        authorInitial: 'L',
        time: '3h ago',
        bodyBefore: 'Uninstall keeps the data by default. Very safe. Reinstall and your regrets come right back. Bumped to ',
        inlineCode: 'v0.1.1',
        bodyAfter: ' and the signature verified on the first try, which caught me off guard.',
      },
    },
    {
      id: 'compose-deploy',
      title: 'Incident report: we migrated 14 microservices into 1 process',
      category: 'Self-hosting',
      author: 'kai',
      authorInitial: 'K',
      replies: 9,
      time: '1d ago',
      unread: true,
      following: false,
      openingBody:
        'Web, API, and modules run in one Node.js process, with PostgreSQL 19, Valkey, and Caddy beside it, and HTTPS worked in five minutes. No failures during migration. The incident is that ops finished so early they spent twenty minutes re-checking open ports.',
      codeBlock: `docker compose --profile caddy pull\ndocker compose --profile caddy up -d`,
      reply: {
        author: 'admin',
        authorInitial: 'A',
        time: '18h ago',
        bodyBefore: "Don't delete ",
        inlineCode: '.env',
        bodyAfter:
          ' when you upgrade the image. It holds the key for module credentials. Delete it and they become extremely secure, including from you.',
      },
    },
  ];
}

export function PluxumPreview({ locale }: { locale: Locale }) {
  const isZh = locale === 'zh';
  const threads = getThreads(isZh);
  const [railCollapsed, setRailCollapsed] = useState(false);
  const [listFolded, setListFolded] = useState(false);
  const [feedTab, setFeedTab] = useState<FeedTab>('latest');
  const [activeId, setActiveId] = useState<string>(threads[0].id);
  const [composerMode, setComposerMode] = useState<'rich' | 'source'>('rich');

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
        { name: '公告', initial: '公', count: 14 },
        { name: '模块', initial: '模', count: 38 },
        { name: '运维', initial: '运', count: 26 },
        { name: '反馈', initial: '反', count: 19 },
      ]
    : [
        { name: 'Announcements', initial: 'A', count: 14 },
        { name: 'Modules', initial: 'M', count: 38 },
        { name: 'Self-hosting', initial: 'S', count: 26 },
        { name: 'Feedback', initial: 'F', count: 19 },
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

  const navItems = [
    {
      id: 'overview',
      label: isZh ? '概览' : 'Overview',
      active: true,
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <rect width="7" height="7" x="3" y="3" rx="1" />
          <rect width="7" height="7" x="14" y="3" rx="1" />
          <rect width="7" height="7" x="14" y="14" rx="1" />
          <rect width="7" height="7" x="3" y="14" rx="1" />
        </svg>
      ),
    },
    {
      id: 'notes',
      label: isZh ? '动态' : 'Notes',
      active: false,
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4" />
          <path d="M2 6h4" />
          <path d="M2 10h4" />
          <path d="M2 14h4" />
          <path d="M2 18h4" />
          <path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
        </svg>
      ),
    },
    {
      id: 'modules',
      label: isZh ? '模块' : 'Modules',
      active: false,
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect width="7" height="7" x="14" y="3" rx="1" />
          <path d="M10 21V8a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H3" />
        </svg>
      ),
    },
    {
      id: 'notifications',
      label: isZh ? '通知' : 'Notifications',
      active: false,
      badge: 2,
      spaced: true,
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10.268 21a2 2 0 0 0 3.464 0" />
          <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
        </svg>
      ),
    },
    {
      id: 'messages',
      label: isZh ? '私信' : 'Messages',
      active: false,
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
        </svg>
      ),
    },
  ];

  const motion = 'transition-[width,padding,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]';

  return (
    <div
      aria-label={isZh ? 'Pluxum 桌面端界面预览' : 'Pluxum desktop interface preview'}
      className="rounded-[2px] border border-fd-border bg-fd-background overflow-hidden text-left select-none"
    >
      <div className="flex flex-col md:flex-row min-h-[560px] lg:h-[620px]">
        {/* Column 1: Collapsible ForumRail (full 240px <-> mini 64px) */}
        <aside
          aria-label={isZh ? '版块导航' : 'Category rail'}
          className={`hidden md:flex shrink-0 flex-col overflow-hidden bg-fd-muted border-r border-fd-border/60 ${motion} ${
            railCollapsed ? 'w-16' : 'w-[224px] xl:w-[244px]'
          }`}
        >
          {/* Rail Header (56px) */}
          <div className="group/head relative flex h-14 shrink-0 items-center px-3">
            {railCollapsed ? (
              <button
                type="button"
                onClick={() => setRailCollapsed(false)}
                title={isZh ? '展开侧栏（\\）' : 'Expand rail (\\)'}
                aria-label={isZh ? '展开侧栏' : 'Expand rail'}
                className="relative mx-auto flex size-10 items-center justify-center rounded-[2px] text-fd-muted-foreground hover:bg-fd-accent/70 hover:text-fd-foreground transition-colors cursor-pointer"
              >
                <PluxumLogoMark className="size-7 transition-opacity duration-150 group-hover/head:opacity-0" />
                <span className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-150 group-hover/head:opacity-100">
                  <PanelLeftOpenIcon />
                </span>
              </button>
            ) : (
              <>
                <div className="flex min-w-0 items-center gap-2 px-1.5 py-1">
                  <PluxumLogoMark className="size-7 shrink-0" />
                  <span className="truncate text-[15px] font-bold text-fd-foreground">Pluxum</span>
                </div>
                <button
                  type="button"
                  onClick={() => setRailCollapsed(true)}
                  title={isZh ? '收起侧栏（\\）' : 'Collapse rail (\\)'}
                  aria-label={isZh ? '收起侧栏' : 'Collapse rail'}
                  className="ml-auto inline-flex size-7 shrink-0 items-center justify-center rounded-[2px] text-fd-muted-foreground hover:bg-fd-accent/70 hover:text-fd-foreground transition-colors cursor-pointer"
                >
                  <PanelLeftCloseIcon />
                </button>
              </>
            )}
          </div>

          {/* Search & New Thread Controls */}
          <div className="shrink-0 space-y-1.5 px-3 pt-0.5 pb-3">
            <div
              title={railCollapsed ? (isZh ? '搜索或输入命令（⌘K）' : 'Search or command (⌘K)') : undefined}
              className={`flex h-8 items-center overflow-hidden rounded-[2px] border border-fd-border bg-fd-background text-[13px] text-fd-muted-foreground whitespace-nowrap ${
                railCollapsed ? 'w-10 justify-center px-0' : 'w-full gap-2 pr-2 pl-[9px]'
              }`}
            >
              <span className="flex size-5 shrink-0 items-center justify-center">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
              </span>
              {!railCollapsed && (
                <>
                  <span className="min-w-0 flex-1 truncate">
                    {isZh ? '搜索或输入命令' : 'Search or command'}
                  </span>
                  <kbd className="inline-flex h-5 shrink-0 items-center rounded-[2px] border border-fd-border px-1 font-mono text-[11px]">
                    ⌘K
                  </kbd>
                </>
              )}
            </div>

            <div
              title={railCollapsed ? (isZh ? '发布新主题（C）' : 'New thread (C)') : undefined}
              className={`flex h-8 items-center overflow-hidden rounded-[2px] border border-fd-primary/35 bg-fd-primary/12 text-[13px] font-bold text-fd-foreground whitespace-nowrap ${
                railCollapsed ? 'w-10 justify-center px-0' : 'w-full gap-2 pr-2 pl-[9px]'
              }`}
            >
              <span className="flex size-5 shrink-0 items-center justify-center text-fd-primary">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 20h9" />
                  <path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z" />
                </svg>
              </span>
              {!railCollapsed && (
                <>
                  <span className="min-w-0 flex-1 truncate">
                    {isZh ? '发布新主题' : 'New thread'}
                  </span>
                  <kbd className="inline-flex h-5 shrink-0 items-center rounded-[2px] border border-fd-border/80 px-1 font-mono text-[11px] font-normal text-fd-muted-foreground">
                    C
                  </kbd>
                </>
              )}
            </div>
          </div>

          {/* Scrollable Primary Nav & Categories */}
          <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto px-3 pb-3">
            <ul className="space-y-0.5 pb-3">
              {navItems.map((item) => (
                <li key={item.id} className={item.spaced ? 'mt-2' : undefined}>
                  <div
                    title={railCollapsed ? item.label : undefined}
                    className={`relative flex h-9 items-center overflow-hidden rounded-[2px] text-[13px] whitespace-nowrap transition-colors ${
                      railCollapsed ? 'w-10 justify-center px-0' : 'gap-2 pr-2 pl-2.5'
                    } ${
                      item.active
                        ? 'bg-fd-primary/14 font-bold text-fd-foreground'
                        : 'text-fd-muted-foreground hover:bg-fd-accent/60 hover:text-fd-foreground'
                    }`}
                  >
                    {item.active && (
                      <span className="absolute inset-y-2 left-0 w-0.5 rounded-r-[1px] bg-fd-primary" />
                    )}
                    <span
                      className={`flex size-5 shrink-0 items-center justify-center ${
                        item.active ? 'text-fd-primary' : ''
                      }`}
                    >
                      {item.icon}
                    </span>
                    {!railCollapsed && <span className="min-w-0 flex-1 truncate">{item.label}</span>}
                    {item.badge !== undefined && !railCollapsed && (
                      <span className="min-w-5 shrink-0 rounded-[2px] bg-fd-primary px-1 text-center text-[11px] leading-5 font-bold tabular-nums text-fd-primary-foreground">
                        {item.badge}
                      </span>
                    )}
                    {item.badge !== undefined && railCollapsed && (
                      <span className="absolute top-0.5 right-0.5 min-w-3.5 rounded-[2px] bg-fd-primary px-0.5 text-center text-[10px] leading-3.5 font-bold tabular-nums text-fd-primary-foreground">
                        {item.badge}
                      </span>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-fd-border/60" />

            {/* Categories Header (collapses cleanly when folded) */}
            {!railCollapsed && (
              <div className="flex h-8 items-center justify-between pt-2.5 pb-1 pl-2.5 text-[12px] font-bold tracking-[0.08em] uppercase text-fd-muted-foreground">
                <span>
                  {isZh ? '版块' : 'Categories'}
                  <span className="ml-2 text-[11px] font-normal tracking-normal tabular-nums opacity-75">
                    {categories.length}
                  </span>
                </span>
              </div>
            )}

            <ul className={`space-y-1 ${railCollapsed ? 'pt-2.5' : 'pt-0.5'}`}>
              {categories.map((cat) => {
                const isCatActive = cat.name === activeThread.category;
                return (
                  <li key={cat.name}>
                    <div
                      title={railCollapsed ? `${cat.name} (${cat.count})` : undefined}
                      className={`relative flex h-9 items-center overflow-hidden rounded-[2px] text-[13px] whitespace-nowrap transition-colors ${
                        railCollapsed ? 'w-10 justify-center px-0' : 'gap-2 pr-2 pl-2.5'
                      } ${
                        isCatActive
                          ? 'text-fd-foreground font-medium'
                          : 'text-fd-muted-foreground hover:bg-fd-accent/60 hover:text-fd-foreground'
                      }`}
                    >
                      {railCollapsed ? (
                        /* Real Pluxum RailCategoryItem behavior: '#' cross-fades to first-character monogram tile */
                        <span
                          className={`flex size-5 items-center justify-center rounded-[2px] text-[12px] font-bold ${
                            isCatActive
                              ? 'text-fd-primary'
                              : 'bg-fd-secondary text-fd-foreground'
                          }`}
                        >
                          {cat.initial}
                        </span>
                      ) : (
                        <>
                          <span className="flex size-5 shrink-0 items-center justify-center font-mono text-[13px] opacity-75">
                            #
                          </span>
                          <span className="min-w-0 flex-1 truncate">{cat.name}</span>
                          <span className="ml-auto text-[12px] tabular-nums opacity-75">
                            {cat.count}
                          </span>
                        </>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Shortcuts Trigger */}
          <div className="shrink-0 px-3 pb-2">
            {railCollapsed ? (
              <button
                type="button"
                onClick={() => setRailCollapsed(false)}
                title={isZh ? '展开侧栏（\\）' : 'Expand rail (\\)'}
                aria-label={isZh ? '展开侧栏' : 'Expand rail'}
                className="flex h-8 w-10 items-center justify-center rounded-[2px] text-fd-muted-foreground hover:bg-fd-accent/70 hover:text-fd-foreground transition-colors cursor-pointer"
              >
                <PanelLeftOpenIcon />
              </button>
            ) : (
              <div className="flex h-8 items-center gap-2 rounded-[2px] pr-2 pl-2.5 text-[12px] text-fd-muted-foreground">
                <span className="flex size-5 shrink-0 items-center justify-center">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="M6 8h.001" />
                    <path d="M10 8h.001" />
                    <path d="M14 8h.001" />
                    <path d="M18 8h.001" />
                    <path d="M8 12h.001" />
                    <path d="M12 12h.001" />
                    <path d="M16 12h.001" />
                    <path d="M7 16h10" />
                  </svg>
                </span>
                <span className="min-w-0 flex-1 truncate">{isZh ? '快捷键' : 'Shortcuts'}</span>
                <kbd className="inline-flex h-5 items-center rounded-[2px] border border-fd-border px-1.5 font-mono text-[11px]">
                  ?
                </kbd>
              </div>
            )}
          </div>

          {/* User Account Row */}
          <div className="shrink-0 border-t border-fd-border/60 px-3 py-2">
            <div
              className={`flex h-10 items-center overflow-hidden rounded-[2px] ${
                railCollapsed ? 'w-10 justify-center px-0' : 'gap-2.5 px-1.5'
              }`}
            >
              <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-[2px] border border-fd-border bg-fd-secondary text-xs font-bold text-fd-foreground">
                L
              </span>
              {!railCollapsed && (
                <>
                  <div className="min-w-0 flex-1 leading-tight">
                    <div className="truncate text-[13px] font-bold text-fd-foreground">lin</div>
                    <div className="truncate text-[11px] text-fd-muted-foreground">
                      {isZh ? '成员' : 'Member'}
                    </div>
                  </div>
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="shrink-0 text-fd-muted-foreground"
                  >
                    <circle cx="12" cy="12" r="1" />
                    <circle cx="19" cy="12" r="1" />
                    <circle cx="5" cy="12" r="1" />
                  </svg>
                </>
              )}
            </div>
          </div>

          {/* SiteFooterCompact (hidden when rail is mini) */}
          {!railCollapsed && (
            <div className="flex shrink-0 items-center justify-between border-t border-fd-border/60 px-4 py-2 text-[11px] text-fd-muted-foreground">
              <span>© 2026</span>
              <div className="flex items-center gap-2 opacity-80">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                </svg>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 11a9 9 0 0 1 9 9" />
                  <path d="M4 4a16 16 0 0 1 16 16" />
                  <circle cx="5" cy="19" r="1" />
                </svg>
              </div>
            </div>
          )}
        </aside>

        {/* Column 2 (Folded State): Real Pluxum FoldStrip (40px vertical strip) */}
        <div
          inert={!listFolded || undefined}
          className={`hidden md:flex shrink-0 flex-col items-center overflow-hidden bg-fd-background border-r border-fd-border/60 ${motion} ${
            listFolded ? 'w-10 opacity-100' : 'w-0 border-r-0 opacity-0'
          }`}
        >
          <div className="flex h-14 shrink-0 items-center justify-center">
            <button
              type="button"
              onClick={() => setListFolded(false)}
              title={isZh ? '展开主题列表（[）' : 'Expand thread list ([)'}
              aria-label={isZh ? '展开主题列表' : 'Expand thread list'}
              className="inline-flex size-7 items-center justify-center rounded-[2px] text-fd-muted-foreground hover:bg-fd-accent/70 hover:text-fd-foreground transition-colors cursor-pointer"
            >
              <PanelLeftOpenIcon />
            </button>
          </div>
          <span className="mt-2 pb-4 text-[12px] tracking-widest text-fd-muted-foreground whitespace-nowrap [writing-mode:vertical-rl]">
            {isZh ? '概览' : 'Overview'}
          </span>
        </div>

        {/* Column 2 (Open State): StageSplit Thread List Pane */}
        <section
          aria-label={isZh ? '概览' : 'Overview'}
          inert={listFolded || undefined}
          className={`flex shrink-0 flex-col overflow-hidden bg-fd-background border-b md:border-b-0 md:border-r border-fd-border/60 ${motion} ${
            listFolded
              ? 'md:w-0 md:border-r-0 md:opacity-0 max-md:hidden'
              : 'w-full md:w-[292px] xl:w-[328px] opacity-100'
          }`}
        >
          <div className="flex min-w-[292px] xl:min-w-[328px] flex-1 flex-col">
            {/* PaneBar (56px) with real FoldListButton */}
            <div className="flex h-14 shrink-0 items-center justify-between border-b border-fd-border/60 px-4">
              <span className="text-[15px] font-bold text-fd-foreground">
                {isZh ? '概览' : 'Overview'}
              </span>
              <button
                type="button"
                onClick={() => setListFolded(true)}
                title={isZh ? '收起主题列表（[）' : 'Fold thread list ([)'}
                aria-label={isZh ? '收起主题列表' : 'Fold thread list'}
                className="hidden md:inline-flex size-7 items-center justify-center rounded-[2px] text-fd-muted-foreground hover:bg-fd-accent/70 hover:text-fd-foreground transition-colors cursor-pointer"
              >
                <PanelLeftCloseIcon />
              </button>
            </div>

            {/* SegmentNav */}
            <div
              role="tablist"
              aria-label={isZh ? '信息流' : 'Feed'}
              className="flex h-10 shrink-0 items-center gap-5 border-b border-fd-border/60 px-4"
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
                    className={`relative flex h-full items-center text-[13px] transition-colors cursor-pointer ${
                      active
                        ? 'font-bold text-fd-foreground'
                        : 'text-fd-muted-foreground hover:text-fd-foreground'
                    }`}
                  >
                    {tab.label}
                    {active && <span className="absolute inset-x-0 bottom-0 h-0.5 bg-fd-primary" />}
                  </button>
                );
              })}
            </div>

            {/* Raised Panel ThreadList inside page-tone column (authentic Pluxum StageSplit) */}
            <div className="flex-1 overflow-y-auto p-3.5">
              <ul className="rounded-[2px] bg-fd-card divide-y divide-fd-border/70">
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
                            ? 'border-l-fd-primary bg-fd-primary/12'
                            : 'border-l-transparent hover:bg-fd-accent/55'
                        }`}
                      >
                        {/* Inline UnreadDot + Tag + Title on the same line, matching rows.tsx */}
                        <p className="line-clamp-2 leading-snug">
                          {item.unread && !isSelected && (
                            <span
                              aria-hidden="true"
                              className="mr-1.5 mb-px inline-block size-2 rounded-full bg-fd-primary align-middle"
                            />
                          )}
                          {item.pinned && (
                            <span className="mr-1.5 inline-flex h-5 items-center gap-1 rounded-[2px] bg-fd-primary/16 px-1.5 text-[11px] font-medium text-fd-primary align-[1px]">
                              <PinIcon />
                              {isZh ? '置顶' : 'Pinned'}
                            </span>
                          )}
                          <span className="text-[13.5px] font-bold text-fd-foreground">
                            {item.title}
                          </span>
                        </p>

                        {/* MetaList: tone + spacing, no dot glyphs */}
                        <div className="mt-1.5 flex items-center justify-between gap-3 text-[12px] text-fd-muted-foreground">
                          <div className="flex min-w-0 items-center gap-x-2.5 truncate">
                            <span className="font-bold text-fd-foreground">{item.author}</span>
                            <span className="truncate">{item.category}</span>
                            <span className="shrink-0 text-[11px] opacity-75 tabular-nums">
                              {item.time}
                            </span>
                          </div>
                          <span className="inline-flex shrink-0 items-center gap-1 tabular-nums">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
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
            </div>
          </div>
        </section>

        {/* Column 3: Thread Detail Reading Pane */}
        <article className="flex min-w-0 flex-1 flex-col overflow-hidden bg-fd-background">
          {/* PaneBar (56px): Crumbs on left, ActionMenu (⋯) + Close (✕) on right */}
          <div className="flex h-14 shrink-0 items-center justify-between border-b border-fd-border/60 px-6">
            <div className="flex min-w-0 items-center gap-1.5 text-[12.5px] text-fd-muted-foreground">
              <span>{isZh ? '版块' : 'Categories'}</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 opacity-70">
                <path d="m9 18 6-6-6-6" />
              </svg>
              <span className="truncate text-fd-foreground">{activeThread.category}</span>
            </div>

            <div className="flex shrink-0 items-center gap-1 text-fd-muted-foreground">
              <span className="inline-flex size-7 items-center justify-center rounded-[2px] hover:bg-fd-accent/60">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="1" />
                  <circle cx="19" cy="12" r="1" />
                  <circle cx="5" cy="12" r="1" />
                </svg>
              </span>
              <span className="inline-flex size-7 items-center justify-center rounded-[2px] hover:bg-fd-accent/60">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </span>
            </div>
          </div>

          {/* Scrollable Reading Body */}
          <div className="flex-1 overflow-y-auto px-6 py-5">
            <div className="mx-auto w-full max-w-[780px]">
              {/* Thread Header */}
              <header className="mb-4 flex flex-col gap-2.5">
                <h2 className="text-lg sm:text-[20px] font-bold leading-[1.35] tracking-[-0.01em] text-fd-foreground">
                  {activeThread.title}
                </h2>
                <div className="flex flex-wrap items-center gap-3 text-[12.5px] text-fd-muted-foreground">
                  {activeThread.pinned && (
                    <span className="inline-flex h-5 items-center gap-1 rounded-[2px] bg-fd-primary/16 px-1.5 text-[11.5px] text-fd-primary">
                      <PinIcon />
                      {isZh ? '置顶' : 'Pinned'}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                    {isZh ? `${activeThread.replies} 回复` : `${activeThread.replies} replies`}
                  </span>
                </div>
              </header>

              {/* Post Floors (PostCard) */}
              <ol className="border-y border-fd-border/60 divide-y divide-fd-border/60">
                {/* Floor #1 */}
                <li className="flex gap-3.5 pt-4 pb-5">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-[2px] border border-fd-border bg-fd-secondary text-sm font-bold text-fd-foreground">
                    {activeThread.authorInitial}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex min-h-6 items-center justify-between gap-2 text-[12.5px]">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-fd-foreground">{activeThread.author}</span>
                        <span className="inline-flex h-5 items-center rounded-[2px] bg-fd-secondary px-1.5 text-[11px] text-fd-muted-foreground">
                          {isZh ? '楼主' : 'OP'}
                        </span>
                        <span className="text-[11.5px] text-fd-muted-foreground tabular-nums">
                          {activeThread.time}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-fd-muted-foreground">
                        <span className="px-1 text-[12px] tabular-nums opacity-75">#1</span>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-70">
                          <circle cx="12" cy="12" r="1" />
                          <circle cx="19" cy="12" r="1" />
                          <circle cx="5" cy="12" r="1" />
                        </svg>
                      </div>
                    </div>

                    <div className="pt-2 space-y-2.5 text-[13.5px] leading-[1.75] text-fd-foreground/90">
                      <p>{activeThread.openingBody}</p>
                      {activeThread.codeBlock && (
                        <pre className="overflow-x-auto rounded-[2px] border border-fd-border bg-fd-card/80 px-3 py-2 font-mono text-[11.5px] leading-relaxed text-fd-foreground">
                          <code>{activeThread.codeBlock}</code>
                        </pre>
                      )}
                      {activeThread.quote && (
                        <blockquote className="border-l-2 border-fd-border pl-3 text-[13px] text-fd-muted-foreground">
                          {activeThread.quote}
                        </blockquote>
                      )}
                    </div>
                  </div>
                </li>

                {/* Floor #2 */}
                <li className="flex gap-3.5 py-4">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-[2px] border border-fd-border bg-fd-secondary text-sm font-bold text-fd-foreground">
                    {activeThread.reply.authorInitial}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex min-h-6 items-center justify-between gap-2 text-[12.5px]">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-fd-foreground">
                          {activeThread.reply.author}
                        </span>
                        <span className="text-[11.5px] text-fd-muted-foreground tabular-nums">
                          {activeThread.reply.time}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-fd-muted-foreground">
                        <span className="px-1 text-[12px] tabular-nums opacity-75">#2</span>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-70">
                          <circle cx="12" cy="12" r="1" />
                          <circle cx="19" cy="12" r="1" />
                          <circle cx="5" cy="12" r="1" />
                        </svg>
                      </div>
                    </div>

                    <p className="pt-1.5 text-[13.5px] leading-[1.75] text-fd-foreground/90">
                      {activeThread.reply.bodyBefore}
                      {activeThread.reply.inlineCode && (
                        <code className="rounded-[2px] bg-fd-secondary px-1.5 py-0.5 font-mono text-[11.5px] text-fd-foreground">
                          {activeThread.reply.inlineCode}
                        </code>
                      )}
                      {activeThread.reply.bodyAfter}
                    </p>
                  </div>
                </li>
              </ol>

              {/* Real Pluxum ReplyArea with Framed Composer */}
              <div className="mt-5">
                <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.12em] text-fd-muted-foreground">
                  {isZh ? '回复' : 'Reply'}
                </div>
                <div className="rounded-[2px] border border-fd-border bg-fd-card overflow-hidden">
                  <div
                    className={`min-h-[52px] px-3 py-2 text-[13px] text-fd-muted-foreground ${
                      composerMode === 'source' ? 'font-mono text-xs' : ''
                    }`}
                  >
                    {isZh ? '写下你的回复' : 'Write a reply'}
                  </div>
                  <div className="flex items-center justify-between gap-2 border-t border-fd-border/60 bg-fd-muted/45 px-2.5 py-1.5">
                    <div className="inline-flex items-center rounded-[2px] border border-fd-border bg-fd-background p-0.5 text-[11px]">
                      <button
                        type="button"
                        onClick={() => setComposerMode('rich')}
                        className={`rounded-[2px] px-2 py-0.5 transition-colors cursor-pointer ${
                          composerMode === 'rich'
                            ? 'bg-fd-secondary font-medium text-fd-foreground'
                            : 'text-fd-muted-foreground hover:text-fd-foreground'
                        }`}
                      >
                        {isZh ? '富文本' : 'Rich'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setComposerMode('source')}
                        className={`rounded-[2px] px-2 py-0.5 font-mono transition-colors cursor-pointer ${
                          composerMode === 'source'
                            ? 'bg-fd-secondary font-medium text-fd-foreground'
                            : 'text-fd-muted-foreground hover:text-fd-foreground'
                        }`}
                      >
                        MD
                      </button>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="hidden sm:inline text-[11.5px] text-fd-muted-foreground">
                        {isZh ? '⌘ Enter 回复' : '⌘ Enter to reply'}
                      </span>
                      <span className="inline-flex h-7 items-center rounded-[2px] bg-fd-primary px-3 text-xs font-medium text-fd-primary-foreground">
                        {isZh ? '发表回复' : 'Post reply'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
