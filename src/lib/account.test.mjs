// node src/lib/account.test.mjs — dizer que o plano acabou (ou que vale) errado vira reclamação de quem pagou.
import assert from "node:assert/strict";
import { planText } from "./account.mjs";

const now = Date.parse("2027-01-01T12:00:00Z");
const text = (a) => planText({ status: "active", active: true, plan: "Mensal", endsAt: null, ...a }, now);

assert.deepEqual(text({ endsAt: "2027-01-11T12:00:00Z" }), { title: "Plano Mensal", text: "Vai até 11 de janeiro de 2027. Faltam 10 dias." });
assert.match(text({ endsAt: "2027-01-01T20:00:00Z" }).text, /Falta 1 dia\.$/);
assert.equal(text({ plan: "Influenciador" }).text, "Acesso completo, sem data para acabar.");
assert.equal(text({ status: "trial", plan: null, endsAt: "2027-01-11T12:00:00Z" }).title, "Teste grátis");
assert.match(text({ status: "trial", active: false, endsAt: "2026-12-20T12:00:00Z" }).text, /^O teste grátis terminou em 20 de dezembro de 2026\./);
assert.match(text({ status: "expired", active: false }).text, /^O seu plano terminou\./);
assert.equal(text({ status: "none", active: false }).title, "Sem plano");
console.log("conta: ok");
