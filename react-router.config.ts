import type { Config } from '@react-router/dev/config';
import { fumadocsMdx } from 'fumadocs-mdx/vite';
import { runnerImport } from 'vite';
import { i18n, localePath } from './app/lib/i18n';
import { loadRegistryIndex } from './app/lib/registry';
import { getPageImageUrl } from './app/lib/shared';

export default {
  ssr: false,
  async prerender({ getStaticPaths }) {
    const paths = new Set<string>();

    for (const path of getStaticPaths()) {
      paths.add(path);
    }

    const { source, docsLlms } = (
      await runnerImport<typeof import('./app/lib/source')>('./app/lib/source.ts', {
        plugins: [fumadocsMdx()],
        resolve: { tsconfigPaths: true },
      })
    ).module;

    for (const lang of i18n.languages) {
      paths.add(localePath(lang, '/'));
      paths.add(localePath(lang, '/plugins'));

      for (const page of source.getPages(lang)) {
        paths.add(page.url);
        paths.add(getPageImageUrl({ slugs: page.slugs, locale: page.locale }).url);
      }
    }

    const { index } = await loadRegistryIndex();
    for (const plugin of index.items) {
      for (const lang of i18n.languages) {
        paths.add(localePath(lang, `/plugins/${plugin.id}`));
      }
    }

    for (const path of await docsLlms.files()) {
      paths.add(path === '/llms.txt' || path === '/llms-full.txt' ? path : `/llms.mdx${path}`);
    }

    return Array.from(paths);
  },
} satisfies Config;
