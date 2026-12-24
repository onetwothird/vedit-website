import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/** Link previews (Messenger, X, Discord) need the share picture's full address, not a relative one. */
function shareImage(site: string | undefined): Plugin {
  return {
    name: "share-image",
    apply: "build",
    transformIndexHtml: (html) => (site ? html.replace('content="images/share.jpg"', `content="${new URL("images/share.jpg", `${site}/`)}"`) : html),
  };
}

export default defineConfig(({ mode }) => {
  // Vercel tells the build which domain the site is on; for another host, set SITE_URL (https://example.com)
  const env = loadEnv(mode, ".", ["SITE_URL", "VERCEL_PROJECT_PRODUCTION_URL"]);
  const site = env.SITE_URL ?? (env.VERCEL_PROJECT_PRODUCTION_URL && `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`);
  // base "./" lets the built site work from any sub-path (GitHub Pages, a folder, Vercel).
  return { base: "./", plugins: [react(), tailwindcss(), shareImage(site)] };
});
