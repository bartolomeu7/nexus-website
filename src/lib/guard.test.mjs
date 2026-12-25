// node src/lib/guard.test.mjs
import assert from "node:assert/strict";
import { blockedKey } from "./guard.mjs";

const k = (code, mods = {}) => blockedKey({ key: code.replace("Key", "").toLowerCase(), code, ...mods });
assert.ok(blockedKey({ key: "F12", code: "F12" }));
for (const c of ["KeyI", "KeyJ", "KeyC"]) {
  assert.ok(k(c, { ctrlKey: true, shiftKey: true }), "Ctrl+Shift+" + c);
  assert.ok(k(c, { metaKey: true, altKey: true }), "Cmd+Option+" + c);
}
assert.ok(k("KeyU", { ctrlKey: true }));
assert.ok(k("KeyU", { metaKey: true, altKey: true }));
// copiar, colar, recarregar, as teclas da demonstração e o AltGr continuam livres
for (const c of ["KeyC", "KeyV", "KeyR"]) assert.ok(!k(c, { ctrlKey: true }), "Ctrl+" + c);
assert.ok(!k("KeyR", { ctrlKey: true, shiftKey: true }));
for (const c of ["KeyW", "KeyC", "KeyI"]) assert.ok(!k(c), c);
assert.ok(!k("KeyC", { ctrlKey: true, altKey: true }), "AltGr+C");
console.log("bloqueio: ok");
