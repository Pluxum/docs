import type { Route } from './+types/docs';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from 'fumadocs-ui/layouts/docs/page';
import { docsClient, source } from '@/lib/source';
import { baseOptions } from '@/lib/layout.shared';
import { localeFromPathname } from '@/lib/i18n';
import { useFumadocsLoader } from 'fumadocs-core/source/client';
import { useMDXComponents } from '@/components/mdx';
import { use } from 'react';
import { appName, getPageImageUrl, gitConfig } from '@/lib/shared';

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

function Content({
  path,
  title,
  description,
  markdownUrl,
  imagePath,
}: {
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

  return (
    <DocsPage toc={toc}>
      <title>{`${title} | ${appName}`}</title>
      <meta name="description" content={description} />
      <meta property="og:image" content={imagePath} />
      <DocsTitle>{title}</DocsTitle>
      <DocsDescription>{description}</DocsDescription>
      <div className="flex flex-row gap-2 items-center border-b -mt-4 pb-6">
        <MarkdownCopyButton markdownUrl={markdownUrl} />
        <ViewOptionsPopover
          markdownUrl={markdownUrl}
          githubUrl={`https://github.com/${gitConfig.user}/${gitConfig.repo}/blob/${gitConfig.branch}/content/docs/${encodeURI(path)}`}
        />
      </div>
      <DocsBody>
        <Mdx components={useMDXComponents()} />
      </DocsBody>
    </DocsPage>
  );
}

export default function Page({ loaderData }: Route.ComponentProps) {
  const { pageTree, locale, ...page } = useFumadocsLoader(loaderData);

  return (
    <DocsLayout {...baseOptions(locale)} tree={pageTree}>
      <Content {...page} />
    </DocsLayout>
  );
}
