import { fetchContributions } from './src/lib/github.js';

// www.thejahid.com -> thejahid.com (301, path & query preserved).
// Everything else is served from the static Astro build in dist/.
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.hostname === 'www.thejahid.com') {
      url.protocol = 'https:';
      url.hostname = 'thejahid.com';
      return Response.redirect(url.toString(), 301);
    }
    if (url.pathname === '/stack' || url.pathname === '/stack/') {
      return Response.redirect(new URL('/#tech-stack', url.origin).toString(), 301);
    }
    if (url.pathname === '/api/contributions') {
      if (request.method !== 'GET') {
        return new Response('Method not allowed', { status: 405, headers: { Allow: 'GET' } });
      }
      const cache = caches.default;
      const key = new Request(new URL('/api/contributions', url.origin).toString());
      try {
        const cached = await cache.match(key);
        if (cached) return cached;
      } catch {
        // Continue to GitHub if the cache is unavailable.
      }
      try {
        const data = await fetchContributions();
        const response = Response.json(data, {
          headers: { 'Cache-Control': 'public, max-age=3600' },
        });
        ctx.waitUntil(cache.put(key, response.clone()).catch(() => {}));
        return response;
      } catch {
        return Response.json(
          { error: 'GitHub contributions unavailable' },
          { status: 503, headers: { 'Cache-Control': 'no-store' } },
        );
      }
    }
    return env.ASSETS.fetch(request);
  },
};
