import type { Route } from './+types/plugins';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { Link, useLocation } from 'react-router';
import { useEffect, useMemo, useState } from 'react';
import { baseOptions } from '@/lib/layout.shared';
import { localeFromPathname, localePath } from '@/lib/i18n';
import { advisoryBadge } from '@/lib/advisory';
import {
  FALLBACK_INDEX,
  fetchLiveRegistryIndex,
  loadRegistryIndex,
  pickLocalized,
  type MarketIndex,
} from '@/lib/registry';
import { absoluteUrl, appName, getSiteImageUrl, linksConfig } from '@/lib/shared';

export async function loader({ request }: Route.LoaderArgs) {
  const locale = localeFromPathname(new URL(request.url).pathname);
  const { index, live } = await loadRegistryIndex();
  return { locale, index, live };
}

export async function clientLoader({ request, serverLoader }: Route.ClientLoaderArgs) {
  const locale = localeFromPathname(new URL(request.url).pathname);
  const liveIndex = await fetchLiveRegistryIndex();
  if (liveIndex) {
    return { locale, index: liveIndex, live: true };
  }
  try {
    return await serverLoader();
  } catch {
    return { locale, index: FALLBACK_INDEX, live: false };
  }
}

export function meta({ loaderData }: Route.MetaArgs) {
  const locale = loaderData?.locale ?? 'en';
  const isZh = locale === 'zh';
  const title = `${isZh ? '模块目录' : 'Module Catalog'} | ${appName}`;
  const description = isZh
    ? '浏览 Pluxum 官方模块目录，查看能力声明、安全提示与安装方式。'
    : 'Browse the official Pluxum Module Catalog: capabilities, safety advisories, and install info.';
  const ogImage = absoluteUrl(getSiteImageUrl(locale, ['plugins']).url);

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

export default function ModuleCatalog({ loaderData }: Route.ComponentProps) {
  const [liveIndex, setLiveIndex] = useState<MarketIndex | null>(null);
  const index =
    liveIndex && liveIndex.generatedAt >= loaderData.index.generatedAt
      ? liveIndex
      : loaderData.index;
  const { pathname } = useLocation();
  const locale = localeFromPathname(pathname);
  const isZh = locale === 'zh';
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    let active = true;
    void fetchLiveRegistryIndex().then((fresh) => {
      if (active && fresh) {
        setLiveIndex(fresh);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const item of index.items) {
      if (item.category) set.add(item.category);
    }
    return ['all', ...Array.from(set).sort()];
  }, [index.items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return index.items.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (!q) return true;
      const localizedTitle = pickLocalized(item.title, locale, item.id).toLowerCase();
      return (
        localizedTitle.includes(q) ||
        item.id.toLowerCase().includes(q) ||
        item.package.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      );
    });
  }, [index.items, locale, query, selectedCategory]);

  return (
    <HomeLayout {...baseOptions(locale)}>
      <main className="max-w-7xl w-full mx-auto px-6 py-12 flex-1">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-fd-border">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-wider text-fd-primary">
              registry.pluxum.dev
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-fd-foreground">
              {isZh ? 'Pluxum 模块目录' : 'Pluxum Module Catalog'}
            </h1>
            <p className="text-sm sm:text-base text-fd-muted-foreground">
              {isZh
                ? '这里展示官方模块目录收录的模块，目录不审代码，出过问题的会标出来。安装时站点会直接从 npm 下载并独立校验 Sigstore provenance 与 SQL 迁移。'
                : 'Modules are listed without code review, and the ones with known problems are flagged. Pluxum downloads tarballs directly from npm and verifies Sigstore provenance independently before install.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              to={localePath(locale, '/docs/plugins/publishing')}
              className="inline-flex h-9 items-center rounded-[2px] bg-fd-primary px-4 text-sm font-medium text-fd-primary-foreground hover:opacity-90 transition-opacity"
            >
              {isZh ? '提交模块' : 'Submit a module'}
            </Link>
            <a
              href={`${linksConfig.registry}/index.json`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center rounded-[2px] border border-fd-border bg-fd-card px-3.5 text-xs font-mono text-fd-muted-foreground hover:text-fd-foreground hover:bg-fd-accent transition-colors"
            >
              index.json
            </a>
          </div>
        </div>

        {/* Search & Category filters */}
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between py-6">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isZh
                ? '搜索模块名、npm 包名或描述…'
                : 'Search modules by name, package, or description…'
            }
            className="w-full sm:max-w-sm rounded-[2px] border border-fd-border bg-fd-card px-3.5 py-2 text-sm text-fd-foreground placeholder:text-fd-muted-foreground focus:outline-none focus:border-fd-primary"
          />
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-[2px] text-xs font-medium border transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'border-fd-primary bg-fd-primary/15 text-fd-primary'
                    : 'border-fd-border bg-fd-card text-fd-muted-foreground hover:text-fd-foreground'
                }`}
              >
                {cat === 'all' ? (isZh ? '全部' : 'All') : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        {filtered.length === 0 ? (
          <div className="rounded-[2px] border border-fd-border bg-fd-card p-10 text-center text-sm text-fd-muted-foreground">
            {isZh ? '没有匹配的模块。' : 'No matching modules found.'}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((item) => {
              const advisory = item.advisory ? advisoryBadge(item.advisory, isZh) : null;
              return (
                <Link
                  key={item.id}
                  to={localePath(locale, `/plugins/${item.id}`)}
                  className="group rounded-[2px] border border-fd-border bg-fd-card p-5 hover:border-fd-primary/60 transition-colors flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="text-base font-semibold text-fd-foreground group-hover:text-fd-primary transition-colors">
                        {pickLocalized(item.title, locale, item.id)}
                      </h2>
                      <span className="text-xs font-mono text-fd-muted-foreground shrink-0">
                        v{item.version}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-mono text-fd-muted-foreground">
                      {item.package}
                    </p>
                    <p className="mt-3 text-sm text-fd-muted-foreground leading-relaxed line-clamp-3">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-fd-border/70 text-xs">
                    {item.category && (
                      <span className="px-2 py-0.5 rounded-[2px] bg-fd-muted text-fd-muted-foreground">
                        {item.category}
                      </span>
                    )}
                    {item.engine && (
                      <span className="font-mono text-fd-muted-foreground">
                        SDK {item.engine}
                      </span>
                    )}
                    {advisory && (
                      <span
                        className={`px-2 py-0.5 rounded-[2px] border font-medium ${advisory.cls}`}
                      >
                        {advisory.label}
                      </span>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </main>
    </HomeLayout>
  );
}
