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

/** Confere antes de enviar, para o erro aparecer ao lado do campo. O servidor confere de novo. */
export function checkApplication({ name, channel, phone }) {
  if (name.trim().length < 2) return "Escreva o nome do seu canal.";
  if (!link(channel.trim())) return "Cole o link completo do canal, começando com https://.";
  if (!/^\d{10,11}$/.test(phone.replace(/\D/g, ""))) return "Confira o WhatsApp, com o DDD.";
  return "";
}

export function checkPayout({ name, cpf, pix }) {
  if (name.trim().split(/\s+/).length < 2) return "Escreva o nome completo, como está no banco.";
  if (cpf.replace(/\D/g, "").length !== 11) return "Confira o CPF.";
  if (pix.trim().length < 5) return "Confira a chave Pix.";
  return "";
}
