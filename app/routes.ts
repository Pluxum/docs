import { index, route, type RouteConfig } from '@react-router/dev/routes';

export default [
  index('routes/home.tsx'),
  route('zh', 'routes/home.tsx', { id: 'routes/home-zh' }),

  route('docs/*', 'routes/docs.tsx'),
  route('zh/docs/*', 'routes/docs.tsx', { id: 'routes/docs-zh' }),

  route('plugins', 'routes/plugins.tsx'),
  route('zh/plugins', 'routes/plugins.tsx', { id: 'routes/plugins-zh' }),

  route('plugins/:id', 'routes/plugins.$id.tsx'),
  route('zh/plugins/:id', 'routes/plugins.$id.tsx', { id: 'routes/plugins-detail-zh' }),

  route('api/search', 'routes/search.ts'),
  route('og/docs/*', 'routes/og.docs.tsx'),
  route('og/site/*', 'routes/og.site.tsx'),

  route('llms.txt', 'routes/llms.txt.ts'),
  route('llms-full.txt', 'routes/llms-full.txt.ts'),
  route('llms.mdx/*', 'routes/llms.mdx.ts'),

  route('*', 'routes/not-found.tsx'),
] satisfies RouteConfig;
