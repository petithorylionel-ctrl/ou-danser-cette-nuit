// Injecte le lien du manifeste PWA et l'icône Apple dans chaque page HTML
// exportée, juste après la balise viewport. Expo en mode SPA génère le
// index.html sans ces balises ; Safari a besoin du manifeste pour proposer
// l'installation sur l'écran d'accueil.
// Exécuté après `npx expo export --platform web` (voir vercel.json).
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dist = "dist";
const links =
  '<link rel="manifest" href="/manifest.json" />' +
  '<link rel="apple-touch-icon" href="/icone-danseuse-apple.png" />';

let touched = 0;
for (const entry of readdirSync(dist, { recursive: true })) {
  if (!entry.endsWith(".html")) continue;
  const file = join(dist, entry);
  let html = readFileSync(file, "utf8");
  if (html.includes('rel="manifest"')) continue;
  const anchor = html.search(/<meta name="viewport"[^>]*>/);
  if (anchor === -1) continue;
  const end = html.indexOf(">", anchor) + 1;
  html = html.slice(0, end) + links + html.slice(end);
  writeFileSync(file, html);
  touched += 1;
}
console.log(`inject-head : manifeste ajouté à ${touched} page(s) HTML`);
