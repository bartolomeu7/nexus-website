// Antes do build: grava versão, preços e influenciadores publicados, para já saírem no HTML que o Google lê.
import { readFileSync, writeFileSync } from "node:fs";
import { readInfluencers, readPlans, readRelease } from "../src/lib/appData.mjs";

const file = "src/lib/app-data.json";
const data = JSON.parse(readFileSync(file, "utf8"));
const read = {
  release: ["mobile", readRelease],
  plans: ["plans", readPlans],
  influencers: ["influencers", readInfluencers],
};
for (const [key, [name, parse]] of Object.entries(read)) {
  try {
    const r = await fetch(`https://api.nexusqg.tech/api/app/${name}`, { signal: AbortSignal.timeout(10_000) });
    if (!r.ok) throw new Error(String(r.status));
    const value = parse(await r.json());
    if (key === "plans" && !value.length) throw new Error("nenhum plano");
    data[key] = value;
  } catch (error) {
    console.warn(`[app] ${name} sem resposta, mantendo o app-data.json guardado: ${error.message}`);
  }
}
writeFileSync(file, JSON.stringify(data, null, 2) + "\n");
console.log(`[app] versão ${data.release?.versionName ?? "nenhuma"}, ${data.plans.length} planos e ${data.influencers.length} influenciadores`);
