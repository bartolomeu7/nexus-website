// Pos-build (SSG + SEO): renderiza cada rota para HTML estatico (conteudo no HTML sem JavaScript), injeta as tags de SEO,
// gera 404.html (servido com status 404 real pelo host), sitemap.xml e robots.txt. Dados em src/lib/seo-data.json.
// Variaveis: as mesmas VITE_* do build (.env, .env.production ou ambiente). VITE_SITE_URL = URL publica deste site;
// VITE_APP_URL = onde ficam app/instalador/API (padrao https://nexusqg.duckdns.org; o site assume o mesmo dominio se VITE_SITE_URL faltar).
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { loadEnv } from "vite";

const dist = "dist";
const env = { ...loadEnv("production", process.cwd(), "VITE_"), ...process.env };
const trim = (u) => u.replace(/\/+$/, "");
const appUrl = trim(env.VITE_APP_URL || "https://nexusqg.duckdns.org");
const siteUrl = trim(env.VITE_SITE_URL || appUrl);
const version = env.VITE_APP_VERSION || "1.3.0";
const downloadUrl = env.VITE_DOWNLOAD_URL || `${appUrl}/downloads/Nexus-QG-Setup-${version}.exe`;
const { render } = await import(pathToFileURL(join(process.cwd(), "dist-ssr", "entry-server.js")).href);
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
const page = (seoHead, path) => base.replace(block, `<!--seo:start-->
    ${seoHead}
    <!--seo:end-->`).replace('<div id="root"></div>', `<div id="root">${render(path)}</div>`);

for (const [path, m] of Object.entries(seo.routes)) {
  const html = page(head(path, m), path);
  if (path === "/") writeFileSync(join(dist, "index.html"), html);
  else {
    mkdirSync(join(dist, path), { recursive: true });
    writeFileSync(join(dist, path, "index.html"), html);
  }
}

// 404.html: o host (Vercel, Caddy, Netlify...) serve este arquivo com status 404 para rotas desconhecidas. noindex, sem canonical.
const nf = seo.notFound;
const nfHead = [
  `<title>${esc(nf.title)}</title>`,
  `<meta name="description" content="${esc(nf.description)}" />`,
  `<meta name="robots" content="noindex, follow" />`,
].join("\n    ");
writeFileSync(join(dist, "404.html"), page(nfHead, "/pagina-nao-encontrada"));
rmSync("dist-ssr", { recursive: true, force: true });

const today = new Date().toISOString().slice(0, 10);
const urls = Object.entries(seo.routes)
  .map(([p, m]) => `  <url>
    <loc>${siteUrl}${p === "/" ? "/" : p}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${m.changefreq}</changefreq>
    <priority>${m.priority}</priority>
  </url>`)
  .join("\n");
writeFileSync(join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`);
writeFileSync(join(dist, "robots.txt"), `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`);

for (const [p, m] of Object.entries(seo.routes)) {
  if (m.title.length > 65) console.warn(`[seo] title longo (${m.title.length}) em ${p}`);
  if (m.description.length > 165) console.warn(`[seo] description longa (${m.description.length}) em ${p}`);
}
console.log(`[seo] ${Object.keys(seo.routes).length} rotas pre-renderizadas + 404.html, sitemap.xml e robots.txt para ${siteUrl}`);
