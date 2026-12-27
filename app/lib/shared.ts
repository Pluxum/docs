import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'Pluxum';
export const siteUrl = 'https://pluxum.dev';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';
export const siteImageRoute = '/og/site';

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
const getSiteImgUrl = createGetUrl(siteImageRoute);

export function absoluteUrl(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${siteUrl}${normalized}`;
}

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const prefix = page.locale && page.locale !== 'en' ? [page.locale] : [];
  const segments = [...prefix, ...page.slugs, 'image.webp'];

  return { segments, url: getImageUrl(segments) };
}

export function getSiteImageUrl(locale: string, segments: string[] = []) {
  const prefix = locale && locale !== 'en' ? [locale] : ['en'];
  const all = [...prefix, ...segments, 'image.webp'];
  return { segments: all, url: getSiteImgUrl(all) };
}
