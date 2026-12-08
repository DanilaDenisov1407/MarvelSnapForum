// Обновляет data/cards.json из базы marvelsnapzone.com.
// Запускается GitHub Actions раз в сутки (.github/workflows/update-cards.yml),
// можно и вручную: node scripts/update-cards.mjs
import fs from "node:fs/promises";
import path from "node:path";

const API_URL = "https://marvelsnapzone.com/getinfo/?searchtype=cards&searchcardstype=true";
const BASE = "https://marvelsnapzone.com/wp-content/themes/blocksy-child/assets/media/cards/";
const OUT = "data/cards.json";

const clean = s => String(s ?? "").replace(/<[^>]+>/g, "").trim();
const short = url => clean(url).replace(BASE, "");

async function exists(p) {
  try { await fs.access(p); return true; } catch { return false; }
}

async function main() {
  const res = await fetch(API_URL, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const raw = await res.json();
  const list = raw?.success?.cards;
  if (!Array.isArray(list) || list.length < 100) throw new Error("Неожиданный ответ API — файл не тронут");

  const cards = [];
  for (const c of list) {
    if (c.status !== "released" || c.source === "None" || c.type === "Ability") continue;
    const name = clean(c.name);
    if (!name) continue;
    const v = [];
    for (const variant of c.variants || []) {
      if (String(variant.status || "").toLowerCase() !== "released") continue;
      const fn = variant.art_filename || short(variant.art);
      if (fn && !v.includes(fn)) v.push(fn);
    }
    const card = {
      id: c.carddefid, name,
      cost: Number(c.cost), power: Number(c.power),
      ability: clean(c.ability), art: short(c.art), v
    };
    if (await exists(path.join("assets/cards", `${card.id}.webp`))) card.t = 1;
    cards.push(card);
  }
  cards.sort((a, b) => a.name.localeCompare(b.name));

  const output = { updated: new Date().toISOString().slice(0, 10), base: BASE, cards };
  await fs.mkdir(path.dirname(OUT), { recursive: true });
  await fs.writeFile(OUT, JSON.stringify(output));
  console.log(`Карт: ${cards.length}, вариантов: ${cards.reduce((s, c) => s + c.v.length, 0)}`);
}

main().catch(err => { console.error(err); process.exit(1); });
