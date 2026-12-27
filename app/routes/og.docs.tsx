import type { Route } from './+types/og.docs';
import { generatePluxumOGImage } from '@/lib/og';
import { source } from '@/lib/source';
import { i18n, resolveLocale, type Locale } from '@/lib/i18n';

function sectionBadge(slugs: string[], locale: Locale): string {
  const isZh = locale === 'zh';
  switch (slugs[0]) {
    case 'guide':
      return isZh ? '自托管指南' : 'Guide';
    case 'plugins':
      return isZh ? '模块 SDK' : 'Module SDK';
    case 'reference':
      return isZh ? '参考手册' : 'Reference';
    default:
      return isZh ? '文档概览' : 'Overview';
  }
}

export function loader({ params }: Route.LoaderArgs) {
  const raw = (params['*'] ?? '')
    .split('/')
    .filter((v) => v.length > 0)
    .slice(0, -1);

  let locale: Locale = i18n.defaultLanguage;
  let slugs = raw;
  if (raw.length > 0 && i18n.languages.includes(raw[0] as Locale)) {
    locale = resolveLocale(raw[0]);
    slugs = raw.slice(1);
  }

  const page = source.getPage(slugs, locale) ?? source.getPage(raw);
  if (!page) throw new Response(undefined, { status: 404 });

  const resolvedLocale = resolveLocale(page.locale);
  return generatePluxumOGImage({
    title: page.data.title,
    description: page.data.description,
    badge: sectionBadge(page.slugs, resolvedLocale),
    areaLabel: resolvedLocale === 'zh' ? '文档' : 'Docs',
    routePath: page.url,
    locale: resolvedLocale,
  });
}
