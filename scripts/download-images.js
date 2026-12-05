// Télécharge toutes les images distantes des projets (champs `image` et `screenshots`)
// dans static/img/<nom-du-projet>/ et remplace les URL par des chemins locaux dans les fichiers .md.
//
// Usage :  node scripts/download-images.js
// Relançable sans risque : les chemins déjà locaux (/img/...) sont ignorés,
// et les images en échec restent telles quelles (elles sont listées à la fin).
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const contentDir = path.join(root, "content");
const EXT = {
  "image/jpeg": "jpg", "image/jpg": "jpg", "image/png": "png", "image/gif": "gif",
  "image/webp": "webp", "image/avif": "avif", "image/svg+xml": "svg",
};

function mdFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? mdFiles(p) : e.name.endsWith(".md") && e.name !== "_index.md" ? [p] : [];
  });
}

// Liste ordonnée des URL distantes d'un fichier : { url, name } (name = cover, shot-1, shot-2…)
function remoteImages(text) {
  const front = (text.match(/^---\n([\s\S]*?)\n---/) || [, ""])[1];
  const list = [];
  const add = (url, name) => { if (/^https?:\/\//.test(url) && !list.some((i) => i.url === url)) list.push({ url, name }); };
  const cover = front.match(/^image:\s*"([^"]+)"/m);
  if (cover) add(cover[1], "cover");
  const shots = front.match(/^screenshots:\n((?:\s+- ".*"\n?)+)/m);
  if (shots) {
    let n = 0;
    for (const m of shots[1].matchAll(/- "([^"]+)"/g)) { n++; add(m[1], "shot-" + n); }
  }
  return list;
}

async function download(url, destBase) {
  const r = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (portfolio image downloader)" } });
  if (!r.ok) throw new Error("HTTP " + r.status);
  const type = (r.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
  if (!type.startsWith("image/")) throw new Error("ce n'est pas une image (" + (type || "type inconnu") + ")");
  const ext = EXT[type] || (path.extname(new URL(url).pathname).replace(".", "") || "img");
  const file = destBase + "." + ext;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, Buffer.from(await r.arrayBuffer()));
  return path.basename(file);
}

(async () => {
  let ok = 0;
  const failed = [];
  for (const file of mdFiles(contentDir)) {
    const slug = path.basename(file, ".md");
    let text = fs.readFileSync(file, "utf8");
    const images = remoteImages(text);
    if (!images.length) continue;
    console.log(slug + " (" + images.length + " image" + (images.length > 1 ? "s" : "") + ")");
    for (const { url, name } of images) {
      try {
        const saved = await download(url, path.join(root, "static", "img", slug, name));
        text = text.split('"' + url + '"').join('"/img/' + slug + "/" + saved + '"');
        ok++;
        console.log("  ✓ " + name + " → static/img/" + slug + "/" + saved);
      } catch (e) {
        failed.push({ file: path.relative(root, file), url, why: e.message });
        console.log("  ✗ " + name + " : " + e.message);
      }
    }
    fs.writeFileSync(file, text);
  }
  console.log("\n" + ok + " image(s) téléchargée(s).");
  if (failed.length) {
    console.log(failed.length + " en échec (URL laissées telles quelles dans les fichiers) :");
    for (const f of failed) console.log("  - " + f.file + "\n    " + f.url.slice(0, 100) + "\n    → " + f.why);
    console.log("\nPour celles-là : enregistre l'image depuis ton navigateur dans static/img/<projet>/ et corrige le chemin à la main.");
    process.exit(1);
  }
})();
