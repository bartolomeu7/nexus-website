// O que o painel publicou, conferido antes de virar link ou preço na página.
export function readRelease(r) {
  return Number.isInteger(r?.versionCode) && r.versionCode > 0 && /^https:\/\//.test(r.url ?? "")
    ? { versionCode: r.versionCode, versionName: String(r.versionName ?? ""), url: r.url }
    : null; // nada publicado: a página mostra que o download está pausado
}

export function readPlans(body) {
  const positive = (n) => Number.isInteger(n) && n > 0;
  const plans = (Array.isArray(body?.plans) ? body.plans : []).filter((p) => p?.name && positive(p.price_cents) && positive(p.duration_days));
  return plans.map((p) => ({ id: String(p.id), name: String(p.name), price_cents: p.price_cents, duration_days: p.duration_days }));
}

const https = (u) => typeof u === "string" && /^https:\/\//.test(u);

export function readInfluencers(body) {
  return (Array.isArray(body?.influencers) ? body.influencers : []).filter((p) => p?.name).map((p) => ({
    name: String(p.name),
    bio: String(p.bio ?? ""),
    photo: https(p.photo) ? p.photo : null,
    links: (Array.isArray(p.links) ? p.links : []).filter((l) => l?.name && https(l.url)).map((l) => ({ name: String(l.name), url: l.url })),
  }));
}

// À mão, e não com Intl: o servidor e o navegador precisam gerar o mesmo texto.
export const brl = (cents) => `R$ ${(cents / 100).toFixed(2).replace(".", ",")}`;

export function planNote({ price_cents, duration_days }) {
  const months = Math.round(duration_days / 30);
  return months > 1 ? `${duration_days} dias · ${brl(Math.round(price_cents / months))} por mês` : `${duration_days} dias`;
}
