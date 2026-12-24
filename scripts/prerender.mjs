// Snapshots each real route into a static dist/<route>/index.html so crawlers,
// link-unfurlers (WhatsApp, Facebook) and direct hits see real content and the
// right <title>/<meta description> instead of an empty JS shell.
import { chromium } from "playwright";
import { createClient } from "@supabase/supabase-js";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const distDir = join(root, "dist");
const PORT = 4873;

const SUPABASE_URL = "https://gjblolfqxrfwnvgfyfdc.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_PApOaryfyk6LuvZBzbDlAw_RP_DK6Xl";

// Kept in sync with the slugs in src/data/guides.ts
const GUIDE_SLUGS = ["manger-africain-lyon", "dejeuner-rapide-part-dieu"];

const MIME = {
  ".html": "text/html",
  ".js": "application/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".json": "application/json",
};

function serveDist() {
  return new Promise((resolve) => {
    const server = createServer(async (req, res) => {
      const path = req.url.split("?")[0];
      const filePath = join(distDir, path === "/" ? "index.html" : path);
      try {
        const data = await readFile(filePath);
        res.writeHead(200, { "Content-Type": MIME[extname(filePath)] ?? "application/octet-stream" });
        res.end(data);
      } catch {
        const fallback = await readFile(join(distDir, "index.html"));
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(fallback);
      }
    });
    server.listen(PORT, () => resolve(server));
  });
}

async function snapshot(browser, route) {
  const page = await browser.newPage();
  await page.goto(`http://localhost:${PORT}${route}`, { waitUntil: "networkidle" });
  // Let the Supabase fetch + React render settle after network idle.
  await page.waitForTimeout(300);
  const html = await page.content();
  await page.close();

  const outDir = route === "/" ? distDir : join(distDir, route.replace(/^\//, ""));
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, "index.html"), html);
  console.log(`  ✓ ${route}`);
}

async function main() {
  const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
  const { data: restaurants, error } = await supabase.from("restaurants").select("id");
  if (error) throw error;

  const routes = [
    "/",
    "/restaurants",
    "/comment",
    "/rejoindre",
    "/mentions",
    "/cgv",
    "/faq",
    "/guides",
    ...restaurants.map((r) => `/restaurant/${r.id}`),
    ...GUIDE_SLUGS.map((slug) => `/guide/${slug}`),
  ];

  console.log(`Prerendering ${routes.length} routes...`);
  const server = await serveDist();
  const browser = await chromium.launch();
  try {
    for (const route of routes) {
      await snapshot(browser, route);
    }
  } finally {
    await browser.close();
    server.close();
  }

  const today = new Date().toISOString().slice(0, 10);
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...routes.map(
      (route) =>
        `  <url><loc>https://lebonresto.fr${route}</loc><lastmod>${today}</lastmod></url>`,
    ),
    "</urlset>",
  ].join("\n");
  await writeFile(join(distDir, "sitemap.xml"), sitemap);
  console.log(`  ✓ sitemap.xml (${routes.length} urls)`);

  console.log("Prerendering done.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
