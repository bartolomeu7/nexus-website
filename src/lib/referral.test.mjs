// node src/lib/referral.test.mjs — link de influenciador que não é lembrado é comissão perdida.
import assert from "node:assert/strict";
import { forget, readCode, remember, remembered } from "./referral.mjs";

assert.equal(readCode("?ref=canal9&x=1"), "CANAL9");
for (const s of ["", "?ref=", "?ref=ab", "?ref=a%20b%20c", "?ref=<script>", `?ref=${"a".repeat(21)}`]) assert.equal(readCode(s), "");

const data = new Map();
const store = { setItem: (k, v) => data.set(k, v), getItem: (k) => data.get(k) ?? null, removeItem: (k) => data.delete(k) };
const day = 86_400_000;
assert.equal(remembered(store, 0), "");
remember("CANAL9", store, 0);
assert.equal(remembered(store, 29 * day), "CANAL9");
assert.equal(remembered(store, 30 * day), "");
forget(store);
assert.equal(remembered(store, 0), "");
data.set("nexus-ref", "{quebrado");
assert.equal(remembered(store, 0), "");
const blocked = { getItem() { throw new Error(); }, setItem() { throw new Error(); }, removeItem() { throw new Error(); } };
remember("CANAL9", blocked);
forget(blocked);
assert.equal(remembered(blocked), "");
console.log("indicação: ok");
