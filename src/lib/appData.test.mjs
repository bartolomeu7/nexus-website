// node src/lib/appData.test.mjs — link ou preço errado na página custa download e venda.
import assert from "node:assert/strict";
import { bestPlan, brl, perMonth, planNote, readInfluencers, readPlans, readRelease, savings } from "./appData.mjs";

const ok = { versionCode: 14, versionName: "2.2", url: "https://x/app.apk", notes: "" };
assert.deepEqual(readRelease(ok), { versionCode: 14, versionName: "2.2", url: "https://x/app.apk" });
assert.equal(readRelease({ ...ok, versionCode: 0 }), null);
assert.equal(readRelease({ ...ok, url: "javascript:alert(1)" }), null);
assert.equal(readRelease(null), null);

const month = { id: "monthly", name: "Mensal", price_cents: 2599, duration_days: 30 };
// O plano interno (preço zero, sem prazo) nunca pode aparecer à venda.
assert.deepEqual(readPlans({ plans: [month, { id: "influencer", name: "Influenciador", price_cents: 0, duration_days: null }] }), [month]);
assert.deepEqual(readPlans("erro"), []);
assert.equal(brl(2599), "R$ 25,99");
assert.equal(brl(103950), "R$ 1.039,50");
assert.equal(brl(123456789), "R$ 1.234.567,89");
const year = { id: "annual", name: "Anual", price_cents: 25990, duration_days: 365 };
assert.equal(planNote(month), "Acesso por 30 dias.");
assert.equal(planNote(year), "Acesso por 365 dias. Sai a R$ 21,66 por mês.");
assert.equal(perMonth(year), 2166);
assert.equal(bestPlan([month, year]), year);
assert.equal(bestPlan([]), undefined);
assert.equal(brl(savings(year, [month, year])), "R$ 51,98");
assert.equal(savings(month, [month, year]), 0);
assert.equal(savings(year, [year]), 0);

const person = { name: "Fulano", bio: "", photo: "https://img.clerk.com/x", links: [{ name: "YouTube", url: "https://youtube.com/@f" }] };
assert.deepEqual(readInfluencers({ influencers: [person, { bio: "sem nome" }] }), [person]);
assert.deepEqual(readInfluencers({ influencers: [{ ...person, photo: "javascript:1", links: [{ name: "x", url: "javascript:1" }] }] }), [{ ...person, photo: null, links: [] }]);
assert.deepEqual(readInfluencers(null), []);
console.log("dados do app: ok");
