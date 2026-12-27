import type { Locale } from '@/lib/i18n';

/**
 * Feature 1: Split-pane forum UX + ⌘K command palette.
 */
export function SplitPaneSearchVisual({ locale }: { locale: Locale }) {
  const isZh = locale === 'zh';

  const results = isZh
    ? [
        { title: '在线安装模块与静态安全审查流程', meta: '公告', active: true },
        { title: 'PostgreSQL 中文全文检索配置', meta: '运维', active: false },
        { title: '收起主题列表（专注阅读）', meta: '[', active: false },
      ]
    : [
        { title: 'Online module installs with static review', meta: 'Announcements', active: true },
        { title: 'PostgreSQL CJK full-text search setup', meta: 'Self-hosting', active: false },
        { title: 'Fold thread list (focus reading)', meta: '[', active: false },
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
          {isZh ? '安全审查' : 'static review'}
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
