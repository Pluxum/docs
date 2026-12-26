import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { type Locale, localePath } from './i18n';
import { linksConfig } from './shared';

function BrandLogo() {
  return (
    <span className="inline-flex items-center">
      <img
        src="/brand/lockup-on-light.svg"
        alt="Pluxum"
        className="h-6 w-auto dark:hidden"
      />
      <img
        src="/brand/lockup-on-dark.svg"
        alt="Pluxum"
        className="hidden h-6 w-auto dark:block"
      />
    </span>
  );
}

export function baseOptions(locale: Locale = 'en'): BaseLayoutProps {
  const isZh = locale === 'zh';

  return {
    nav: {
      title: <BrandLogo />,
      url: localePath(locale, '/'),
    },
    links: [
      {
        text: isZh ? '指南' : 'Guide',
        url: localePath(locale, '/docs/guide'),
        active: 'nested-url',
      },
      {
        text: isZh ? '模块开发' : 'Module SDK',
        url: localePath(locale, '/docs/plugins'),
        active: 'nested-url',
      },
      {
        text: isZh ? '参考' : 'Reference',
        url: localePath(locale, '/docs/reference'),
        active: 'nested-url',
      },
      {
        text: isZh ? '模块目录' : 'Module Catalog',
        url: localePath(locale, '/plugins'),
        active: 'nested-url',
      },
      {
        text: isZh ? '社区' : 'Community',
        url: linksConfig.community,
        external: true,
      },
    ],
    githubUrl: linksConfig.githubMain,
  };
}

export function docsOptions(locale: Locale = 'en'): BaseLayoutProps {
  return {
    nav: {
      title: <BrandLogo />,
      url: localePath(locale, '/'),
    },
    links: [],
    githubUrl: linksConfig.githubMain,
  };
}
