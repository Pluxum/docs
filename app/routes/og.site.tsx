import type { Route } from './+types/og.site';
import { generatePluxumOGImage } from '@/lib/og';
import { localePath, resolveLocale } from '@/lib/i18n';
import { loadRegistryPlugin, pickLocalized } from '@/lib/registry';

export async function loader({ params }: Route.LoaderArgs) {
  const raw = (params['*'] ?? '')
    .split('/')
    .filter((v) => v.length > 0);

  if (raw.length < 2 || raw[raw.length - 1] !== 'image.webp') {
    throw new Response(undefined, { status: 404 });
  }

  const locale = resolveLocale(raw[0]);
  const isZh = locale === 'zh';
  const rest = raw.slice(1, -1);

  if (rest.length === 0) {
    return generatePluxumOGImage({
      title: isZh ? '又一个模块化自托管论坛' : 'Yet another modular self-hosted forum',
      description: isZh
        ? '单进程运行，后台在线装卸模块，基于 Node.js、PostgreSQL 与 Valkey。'
        : 'One Node.js process, online module installs from Admin, powered by PostgreSQL and Valkey.',
      badge: isZh ? '开源自托管' : 'Open Source',
      areaLabel: '',
      routePath: localePath(locale, '/'),
      locale,
    });
  }

  if (rest.length === 1 && rest[0] === 'plugins') {
    return generatePluxumOGImage({
      title: isZh ? 'Pluxum 模块目录' : 'Pluxum Module Catalog',
      description: isZh
        ? '浏览官方模块目录中的已审阅模块，查看能力声明、SQL 迁移与安装方式。'
        : 'Browse reviewed modules in the official Module Catalog with capabilities and Sigstore verification.',
      badge: isZh ? '模块目录' : 'Module Catalog',
      areaLabel: isZh ? '模块目录' : 'Modules',
      routePath: localePath(locale, '/plugins'),
      footerMeta: 'registry.pluxum.dev',
      locale,
    });
  }

  if (rest.length === 2 && rest[0] === 'plugins') {
    const plugin = await loadRegistryPlugin(rest[1]);
    if (!plugin) throw new Response(undefined, { status: 404 });

    const title = pickLocalized(plugin.title, locale, plugin.id);
    const status = plugin.reviewed
      ? isZh
        ? '已审阅'
        : 'Reviewed'
      : isZh
        ? '待审阅'
        : 'Pending';

    return generatePluxumOGImage({
      title,
      description: plugin.description,
      badge: `v${plugin.version} · ${status}`,
      areaLabel: isZh ? '模块' : 'Module',
      routePath: localePath(locale, `/plugins/${plugin.id}`),
      footerMeta: plugin.package,
      locale,
    });
  }

  throw new Response(undefined, { status: 404 });
}
