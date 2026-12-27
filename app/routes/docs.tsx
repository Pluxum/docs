import type { Route } from './+types/docs';
import { useLocation } from 'react-router';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
} from 'fumadocs-ui/layouts/docs/page';
import { buttonVariants } from 'fumadocs-ui/components/ui/button';
import { docsClient, source } from '@/lib/source';
import { docsOptions } from '@/lib/layout.shared';
import { localeFromPathname, type Locale } from '@/lib/i18n';
import { useFumadocsLoader } from 'fumadocs-core/source/client';
import { useMDXComponents } from '@/components/mdx';
import { docsSidebarSlot } from '@/components/docs-sidebar';
import { use } from 'react';
import { absoluteUrl, appName, getPageImageUrl, gitConfig } from '@/lib/shared';

export async function loader({ params, request }: Route.LoaderArgs) {
  const locale = localeFromPathname(new URL(request.url).pathname);
  const slugs = (params['*'] ?? '').split('/').filter((v) => v.length > 0);
  const page = source.getPage(slugs, locale);
  if (!page) throw new Response('Not found', { status: 404 });

  return {
    locale,
    path: page.path,
    title: page.data.title,
    description: page.data.description,
    markdownUrl: `/llms.mdx${page.url}.md`,
    pageTree: await source.serializePageTree(source.getPageTree(locale)),
    imagePath: getPageImageUrl({ slugs: page.slugs, locale: page.locale }).url,
  };
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      fill="currentColor"
      role="img"
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function ExternalLinkIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  );
}

function Content({
  locale,
  path,
  title,
  description,
  markdownUrl,
  imagePath,
}: {
  locale: Locale;
  path: string;
  title: string;
  description?: string;
  markdownUrl: string;
  imagePath: string;
}) {
  const page = docsClient.getPage(path);
  if (!page) throw new Error(`unknown page: ${path}`);

  const { toc } = use(page.load());
  const Mdx = page.body;
  const githubUrl = `https://github.com/${gitConfig.user}/${gitConfig.repo}/blob/${gitConfig.branch}/content/docs/${encodeURI(path)}`;

  const fullTitle = `${title} | ${appName}`;
  const ogImageUrl = absoluteUrl(imagePath);

  return (
    <DocsPage toc={toc}>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:type" content="article" />
      <meta property="og:site_name" content={appName} />
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:image" content={ogImageUrl} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      {description && <meta name="twitter:description" content={description} />}
      <meta name="twitter:image" content={ogImageUrl} />
      <DocsTitle>{title}</DocsTitle>
      <DocsDescription>{description}</DocsDescription>
      <div className="flex flex-row flex-wrap gap-2 items-center border-b -mt-4 pb-6">
        <MarkdownCopyButton markdownUrl={markdownUrl} />
        <a
          href={githubUrl}
          target="_blank"
          rel="noreferrer noopener"
          className={buttonVariants({
            variant: 'secondary',
            size: 'sm',
            className: 'gap-2 [&_svg]:size-3.5 [&_svg]:text-fd-muted-foreground',
          })}
        >
          <GitHubIcon />
          <span>{locale === 'zh' ? '在 GitHub 查看' : 'Open in GitHub'}</span>
          <ExternalLinkIcon className="size-3 opacity-70" />
        </a>
      </div>
      <DocsBody>
        <Mdx components={useMDXComponents()} />
      </DocsBody>
    </DocsPage>
  );
}

export default function Page({ loaderData }: Route.ComponentProps) {
  const { pageTree, locale: loaderLocale, ...page } = useFumadocsLoader(loaderData);
  const { pathname } = useLocation();
  const locale = pathname ? localeFromPathname(pathname) : loaderLocale;

  return (
    <DocsLayout
      {...docsOptions(locale)}
      tree={pageTree}
      slots={{ sidebar: docsSidebarSlot }}
    >
      <Content {...page} locale={locale} />
    </DocsLayout>
  );
}
