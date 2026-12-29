// node src/lib/csp.test.mjs — trocar a chave do Clerk sem atualizar o vercel.json quebra o login no ar.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (p) => readFileSync(new URL(p, import.meta.url), "utf8");
const key = read("../../.env.production").match(/VITE_CLERK_PUBLISHABLE_KEY=pk_(?:test|live)_(\S+)/)[1];
const host = "https://" + Buffer.from(key, "base64").toString().replace(/\$$/, "");
const csp = JSON.parse(read("../../vercel.json")).headers[0].headers.find((h) => h.key === "Content-Security-Policy").value;
const rule = (name) => csp.split("; ").find((d) => d.startsWith(name + " ")).split(" ").slice(1);

for (const name of ["script-src", "connect-src"]) assert.ok(rule(name).includes(host), `${name} sem ${host}`);
// As prévias dos materiais vêm do mesmo armazenamento do APK.
assert.ok(rule("img-src").some((s) => /^https:\/\/[a-z]+\.supabase\.co$/.test(s)), "img-src sem o armazenamento");
assert.ok(!rule("connect-src").includes("https:"), "connect-src liberado para qualquer site");
assert.ok(!rule("script-src").some((s) => s.startsWith("'unsafe-")), "script-src aceita script solto");
console.log("csp: ok");
