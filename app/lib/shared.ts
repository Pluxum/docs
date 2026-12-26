import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'Pluxum';
export const siteUrl = 'https://pluxum.dev';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';

export const linksConfig = {
  githubOrg: 'https://github.com/Pluxum',
  githubMain: 'https://github.com/Pluxum/pluxum',
  githubDocs: 'https://github.com/Pluxum/docs',
  githubRegistry: 'https://github.com/Pluxum/registry',
  githubGuestbook: 'https://github.com/Pluxum/plugin-guestbook',
  community: 'https://discuss.pluxum.dev',
  registry: 'https://registry.pluxum.dev',
} as const;

export const gitConfig = {
  user: 'Pluxum',
  repo: 'docs',
  branch: 'main',
};

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const prefix = page.locale && page.locale !== 'en' ? [page.locale] : [];
  const segments = [...prefix, ...page.slugs, 'image.webp'];

  return { segments, url: getImageUrl(segments) };
}
