interface Env {
  ASSETS: {
    fetch(input: Request | string): Promise<Response>;
  };
}

const REGISTRY_ORIGIN = 'https://registry.pluxum.dev';
const PLUGIN_DETAIL_PATH = /^\/(?:zh\/)?plugins\/([a-z0-9][a-z0-9-]{0,63})\/?$/;

async function registryPluginExists(id: string): Promise<boolean> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3_000);
  try {
    const res = await fetch(`${REGISTRY_ORIGIN}/plugins/${encodeURIComponent(id)}.json`, {
      method: 'HEAD',
      signal: controller.signal,
    });
    return res.status !== 404;
  } catch {
    return true;
  } finally {
    clearTimeout(timeout);
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // Rewrite React Router single-fetch index data requests (/*/_.data -> /*.data)
    if (url.pathname.endsWith('/_.data') && url.pathname.length > '/_.data'.length) {
      const rewritten = new URL(url);
      rewritten.pathname = `${url.pathname.slice(0, -'/_.data'.length)}.data`;
      const dataRes = await env.ASSETS.fetch(new Request(rewritten, request));
      if (dataRes.status !== 404) {
        return dataRes;
      }
    }

    // Serve SPA fallback: HTTP 200 for newly listed modules not yet prerendered, 404 otherwise
    const pluginMatch =
      request.method === 'GET' || request.method === 'HEAD'
        ? PLUGIN_DETAIL_PATH.exec(url.pathname)
        : null;
    const isDynamicPlugin = pluginMatch?.[1] ? await registryPluginExists(pluginMatch[1]) : false;

    const fallbackUrl = new URL('/__spa-fallback.html', url);
    const fallbackRes = await env.ASSETS.fetch(
      new Request(fallbackUrl, {
        method: request.method === 'HEAD' ? 'HEAD' : 'GET',
        headers: request.headers,
      }),
    );
    const headers = new Headers(fallbackRes.headers);
    headers.set('Content-Type', 'text/html; charset=utf-8');
    if (isDynamicPlugin) {
      headers.set('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
    }
    return new Response(fallbackRes.body, {
      status: isDynamicPlugin ? 200 : 404,
      headers,
    });
  },
};
