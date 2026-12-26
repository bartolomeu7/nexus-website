// O que a página Minha conta escreve a partir da resposta do servidor.
const DAY = 86_400_000;
const format = new Intl.DateTimeFormat("pt-BR", { timeZone: "America/Sao_Paulo", dateStyle: "long" });

export const day = (iso) => format.format(new Date(iso));

export function planText({ status, active, plan, endsAt }, now = Date.now()) {
  if (!active) {
    return status === "none"
      ? { title: "Sem plano", text: "Entre no aplicativo com esta conta. Se for a primeira deste celular, os 15 dias grátis começam na hora." }
      : { title: "Acesso encerrado", text: `${status === "trial" ? "O teste grátis terminou" : "O seu plano terminou"}${endsAt ? ` em ${day(endsAt)}` : ""}. Para continuar, escolha um plano no aplicativo.` };
  }
  const title = status === "trial" ? "Teste grátis" : `Plano ${plan ?? "ativo"}`;
  if (!endsAt) return { title, text: "Acesso completo, sem data para acabar." };
  const left = Math.ceil((Date.parse(endsAt) - now) / DAY);
  return { title, text: `Vai até ${day(endsAt)}. ${left === 1 ? "Falta 1 dia" : `Faltam ${left} dias`}.` };
}
