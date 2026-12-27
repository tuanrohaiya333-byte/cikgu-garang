// Server multiplayer (tanpa pakej tambahan). Jalankan:  node server.js
// Lepas tu buka alamat yang tertulis dalam terminal pada setiap peranti (WiFi yang sama).
const http = require("http"), fs = require("fs"), path = require("path"), os = require("os");
const PORT = process.env.PORT || 8080;
const JENIS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".json": "application/json", ".webmanifest": "application/manifest+json", ".ogg": "audio/ogg", ".svg": "image/svg+xml" };
const bilik = {}; // nombor level -> { pemain: Map, dunia, tangkap: {} }

http.createServer((req, res) => {
  if (req.method === "POST" && req.url === "/mp") {
    let b = "";
    req.on("data", (c) => { b += c; if (b.length > 20000) req.destroy(); });
    req.on("end", () => {
      let m;
      try { m = JSON.parse(b); } catch (e) { res.writeHead(400); return res.end(); }
      const r = (bilik[Number(m.lv) | 0] ||= { pemain: new Map(), dunia: null, tangkap: {} });
      const kini = Date.now(), id = String(m.id).slice(0, 12);
      for (const [k, v] of r.pemain) if (kini - v.masa > 3000) r.pemain.delete(k);
      r.pemain.set(id, { ...m.p, id, masa: kini });
      const host = r.pemain.keys().next().value; // yang paling lama berada = host
      if (id === host && m.dunia) {
        r.dunia = m.dunia;
        for (const k of m.dunia.kena || []) r.tangkap[k] = true;
      }
      const kena = !!r.tangkap[id];
      delete r.tangkap[id];
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ host, kena, dunia: r.dunia, lain: [...r.pemain.values()].filter((p) => p.id !== id) }));
    });
    return;
  }
  let u;
  try { u = decodeURIComponent(req.url.split("?")[0]); } catch (e) { u = "/"; }
  const f = path.join(__dirname, u === "/" ? "index.html" : u);
  if (!f.startsWith(__dirname + path.sep) || u.includes("/.")) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (err, data) => {
    res.writeHead(err ? 404 : 200, { "Content-Type": JENIS[path.extname(f)] || "application/octet-stream", "Cache-Control": "no-cache" });
    res.end(err ? "Tak jumpa" : data);
  });
}).listen(PORT, () => {
  console.log("Server hidup! Buka salah satu alamat ni:");
  console.log("  http://localhost:" + PORT);
  for (const l of Object.values(os.networkInterfaces()))
    for (const n of l) if (n.family === "IPv4" && !n.internal) console.log("  http://" + n.address + ":" + PORT);
});
