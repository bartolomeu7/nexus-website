// Regera src/content/legal.ts a partir dos textos juridicos do servidor (../nexus-qg/legal/*.html).
import { readFileSync, writeFileSync } from "node:fs";
const dir = process.argv[2] || "../nexus-qg/legal/";
const out = {};
for (const [k, f] of [["terms", "termos"], ["privacy", "privacidade"]]) {
  const m = readFileSync(dir + f + ".html", "utf8").match(/<small>([\s\S]*?)<\/small>([\s\S]*?)<\/main>/);
  out[k] = { updated: m[1].replace(/<[^>]+>/g, "").trim(), html: m[2].trim() };
}
writeFileSync("src/content/legal.ts", "// Gerado por scripts/sync-legal.mjs. Nao edite a mao.\nexport const legal = " + JSON.stringify(out, null, 2) + " as const;\n");
console.log("legal.ts atualizado");
