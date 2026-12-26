import type { Route } from './+types/home';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { Link } from 'react-router';
import { useState } from 'react';
import { baseOptions } from '@/lib/layout.shared';
import { localeFromPathname, localePath, type Locale } from '@/lib/i18n';
import { loadRegistryIndex, pickLocalized } from '@/lib/registry';
import { appName, linksConfig } from '@/lib/shared';

const DEPLOY_SNIPPET = `mkdir pluxum && cd pluxum
curl -fsSLO https://raw.githubusercontent.com/Pluxum/pluxum/main/compose.yaml
curl -fsSL https://raw.githubusercontent.com/Pluxum/pluxum/main/.env.example -o .env

# Edit PLUXUM_DOMAIN and POSTGRES_PASSWORD in .env, then start with bundled Caddy:
docker compose --profile caddy up -d`;

const PLUGIN_SNIPPET = `import { definePlugin } from '@pluxum/sdk'
import type {} from '@pluxum/sdk/forum'
import { Result } from 'better-result'
import { z } from 'zod'

const BannerConfig = z.object({
  message: z.string().default('Welcome to our community!').meta({ title: 'Banner message' }),
})

export default class BannerPlugin extends definePlugin({
  id: 'banner',
  inject: ['forum', 'api'],
  config: BannerConfig,
}) {
  override setup() {
    this.forum.registerUiSlots({ id: 'banner', slots: ['home.sidebar'] })
    this.api.registerExtAction({
      extId: 'banner',
      action: 'current',
      method: 'GET',
      login: false,
      input: z.object({}),
      output: z.object({ message: z.string() }),
      handle: async () => Result.ok({ message: this.ctx.config.message }),
    })
  }
}`;

export async function loader({ request }: Route.LoaderArgs) {
  const locale = localeFromPathname(new URL(request.url).pathname);
  const { index } = await loadRegistryIndex();
  return {
    locale,
    plugins: index.items.slice(0, 6),
  };
}

export function meta({ loaderData }: Route.MetaArgs) {
  const isZh = loaderData?.locale === 'zh';
  return [
    {
      title: isZh
        ? `${appName} — 为自托管而生的插件化论坛`
        : `${appName} — Modular, plugin-first self-hosted forum`,
    },
    {
      name: 'description',
      content: isZh
        ? '单进程自托管、在线装卸插件、内置安全审查与现代双栏阅读体验的开源论坛。'
        : 'A modular, plugin-first self-hosted forum powered by Node.js, PostgreSQL, and Valkey.',
    },
  ];
}

function CopyButton({ text, locale }: { text: string; locale: Locale }) {
  const [copied, setCopied] = useState(false);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <button
      type="button"
      onClick={onCopy}
      className="text-xs font-mono px-2.5 py-1 rounded-md border border-fd-border bg-fd-background text-fd-muted-foreground hover:text-fd-foreground hover:bg-fd-accent transition-colors cursor-pointer"
    >
      {copied ? (locale === 'zh' ? '已复制' : 'Copied') : locale === 'zh' ? '复制' : 'Copy'}
    </button>
  );
}

