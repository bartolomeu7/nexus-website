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
npm run build      # gera dist/ (tsc + vite build)
npm run preview
```

Variáveis (opcionais, veja `.env.example`; copie para `.env.local`): `VITE_DOWNLOAD_URL`, `VITE_WEB_APP_URL`, `VITE_STATUS_URL`, `VITE_APP_VERSION`, `VITE_DOWNLOAD_SIZE_MB`, `VITE_CONTACT_EMAIL`.
Os padrões apontam para `https://nexusqg.duckdns.org` (instalador em `/downloads/Nexus-QG-Setup-<versão>.exe`, publicado por `publish-desktop.ps1`).

> Status em dev local: o navegador recusa o certificado autoassinado do Caddy. Aceite o certificado abrindo `https://localhost` uma vez ou use a URL pública.

## Textos jurídicos

`src/content/legal.ts` é **gerado**. Depois de editar `nexus-qg/legal/*.html`: `node scripts/sync-legal.mjs`.
Os textos ainda têm campos `[entre colchetes]` (responsável, e-mail, prazo, link do repositório) e precisam de revisão jurídica antes do lançamento público.

## Identidade visual

Tokens em `src/App.css` (dark único): fundo `#0F1115`, surface `#1A1D23`, texto `#F0F2F5`, muted `#A0A6B0`, roxo `#6D5EF7`, teal `#00D4AA`. Logo/escudo/selo em `public/brand/` (cópias dos SVGs do app). Tagline e selo no componente `Signature` (`src/components/Brand.tsx`).

## Deploy (Vercel)

1. Importe a pasta `nexus-website` (framework Vite; `vercel.json` já traz o rewrite de SPA e cabeçalhos de segurança).
2. Configure as variáveis `VITE_*` do `.env.example`.
3. O `/status` chama o backend direto do navegador: o sidecar já responde com CORS aberto nessa rota pública.
Alternativa: servir `dist/` pelo Caddy do servidor atual.

## Pendências

- Screenshots são capturas do app atual (dados de teste); trocar por capturas de marketing.
- Página `/download` aponta para o instalador sem assinatura digital (SmartScreen avisa).
- Sem versões Mac/Linux, sem seção de preços (não há planos pagos).
- E-mail de contato e campos legais são placeholders.
