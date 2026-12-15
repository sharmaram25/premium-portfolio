import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { profile } from "./src/content/profile";

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Fills %SITE_TITLE% / %SITE_DESCRIPTION% / %NOSCRIPT% in index.html from src/content/profile.ts */
function profileMeta(): Plugin {
  const email = profile.contact.links.find((l) => l.type === "email");
  const values: Record<string, string> = {
    SITE_TITLE: profile.site.title,
    SITE_DESCRIPTION: profile.site.description,
    NOSCRIPT: [profile.site.title, email ? `Email: ${email.value}` : ""].filter(Boolean).join(" · "),
  };
  return {
    name: "profile-meta",
    transformIndexHtml: (html) => html.replace(/%(SITE_TITLE|SITE_DESCRIPTION|NOSCRIPT)%/g, (_, k: string) => escapeHtml(values[k])),
  };
}

export default defineConfig({
  plugins: [react(), profileMeta()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  build: {
    sourcemap: false,
    target: "esnext",
  },
});