function ForumPreviewMock({ locale }: { locale: Locale }) {
  const isZh = locale === 'zh';
  return (
    <div className="rounded-xl border border-fd-border bg-fd-card shadow-lg overflow-hidden text-left">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-fd-border bg-fd-muted">
        <div className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-fd-border" />
          <span className="size-2.5 rounded-full bg-fd-border" />
          <span className="size-2.5 rounded-full bg-fd-border" />
        </div>
        <span className="text-xs font-mono text-fd-muted-foreground">discuss.pluxum.dev</span>
        <span className="text-[11px] font-mono text-fd-primary">v0.6</span>
      </div>
      <div className="grid grid-cols-12 min-h-[260px]">
        <div className="col-span-3 border-r border-fd-border bg-fd-muted/60 p-3 hidden sm:flex flex-col gap-1.5 text-xs">
          <div className="px-2 py-1.5 rounded-md bg-fd-accent text-fd-foreground font-medium">
            {isZh ? '全部主题' : 'All threads'}
          </div>
          <div className="px-2 py-1.5 rounded-md text-fd-muted-foreground">
            {isZh ? '公告发布' : 'Announcements'}
          </div>
          <div className="px-2 py-1.5 rounded-md text-fd-muted-foreground">
            {isZh ? '插件生态' : 'Plugins'}
          </div>
          <div className="px-2 py-1.5 rounded-md text-fd-muted-foreground">
            {isZh ? '自托管讨论' : 'Self-hosting'}
          </div>
          <div className="mt-auto pt-3 border-t border-fd-border text-[11px] font-mono text-fd-muted-foreground">
            slot: home.sidebar
          </div>
        </div>
        <div className="col-span-12 sm:col-span-4 border-r border-fd-border p-3 space-y-2.5">
          {[
            {
              title: isZh ? '在线安装插件无需重新构建' : 'Install npm plugins without rebuilding',
              meta: isZh ? '置顶 · 18 回复' : 'Pinned · 18 replies',
              active: true,
            },
            {
              title: isZh ? '@pluxum/plugin-guestbook 示例发布' : '@pluxum/plugin-guestbook 0.1.1',
              meta: isZh ? '插件 · 6 回复' : 'Plugins · 6 replies',
              active: false,
            },
            {
              title: isZh ? 'PostgreSQL 19 升级指南' : 'Upgrading PostgreSQL 17 → 19',
              meta: isZh ? '运维 · 9 回复' : 'Ops · 9 replies',
              active: false,
            },
          ].map((item) => (
            <div
              key={item.title}
              className={`rounded-lg p-2.5 border text-xs transition-colors ${
                item.active
                  ? 'border-fd-primary/50 bg-fd-primary/10'
                  : 'border-fd-border/70 bg-fd-background/50'
              }`}
            >
              <div className="font-medium text-fd-foreground leading-snug">{item.title}</div>
              <div className="mt-1 text-[11px] text-fd-muted-foreground">{item.meta}</div>
            </div>
          ))}
        </div>
        <div className="col-span-12 sm:col-span-5 p-4 flex flex-col justify-between bg-fd-background/40">
          <div>
            <div className="flex items-center gap-2 text-xs text-fd-muted-foreground mb-2">
              <span className="inline-block size-5 rounded-full bg-fd-primary/25 border border-fd-primary/40" />
              <span className="font-medium text-fd-foreground">admin</span>
              <span>· #1</span>
            </div>
            <p className="text-sm font-semibold text-fd-foreground mb-2">
              {isZh ? '在线安装插件无需重新构建' : 'Install npm plugins without rebuilding'}
            </p>
            <p className="text-xs text-fd-muted-foreground leading-relaxed">
              {isZh
                ? '输入 npm 包名即可在管理后台预览权限宣言与 SQL 迁移，校验 Sigstore provenance 后启用。'
                : 'Enter an npm package in /admin to inspect capabilities and SQL migrations, verify Sigstore provenance, and enable immediately.'}
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-fd-border flex flex-wrap gap-1.5 text-[11px] font-mono">
            <span className="px-2 py-0.5 rounded bg-fd-muted border border-fd-border text-fd-primary">
              plugin_guestbook
            </span>
            <span className="px-2 py-0.5 rounded bg-fd-muted border border-fd-border text-fd-muted-foreground">
              provenance ✓
            </span>
            <span className="px-2 py-0.5 rounded bg-fd-muted border border-fd-border text-fd-muted-foreground">
              X25519 JWE
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const { locale, plugins } = loaderData;
  const isZh = locale === 'zh';
  const [tab, setTab] = useState<'deploy' | 'plugin'>('deploy');

  const features = isZh
    ? [
        {
          tag: 'Self-Hosting',
          title: '单镜像、单进程部署',
          desc: 'React Router SSR、Hono API 与插件运行时合一，一个 compose.yaml 搭配 PostgreSQL 19 与 Valkey 启动，自带 Caddy 自动 HTTPS。',
        },
        {
          tag: 'Supply-Chain Safety',
          title: '在线装卸插件，安全可审',
          desc: '确认前不执行插件代码、不跑 npm install；安装前静态展示能力声明与 SQL，支持 Sigstore provenance 验签与 Ed25519 安全召回清单。',
        },
        {
          tag: 'Unified Plugin Model',
          title: '内置与第三方插件同构',
          desc: '统一使用 definePlugin：一插件一 PG schema、Zod 配置自动生成后台表单、X25519 信封加密密钥，前台支持插槽、页面与 6 个可替换组件。',
        },
        {
          tag: 'Forum Experience',
          title: '现代论坛体验开箱即用',
          desc: '双栏流式阅读、Markdown 与富文本、中文分词全文检索、OIDC / 邮箱登录、私信群聊、ActivityPub 与中英多语言。',
        },
      ]
    : [
        {
          tag: 'Self-Hosting',
          title: 'One image, single Node process',
          desc: 'React Router SSR, Hono API, and the plugin runtime share one process alongside PostgreSQL 19 and Valkey — one compose.yaml with optional bundled Caddy.',
        },
        {
          tag: 'Supply-Chain Safety',
          title: 'Online install with static review',
          desc: 'Zero code runs before admin approval and no npm install lifecycle scripts. Inspect capabilities and SQL up front, backed by Sigstore provenance and an Ed25519-signed safety list.',
        },
        {
          tag: 'Unified Plugin Model',
          title: 'Built-in and external plugins share one SDK',
          desc: 'Every plugin uses definePlugin with its own PostgreSQL schema, Zod-generated admin forms, X25519-encrypted secrets, UI slots, pages, and 6 replaceable components.',
        },
        {
          tag: 'Forum Experience',
          title: 'Complete forum out of the box',
          desc: 'Two-column reading layout, Markdown & rich text editor, full-text search with Chinese segmentation, OIDC or email auth, DMs, ActivityPub, and built-in i18n.',
        },
      ];

  return (
    <HomeLayout {...baseOptions(locale)}>
      <main className="flex-1">
        {/* Hero */}
        <section className="max-w-6xl mx-auto px-6 pt-14 pb-16 lg:pt-20 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-fd-border bg-fd-card px-3 py-1 text-xs font-mono text-fd-muted-foreground">
                <span className="size-1.5 rounded-full bg-fd-primary" />
                <span>
                  {isZh
                    ? '开源自托管 · Node >= 24 · 插件优先'
                    : 'Open-source · Node >= 24 · Plugin-first'}
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-fd-foreground leading-[1.12]">
                {isZh ? (
                  <>
                    为自托管而生的
                    <span className="text-fd-primary">插件化论坛</span>
                  </>
                ) : (
                  <>
                    A modular, <span className="text-fd-primary">plugin-first</span> self-hosted
                    forum.
                  </>
                )}
              </h1>

              <p className="text-base sm:text-lg text-fd-muted-foreground leading-relaxed max-w-xl">
                {isZh
                  ? '像 Flarum、Koishi 一样自由开发和在线安装插件，同时拥有现代单进程性能与完整社区能力。'
                  : 'Build and install full-stack plugins online without rebuilding your forum — combining single-process simplicity with a complete modern community.'}
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  to={localePath(locale, '/docs/guide/deploy')}
                  className="inline-flex items-center justify-center rounded-lg bg-fd-primary px-5 py-2.5 text-sm font-medium text-fd-primary-foreground hover:opacity-90 transition-opacity"
                >
                  {isZh ? '快速部署' : 'Self-host Pluxum'}
                </Link>
                <Link
                  to={localePath(locale, '/docs/plugins')}
                  className="inline-flex items-center justify-center rounded-lg border border-fd-border bg-fd-card px-5 py-2.5 text-sm font-medium text-fd-foreground hover:bg-fd-accent transition-colors"
                >
                  {isZh ? '开发插件' : 'Build a Plugin'}
                </Link>
                <a
                  href={linksConfig.community}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-medium text-fd-muted-foreground hover:text-fd-foreground transition-colors"
                >
                  {isZh ? '访问在线社区 →' : 'Live Community →'}
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ForumPreviewMock locale={locale} />
            </div>
          </div>
        </section>

        {/* Core Differentiators */}
        <section className="border-t border-fd-border bg-fd-muted/40">
          <div className="max-w-6xl mx-auto px-6 py-16">
            <div className="max-w-2xl mb-10">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-fd-foreground">
                {isZh ? '为什么选择 Pluxum' : 'Designed for operators and plugin authors'}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-fd-muted-foreground">
                {isZh
                  ? '克制的单进程架构，把复杂度留给运行时，把清晰边界留给站长与开发者。'
                  : 'Pragmatic single-process architecture with clean boundaries for hosting, security review, and full-stack extensibility.'}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {features.map((f) => (
                <div
                  key={f.title}
                  className="rounded-xl border border-fd-border bg-fd-card p-6 flex flex-col gap-2"
                >
                  <span className="text-xs font-mono uppercase tracking-wider text-fd-primary">
                    {f.tag}
                  </span>
                  <h3 className="text-lg font-semibold text-fd-foreground">{f.title}</h3>
                  <p className="text-sm text-fd-muted-foreground leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quickstart Tabs */}
        <section className="border-t border-fd-border">
          <div className="max-w-6xl mx-auto px-6 py-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-fd-foreground">
                  {isZh ? '几分钟跑起来，或者写第一个插件' : 'Deploy in minutes, extend in TypeScript'}
                </h2>
                <p className="mt-1 text-sm text-fd-muted-foreground">
                  {isZh
                    ? '从 Docker Compose 上线到发布第一个全栈插件，路径清晰透明。'
                    : 'Switch between self-hosting and the plugin SDK to see how Pluxum feels in practice.'}
                </p>
              </div>
              <div className="inline-flex rounded-lg border border-fd-border bg-fd-muted p-1 self-start">
                <button
                  type="button"
                  onClick={() => setTab('deploy')}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    tab === 'deploy'
                      ? 'bg-fd-card text-fd-foreground shadow-sm'
                      : 'text-fd-muted-foreground hover:text-fd-foreground'
                  }`}
                >
                  {isZh ? '3 分钟部署' : 'Self-host'}
                </button>
                <button
                  type="button"
                  onClick={() => setTab('plugin')}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    tab === 'plugin'
                      ? 'bg-fd-card text-fd-foreground shadow-sm'
                      : 'text-fd-muted-foreground hover:text-fd-foreground'
                  }`}
                >
                  {isZh ? '写一个插件' : 'Write a plugin'}
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-fd-border bg-fd-card overflow-hidden">
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-fd-border bg-fd-muted">
                <span className="text-xs font-mono text-fd-muted-foreground">
                  {tab === 'deploy' ? 'shell' : 'src/index.ts'}
                </span>
                <CopyButton
                  text={tab === 'deploy' ? DEPLOY_SNIPPET : PLUGIN_SNIPPET}
                  locale={locale}
                />
              </div>
              <pre className="p-5 overflow-x-auto text-xs sm:text-sm font-mono leading-relaxed text-fd-foreground">
                <code>{tab === 'deploy' ? DEPLOY_SNIPPET : PLUGIN_SNIPPET}</code>
              </pre>
            </div>
          </div>
        </section>

        {/* Plugin Directory Preview */}
        <section className="border-t border-fd-border bg-fd-muted/40">
          <div className="max-w-6xl mx-auto px-6 py-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-fd-foreground">
                  {isZh ? '官方插件目录' : 'Plugin Directory'}
                </h2>
                <p className="mt-1 text-sm text-fd-muted-foreground">
                  {isZh
                    ? '由静态注册表 registry.pluxum.dev 驱动，所有上架版本均经 provenance 校验与人工审阅。'
                    : 'Backed by the static registry at registry.pluxum.dev — verified with Sigstore provenance and human review.'}
                </p>
              </div>
              <Link
                to={localePath(locale, '/plugins')}
                className="text-sm font-medium text-fd-primary hover:underline underline-offset-4"
              >
                {isZh ? '浏览全部插件 →' : 'Browse directory →'}
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {plugins.map((plugin) => (
                <Link
                  key={plugin.id}
                  to={localePath(locale, `/plugins/${plugin.id}`)}
                  className="group rounded-xl border border-fd-border bg-fd-card p-5 hover:border-fd-primary/60 transition-colors flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <h3 className="font-semibold text-fd-foreground group-hover:text-fd-primary transition-colors">
                        {pickLocalized(plugin.title, locale, plugin.id)}
                      </h3>
                      <span className="text-xs font-mono text-fd-muted-foreground">
                        v{plugin.version}
                      </span>
                    </div>
                    <p className="text-xs font-mono text-fd-muted-foreground mb-2.5">
                      {plugin.package}
                    </p>
                    <p className="text-sm text-fd-muted-foreground line-clamp-2">
                      {plugin.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-xs pt-2 border-t border-fd-border/70">
                    <span className="text-fd-primary font-mono">
                      {plugin.reviewed ? (isZh ? '已审阅' : 'Reviewed') : 'Unreviewed'}
                    </span>
                    {plugin.category && (
                      <span className="px-2 py-0.5 rounded bg-fd-muted text-fd-muted-foreground">
                        {plugin.category}
                      </span>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-fd-border">
          <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-sm text-fd-muted-foreground">
            <div className="space-y-1">
              <div className="font-medium text-fd-foreground">Pluxum</div>
              <p className="text-xs">
                {isZh
                  ? '主程序与内置插件采用 AGPL-3.0；@pluxum/{domain,sdk,ui} 采用 MIT 许可。'
                  : 'Core & built-in plugins: AGPL-3.0 · @pluxum/{domain,sdk,ui}: MIT.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs">
              <Link to={localePath(locale, '/docs')} className="hover:text-fd-foreground">
                {isZh ? '文档' : 'Docs'}
              </Link>
              <Link to={localePath(locale, '/plugins')} className="hover:text-fd-foreground">
                {isZh ? '插件目录' : 'Directory'}
              </Link>
              <a href="/llms.txt" className="hover:text-fd-foreground font-mono">
                llms.txt
              </a>
              <a
                href={linksConfig.community}
                target="_blank"
                rel="noreferrer"
                className="hover:text-fd-foreground"
              >
                discuss.pluxum.dev
              </a>
              <a
                href={linksConfig.githubOrg}
                target="_blank"
                rel="noreferrer"
                className="hover:text-fd-foreground"
              >
                GitHub
              </a>
            </div>
          </div>
        </footer>
      </main>
    </HomeLayout>
  );
}
