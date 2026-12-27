import type { Route } from './+types/home';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { Link, useLocation } from 'react-router';
import { useState, type ReactNode } from 'react';
import { baseOptions } from '@/lib/layout.shared';
import { localeFromPathname, localePath, type Locale } from '@/lib/i18n';
import { loadRegistryIndex, pickLocalized } from '@/lib/registry';
import { appName, linksConfig } from '@/lib/shared';
import { PluxumPreview } from '@/components/home/pluxum-preview';
import {
  ModuleArchitectureVisual,
  ModuleReviewVisual,
  SingleProcessDiagram,
  SplitPaneSearchVisual,
} from '@/components/home/feature-visuals';

const DEPLOY_SNIPPET = `mkdir pluxum && cd pluxum
curl -fsSLO https://raw.githubusercontent.com/Pluxum/pluxum/main/compose.yaml
curl -fsSL https://raw.githubusercontent.com/Pluxum/pluxum/main/.env.example -o .env

# Edit PLUXUM_DOMAIN and POSTGRES_PASSWORD in .env, then start with bundled Caddy:
docker compose --profile caddy up -d`;

const MODULE_SNIPPET = `import { definePlugin } from '@pluxum/sdk'
import type {} from '@pluxum/sdk/forum'
import { Result } from 'better-result'
import { z } from 'zod'

const BannerConfig = z.object({
  message: z.string().default('Welcome to our community!').meta({ title: 'Banner message' }),
})

export default class BannerModule extends definePlugin({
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
    modules: index.items.slice(0, 6),
  };
}

export function meta({ loaderData }: Route.MetaArgs) {
  const isZh = loaderData?.locale === 'zh';
  return [
    {
      title: isZh
        ? `${appName} — 现代模块化自托管论坛`
        : `${appName} — Modular self-hosted forum`,
    },
    {
      name: 'description',
      content: isZh
        ? '单进程自托管、在线安全安装模块、双栏流式阅读的现代开源论坛。'
        : 'A modular self-hosted forum with split-pane reading, static module review, and single-process deployment.',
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
      className="rounded-[2px] border border-fd-border bg-fd-background px-2.5 py-1 font-mono text-xs text-fd-muted-foreground hover:bg-fd-accent hover:text-fd-foreground transition-colors cursor-pointer"
    >
      {copied ? (locale === 'zh' ? '已复制' : 'Copied') : locale === 'zh' ? '复制' : 'Copy'}
    </button>
  );
}

interface FeatureRow {
  title: string;
  desc: string;
  visual: ReactNode;
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const { modules } = loaderData;
  const { pathname } = useLocation();
  const locale = localeFromPathname(pathname);
  const isZh = locale === 'zh';
  const [tab, setTab] = useState<'deploy' | 'module'>('deploy');

  const features: FeatureRow[] = isZh
    ? [
        {
          title: '双栏流式阅读',
          desc: '列表与正文同屏展开，两列侧栏均可按需收起，配合 ⌘K 快速跳转检索。',
          visual: <SplitPaneSearchVisual locale={locale} />,
        },
        {
          title: '静态安全审查',
          desc: '确认前零代码执行，安装前直接查看能力声明、SQL 迁移与 Sigstore 签名。',
          visual: <ModuleReviewVisual locale={locale} />,
        },
        {
          title: '单进程自托管',
          desc: 'SSR、API 与模块运行时合一，一份 compose.yaml 即可上线。',
          visual: <SingleProcessDiagram locale={locale} />,
        },
        {
          title: '全栈同构模块',
          desc: 'UI 插槽、独立页面、隔离 Schema 与后台表单共享同一套 SDK。',
          visual: <ModuleArchitectureVisual locale={locale} />,
        },
      ]
    : [
        {
          title: 'Split-pane reading',
          desc: 'Read threads beside the feed with two collapsible columns and ⌘K search.',
          visual: <SplitPaneSearchVisual locale={locale} />,
        },
        {
          title: 'Static security review',
          desc: 'Inspect capabilities, SQL migrations, and Sigstore provenance before any code runs.',
          visual: <ModuleReviewVisual locale={locale} />,
        },
        {
          title: 'Single-process self-hosting',
          desc: 'Run SSR, API, and modules in one Node.js process with a single compose.yaml.',
          visual: <SingleProcessDiagram locale={locale} />,
        },
        {
          title: 'Full-stack modules',
          desc: 'Extend UI slots, routes, isolated schemas, and admin forms with one SDK.',
          visual: <ModuleArchitectureVisual locale={locale} />,
        },
      ];

  return (
    <HomeLayout {...baseOptions(locale)}>
      <main className="flex-1">
        {/* Hero */}
        <section className="max-w-7xl mx-auto px-6 pt-12 pb-16 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <div className="lg:col-span-7">
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-fd-foreground leading-[1.1]">
                {isZh ? (
                  <>
                    为现代社区打造的
                    <span className="text-fd-primary">模块化</span>自托管论坛。
                  </>
                ) : (
                  <>
                    A <span className="text-fd-primary">modular</span> self-hosted forum built for
                    modern communities.
                  </>
                )}
              </h1>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <p className="text-base text-fd-muted-foreground leading-relaxed">
                {isZh
                  ? '单进程轻量部署，在线安全装卸全栈模块，开箱即享双栏阅读体验。'
                  : 'Install full-stack modules online without rebuilding — single-process simplicity with a modern split-pane forum.'}
              </p>

              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  to={localePath(locale, '/docs/guide/deploy')}
                  className="inline-flex h-9 items-center justify-center rounded-[2px] bg-fd-primary px-4 text-sm font-medium text-fd-primary-foreground hover:opacity-90 transition-opacity"
                >
                  {isZh ? '快速部署' : 'Self-host Pluxum'}
                </Link>
                <Link
                  to={localePath(locale, '/docs/plugins')}
                  className="inline-flex h-9 items-center justify-center rounded-[2px] border border-fd-border bg-fd-card px-4 text-sm font-medium text-fd-foreground hover:bg-fd-accent transition-colors"
                >
                  {isZh ? '开发模块' : 'Build a Module'}
                </Link>
              </div>
            </div>
          </div>

          {/* Full-width authentic Pluxum desktop UI showcase */}
          <div className="mt-10 lg:mt-12">
            <PluxumPreview locale={locale} />
          </div>
        </section>

        {/* Minimalist Visual Feature Showcase */}
        <section className="border-t border-fd-border bg-fd-muted/35">
          <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20 space-y-12 lg:space-y-16">
            {features.map((feature, index) => {
              const visualFirst = index % 2 === 1;
              return (
                <div
                  key={feature.title}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center"
                >
                  <div
                    className={`lg:col-span-4 space-y-2 ${
                      visualFirst ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-fd-foreground">
                      {feature.title}
                    </h2>
                    <p className="text-sm sm:text-base text-fd-muted-foreground leading-relaxed">
                      {feature.desc}
                    </p>
                  </div>

                  <div className={`lg:col-span-8 ${visualFirst ? 'lg:order-1' : 'lg:order-2'}`}>
                    {feature.visual}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Quickstart Tabs */}
        <section className="border-t border-fd-border">
          <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-fd-foreground">
                  {isZh ? '快速上手' : 'Quickstart'}
                </h2>
              </div>
              <div className="inline-flex rounded-[2px] border border-fd-border bg-fd-muted p-0.5 self-start">
                <button
                  type="button"
                  onClick={() => setTab('deploy')}
                  className={`px-3 py-1.5 rounded-[2px] text-xs font-medium transition-colors cursor-pointer ${
                    tab === 'deploy'
                      ? 'bg-fd-card text-fd-foreground'
                      : 'text-fd-muted-foreground hover:text-fd-foreground'
                  }`}
                >
                  {isZh ? '自托管部署' : 'Self-host'}
                </button>
                <button
                  type="button"
                  onClick={() => setTab('module')}
                  className={`px-3 py-1.5 rounded-[2px] text-xs font-medium transition-colors cursor-pointer ${
                    tab === 'module'
                      ? 'bg-fd-card text-fd-foreground'
                      : 'text-fd-muted-foreground hover:text-fd-foreground'
                  }`}
                >
                  {isZh ? '编写模块' : 'Write a module'}
                </button>
              </div>
            </div>

            <div className="rounded-[2px] border border-fd-border bg-fd-card overflow-hidden">
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-fd-border bg-fd-muted">
                <span className="text-xs font-mono text-fd-muted-foreground">
                  {tab === 'deploy' ? 'shell' : 'src/index.ts'}
                </span>
                <CopyButton
                  text={tab === 'deploy' ? DEPLOY_SNIPPET : MODULE_SNIPPET}
                  locale={locale}
                />
              </div>
              <pre className="p-5 overflow-x-auto text-xs sm:text-sm font-mono leading-relaxed text-fd-foreground">
                <code>{tab === 'deploy' ? DEPLOY_SNIPPET : MODULE_SNIPPET}</code>
              </pre>
            </div>
          </div>
        </section>

        {/* Module Catalog Preview */}
        <section className="border-t border-fd-border bg-fd-muted/35">
          <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-fd-foreground">
                  {isZh ? '模块目录' : 'Module Catalog'}
                </h2>
                <p className="mt-1 text-sm text-fd-muted-foreground">
                  {isZh
                    ? '收录经 Sigstore 签名校验与人工审阅的社区模块。'
                    : 'Community modules verified with Sigstore provenance and human review.'}
                </p>
              </div>
              <Link
                to={localePath(locale, '/plugins')}
                className="text-sm font-medium text-fd-primary hover:underline underline-offset-4"
              >
                {isZh ? '浏览全部 →' : 'Browse all →'}
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {modules.map((item) => (
                <Link
                  key={item.id}
                  to={localePath(locale, `/plugins/${item.id}`)}
                  className="group rounded-[2px] border border-fd-border bg-fd-card p-5 hover:border-fd-primary/60 transition-colors flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <h3 className="font-semibold text-fd-foreground group-hover:text-fd-primary transition-colors">
                        {pickLocalized(item.title, locale, item.id)}
                      </h3>
                      <span className="text-xs font-mono text-fd-muted-foreground">
                        v{item.version}
                      </span>
                    </div>
                    <p className="text-xs font-mono text-fd-muted-foreground mb-2.5">
                      {item.package}
                    </p>
                    <p className="text-sm text-fd-muted-foreground line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-xs pt-3 border-t border-fd-border/70">
                    <span className="text-fd-primary font-mono">
                      {item.reviewed ? (isZh ? '已审阅' : 'Reviewed') : isZh ? '待审阅' : 'Pending'}
                    </span>
                    {item.category && (
                      <span className="px-2 py-0.5 rounded-[2px] bg-fd-muted text-fd-muted-foreground">
                        {item.category}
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
          <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <Link to={localePath(locale, '/')} className="inline-flex items-center">
              <img
                src="/brand/lockup-on-light.svg"
                alt="Pluxum"
                className="h-5 w-auto dark:hidden"
              />
              <img
                src="/brand/lockup-on-dark.svg"
                alt="Pluxum"
                className="hidden h-5 w-auto dark:block"
              />
            </Link>

            <nav
              aria-label={isZh ? '页脚导航' : 'Footer navigation'}
              className="flex flex-wrap items-center gap-6 text-sm text-fd-muted-foreground"
            >
              <Link
                to={localePath(locale, '/plugins')}
                className="hover:text-fd-foreground transition-colors"
              >
                {isZh ? '模块目录' : 'Module Catalog'}
              </Link>
              <a
                href={linksConfig.community}
                target="_blank"
                rel="noreferrer"
                className="hover:text-fd-foreground transition-colors"
              >
                {isZh ? '社区' : 'Community'}
              </a>
              <a href="/llms.txt" className="hover:text-fd-foreground transition-colors">
                llms.txt
              </a>
              <a
                href={linksConfig.githubOrg}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="inline-flex size-8 items-center justify-center rounded-[2px] text-fd-muted-foreground hover:bg-fd-accent hover:text-fd-foreground transition-colors"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
              </a>
            </nav>
          </div>
        </footer>
      </main>
    </HomeLayout>
  );
}
