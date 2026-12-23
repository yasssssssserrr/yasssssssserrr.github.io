import { defineConfig, fontProviders } from "astro/config";

export default defineConfig({
  site: "https://yasssssssserrr.github.io",
  trailingSlash: "always",
  markdown: { shikiConfig: { theme: "github-light" } },
  // Downloaded at build time and served from this site: visitors make no third-party requests.
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Schibsted Grotesk",
      cssVariable: "--font-sans",
      weights: ["400 900"],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["system-ui", "sans-serif"],
    },
    {
      provider: fontProviders.fontsource(),
      name: "Spline Sans Mono",
      cssVariable: "--font-mono",
      weights: ["400 600"],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["ui-monospace", "monospace"],
    },
  ],
});
