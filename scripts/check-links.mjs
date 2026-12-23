// Fails when a page in dist/ links to a page, file or #anchor on this site that does not exist.
import { existsSync, globSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const root = process.argv[2] ?? "dist";
const pages = globSync("**/*.html", { cwd: root });
if (pages.length === 0) throw new Error(`No pages in ${root}/. Run "npm run build" first.`);

const broken = pages.flatMap((page) => {
  const pageUrl = new URL(page.replaceAll("\\", "/").replace(/index\.html$/, ""), "https://site.invalid/");
  const html = readFileSync(join(root, page), "utf8");
  return [...html.matchAll(/\s(?:href|src)="([^"]+)"/g)]
    .map(([, link]) => link)
    .filter((link) => {
      const url = new URL(link, pageUrl);
      if (url.origin !== pageUrl.origin) return false;
      const path = decodeURIComponent(url.pathname);
      const file = join(root, path.endsWith("/") ? `${path}index.html` : path);
      if (!existsSync(file) || !statSync(file).isFile()) return true;
      const id = decodeURIComponent(url.hash.slice(1));
      return id !== "" && !readFileSync(file, "utf8").includes(`id="${id}"`);
    })
    .map((link) => `${page}: ${link}`);
});

if (broken.length > 0) {
  console.error(`Broken links:\n${broken.join("\n")}`);
  process.exit(1);
}
console.log(`${pages.length} pages, no broken internal links`);
