import type { Locale } from '@/lib/i18n';

/**
 * Feature 1: Split-pane forum UX + ⌘K command palette + Markdown/rich editor.
 */
export function SplitPaneSearchVisual({ locale }: { locale: Locale }) {
  const isZh = locale === 'zh';

  const results = isZh
    ? [
        {
          group: '主题',
          title: '在线安装模块与静态安全审查流程',
          meta: '公告发布 · 18 回复',
          active: true,
        },
        {
          group: '主题',
          title: 'PostgreSQL 中文全文检索配置说明',
          meta: '自托管运维 · 7 回复',
          active: false,
        },
        {
          group: '命令',
          title: '切换双栏专注阅读模式',
          meta: '快捷键 \\',
          active: false,
        },
      ]
    : [
        {
          group: 'Thread',
          title: 'Online module installs with static security review',
          meta: 'Announcements · 18 replies',
          active: true,
        },
        {
          group: 'Thread',
          title: 'Full-text search with CJK tokenization setup',
          meta: 'Self-hosting · 7 replies',
          active: false,
        },
        {
          group: 'Command',
          title: 'Toggle split-pane focus reading',
          meta: 'Shortcut \\',
          active: false,
        },
      ];

  return (
    <div className="rounded-[2px] border border-fd-border bg-fd-muted p-4 sm:p-5 select-none">
      {/* Command Palette Surface */}
      <div className="rounded-[2px] border border-fd-border bg-fd-card overflow-hidden">
        <div className="flex items-center gap-2.5 border-b border-fd-border px-3.5 py-2.5 bg-fd-background">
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
            {isZh ? '模块 安全审查' : 'module security review'}
            <span className="ml-0.5 inline-block h-3.5 w-0.5 align-middle bg-fd-primary" />
          </span>
          <kbd className="rounded-[2px] border border-fd-border bg-fd-muted px-1.5 py-0.5 font-mono text-[10px] text-fd-muted-foreground">
            ESC
          </kbd>
        </div>

        <ul className="divide-y divide-fd-border/60">
          {results.map((item) => (
            <li
              key={item.title}
              className={`flex items-center justify-between gap-3 border-l-2 px-3.5 py-2.5 text-xs ${
                item.active
                  ? 'border-l-fd-primary bg-fd-primary/10'
                  : 'border-l-transparent'
              }`}
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-[18px] shrink-0 items-center rounded-[2px] bg-fd-secondary px-1.5 font-mono text-[10px] text-fd-muted-foreground">
                    {item.group}
                  </span>
                  <span className="truncate font-semibold text-fd-foreground">{item.title}</span>
                </div>
              </div>
              <span className="shrink-0 font-mono text-[11px] text-fd-muted-foreground">
                {item.meta}
              </span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-fd-border bg-fd-muted px-3.5 py-2 text-[11px] text-fd-muted-foreground">
          <div className="flex items-center gap-3 font-mono">
            <span>↑↓ {isZh ? '选择' : 'Navigate'}</span>
            <span>↵ {isZh ? '打开' : 'Open'}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="rounded-[2px] border border-fd-border bg-fd-card px-1.5 py-0.5 font-mono text-[10px] text-fd-foreground">
              Markdown
            </span>
            <span className="rounded-[2px] border border-fd-border bg-fd-card px-1.5 py-0.5 font-mono text-[10px] text-fd-muted-foreground">
              {isZh ? '富文本' : 'Rich Text'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Feature 2: Admin Module Install Static Review screen (capabilities, SQL diff, Sigstore provenance).
 */
export function ModuleReviewVisual({ locale }: { locale: Locale }) {
  const isZh = locale === 'zh';

  const capabilities = isZh
    ? ['独立 PG Schema', '插槽: home.sidebar', '页面: /guestbook', '前端代码']
    : ['PG schema', 'Slot: home.sidebar', 'Page: /guestbook', 'Browser bundle'];

  return (
    <div className="rounded-[2px] border border-fd-border bg-fd-card overflow-hidden select-none">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-fd-border bg-fd-muted px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-fd-foreground">
            {isZh ? '留言板' : 'Guestbook'}
          </span>
          <span className="rounded-[2px] bg-fd-primary/15 px-1.5 py-0.5 font-mono text-[10px] font-medium text-fd-primary">
            v0.1.1
          </span>
          <span className="rounded-[2px] bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] font-medium text-emerald-700 dark:text-emerald-300">
            {isZh ? '已审核' : 'Reviewed'}
          </span>
        </div>
        <span className="font-mono text-[11px] text-fd-muted-foreground">
          /admin/modules/install
        </span>
      </div>

      <div className="p-4 space-y-3">
        {/* Sigstore Provenance */}
        <div className="flex items-start gap-2.5 rounded-[2px] border border-emerald-500/35 bg-emerald-500/10 px-3 py-2 text-xs">
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mt-0.5 shrink-0 text-emerald-700 dark:text-emerald-300"
          >
            <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
            <path d="m9 12 2 2 4-4" />
          </svg>
          <div className="min-w-0">
            <div className="font-semibold text-emerald-800 dark:text-emerald-200">
              {isZh ? 'Sigstore 来源证明有效' : 'Sigstore provenance verified'}
            </div>
            <div className="truncate font-mono text-[11px] text-fd-muted-foreground">
              github.com/Pluxum/guestbook · Rekor transparency log
            </div>
          </div>
        </div>

        {/* Declared Capabilities */}
        <div className="space-y-1.5">
          <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-fd-muted-foreground">
            {isZh ? '能力声明' : 'Declared capabilities'}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {capabilities.map((cap) => (
              <span
                key={cap}
                className="rounded-[2px] border border-fd-border bg-fd-background px-2 py-0.5 font-mono text-[11px] text-fd-foreground"
              >
                {cap}
              </span>
            ))}
          </div>
        </div>

        {/* SQL Migration Preview */}
        <div className="rounded-[2px] border border-fd-border bg-fd-background overflow-hidden">
          <div className="flex items-center justify-between border-b border-fd-border/70 bg-fd-muted px-3 py-1.5 font-mono text-[11px]">
            <span className="text-fd-foreground">0000_baseline.sql</span>
            <span className="text-fd-muted-foreground">
              {isZh ? '待执行 1 个迁移' : '1 pending migration'}
            </span>
          </div>
          <pre className="overflow-x-auto px-3 py-2 font-mono text-[11px] leading-relaxed text-fd-foreground">
            <code>{`+ CREATE SCHEMA IF NOT EXISTS mod_guestbook;\n+ CREATE TABLE mod_guestbook.entries (\n+   id uuid PRIMARY KEY, body text NOT NULL\n+ );`}</code>
          </pre>
        </div>

        {/* Footer Confirm Row */}
        <div className="flex items-center justify-between gap-2 pt-1">
          <span className="text-[11px] text-fd-muted-foreground">
            {isZh ? '确认前不执行模块代码或安装脚本' : 'Zero code runs before admin approval'}
          </span>
          <span className="inline-flex h-7 items-center rounded-[2px] bg-fd-primary px-3 text-xs font-medium text-fd-primary-foreground">
            {isZh ? '安装 v0.1.1' : 'Install v0.1.1'}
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
    <div className="rounded-[2px] border border-fd-border bg-fd-card overflow-hidden select-none">
      <div className="flex items-center justify-between border-b border-fd-border bg-fd-muted px-4 py-2.5 font-mono text-[11px]">
        <span className="font-semibold text-fd-foreground">compose.yaml</span>
        <span className="text-fd-primary">docker compose --profile caddy up -d</span>
      </div>

      <div className="p-4 sm:p-5">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
          {/* Caddy */}
          <div className="sm:col-span-3 rounded-[2px] border border-fd-border bg-fd-background p-3">
            <div className="font-mono text-[10px] uppercase tracking-wider text-fd-muted-foreground">
              {isZh ? '边缘反代' : 'Edge'}
            </div>
            <div className="mt-1 text-xs font-bold text-fd-foreground">Caddy</div>
            <div className="mt-0.5 text-[11px] text-fd-muted-foreground">
              {isZh ? '自动 HTTPS' : 'Auto HTTPS'}
            </div>
          </div>

          {/* Arrow 1 */}
          <div className="hidden sm:flex sm:col-span-1 justify-center text-fd-muted-foreground font-mono text-xs">
            →
          </div>

          {/* Single Node Process */}
          <div className="sm:col-span-4 rounded-[2px] border border-fd-primary/60 bg-fd-primary/10 p-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-fd-foreground">Pluxum</span>
              <span className="rounded-[2px] bg-fd-background px-1.5 py-0.5 font-mono text-[10px] text-fd-primary">
                Node 24
              </span>
            </div>
            <div className="space-y-1.5">
              {[
                isZh ? 'React Router SSR' : 'React Router SSR',
                isZh ? 'Hono API 网关' : 'Hono API Server',
                isZh ? '模块运行时' : 'Module Runtime',
              ].map((layer) => (
                <div
                  key={layer}
                  className="rounded-[2px] border border-fd-border bg-fd-card px-2 py-1 font-mono text-[11px] text-fd-foreground"
                >
                  {layer}
                </div>
              ))}
            </div>
          </div>

          {/* Arrow 2 */}
          <div className="hidden sm:flex sm:col-span-1 justify-center text-fd-muted-foreground font-mono text-xs">
            →
          </div>

          {/* Data Stores */}
          <div className="sm:col-span-3 space-y-2.5">
            <div className="rounded-[2px] border border-fd-border bg-fd-background p-2.5">
              <div className="text-xs font-bold text-fd-foreground">PostgreSQL 19</div>
              <div className="mt-0.5 text-[11px] text-fd-muted-foreground">
                {isZh ? '核心库 + 模块 Schema' : 'Core + module schemas'}
              </div>
            </div>
            <div className="rounded-[2px] border border-fd-border bg-fd-background p-2.5">
              <div className="text-xs font-bold text-fd-foreground">Valkey</div>
              <div className="mt-0.5 text-[11px] text-fd-muted-foreground">
                {isZh ? '会话 · 缓存 · 订阅' : 'Sessions · Cache'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Feature 4: Unified full-stack module anatomy + auto-generated Zod settings form.
 */
export function ModuleArchitectureVisual({ locale }: { locale: Locale }) {
  const isZh = locale === 'zh';

  const layers = isZh
    ? [
        { label: '前端插槽与页面', value: 'home.sidebar · /guestbook' },
        { label: '类型安全 API', value: 'GET /ext/guestbook/list' },
        { label: '独立数据隔离', value: 'schema: mod_guestbook' },
        { label: 'Zod 配置与密钥', value: '自动表单 + X25519 JWE' },
      ]
    : [
        { label: 'UI Slots & Pages', value: 'home.sidebar · /guestbook' },
        { label: 'Typed API Actions', value: 'GET /ext/guestbook/list' },
        { label: 'Isolated Schema', value: 'schema: mod_guestbook' },
        { label: 'Zod Config & Secrets', value: 'Auto form + X25519 JWE' },
      ];

  return (
    <div className="rounded-[2px] border border-fd-border bg-fd-card overflow-hidden select-none">
      <div className="grid grid-cols-1 sm:grid-cols-12 divide-y sm:divide-y-0 sm:divide-x divide-fd-border">
        {/* Left: Module Layers */}
        <div className="sm:col-span-6 p-4 space-y-2">
          <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-fd-muted-foreground mb-2">
            {isZh ? '全栈模块结构' : 'Module anatomy'}
          </div>
          {layers.map((layer) => (
            <div
              key={layer.label}
              className="rounded-[2px] border border-fd-border/80 bg-fd-background px-3 py-2 border-l-2 border-l-fd-primary"
            >
              <div className="text-xs font-semibold text-fd-foreground">{layer.label}</div>
              <div className="mt-0.5 font-mono text-[11px] text-fd-muted-foreground">
                {layer.value}
              </div>
            </div>
          ))}
        </div>

        {/* Right: Auto-generated Admin Form */}
        <div className="sm:col-span-6 p-4 bg-fd-muted/40 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-fd-muted-foreground">
              {isZh ? '自动生成的设置表单' : 'Generated settings'}
            </span>
            <span className="font-mono text-[10px] text-fd-primary">Zod</span>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="flex items-center justify-between rounded-[2px] border border-fd-border bg-fd-background px-3 py-2">
              <span className="text-fd-foreground">
                {isZh ? '显示首页侧栏卡片' : 'Show sidebar widget'}
              </span>
              <span className="inline-flex h-4 w-7 items-center justify-end rounded-[2px] bg-fd-primary p-0.5">
                <span className="size-3 rounded-[1px] bg-fd-primary-foreground" />
              </span>
            </div>

            <div className="space-y-1">
              <div className="text-[11px] text-fd-muted-foreground">
                {isZh ? '展示条数' : 'Visible entries'}
              </div>
              <div className="flex h-8 items-center rounded-[2px] border border-fd-border bg-fd-background px-2.5 font-mono text-xs text-fd-foreground">
                3
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] text-fd-muted-foreground">
                <span>{isZh ? '签名密钥' : 'Webhook secret'}</span>
                <span className="font-mono text-[10px] text-fd-primary">X25519 JWE</span>
              </div>
              <div className="flex h-8 items-center justify-between rounded-[2px] border border-fd-border bg-fd-background px-2.5 font-mono text-xs text-fd-muted-foreground">
                <span>••••••••••••••••</span>
                <span className="text-[10px] text-fd-primary">{isZh ? '已加密' : 'Encrypted'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
