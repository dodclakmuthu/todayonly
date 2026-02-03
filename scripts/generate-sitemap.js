import fs from "fs";
import path from "path";

const publicDir = path.join(process.cwd(), "public");
const outFile = path.join(publicDir, "sitemap.xml");
const baseUrl = process.env.SITE_URL || "https://todayonly.dclakmuthu.xyz";

const pages = [
  { url: "/", priority: 1.0 },
  { url: "/404", priority: 0.1 }
];

const today = new Date().toISOString();

if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

const urls = pages
  .map(
    (p) => `  <url>\n    <loc>${baseUrl.replace(/\/$/, "")}${p.url}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>${p.priority}</priority>\n  </url>`
  )
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;

fs.writeFileSync(outFile, xml, "utf8");
console.log(`Sitemap written to ${outFile}`);
