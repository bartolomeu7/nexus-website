// node src/lib/gameKey.test.mjs
import assert from "node:assert/strict";
import { gameKey } from "./gameKey.mjs";

const base = { key: "w", visible: true };
assert.equal(gameKey(base), "w");
assert.equal(gameKey({ ...base, key: "W" }), "w");
assert.equal(gameKey({ ...base, inField: true }), null); // digitando no login
assert.equal(gameKey({ ...base, ctrlKey: true }), null); // atalhos do navegador
assert.equal(gameKey({ ...base, visible: false }), null); // rolou a pagina
assert.equal(gameKey({ ...base, key: " ", onControl: true }), null);
assert.equal(gameKey({ ...base, key: " " }), " ");
assert.equal(gameKey({ ...base, key: "Tab" }), null);
console.log("teclas: ok");
