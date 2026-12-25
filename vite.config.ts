import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { Legal } from "./src/components/Legal";
import type { LegalPage } from "./src/legal";

/** Link previews (Messenger, X, Discord) need the share picture's full address, not a relative one. */
function shareImage(site: string | undefined): Plugin {
  return {
    name: "share-image",
    apply: "build",
    transformIndexHtml: (html) => (site ? html.replace('content="images/share.jpg"', `content="${new URL("images/share.jpg", `${site}/`)}"`) : html),
  };
}

/** Puts the words of the legal pages in the HTML itself: Google and Facebook read them without running scripts. */
function legalText(): Plugin {
  return {
    name: "legal-text",
    transformIndexHtml: (html) => html.replace(/(<div id="root" data-page="([a-z-]+)">)(<\/div>)/, (_, open: string, page: string, close: string) => open + renderToString(createElement(Legal, { page: page as LegalPage })) + close),
  };
}

export default defineConfig(({ mode }) => {
  // Vercel tells the build which domain the site is on; for another host, set SITE_URL (https://example.com)
  const env = loadEnv(mode, ".", ["SITE_URL", "VERCEL_PROJECT_PRODUCTION_URL"]);
  const site = env.SITE_URL ?? (env.VERCEL_PROJECT_PRODUCTION_URL && `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`);
  // base "./" lets the built site work from any sub-path (GitHub Pages, a folder, Vercel).
  const input = ["index.html", "privacy/index.html", "terms/index.html", "delete-data/index.html"];
  return { base: "./", plugins: [react(), tailwindcss(), shareImage(site), legalText()], build: { rollupOptions: { input } } };
});
