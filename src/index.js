const SITE_HOST = "marriedinnewyork.co.uk";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Remove the www
    if (url.hostname === `www.${SITE_HOST}`) {
      url.hostname = SITE_HOST;
      return Response.redirect(url.toString(), 301);
    }

    if (url.pathname !== "/" && url.pathname !== "/index.html") {
      const asset = await env.ASSETS.fetch(request);
      // Missing images are a real 404; any other unknown path shows the page.
      if (asset.status !== 404 || /\.(gif|jpe?g|png)$/i.test(url.pathname)) {
        return asset;
      }
    }

    const page = await env.ASSETS.fetch(new URL("/index.html", url));
    const html = (await page.text()).replace("{{year}}", new Date().getUTCFullYear());

    return new Response(html, {
      headers: { "content-type": "text/html; charset=UTF-8" },
    });
  },
};
