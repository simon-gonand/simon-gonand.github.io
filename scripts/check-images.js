// Vérifie que toutes les images des projets (champs `image` et `screenshots`) se chargent.
// Usage :  node scripts/check-images.js
// Les chemins locaux (/img/...) sont cherchés dans static/ ; les URL http(s) sont testées en ligne.
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const contentDir = path.join(root, "content");

function mdFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? mdFiles(p) : e.name.endsWith(".md") && e.name !== "_index.md" ? [p] : [];
  });
}

function imagesOf(text) {
  const front = (text.match(/^---\n([\s\S]*?)\n---/) || [, ""])[1];
  const out = [];
  const img = front.match(/^image:\s*"([^"]+)"/m);
  if (img) out.push(img[1]);
  const shots = front.match(/^screenshots:\n((?:\s+- ".*"\n?)+)/m);
  if (shots) for (const m of shots[1].matchAll(/- "([^"]+)"/g)) out.push(m[1]);
  return out;
}

(async () => {
  let bad = 0, total = 0;
  for (const file of mdFiles(contentDir)) {
    const rel = path.relative(root, file);
    for (const url of imagesOf(fs.readFileSync(file, "utf8"))) {
      total++;
      let ok = false, info = "";
      if (/^https?:\/\//.test(url)) {
        try {
          const r = await fetch(url, { method: "GET", headers: { Range: "bytes=0-0" } });
          ok = r.ok; info = "HTTP " + r.status;
        } catch (e) { info = String(e.cause || e.message); }
      } else {
        ok = fs.existsSync(path.join(root, "static", decodeURIComponent(url)));
        info = ok ? "" : "fichier introuvable dans static/";
      }
      if (!ok) { bad++; console.log("✗ " + rel + "\n    " + url.slice(0, 110) + (url.length > 110 ? "…" : "") + "\n    → " + info); }
    }
  }
  console.log(bad ? `\n${bad} image(s) en erreur sur ${total}.` : `Toutes les images (${total}) sont accessibles. ✓`);
  process.exit(bad ? 1 : 0);
})();
