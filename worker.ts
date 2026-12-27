interface Env {
  ASSETS: {
    fetch(input: Request | string): Promise<Response>;
  };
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

    // Serve SPA fallback with HTTP 404 for unknown routes
    const fallbackUrl = new URL('/__spa-fallback.html', url);
    const fallbackRes = await env.ASSETS.fetch(
      new Request(fallbackUrl, {
        method: request.method === 'HEAD' ? 'HEAD' : 'GET',
        headers: request.headers,
      }),
    );
    const headers = new Headers(fallbackRes.headers);
    headers.set('Content-Type', 'text/html; charset=utf-8');
    return new Response(fallbackRes.body, {
      status: 404,
      headers,
    });
  },
};
