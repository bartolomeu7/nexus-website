# Site do Nexus QG Mobile

Página estática (Vite + React) publicada em https://www.nexusqg.tech. Base: shadcn-landing-page (MIT).

```bash
npm ci
npm run dev     # desenvolvimento
npm run build   # gera dist/ com o HTML pré-renderizado
```

Textos: `src/lib/site.ts` e `src/lib/faq.json`. SEO: `src/lib/seo-data.json`.

## Blog

Texto novo: criar a rota `/blog/...` em `src/lib/seo-data.json` (com `published` e `lastmod`) e o corpo em `src/posts.tsx`, com o mesmo endereço. O build para se faltar o corpo. Ao revisar um texto, mude só o `lastmod`.
