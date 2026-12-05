export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Replace only the Forgejo root page. Keep HEAD working for clients/probes.
    if (url.pathname === "/" && (request.method === "GET" || request.method === "HEAD")) {
      const assetUrl = new URL("/index.html", url);
      return env.ASSETS.fetch(new Request(assetUrl, request));
    }

    // Serve local styles, the LECP-CSS submodule and favicon from this deployment.
    if (
      url.pathname === "/home.css" ||
      url.pathname.startsWith("/lecp-css/") ||
      url.pathname === "/favicon.svg"
    ) {
      return env.ASSETS.fetch(request);
    }

    // Backwards-compatible alias for the stylesheet's previous location.
    if (url.pathname === "/lecp.css") {
      const assetUrl = new URL("/lecp-css/lecp.css", url);
      return env.ASSETS.fetch(new Request(assetUrl, request));
    }

    // Everything else goes to the existing origin (Cloudflare Tunnel -> Anubis -> Forgejo).
    return fetch(request);
  },
};
