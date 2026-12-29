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
export const brl = (cents) => `R$ ${(cents / 100).toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+,)/g, ".")}`;

const months = (plan) => Math.max(1, Math.round(plan.duration_days / 30));
export const perMonth = (plan) => Math.round(plan.price_cents / months(plan));

export function planNote(plan) {
  return `Acesso por ${plan.duration_days} dias.${months(plan) > 1 ? ` Sai a ${brl(perMonth(plan))} por mês.` : ""}`;
}

/** O de menor preço por mês: é o destacado na home e o que já vem marcado na compra. */
export const bestPlan = (plans) => plans.reduce((best, p) => (best && perMonth(best) <= perMonth(p) ? best : p), undefined);

/** Quanto se economiza em relação a pagar o plano de 1 mês pelo mesmo tempo (0 = nada a anunciar). */
export function savings(plan, plans) {
  const monthly = plans.find((p) => p.duration_days === 30);
  return monthly ? Math.max(0, monthly.price_cents * months(plan) - plan.price_cents) : 0;
}
