// Pos-build: gera um index.html por rota com as tags de SEO ja no HTML (Google e redes sociais leem isso
// antes de executar JavaScript), alem de sitemap.xml e robots.txt. Dados em src/lib/seo-data.json.
// URL do site: SITE_URL (ou VITE_SITE_URL). Padrao: https://nexusqg.duckdns.org
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dist = "dist";
const siteUrl = (process.env.SITE_URL || process.env.VITE_SITE_URL || "https://nexusqg.duckdns.org").replace(/\/+$/, "");
const version = process.env.VITE_APP_VERSION || "1.3.0";
const downloadUrl = process.env.VITE_DOWNLOAD_URL || `${siteUrl}/downloads/Nexus-QG-Setup-${version}.exe`;
const seo = JSON.parse(readFileSync("src/lib/seo-data.json", "utf8"));
const faq = JSON.parse(readFileSync("src/lib/faq.json", "utf8"));
const base = readFileSync(join(dist, "index.html"), "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const ld = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`;

const org = { "@type": "Organization", "@id": `${siteUrl}/#org`, name: "Nexus QG", url: `${siteUrl}/`, logo: `${siteUrl}/apple-touch-icon.png` };
const homeLd = [
  { "@context": "https://schema.org", ...org },
  { "@context": "https://schema.org", "@type": "WebSite", name: "Nexus QG", url: `${siteUrl}/`, inLanguage: "pt-BR", publisher: { "@id": `${siteUrl}/#org` } },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Nexus QG",
    description: seo.routes["/"].description,
    applicationCategory: "SocialNetworkingApplication",
    operatingSystem: "Windows 10, Windows 11",
    softwareVersion: version,
    inLanguage: "pt-BR",
    url: `${siteUrl}/`,
    downloadUrl,
    image: `${siteUrl}/og-image.png`,
    offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
    publisher: { "@id": `${siteUrl}/#org` },
  },
];
const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

function head(path, m) {
  const url = `${siteUrl}${path}`;
  const lines = [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    `<meta name="keywords" content="${esc(m.keywords || seo.defaultKeywords)}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Nexus QG" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${siteUrl}/og-image.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Nexus QG: chat, voz e comunidade para gamers BR" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(m.title)}" />`,
    `<meta name="twitter:description" content="${esc(m.description)}" />`,
    `<meta name="twitter:image" content="${siteUrl}/og-image.png" />`,
  ];
  if (path === "/") homeLd.forEach((o) => lines.push(ld(o)));
  if (path === "/faq") lines.push(ld(faqLd));
  return lines.join("\n    ");
}

const block = /<!--seo:start-->[\s\S]*?<!--seo:end-->/;
const out = (path, m) => base.replace(block, `<!--seo:start-->\n    ${head(path, m)}\n    <!--seo:end-->`);

for (const [path, m] of Object.entries(seo.routes)) {
  const html = out(path, m);
  if (path === "/") writeFileSync(join(dist, "index.html"), html);
  else {
    mkdirSync(join(dist, path), { recursive: true });
    writeFileSync(join(dist, path, "index.html"), html);
  }
}

const today = new Date().toISOString().slice(0, 10);
const urls = Object.entries(seo.routes)
  .map(([p, m]) => `  <url>\n    <loc>${siteUrl}${p === "/" ? "/" : p}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${m.changefreq}</changefreq>\n    <priority>${m.priority}</priority>\n  </url>`)
  .join("\n");
writeFileSync(join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
writeFileSync(join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);

for (const [p, m] of Object.entries(seo.routes)) {
  if (m.title.length > 65) console.warn(`[seo] title longo (${m.title.length}) em ${p}`);
  if (m.description.length > 165) console.warn(`[seo] description longa (${m.description.length}) em ${p}`);
}
console.log(`[seo] ${Object.keys(seo.routes).length} rotas, sitemap.xml e robots.txt gerados para ${siteUrl}`);
