// Regras do programa de influenciadores que aparecem no site. Quem calcula de verdade é o servidor; aqui é só para mostrar.
export const FIRST = 30; // % da primeira compra de cada indicado
export const RENEWAL = 5; // % de cada renovação

/** Centavos sempre para baixo: o site nunca mostra mais do que será pago. */
export const commission = (cents, percent) => Math.floor((cents * percent) / 100);

export const simulate = (cents, first, renewals) => first * commission(cents, FIRST) + renewals * commission(cents, RENEWAL);

export const PEOPLE_STATUS = { trial: "No teste grátis", paying: "Pagante", ended: "Plano vencido", free: "Acesso cedido", none: "Ainda não usou o app" };

const link = (text) => {
  try {
    const u = new URL(text);
    return u.protocol === "https:" && u.hostname.includes(".") && !u.username;
  } catch {
    return false;
  }
};

export const fileSize = (bytes) => (bytes < 1048576 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1048576).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} MB`);

export const MAX_LINKS = 6;

/** Confere antes de enviar, para o erro aparecer ao lado do campo. O servidor confere de novo. */
export function checkApplication({ name, links, games, live, group, broadcast, about, phone, agree }) {
  if (name.trim().length < 2) return "Escreva o nome do seu canal.";
  if (!links.length || !links.every(link)) return "Cole o link completo de cada rede, começando com https://.";
  if (games.trim().length < 2) return "Escreva quais jogos você joga.";
  if (![live, group, broadcast].every((n) => n === null || (Number.isInteger(n) && n >= 0))) return "Responda as três perguntas sobre o seu público, com números inteiros.";
  if (about.trim().length < 20) return "Conte um pouco mais sobre o seu canal.";
  if (!/^\d{10,11}$/.test(phone.replace(/\D/g, ""))) return "Confira o WhatsApp, com o DDD.";
  if (!agree) return "Para participar, é preciso ter 18 anos ou mais e aceitar os termos.";
  return "";
}

export function checkPayout({ name, cpf, pix }) {
  if (name.trim().split(/\s+/).length < 2) return "Escreva o nome completo, como está no banco.";
  if (cpf.replace(/\D/g, "").length !== 11) return "Confira o CPF.";
  if (pix.trim().length < 5) return "Confira a chave Pix.";
  return "";
}
