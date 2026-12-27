import type { Locale } from '@/lib/i18n';

/**
 * Feature 1: Split-pane forum UX + ⌘K command palette.
 */
export function SplitPaneSearchVisual({ locale }: { locale: Locale }) {
  const isZh = locale === 'zh';

  const results = isZh
    ? [
        { title: '装模块不用重打镜像了，但也别什么都装', meta: '公告', active: true },
        { title: 'PostgreSQL 中文全文检索配置', meta: '运维', active: false },
        { title: '收起主题列表（专注摸鱼）', meta: '[', active: false },
      ]
    : [
        { title: 'No more image rebuilds for modules', meta: 'Announcements', active: true },
        { title: 'PostgreSQL CJK full-text search setup', meta: 'Self-hosting', active: false },
        { title: 'Fold thread list (focus mode)', meta: '[', active: false },
      ];

  return (
    <div className="rounded-[2px] border border-fd-border bg-fd-card overflow-hidden select-none">
      <div className="flex items-center gap-2.5 border-b border-fd-border px-3.5 py-2.5 bg-fd-muted/50">
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="shrink-0 text-fd-primary"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <span className="flex-1 text-xs font-medium text-fd-foreground">
          {isZh ? '装模块' : 'modules'}
          <span className="ml-0.5 inline-block h-3.5 w-0.5 align-middle bg-fd-primary" />
        </span>
        <kbd className="rounded-[2px] border border-fd-border bg-fd-background px-1.5 py-0.5 font-mono text-[10px] text-fd-muted-foreground">
          ⌘K
        </kbd>
      </div>

      <ul className="divide-y divide-fd-border/60">
        {results.map((item) => (
          <li
            key={item.title}
            className={`flex items-center justify-between gap-3 border-l-2 px-3.5 py-2.5 text-xs ${
              item.active ? 'border-l-fd-primary bg-fd-primary/10' : 'border-l-transparent'
            }`}
          >
            <span className="truncate font-medium text-fd-foreground">{item.title}</span>
            <span className="shrink-0 font-mono text-[11px] text-fd-muted-foreground">
              {item.meta}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Feature 2: Admin Module Install Static Review screen.
 */
export function ModuleReviewVisual({ locale }: { locale: Locale }) {
  const isZh = locale === 'zh';

  return (
    <div className="rounded-[2px] border border-fd-border bg-fd-card overflow-hidden select-none">
      <div className="flex items-center justify-between gap-2 border-b border-fd-border bg-fd-muted/50 px-4 py-2.5 text-xs">
        <span className="font-bold text-fd-foreground">
          Guestbook <span className="font-mono font-normal text-fd-muted-foreground">v0.1.1</span>
        </span>
        <span className="text-emerald-700 dark:text-emerald-300 font-mono text-[11px]">
          Sigstore ✓
        </span>
      </div>

      <div className="p-4 space-y-3">
        <div className="flex flex-wrap gap-1.5 font-mono text-[11px] text-fd-foreground">
          <span className="rounded-[2px] border border-fd-border bg-fd-background px-2 py-0.5">
            schema: mod_guestbook
          </span>
          <span className="rounded-[2px] border border-fd-border bg-fd-background px-2 py-0.5">
            slot: home.sidebar
          </span>
          <span className="rounded-[2px] border border-fd-border bg-fd-background px-2 py-0.5">
            page: /guestbook
          </span>
        </div>

        <pre className="overflow-x-auto rounded-[2px] border border-fd-border bg-fd-background px-3 py-2 font-mono text-[11px] leading-relaxed text-fd-foreground">
          <code>{`+ CREATE SCHEMA IF NOT EXISTS mod_guestbook;\n+ CREATE TABLE mod_guestbook.entries (id uuid PRIMARY KEY, body text NOT NULL);`}</code>
        </pre>

        <div className="flex justify-end">
          <span className="inline-flex h-7 items-center rounded-[2px] bg-fd-primary px-3 text-xs font-medium text-fd-primary-foreground">
            {isZh ? '批准并安装' : 'Approve & Install'}
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Feature 3: Single-process Docker Compose architecture diagram.
 */
export function SingleProcessDiagram({ locale }: { locale: Locale }) {
  const isZh = locale === 'zh';

  return (
    <div className="rounded-[2px] border border-fd-border bg-fd-card p-4 sm:p-5 select-none">
      <div className="grid grid-cols-1 sm:grid-cols-11 gap-2.5 items-center text-xs">
        <div className="sm:col-span-3 rounded-[2px] border border-fd-border bg-fd-background p-3 text-center">
          <div className="font-bold text-fd-foreground">Caddy</div>
          <div className="mt-0.5 text-[11px] text-fd-muted-foreground">HTTPS</div>
        </div>

        <div className="hidden sm:flex sm:col-span-1 justify-center font-mono text-fd-muted-foreground">
          →
        </div>

        <div className="sm:col-span-3 rounded-[2px] border border-fd-primary/60 bg-fd-primary/10 p-3 text-center">
          <div className="font-bold text-fd-foreground">Pluxum</div>
          <div className="mt-1 font-mono text-[11px] text-fd-muted-foreground">
            {isZh ? 'SSR · API · 模块' : 'SSR · API · Modules'}
          </div>
        </div>

        <div className="hidden sm:flex sm:col-span-1 justify-center font-mono text-fd-muted-foreground">
          →
        </div>

        <div className="sm:col-span-3 space-y-2">
          <div className="rounded-[2px] border border-fd-border bg-fd-background px-3 py-2 text-center font-bold text-fd-foreground">
            PostgreSQL 19
          </div>
          <div className="rounded-[2px] border border-fd-border bg-fd-background px-3 py-2 text-center font-bold text-fd-foreground">
            Valkey
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Feature 4: Full-stack module SDK + auto-generated settings form.
 */
export function ModuleArchitectureVisual({ locale }: { locale: Locale }) {
  const isZh = locale === 'zh';

  return (
    <div className="rounded-[2px] border border-fd-border bg-fd-card overflow-hidden select-none">
      <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-fd-border">
        <div className="p-4 space-y-2 font-mono text-[11.5px] bg-fd-background/60">
          <div className="flex items-center justify-between rounded-[2px] border border-fd-border/80 bg-fd-card px-2.5 py-1.5">
            <span className="text-fd-muted-foreground">slot</span>
            <span className="text-fd-foreground">home.sidebar</span>
          </div>
          <div className="flex items-center justify-between rounded-[2px] border border-fd-border/80 bg-fd-card px-2.5 py-1.5">
            <span className="text-fd-muted-foreground">route</span>
            <span className="text-fd-foreground">/guestbook</span>
          </div>
          <div className="flex items-center justify-between rounded-[2px] border border-fd-border/80 bg-fd-card px-2.5 py-1.5">
            <span className="text-fd-muted-foreground">schema</span>
            <span className="text-fd-foreground">mod_guestbook</span>
          </div>
        </div>

        <div className="p-4 space-y-2.5 text-xs">
          <div className="flex items-center justify-between rounded-[2px] border border-fd-border bg-fd-background px-3 py-2">
            <span className="text-fd-foreground">
              {isZh ? '显示首页侧栏' : 'Show sidebar slot'}
            </span>
            <span className="inline-flex h-4 w-7 items-center justify-end rounded-[2px] bg-fd-primary p-0.5">
              <span className="size-3 rounded-[1px] bg-fd-primary-foreground" />
            </span>
          </div>

          <div className="flex h-8 items-center justify-between rounded-[2px] border border-fd-border bg-fd-background px-3 font-mono text-xs">
            <span className="text-fd-muted-foreground">••••••••••••</span>
            <span className="text-[10px] text-fd-primary">X25519</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/** The card every compact visual sits in; it stretches so neighbours in a row end level. */
const COMPACT_CARD =
  'flex h-full flex-col rounded-[2px] border border-fd-border bg-fd-card overflow-hidden text-xs select-none';

function ForkIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
      aria-hidden="true"
    >
      <circle cx="12" cy="18" r="3" />
      <circle cx="6" cy="6" r="3" />
      <circle cx="18" cy="6" r="3" />
      <path d="M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9M12 12v3" />
    </svg>
  );
}

/**
 * A titled topic next to an untitled note.
 */
export function TopicsNotesVisual({ locale }: { locale: Locale }) {
  const isZh = locale === 'zh';

  return (
    <div className={`${COMPACT_CARD} divide-y divide-fd-border`}>
      <div className="flex items-start gap-3 p-4">
        <span className="shrink-0 rounded-[2px] bg-fd-muted px-1.5 py-0.5 text-[11px] text-fd-muted-foreground">
          {isZh ? '主题' : 'Topic'}
        </span>
        <div className="min-w-0 space-y-1">
          <div className="font-bold text-fd-foreground">
            {isZh ? 'PostgreSQL 中文全文检索怎么配' : 'Setting up CJK search in PostgreSQL'}
          </div>
          <div className="flex gap-3 text-[11px] text-fd-muted-foreground">
            <span>{isZh ? '运维' : 'Self-hosting'}</span>
            <span>{isZh ? '18 回复' : '18 replies'}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-1 items-start gap-3 bg-fd-background/60 p-4">
        <span className="shrink-0 rounded-[2px] bg-fd-primary/10 px-1.5 py-0.5 text-[11px] text-fd-primary">
          {isZh ? '动态' : 'Note'}
        </span>
        <div className="min-w-0 space-y-1">
          <div className="text-sm text-fd-foreground">
            {isZh ? '食堂今天的红烧肉，绝了。' : 'Lunch was fine. Suspiciously fine.'}
          </div>
          <div className="text-[11px] text-fd-muted-foreground">
            {isZh ? '42 回复' : '42 replies'}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * A floor forked into a new topic, with the link on both ends.
 */
export function ForkVisual({ locale }: { locale: Locale }) {
  const isZh = locale === 'zh';

  return (
    <div className={`${COMPACT_CARD} p-4`}>
      <div className="rounded-[2px] border border-fd-border bg-fd-background px-3 py-2.5 space-y-1.5">
        <div className="flex justify-between gap-3 text-[11px] text-fd-muted-foreground">
          <span>{isZh ? '周末团建去哪儿' : 'Team offsite ideas'}</span>
          <span className="font-mono">#12</span>
        </div>
        <div className="text-fd-foreground">
          {isZh
            ? '说到烧烤，你们缩进用 Tab 还是空格？'
            : 'Speaking of barbecue, do you indent with tabs or spaces?'}
        </div>
        <div className="flex items-center gap-1.5 text-[11px] text-fd-primary">
          <ForkIcon />
          <span>
            {isZh ? '分叉主题：Tab 与空格之争' : 'Forked threads: Tabs versus spaces'}
          </span>
        </div>
      </div>

      <div className="ml-5 h-4 w-px bg-fd-primary/60" />

      <div className="ml-5 rounded-[2px] border border-fd-primary/60 bg-fd-primary/10 px-3 py-2.5 space-y-1">
        <div className="font-bold text-fd-foreground">
          {isZh ? 'Tab 与空格之争' : 'Tabs versus spaces'}
        </div>
        <div className="text-[11px] text-fd-muted-foreground">
          {isZh ? '分叉自 周末团建去哪儿 #12' : 'Forked from Team offsite ideas #12'}
        </div>
      </div>
    </div>
  );
}

/**
 * A live thread taking replies, and the recap it leaves behind.
 */
export function LiveThreadVisual({ locale }: { locale: Locale }) {
  const isZh = locale === 'zh';

  const floors = isZh
    ? [
        { floor: '#212', name: '阿明', text: '演示机黑屏了' },
        { floor: '#213', name: '小周', text: '好了好了，是投影的锅' },
        { floor: '#214', name: '老王', text: '所以价格呢？' },
      ]
    : [
        { floor: '#212', name: 'Mia', text: 'The demo machine went black' },
        { floor: '#213', name: 'Leo', text: 'Back. Blaming the projector' },
        { floor: '#214', name: 'Sam', text: 'So what does it cost?' },
      ];

  return (
    <div className={COMPACT_CARD}>
      <div className="flex items-center justify-between gap-3 border-b border-fd-border bg-fd-muted/50 px-4 py-2.5">
        <span className="truncate font-bold text-fd-foreground">
          {isZh ? '秋季发布会' : 'Autumn keynote'}
        </span>
        <span className="inline-flex shrink-0 items-center gap-1.5 text-[11px] text-red-700 dark:text-red-300">
          <span className="size-1.5 rounded-full bg-current motion-safe:animate-pulse" />
          {isZh ? '直播中' : 'Live'}
        </span>
      </div>

      <ul className="flex-1 divide-y divide-fd-border/60">
        {floors.map((item, index) => (
          <li
            key={item.floor}
            className={`flex items-center gap-3 px-4 py-2 ${
              index === floors.length - 1 ? 'bg-fd-primary/10' : ''
            }`}
          >
            <span className="shrink-0 font-mono text-[11px] text-fd-muted-foreground">
              {item.floor}
            </span>
            <span className="shrink-0 font-bold text-fd-foreground">{item.name}</span>
            <span className="truncate text-fd-foreground">{item.text}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-dashed border-fd-border bg-fd-background/60 px-4 py-2.5 text-[11px]">
        <span className="font-bold text-fd-foreground">
          {isZh ? '结束后：现场回顾纪要' : 'Afterwards: live recap'}
        </span>
        <span className="text-fd-muted-foreground">
          {isZh ? '214 条发言，37 位成员' : '214 messages, 37 members'}
        </span>
      </div>
    </div>
  );
}

const WEATHER_ICONS = {
  hot: 'M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-2 1-4 2-5 0 2 1 3 2 3 2-2 1-6 2-9Z',
  sunny:
    'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  cloudy: 'M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9Z',
  quiet: 'M12 2v20M4 7l16 10M20 7 4 17M9 4l3 3 3-3M9 20l3-3 3 3',
} as const;

/**
 * Boards with their forecasts for the last 24 hours.
 */
export function ForumWeatherVisual({ locale }: { locale: Locale }) {
  const isZh = locale === 'zh';

  const boards = [
    {
      level: 'hot',
      tone: 'text-amber-700 dark:text-amber-300',
      name: isZh ? '闲聊灌水' : 'Off-topic',
      posts: 86,
      label: isZh ? '热火' : 'Hot',
    },
    {
      level: 'sunny',
      tone: 'text-fd-primary',
      name: isZh ? '部署运维' : 'Self-hosting',
      posts: 12,
      label: isZh ? '晴朗' : 'Sunny',
    },
    {
      level: 'cloudy',
      tone: 'text-fd-foreground',
      name: isZh ? '模块开发' : 'Module dev',
      posts: 2,
      label: isZh ? '多云' : 'Cloudy',
    },
    {
      level: 'quiet',
      tone: 'text-fd-muted-foreground',
      name: isZh ? '意见反馈' : 'Feedback',
      posts: 0,
      label: isZh ? '冷清' : 'Quiet',
    },
  ] as const;

  return (
    <div className={COMPACT_CARD}>
      <ul className="flex flex-1 flex-col divide-y divide-fd-border/60">
        {boards.map((board) => (
          <li key={board.level} className="flex flex-1 items-center gap-3 px-4 py-2.5">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`shrink-0 ${board.tone}`}
              aria-hidden="true"
            >
              <path d={WEATHER_ICONS[board.level]} />
            </svg>
            <span className="flex-1 truncate font-medium text-fd-foreground">{board.name}</span>
            <span className="shrink-0 font-mono text-[11px] text-fd-muted-foreground">
              {isZh ? `24h ${board.posts} 帖` : `${board.posts} in 24h`}
            </span>
            <span
              className={`w-14 shrink-0 rounded-[2px] border border-fd-border bg-fd-background py-0.5 text-center text-[11px] font-medium ${board.tone}`}
            >
              {board.label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * An AI summary on one side, the doors left open for machines on the other.
 */
export function AiNativeVisual({ locale }: { locale: Locale }) {
  const isZh = locale === 'zh';

  const points = isZh
    ? [
        '楼主问部署要多大内存',
        '中间二十楼在吵发行版',
        '结论在 #27：先别换发行版',
      ]
    : [
        'OP asks how much RAM it needs',
        'Twenty replies argue about distros',
        'Answer is in #27: keep your distro',
      ];

  return (
    <div className={COMPACT_CARD}>
      <div className="grid flex-1 grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-fd-border">
        <div className="p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold text-fd-foreground">
              {isZh ? 'AI 总结' : 'AI summary'}
            </span>
            <span className="rounded-[2px] border border-fd-border bg-fd-background px-2 py-0.5 text-[11px] text-fd-muted-foreground">
              {isZh ? '翻译' : 'Translate'}
            </span>
          </div>
          <ul className="space-y-2">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-2 text-fd-foreground">
                <span className="mt-1.5 size-1 shrink-0 bg-fd-primary" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2 bg-fd-background/60 p-4 text-[11px]">
          <div className="flex items-center justify-between gap-2 rounded-[2px] border border-fd-border bg-fd-card px-2.5 py-1.5">
            <span className="text-fd-foreground">{isZh ? '值班小助手' : 'night-shift'}</span>
            <span className="rounded-[2px] bg-fd-primary/10 px-1.5 font-mono text-fd-primary">
              BOT
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 rounded-[2px] border border-fd-border bg-fd-card px-2.5 py-1.5 font-mono">
            <span className="text-fd-muted-foreground">plx_••••</span>
            <span className="flex gap-1">
              <span className="rounded-[2px] bg-fd-primary/10 px-1.5 text-fd-primary">read</span>
              <span className="rounded-[2px] bg-fd-muted px-1.5 text-fd-muted-foreground line-through">
                write
              </span>
              <span className="rounded-[2px] bg-fd-primary/10 px-1.5 text-fd-primary">mcp</span>
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 rounded-[2px] border border-fd-border bg-fd-card px-2.5 py-1.5">
            <span className="text-fd-foreground">
              {isZh ? 'Webhook 连续失败 10 次' : 'Webhook failed 10 in a row'}
            </span>
            <span className="shrink-0 text-amber-700 dark:text-amber-300">
              {isZh ? '已熔断' : 'Disabled'}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 rounded-[2px] border border-fd-border bg-fd-card px-2.5 py-1.5 font-mono">
            <span className="text-fd-muted-foreground">MCP</span>
            <span className="text-fd-foreground">/api/forum/mcp</span>
          </div>
        </div>
      </div>
    </div>
  );
}
