// Pos-build (SSG + SEO): renderiza cada rota para HTML estatico (conteudo no HTML sem JavaScript), injeta as tags de SEO,
// gera 404.html (servido com status 404 real pelo host), sitemap.xml e robots.txt. Dados em src/lib/seo-data.json.
// Variavel: VITE_SITE_URL = URL publica deste site (padrao https://www.nexusqg.tech).
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { loadEnv } from "vite";

const dist = "dist";
const env = { ...loadEnv("production", process.cwd(), "VITE_"), ...process.env };
const trim = (u) => u.replace(/\/+$/, "");
const siteUrl = trim(env.VITE_SITE_URL || "https://www.nexusqg.tech");
const { render } = await import(pathToFileURL(join(process.cwd(), "dist-ssr", "entry-server.js")).href);
const seo = JSON.parse(readFileSync("src/lib/seo-data.json", "utf8"));
const app = JSON.parse(readFileSync("src/lib/app-data.json", "utf8"));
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
    name: "Nexus QG Mobile",
    description: seo.routes["/"].description,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Android",
    inLanguage: "pt-BR",
    url: `${siteUrl}/`,
    image: `${siteUrl}/og-image.png`,
    publisher: { "@id": `${siteUrl}/#org` },
    ...(app.release && { softwareVersion: app.release.versionName, downloadUrl: app.release.url }),
    offers: app.plans.map((p) => ({ "@type": "Offer", name: p.name, price: (p.price_cents / 100).toFixed(2), priceCurrency: "BRL" })),
  },
];

function head(path, m) {
  const url = `${siteUrl}${path}`;
  const lines = [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    `<meta name="robots" content="${m.private ? "noindex, follow" : "index, follow, max-image-preview:large"}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${m.published ? "article" : "website"}" />`,
    `<meta property="og:site_name" content="Nexus QG" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${siteUrl}/og-image.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Nexus QG Mobile: teclado e mouse no celular" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(m.title)}" />`,
    `<meta name="twitter:description" content="${esc(m.description)}" />`,
    `<meta name="twitter:image" content="${siteUrl}/og-image.png" />`,
  ];
  if (path === "/") homeLd.forEach((o) => lines.push(ld(o)));
  if (m.published) lines.push(ld({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: m.title,
    description: m.description,
    datePublished: m.published,
    dateModified: m.lastmod,
    inLanguage: "pt-BR",
    mainEntityOfPage: url,
    image: `${siteUrl}/og-image.png`,
    author: org,
    publisher: org,
  }));
  return lines.join("\n    ");
}

// Padrão dos textos do blog, descrito em src/posts.tsx.
function checkPost(path, m, html) {
  const body = html.match(/<article class="post">([\s\S]*?)<aside>/)[1];
  const size = body.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().length;
  const rules = [
    ["caracteres no texto", size, 2000, 6000],
    ["subtítulos", body.split("<h2").length - 1, 4, 12],
    ["links para o site", body.split('href="/').length - 1, 2, 20],
    ["caracteres no título", m.title.length, 40, 60],
    ["caracteres na descrição", m.description.length, 110, 155],
  ];
  const bad = rules.filter(([, n, min, max]) => n < min || n > max).map(([name, n, min, max]) => `${name}: ${n} (de ${min} a ${max})`);
  if (bad.length) throw new Error(`[seo] ${path} fora do padrão: ${bad.join("; ")}`);
  console.log(`[seo] ${size} caracteres em ${path}`);
}

const block = /<!--seo:start-->[\s\S]*?<!--seo:end-->/;
const page = (seoHead, path) => base.replace(block, `<!--seo:start-->
    ${seoHead}
    <!--seo:end-->`).replace('<div id="root"></div>', `<div id="root">${render(path)}</div>`);

for (const [path, m] of Object.entries(seo.routes)) {
  const html = page(head(path, m), path);
  // Texto cadastrado sem corpo em src/posts.tsx sairia como página vazia.
  if (m.published && !/<article[\s\S]*<h2/.test(html)) throw new Error(`[seo] ${path} sem texto em src/posts.tsx`);
  if (m.published) checkPost(path, m, html);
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

const urls = Object.entries(seo.routes)
  .filter(([, m]) => !m.private)
  .map(([p, m]) => `  <url>
    <loc>${siteUrl}${p === "/" ? "/" : p}</loc>
    <lastmod>${m.lastmod}</lastmod>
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
