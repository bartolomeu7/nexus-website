// node src/lib/influencer.test.mjs — valor de comissão errado no site vira cobrança do influenciador.
import assert from "node:assert/strict";
import { checkApplication, checkPayout, commission, fileSize, FIRST, RENEWAL, simulate } from "./influencer.mjs";

assert.deepEqual([2599, 6990, 25990].map((c) => commission(c, FIRST)), [779, 2097, 7797]);
assert.deepEqual([2599, 6990, 25990].map((c) => commission(c, RENEWAL)), [129, 349, 1299]);
assert.equal(simulate(2599, 10, 20), 7790 + 2580);
assert.equal(simulate(2599, 0, 0), 0);

const ok = { name: "Canal", links: ["https://youtube.com/@canal"], games: "CoD", live: 120, group: null, broadcast: 0, about: "Faço lives de CoD todo dia.", phone: "(11) 91234-5678", agree: true };
assert.equal(checkApplication(ok), "");
for (const link of ["youtube.com/@canal", "http://youtube.com", "javascript:alert(1)", "https://a:b@youtube.com"]) assert.match(checkApplication({ ...ok, links: [...ok.links, link] }), /link completo/);
assert.match(checkApplication({ ...ok, links: [] }), /link completo/);
for (const live of [undefined, 1.5, -1, NaN]) assert.match(checkApplication({ ...ok, live }), /três perguntas/);
assert.match(checkApplication({ ...ok, about: "curto" }), /um pouco mais/);
assert.match(checkApplication({ ...ok, agree: false }), /18 anos/);
assert.match(checkApplication({ ...ok, phone: "1234" }), /WhatsApp/);
assert.equal(checkPayout({ name: "Maria Silva", cpf: "111.222.333-44", pix: "maria@exemplo.com" }), "");
assert.match(checkPayout({ name: "Maria", cpf: "11122233344", pix: "maria@exemplo.com" }), /nome completo/);
assert.deepEqual([fileSize(100), fileSize(1572864)], ["1 KB", "1,5 MB"]);
console.log("influenciador: ok");
