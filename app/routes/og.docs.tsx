import type { Route } from './+types/og.docs';
import { generateOGImage } from 'fumadocs-ui/og/takumi';
import { source } from '@/lib/source';
import { appName } from '@/lib/shared';
import { i18n } from '@/lib/i18n';

export function loader({ params }: Route.LoaderArgs) {
  const raw = (params['*'] ?? '')
    .split('/')
    .filter((v) => v.length > 0)
    .slice(0, -1);

  let locale: string = i18n.defaultLanguage;
  let slugs = raw;
  if (raw.length > 0 && i18n.languages.includes(raw[0] as (typeof i18n.languages)[number])) {
    locale = raw[0];
    slugs = raw.slice(1);
  }

  const page = source.getPage(slugs, locale) ?? source.getPage(raw);
  if (!page) throw new Response(undefined, { status: 404 });

  return generateOGImage({
    title: page.data.title,
    description: page.data.description,
    site: appName,
    format: 'webp',
  });
}
