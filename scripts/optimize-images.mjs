// Gera .webp ao lado de cada PNG de public/screens (o PNG fica como fallback no <picture>).
// Uso: node scripts/optimize-images.mjs   (rode de novo quando trocar os prints)
import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const dir = "public/screens";
for (const f of readdirSync(dir).filter((n) => n.endsWith(".png"))) {
  const src = join(dir, f);
  const out = src.replace(/\.png$/, ".webp");
  const info = await sharp(src).webp({ quality: 80, effort: 6 }).toFile(out);
  console.log(`${f}: ${(statSync(src).size / 1024).toFixed(0)} KB -> ${(info.size / 1024).toFixed(0)} KB (${info.width}x${info.height})`);
}
