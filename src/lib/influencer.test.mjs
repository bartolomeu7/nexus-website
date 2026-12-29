// node src/lib/influencer.test.mjs — valor de comissão errado no site vira cobrança do influenciador.
import assert from "node:assert/strict";
import { checkApplication, checkPayout, commission, FIRST, RENEWAL, simulate } from "./influencer.mjs";

assert.deepEqual([2599, 6990, 25990].map((c) => commission(c, FIRST)), [779, 2097, 7797]);
assert.deepEqual([2599, 6990, 25990].map((c) => commission(c, RENEWAL)), [129, 349, 1299]);
assert.equal(simulate(2599, 10, 20), 7790 + 2580);
assert.equal(simulate(2599, 0, 0), 0);

const ok = { name: "Canal", channel: "https://youtube.com/@canal", phone: "(11) 91234-5678" };
assert.equal(checkApplication(ok), "");
for (const channel of ["youtube.com/@canal", "http://youtube.com", "javascript:alert(1)", "https://a:b@youtube.com"]) assert.match(checkApplication({ ...ok, channel }), /link completo/);
assert.match(checkApplication({ ...ok, phone: "1234" }), /WhatsApp/);
assert.equal(checkPayout({ name: "Maria Silva", cpf: "111.222.333-44", pix: "maria@exemplo.com" }), "");
assert.match(checkPayout({ name: "Maria", cpf: "11122233344", pix: "maria@exemplo.com" }), /nome completo/);
console.log("influenciador: ok");
