# Nexus QG • Site público

Landing page, download, funcionalidades, FAQ, status e termos/privacidade do Nexus QG.
Base: [shadcn-landing-page](https://github.com/leoMirandaa/shadcn-landing-page) (MIT) — **Vite + React + TypeScript + Tailwind + shadcn/ui** (a base é um SPA Vite, não Next.js), com `react-router-dom` para as páginas.

Projeto **separado** do app desktop (`nexus-qg-web`, `nexus-qg-desktop`) e do painel (`nexus-admin`). Não altera nenhum deles.

## Páginas

| Rota | Conteúdo |
|------|----------|
| `/` | Hero (logo, tagline, download), funcionalidades, screenshots, diferenciais, CTA |
| `/download` | Botão do instalador Windows, requisitos, passo a passo, aviso do SmartScreen |
| `/features` | Todos os recursos agrupados |
| `/faq` | Perguntas frequentes (acordeão) |
| `/status` | Estado do serviço, lido de `GET /nexus/admin/v1/public/status` (atualiza a cada 60 s) |
| `/terms`, `/privacy` | Textos jurídicos vindos de `../nexus-qg/legal/*.html` |

## Rodar localmente

```bash
cd nexus-website
npm install
npm run dev        # http://localhost:5173
npm run build      # gera dist/ (tsc + vite build + SSR + SEO: HTML pre-renderizado por rota, 404.html, sitemap e robots)
npm run preview
```

Variáveis (todas opcionais, veja `.env.example`; copie para `.env.local`): `VITE_SITE_URL`, `VITE_APP_URL`, `VITE_DOWNLOAD_URL`, `VITE_WEB_APP_URL`, `VITE_STATUS_URL`, `VITE_APP_VERSION`, `VITE_DOWNLOAD_SIZE_MB`, `VITE_CONTACT_EMAIL`, `VITE_LEGAL_NAME`, `VITE_REPO_URL`.
Os padrões: site em `https://nexusqg.tech` e servidor (app, instalador, API de status) em `https://app.nexusqg.tech` (instalador em `/downloads/Nexus-QG-Setup-<versão>.exe`, publicado por `publish-desktop.ps1`). O domínio raiz fica com o site (Vercel); o servidor em casa usa o subdomínio `app`.

## Configurar o domínio real (SEO)

O domínio é lido **no build**. Para trocar:

1. Os padrões já são `VITE_SITE_URL=https://nexusqg.tech` e `VITE_APP_URL=https://app.nexusqg.tech`. Para outro domínio, defina `VITE_SITE_URL` (URL pública deste site, sem barra final) no painel do Vercel (*Settings → Environment Variables*) ou em `.env.production`.
2. `VITE_APP_URL` é onde ficam app, instalador e API (download, "Abrir no navegador", `/status` e `downloadUrl` do JSON-LD).
3. Rode `npm run build` (ou faça novo deploy). Isso atualiza automaticamente `canonical`, `og:url`, `og:image`, JSON-LD, `sitemap.xml` e `robots.txt`.
4. Confira: `grep canonical dist/download/index.html`, `dist/sitemap.xml`, `dist/robots.txt`.
5. DNS no Hostinger e domínio no Vercel: veja `../DOMINIO.md` (apex e `www` para o Vercel, `app` para o servidor em casa, `admin` para o painel). Cadastro no Google Search Console é um passo manual à parte e não está feito.

## SEO e pré-renderização (SSG)

- `npm run build` faz: `tsc` → `vite build` (cliente) → `vite build --ssr` (`src/entry-server.tsx`) → `scripts/seo-build.mjs`, que renderiza cada rota para HTML estático (o texto fica no HTML sem JavaScript; o cliente **hidrata** depois), injeta título/descrição/canonical/Open Graph/Twitter/JSON-LD e gera `404.html`, `sitemap.xml`, `robots.txt`.
- Títulos e descrições por rota: `src/lib/seo-data.json`. Perguntas do FAQ (também no JSON-LD `FAQPage`): `src/lib/faq.json`.
- **404 real:** não há rewrite de SPA. O host serve `dist/404.html` (com `noindex`) com status 404 para rotas desconhecidas. No Vercel isso é automático (`vercel.json` usa `cleanUrls`). Em outro host (Caddy, Nginx) sirva `404.html` com status 404 e `/rota` → `rota/index.html`. O `npm run preview` do Vite devolve sempre 200 (fallback de SPA); para testar o 404 de verdade use o servidor estático do próprio host.
- **Imagens:** `node scripts/optimize-images.mjs` gera `.webp` ao lado de cada PNG de `public/screens/` (a home usa `<picture>` com WebP e PNG de fallback). Rode de novo ao trocar os prints. `og-image.png`, `apple-touch-icon.png` e ícones ficam em PNG de propósito (compatibilidade com redes sociais e iOS).

> Status em dev local: o navegador recusa o certificado autoassinado do Caddy. Aceite o certificado abrindo `https://localhost` uma vez ou use a URL pública.

## Textos jurídicos

`src/content/legal.ts` é **gerado**. Depois de editar `nexus-qg/legal/*.html`: `node scripts/sync-legal.mjs`.
Os campos `[entre colchetes]` do texto-base são preenchidos na renderização: `VITE_CONTACT_EMAIL`, `VITE_LEGAL_NAME`, `VITE_REPO_URL`; o que não estiver definido aparece como "(a definir)" na página. O prazo de exclusão de dados foi fixado em 30 dias (ajuste em `src/pages/Legal.tsx` e no texto-base). **Os textos ainda precisam de revisão jurídica antes do lançamento público.**

## Identidade visual

Tokens em `src/App.css` (dark único): fundo `#0B0D10`, surface `#12151A`, texto `#F0F2F5`, muted `#A0A6B0`, roxo `#6D5EF7`, teal `#00D4AA`. Logo/escudo/selo em `public/brand/` (cópias dos SVGs do app). Tagline e selo no componente `Signature` (`src/components/Brand.tsx`).

## Deploy (Vercel)

1. Importe a pasta `nexus-website` (framework Vite; `vercel.json` traz `cleanUrls` e cabeçalhos de segurança; o 404 vem de `dist/404.html`).
2. Configure as variáveis `VITE_*` do `.env.example`.
3. O `/status` chama o backend direto do navegador: o sidecar já responde com CORS aberto nessa rota pública.
Alternativa: servir `dist/` pelo Caddy do servidor atual.

## Pendências

- Screenshots são capturas do app atual (dados de teste); trocar por capturas de marketing.
- Página `/download` aponta para o instalador sem assinatura digital (SmartScreen avisa).
- Sem versões Mac/Linux, sem seção de preços (não há planos pagos).
- Defina `VITE_CONTACT_EMAIL`, `VITE_LEGAL_NAME` e `VITE_REPO_URL` (hoje aparecem como "a definir") e faça a revisão jurídica.
