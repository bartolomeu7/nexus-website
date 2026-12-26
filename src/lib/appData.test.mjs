// node src/lib/appData.test.mjs — link ou preço errado na página custa download e venda.
import assert from "node:assert/strict";
import { brl, planNote, readInfluencers, readPlans, readRelease } from "./appData.mjs";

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
assert.equal(planNote(month), "30 dias");
assert.equal(planNote({ price_cents: 25990, duration_days: 365 }), "365 dias · R$ 21,66 por mês");

const person = { name: "Fulano", bio: "", photo: "https://img.clerk.com/x", links: [{ name: "YouTube", url: "https://youtube.com/@f" }] };
assert.deepEqual(readInfluencers({ influencers: [person, { bio: "sem nome" }] }), [person]);
assert.deepEqual(readInfluencers({ influencers: [{ ...person, photo: "javascript:1", links: [{ name: "x", url: "javascript:1" }] }] }), [{ ...person, photo: null, links: [] }]);
assert.deepEqual(readInfluencers(null), []);
console.log("dados do app: ok");
