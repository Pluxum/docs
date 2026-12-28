import type { Route } from './+types/home';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { Link, useLocation } from 'react-router';
import { useEffect, useState, type ReactNode } from 'react';
import { baseOptions } from '@/lib/layout.shared';
import { localeFromPathname, localePath, type Locale } from '@/lib/i18n';
import { advisoryBadge } from '@/lib/advisory';
import {
  fetchLiveRegistryIndex,
  getCachedLiveRegistryIndex,
  loadRegistryIndex,
  pickLocalized,
  type MarketEntry,
} from '@/lib/registry';
import { absoluteUrl, appName, getSiteImageUrl, linksConfig } from '@/lib/shared';
import { PluxumPreview } from '@/components/home/pluxum-preview';
import {
  AiNativeVisual,
  ForkVisual,
  ForumWeatherVisual,
  LiveThreadVisual,
  ModuleArchitectureVisual,
  ModuleReviewVisual,
  SingleProcessDiagram,
  SplitPaneSearchVisual,
  TopicsNotesVisual,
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

export async function clientLoader({ request, serverLoader }: Route.ClientLoaderArgs) {
  const locale = localeFromPathname(new URL(request.url).pathname);
  const cached = getCachedLiveRegistryIndex();
  if (cached) {
    return {
      locale,
      modules: cached.items.slice(0, 6),
    };
  }
  return await serverLoader();
}

export function meta({ loaderData }: Route.MetaArgs) {
  const locale = loaderData?.locale ?? 'en';
  const isZh = locale === 'zh';
  const title = isZh
    ? `${appName} — 又一个模块化自托管论坛`
    : `${appName} — Yet another modular self-hosted forum`;
  const description = isZh
    ? '一个进程，后台在线装卸模块，装炸了也只炸你自己的服务器。'
    : 'One process, online module installs from Admin, and only ever breaks your own server.';
  const ogImage = absoluteUrl(getSiteImageUrl(locale).url);

  return [
    { title },
    { name: 'description', content: description },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: appName },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:image', content: ogImage },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description },
    { name: 'twitter:image', content: ogImage },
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
  const [liveModules, setLiveModules] = useState<MarketEntry[] | null>(null);
  const modules = liveModules ?? loaderData.modules;
  const { pathname } = useLocation();
  const locale = localeFromPathname(pathname);
  const isZh = locale === 'zh';
  const [tab, setTab] = useState<'deploy' | 'module'>('deploy');

  useEffect(() => {
    let active = true;
    void fetchLiveRegistryIndex().then((fresh) => {
      if (active && fresh) {
        setLiveModules(fresh.items.slice(0, 6));
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const features: FeatureRow[] = isZh
    ? [
        {
          title: '假装在工作',
          desc: '左边列表，右边正文，两个侧栏都能收起，收干净之后从背后看很像在紧急排查线上问题。按 ⌘K 直接搜中文，省得承认自己翻了二十分钟。',
          visual: <SplitPaneSearchVisual locale={locale} />,
        },
        {
          title: '先看清楚再后悔',
          desc: '能力声明、SQL 迁移、Sigstore 签名，批准之前全摊给你看，模块代码一行不跑。批准之后它就和论坛住一个进程了，所以那个按钮说是按钮，实际上是结婚。',
          visual: <ModuleReviewVisual locale={locale} />,
        },
        {
          title: '微服务（1 个）',
          desc: '网页、API、模块全挤在一个 Node 进程里。服务发现靠 import，链路追踪靠往上翻日志，PostgreSQL 和 Valkey 住隔壁，你的 2C2G 小鸡还能腾出点内存专心吃灰。',
          visual: <SingleProcessDiagram locale={locale} />,
        },
        {
          title: '模块生态™',
          desc: '插槽、路由、独立 Schema、Zod 后台表单全走同一套 SDK，内置功能也不例外，凭据顺手套层 X25519 防止你截图提 Issue 时把密钥一起开源。生态目前竞争很小，写一个下午就能当头部开发者。',
          visual: <ModuleArchitectureVisual locale={locale} />,
        },
      ]
    : [
        {
          title: 'Looks like work',
          desc: 'Threads on the left, post on the right, both sidebars fold away. From behind it passes for an incident review. Press ⌘K for CJK search, and never admit you scrolled for twenty minutes.',
          visual: <SplitPaneSearchVisual locale={locale} />,
        },
        {
          title: 'Read first, regret later',
          desc: "Capabilities, SQL migrations, and the Sigstore signature are laid out before approval, and none of the module's code runs. After approval it shares a process with your forum. The button is legally a button and emotionally a marriage.",
          visual: <ModuleReviewVisual locale={locale} />,
        },
        {
          title: 'Microservices (1)',
          desc: 'Web, API, and modules share one Node process. Service discovery is import, distributed tracing is scrolling up, and PostgreSQL and Valkey live next door. Plenty of RAM left for doing nothing.',
          visual: <SingleProcessDiagram locale={locale} />,
        },
        {
          title: 'The module ecosystem™',
          desc: "Slots, routes, isolated schemas, and Zod admin forms share one SDK with the built-in features, with X25519 encryption so you're less likely to open-source your API key in a bug screenshot. Competition is light. One afternoon makes you a leading developer.",
          visual: <ModuleArchitectureVisual locale={locale} />,
        },
      ];

  // Two rows of two, then the last one across the full width.
  const builtIns: FeatureRow[] = isZh
    ? [
        {
          title: '标题可以不要',
          desc: '有正经事发主题，没正经事发动态。大部分时候是后者。',
          visual: <TopicsNotesVisual locale={locale} />,
        },
        {
          title: '歪楼另开一桌',
          desc: '哪层带歪的，就从哪层另开一帖。两头挂着链接，方便日后追责。',
          visual: <ForkVisual locale={locale} />,
        },
        {
          title: 'F5 可以退休了',
          desc: '现场帖的新回复自己往外蹦。散场自动交纪要，没人需要假装记过笔记。',
          visual: <LiveThreadVisual locale={locale} />,
        },
        {
          title: '版块天气预报',
          desc: '哪个版块在长草，发帖前就知道。自问自答刷一百楼，也只给报多云。',
          visual: <ForumWeatherVisual locale={locale} />,
        },
        {
          title: '真人可选',
          desc: 'AI 替你读帖，Bot 替你回帖，账单还是你的。',
          visual: <AiNativeVisual locale={locale} />,
        },
      ]
    : [
        {
          title: 'Title optional',
          desc: 'Threads for things that matter, notes for everything else. It is mostly everything else.',
          visual: <TopicsNotesVisual locale={locale} />,
        },
        {
          title: 'Take it outside',
          desc: 'Fork from the exact floor where it went wrong. Both ends stay linked, for the inquiry.',
          visual: <ForkVisual locale={locale} />,
        },
        {
          title: 'Retire your F5 key',
          desc: 'Live replies show up on their own. Afterwards the thread posts the minutes, so nobody has to pretend they took notes.',
          visual: <LiveThreadVisual locale={locale} />,
        },
        {
          title: 'Cloudy with replies',
          desc: 'Spot the dead boards before you post in one. A hundred replies to yourself is still only Cloudy.',
          visual: <ForumWeatherVisual locale={locale} />,
        },
        {
          title: 'Humans optional',
          desc: 'AI reads the threads, bots write the replies, and the bill is still yours.',
          visual: <AiNativeVisual locale={locale} />,
        },
      ];

  return (
    <HomeLayout {...baseOptions(locale)}>
      <main className="flex-1">
        {/* Hero */}
        <section className="max-w-7xl mx-auto px-6 pt-12 pb-16 lg:pt-14 lg:pb-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-fd-foreground">
                {isZh ? (
                  <>
                    <span className="text-fd-primary">又一个</span>论坛™
                  </>
                ) : (
                  <>
                    <span className="text-fd-primary">Yet another</span> forum™
                  </>
                )}
              </h1>
              <p className="text-sm sm:text-base text-fd-muted-foreground">
                {isZh
                  ? '很显然世界并不缺论坛。这个能在后台装模块，大部分代码还是 AI 自信满满写的，装炸了也只炸你自己的服务器。'
                  : 'The world was not short of forums. This one installs modules from Admin, was mostly written by very confident AI, and only ever breaks your own server.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={linksConfig.community}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-9 items-center justify-center rounded-[2px] bg-fd-primary px-4 text-sm font-medium text-fd-primary-foreground hover:opacity-90 transition-opacity"
              >
                {isZh ? '在线体验' : 'Live Demo'}
              </a>
              <Link
                to={localePath(locale, '/docs/guide/deploy')}
                className="inline-flex h-9 items-center justify-center rounded-[2px] border border-fd-border bg-fd-card px-4 text-sm font-medium text-fd-foreground hover:bg-fd-accent transition-colors"
              >
                {isZh ? '快速部署' : 'Self-host'}
              </Link>
              <Link
                to={localePath(locale, '/docs/plugins')}
                className="inline-flex h-9 items-center justify-center rounded-[2px] border border-fd-border bg-fd-card px-4 text-sm font-medium text-fd-foreground hover:bg-fd-accent transition-colors"
              >
                {isZh ? '开发模块' : 'Build a Module'}
              </Link>
            </div>
          </div>

          {/* Full-width authentic Pluxum desktop UI showcase */}
          <div className="mt-8 lg:mt-10">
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

        {/* Built-in forum features, packed tighter than the rows above */}
        <section className="border-t border-fd-border">
          <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
            <div className="mb-8">
              <h2 className="text-2xl font-bold tracking-tight text-fd-foreground">
                {isZh ? '装好就有的' : 'In the box'}
              </h2>
              <p className="mt-1 text-sm text-fd-muted-foreground">
                {isZh ? '人还没来，功能先到齐了。' : 'No modules needed. The features showed up before the users did.'}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-10">
              {builtIns.map((feature, index) => {
                const wide = index === builtIns.length - 1;
                return (
                  <div
                    key={feature.title}
                    className={`min-w-0 gap-4 ${
                      wide
                        ? 'grid grid-cols-1 lg:col-span-2 lg:grid-cols-12 lg:gap-6 lg:items-center'
                        : 'flex flex-col'
                    }`}
                  >
                    <div className={`space-y-1.5 ${wide ? 'lg:col-span-4' : ''}`}>
                      <h3 className="text-lg font-bold tracking-tight text-fd-foreground">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-fd-muted-foreground leading-relaxed">
                        {feature.desc}
                      </p>
                    </div>
                    <div className={`min-w-0 ${wide ? 'lg:col-span-8' : 'flex-1'}`}>
                      {feature.visual}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Quickstart Tabs */}
        <section className="border-t border-fd-border bg-fd-muted/35">
          <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-fd-foreground">
                  {isZh ? '快速上手™' : 'Quickstart™'}
                </h2>
                <p className="mt-1 text-sm text-fd-muted-foreground">
                  {isZh
                    ? '复制，粘贴，改密码。全程唯一需要动脑的地方是别把密码填成 123456。'
                    : 'Copy, paste, change the password. The one step requiring thought is not typing 123456.'}
                </p>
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
        <section className="border-t border-fd-border">
          <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-fd-foreground">
                  {isZh ? '模块目录' : 'Module Catalog'}
                </h2>
                <p className="mt-1 text-sm text-fd-muted-foreground">
                  {isZh
                    ? '没人替你读代码。出过事的会挂上牌子，没挂牌子只说明还没出事，装之前自己看一眼。'
                    : 'Nobody reads the code for you. Modules that caused trouble wear a sign. No sign only means no trouble yet, so look before you install.'}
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
                    {item.advisory ? (
                      <span
                        className={`px-2 py-0.5 rounded-[2px] border font-medium ${advisoryBadge(item.advisory, isZh).cls}`}
                      >
                        {advisoryBadge(item.advisory, isZh).label}
                      </span>
                    ) : (
                      <span className="font-mono text-fd-muted-foreground">SDK {item.engine}</span>
                    )}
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
