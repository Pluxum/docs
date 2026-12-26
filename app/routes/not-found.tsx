import type { Route } from './+types/not-found';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { Link, useLocation } from 'react-router';
import { baseOptions } from '@/lib/layout.shared';
import { localeFromPathname, localePath } from '@/lib/i18n';
import { appName } from '@/lib/shared';

export function meta({ location }: Route.MetaArgs) {
  const isZh = localeFromPathname(location.pathname) === 'zh';
  return [{ title: `${isZh ? '页面未找到' : 'Not Found'} | ${appName}` }];
}

export default function NotFound() {
  const { pathname } = useLocation();
  const locale = localeFromPathname(pathname);
  const isZh = locale === 'zh';

  return (
    <HomeLayout {...baseOptions(locale)}>
      <div className="px-6 py-24 flex flex-col items-center justify-center text-center flex-1">
        <p className="text-xs font-mono uppercase tracking-widest text-fd-primary mb-2">404</p>
        <h1 className="text-2xl font-bold tracking-tight mb-2 text-fd-foreground">
          {isZh ? '页面未找到' : 'Page not found'}
        </h1>
        <p className="text-fd-muted-foreground mb-6 max-w-md text-sm sm:text-base">
          {isZh
            ? '你访问的文档或模块页面不存在，可能已移动或尚未创建。'
            : 'The documentation or module page you are looking for does not exist.'}
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link
            className="inline-flex h-9 items-center text-sm bg-fd-primary text-fd-primary-foreground rounded-[2px] font-medium px-4 hover:opacity-90 transition-opacity"
            to={localePath(locale, '/docs')}
          >
            {isZh ? '前往文档' : 'Open Docs'}
          </Link>
          <Link
            className="inline-flex h-9 items-center text-sm border border-fd-border bg-fd-card text-fd-foreground rounded-[2px] font-medium px-4 hover:bg-fd-accent transition-colors"
            to={localePath(locale, '/')}
          >
            {isZh ? '返回首页' : 'Back to Home'}
          </Link>
        </div>
      </div>
    </HomeLayout>
  );
}
