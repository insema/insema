/* =====================================================================
   inséma · server per Railway
   ---------------------------------------------------------------------
   - Serve il sito statico (le stesse pagine di GitHub Pages).
   - /contenuti.js  → foto, eventi e stampa presi dal file dati
                      (se non c'è ancora, usa contenuti.js di esempio).
   - /admin         → pagina per gestire i contenuti, con password.
   - /uploads/…     → foto caricate dall'admin.

   Solo moduli di Node (nessuna dipendenza da installare).

   Variabili d'ambiente (su Railway: Variables):
     ADMIN_PASSWORD  password dell'admin (obbligatoria per usare /admin)
     SESSION_SECRET  stringa lunga e casuale per firmare l'accesso
     DATA_DIR        cartella dei dati: su Railway il Volume, es. /data
     PORT            la imposta Railway da sola
   ===================================================================== */
"use strict";
const http = require("http");
const fs = require("fs");
const fsp = fs.promises;
const path = require("path");
const crypto = require("crypto");

const ROOT = path.resolve(__dirname, "..");
const DATA_DIR = path.resolve(process.env.DATA_DIR || path.join(ROOT, "data"));
const UPLOADS = path.join(DATA_DIR, "uploads");
const BACKUPS = path.join(DATA_DIR, "backup");
const DATA_FILE = path.join(DATA_DIR, "contenuti.json");
const PORT = Number(process.env.PORT) || 8080;
const PASSWORD = process.env.ADMIN_PASSWORD || "";
const SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString("hex");
const PROD = process.env.NODE_ENV === "production" || !!process.env.RAILWAY_ENVIRONMENT;
const SESSION_HOURS = 12;
const MAX_JSON = 1024 * 1024;          // 1 MB per i contenuti
const MAX_UPLOAD = 12 * 1024 * 1024;   // 12 MB per una foto (in base64)

for (const d of [DATA_DIR, UPLOADS, BACKUPS]) fs.mkdirSync(d, { recursive: true });
if (!process.env.SESSION_SECRET) console.warn("[avviso] SESSION_SECRET non impostato: gli accessi scadono a ogni riavvio.");
if (!PASSWORD) console.warn("[avviso] ADMIN_PASSWORD non impostata: /admin è disattivato.");

/* ---------- file statici ammessi ---------- */
const TYPES = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml", ".webp": "image/webp", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".png": "image/png", ".woff2": "font/woff2", ".ico": "image/x-icon", ".txt": "text/plain; charset=utf-8", ".zip": "application/zip", ".pdf": "application/pdf",
  ".xml": "application/xml; charset=utf-8",
};
// cartelle e file del progetto che non devono mai essere serviti
const BLOCKED = /^(server|data|node_modules|strumenti|GRAFICHE & LOGO)(\/|$)|(^|\/)\.|^(package(-lock)?\.json|railway\.json|CONTESTO-INSEMA\.md)$/i;

const headersBase = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
};
const send = (res, code, body, type = "text/plain; charset=utf-8", extra = {}) => {
  res.writeHead(code, { ...headersBase, "Content-Type": type, ...extra });
  res.end(body);
};
const json = (res, code, obj, extra = {}) => send(res, code, JSON.stringify(obj), "application/json; charset=utf-8", { "Cache-Control": "no-store", ...extra });

async function serveFile(res, file, extra = {}) {
  try {
    const st = await fsp.stat(file);
    if (!st.isFile()) throw new Error("no");
    const type = TYPES[path.extname(file).toLowerCase()];
    if (!type) return send(res, 404, "Non trovato");
    res.writeHead(200, { ...headersBase, "Content-Type": type, "Content-Length": st.size, ...extra });
    fs.createReadStream(file).pipe(res);
  } catch { send(res, 404, "Non trovato"); }
}

/* ---------- accesso admin ---------- */
const sign = (v) => crypto.createHmac("sha256", SECRET).update(v).digest("base64url");
const makeToken = () => { const exp = Date.now() + SESSION_HOURS * 3600e3; const v = `${exp}.${crypto.randomBytes(12).toString("base64url")}`; return `${v}.${sign(v)}`; };
const safeEq = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); };
const cookies = (req) => Object.fromEntries((req.headers.cookie || "").split(/;\s*/).filter(Boolean).map((c) => { const i = c.indexOf("="); return [c.slice(0, i), decodeURIComponent(c.slice(i + 1))]; }));
function authed(req) {
  const t = cookies(req).insema_admin;
  if (!t || !PASSWORD) return false;
  const i = t.lastIndexOf("."); const v = t.slice(0, i), s = t.slice(i + 1);
  return safeEq(sign(v), s) && Number(v.split(".")[0]) > Date.now();
}
const cookie = (val, maxAge) => `insema_admin=${val}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${PROD ? "; Secure" : ""}`;

// massimo 8 tentativi sbagliati ogni 15 minuti per indirizzo
const tries = new Map();
const ipOf = (req) => (req.headers["x-forwarded-for"] || req.socket.remoteAddress || "").split(",")[0].trim();
function limited(ip) {
  const now = Date.now(), t = (tries.get(ip) || []).filter((x) => now - x < 15 * 60e3);
  tries.set(ip, t); return t.length >= 8;
}

/* ---------- lettura del corpo della richiesta ---------- */
function readBody(req, max) {
  return new Promise((ok, ko) => {
    let size = 0; const parts = [];
    req.on("data", (c) => { size += c.length; if (size > max) { ko(new Error("troppo grande")); req.destroy(); } else parts.push(c); });
    req.on("end", () => ok(Buffer.concat(parts).toString("utf8")));
    req.on("error", ko);
  });
}
const isJson = (req) => /^application\/json/i.test(req.headers["content-type"] || "");

/* ---------- contenuti ---------- */
async function loadContent() {
  try { return JSON.parse(await fsp.readFile(DATA_FILE, "utf8")); } catch { return null; }
}
async function sampleContent() {
  // contenuti.js di esempio: «window.CONTENUTI = {...};»
  const src = await fsp.readFile(path.join(ROOT, "contenuti.js"), "utf8");
  const start = src.indexOf("{"), end = src.lastIndexOf("}");
  return JSON.parse(src.slice(start, end + 1));
}

// pulizia: solo i campi previsti, solo testo, link solo http(s) o /uploads/ o img/
const str = (v, max = 2000) => (typeof v === "string" ? v : "").slice(0, max).trim();
const link = (v) => { const s = str(v, 1000); return /^(https?:\/\/|\/uploads\/|img\/|assets\/|mailto:)/i.test(s) ? s : ""; };
const date = (v) => (/^\d{4}-\d{2}-\d{2}$/.test(v) ? v : "");
const id = (v) => (/^[a-z0-9-]{4,40}$/i.test(v) ? v : crypto.randomBytes(6).toString("hex"));
const list = (v, fn, max = 300) => (Array.isArray(v) ? v.slice(0, max).map(fn) : []);
const TIPI_ARTICOLO = ["articolo", "abbonati", "video", "audio", "carta"];
function clean(c) {
  c = c && typeof c === "object" ? c : {};
  const s = c.stampa || {};
  return {
    aggiornato: new Date().toISOString(),
    importati: list(c.importati, (x) => str(x, 80), 50).filter(Boolean),
    timeline: list(c.timeline, (m) => ({
      id: id(m.id), data: date(m.data), titolo: str(m.titolo, 140), luogo: str(m.luogo, 140),
      racconto: str(m.racconto, 600), credito: str(m.credito, 120),
      foto: list(m.foto, (f) => ({ src: link(f.src), alt: str(f.alt, 200) }), 12).filter((f) => f.src),
      consenso: !!m.consenso, pubblicato: !!m.pubblicato && !!m.consenso,
    })),
    eventi: list(c.eventi, (e) => ({
      id: id(e.id), data: date(e.data), ora: /^\d{2}:\d{2}$/.test(e.ora) ? e.ora : "",
      titolo: str(e.titolo, 140), luogo: str(e.luogo, 200), descrizione: str(e.descrizione, 600),
      link: link(e.link), immagine: link(e.immagine), pubblicato: !!e.pubblicato,
    })),
    stampa: {
      articoli: list(s.articoli, (a) => ({
        id: id(a.id), data: date(a.data), testata: str(a.testata, 120), titolo: str(a.titolo, 240),
        link: link(a.link), tipo: TIPI_ARTICOLO.includes(a.tipo) ? a.tipo : "articolo",
        riga: str(a.riga, 240), citazione: str(a.citazione, 300), pubblicato: !!a.pubblicato,
      })),
      comunicati: list(s.comunicati, (a) => ({
        id: id(a.id), data: date(a.data), titolo: str(a.titolo, 240), link: link(a.link), pubblicato: !!a.pubblicato,
      })),
      contatto: { nome: str((s.contatto || {}).nome, 120), email: str((s.contatto || {}).email, 160), telefono: str((s.contatto || {}).telefono, 40) },
      kit: list(s.kit, (k) => ({ id: id(k.id), titolo: str(k.titolo, 200), link: link(k.link) }), 30),
    },
  };
}
// per il sito: solo quello che è segnato come pubblicato
function publicView(c) {
  return {
    timeline: c.timeline.filter((x) => x.pubblicato).map(({ consenso, pubblicato, ...x }) => x),
    eventi: c.eventi.filter((x) => x.pubblicato).map(({ pubblicato, ...x }) => x),
    stampa: {
      articoli: c.stampa.articoli.filter((x) => x.pubblicato).map(({ pubblicato, citazione, ...x }) => x),
      comunicati: c.stampa.comunicati.filter((x) => x.pubblicato).map(({ pubblicato, ...x }) => x),
      contatto: c.stampa.contatto, kit: c.stampa.kit.filter((k) => k.link && !/example\.com/i.test(k.link)),
    },
  };
}
/* importazioni una tantum (server/import/*.json): aggiungono gli articoli
   che mancano e completano tipo e riga di quelli già presenti (stesso link
   o stesso titolo). Non cambiano nient'altro di quello scritto nell'admin. */
const norm = (t) => String(t || "").toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "");
async function importa() {
  const dir = path.join(__dirname, "import");
  let files = [];
  try { files = (await fsp.readdir(dir)).filter((f) => f.endsWith(".json")).sort(); } catch { return; }
  let c = await loadContent();
  const nuovo = !c;
  if (nuovo) c = await sampleContent();
  c = clean(c);
  let cambiato = false;
  for (const f of files) {
    if (c.importati.includes(f)) continue;
    const imp = JSON.parse(await fsp.readFile(path.join(dir, f), "utf8"));
    for (const a of imp.articoli || []) {
      const x = c.stampa.articoli.find((y) => (a.url && y.link === a.url) || norm(y.titolo) === norm(a.titolo));
      if (x) { if (!x.riga) x.riga = a.riga || ""; if (!x.tipo || x.tipo === "articolo") x.tipo = a.tipo || "articolo"; }
      else c.stampa.articoli.push({ id: crypto.randomBytes(6).toString("hex"), data: a.data, testata: a.testata, titolo: a.titolo,
        link: a.url || "", tipo: a.tipo, riga: a.riga, citazione: "", pubblicato: !!a.pubblica });
    }
    const R = imp.ripristino;
    if (R) {
      if (R.timeline) c.timeline = R.timeline;
      if (R.eventi) c.eventi = R.eventi;
      if (R.comunicati) c.stampa.comunicati = R.comunicati;
      if (R.contatto) c.stampa.contatto = R.contatto;
      for (const k of R.kit || []) if (!c.stampa.kit.some((y) => y.link === k.link)) c.stampa.kit.push(k);
      for (const a of R.articoli || []) {
        const x = c.stampa.articoli.find((y) => (a.link && y.link === a.link) || norm(y.titolo) === norm(a.titolo));
        if (x) { if (a.link) x.link = a.link; if (a.citazione) x.citazione = a.citazione; }
        else c.stampa.articoli.push(a);
      }
    }
    for (const m of imp.momenti || []) {
      const x = c.timeline.find((y) => y.data === m.data);
      if (!x) continue;
      if (m.foto) x.foto = m.foto.map((q) => ({ src: q.src, alt: q.alt || "" }));
      if (m.luogo) x.luogo = m.luogo;
      if (m.titolo && (!m.titoloSeUguale || x.titolo === m.titoloSeUguale)) x.titolo = m.titolo;
    }
    for (const m of imp.comunicati || []) {
      const x = c.stampa.comunicati.find((y) => y.data === m.data || norm(y.titolo) === norm(m.titolo));
      if (x) { if (m.link) x.link = m.link; if (m.titolo) x.titolo = m.titolo; }
      else c.stampa.comunicati.push({ id: crypto.randomBytes(6).toString("hex"), data: m.data, titolo: m.titolo, link: m.link || "", pubblicato: m.pubblica !== false });
    }
    for (const k of imp.kit || []) {
      if (!c.stampa.kit.some((y) => y.link === k.link)) c.stampa.kit.push({ id: crypto.randomBytes(6).toString("hex"), titolo: k.titolo, link: k.link });
    }
    c.importati.push(f); cambiato = true;
    console.log(`[import] ${f}: contenuti aggiornati`);
  }
  if (cambiato) await saveContent(clean(c));
}

async function saveContent(c) {
  const tmp = DATA_FILE + ".tmp";
  await fsp.writeFile(tmp, JSON.stringify(c, null, 2));
  try { await fsp.copyFile(DATA_FILE, path.join(BACKUPS, `contenuti-${Date.now()}.json`)); } catch {}
  await fsp.rename(tmp, DATA_FILE);
  // tiene solo le ultime 30 copie
  const old = (await fsp.readdir(BACKUPS)).sort().reverse().slice(30);
  await Promise.all(old.map((f) => fsp.unlink(path.join(BACKUPS, f)).catch(() => {})));
}

/* ---------- foto caricate ---------- */
const IMG = { "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp" };
const MAGIC = { ".jpg": [0xff, 0xd8, 0xff], ".png": [0x89, 0x50, 0x4e, 0x47], ".webp": [0x52, 0x49, 0x46, 0x46] };
async function saveUpload(dataUrl) {
  const m = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl || "");
  if (!m) throw new Error("formato non valido");
  const ext = IMG[m[1]], buf = Buffer.from(m[2], "base64");
  if (!MAGIC[ext].every((b, i) => buf[i] === b)) throw new Error("il file non è un'immagine");
  const name = `${new Date().toISOString().slice(0, 10)}-${crypto.randomBytes(6).toString("hex")}${ext}`;
  await fsp.writeFile(path.join(UPLOADS, name), buf);
  return `/uploads/${name}`;
}

/* ---------- richieste ---------- */
// versione di prova: APP_ENV=staging oppure l'indirizzo provvisorio di Railway.
// Niente Google, e il sito mostra la fascia «Versione di prova».
const PROVA_HOST = /\.up\.railway\.app$|^localhost$|^127\.0\.0\.1$/i;
const isProva = (req) => process.env.APP_ENV === "staging" || PROVA_HOST.test(String(req.headers.host || "").split(":")[0]);

const server = http.createServer(async (req, res) => {
  const prova = isProva(req);
  if (prova) res.setHeader("X-Robots-Tag", "noindex, nofollow");
  let p;
  try { p = decodeURIComponent(new URL(req.url, "http://x").pathname); } catch { return send(res, 400, "Richiesta non valida"); }

  try {
    if (prova && p === "/robots.txt") return send(res, 200, "# Versione di prova: non indicizzare\nUser-agent: *\nDisallow: /\n", TYPES[".txt"]);

    /* contenuti per il sito */
    if (p === "/contenuti.js") {
      const c = await loadContent();
      if (!c) return serveFile(res, path.join(ROOT, "contenuti.js"), { "Cache-Control": "no-cache" });
      const body = `window.CONTENUTI = ${JSON.stringify(publicView(c)).replace(/</g, "\\u003c")};`;
      return send(res, 200, body, TYPES[".js"], { "Cache-Control": "no-cache" });
    }

    /* foto caricate */
    if (p.startsWith("/uploads/")) {
      const f = path.basename(p);
      if (!/^[\w-]+\.(jpg|png|webp)$/.test(f)) return send(res, 404, "Non trovato");
      return serveFile(res, path.join(UPLOADS, f), { "Cache-Control": "public, max-age=31536000, immutable" });
    }

    /* admin */
    if (p === "/admin" || p === "/admin/") {
      if (!PASSWORD) return send(res, 503, "Admin non configurato: manca ADMIN_PASSWORD.");
      return serveFile(res, path.join(ROOT, "admin", "index.html"), { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow", "X-Frame-Options": "DENY" });
    }

    if (p.startsWith("/api/")) {
      if (!PASSWORD) return json(res, 503, { errore: "Admin non configurato." });

      if (p === "/api/login" && req.method === "POST") {
        const ip = ipOf(req);
        if (limited(ip)) return json(res, 429, { errore: "Troppi tentativi. Riprova tra un quarto d'ora." });
        if (!isJson(req)) return json(res, 415, { errore: "Formato non valido." });
        const { password } = JSON.parse(await readBody(req, 10_000) || "{}");
        if (!safeEq(password || "", PASSWORD)) { tries.get(ip).push(Date.now()); return json(res, 401, { errore: "Password sbagliata." }); }
        tries.delete(ip);
        return json(res, 200, { ok: true }, { "Set-Cookie": cookie(makeToken(), SESSION_HOURS * 3600) });
      }
      if (p === "/api/logout" && req.method === "POST") return json(res, 200, { ok: true }, { "Set-Cookie": cookie("", 0) });

      if (!authed(req)) return json(res, 401, { errore: "Accesso scaduto: rientra." });

      if (p === "/api/contenuti" && req.method === "GET") {
        const c = (await loadContent()) || clean(await sampleContent());
        return json(res, 200, c);
      }
      if (p === "/api/contenuti" && req.method === "PUT") {
        if (!isJson(req)) return json(res, 415, { errore: "Formato non valido." });
        const c = clean(JSON.parse(await readBody(req, MAX_JSON)));
        await saveContent(c);
        return json(res, 200, c);
      }
      if (p === "/api/foto" && req.method === "POST") {
        if (!isJson(req)) return json(res, 415, { errore: "Formato non valido." });
        const { dataUrl } = JSON.parse(await readBody(req, MAX_UPLOAD));
        return json(res, 200, { src: await saveUpload(dataUrl) });
      }
      return json(res, 404, { errore: "Non trovato." });
    }

    /* sito statico */
    if (req.method !== "GET" && req.method !== "HEAD") return send(res, 405, "Metodo non ammesso");
    let rel = p.replace(/^\/+/, "");
    if (rel === "" || rel.endsWith("/")) rel += "index.html";
    if (rel.startsWith("admin/") && !/^admin\/(admin\.js|admin\.css)$/.test(rel)) return send(res, 404, "Non trovato");
    if (BLOCKED.test(rel)) return send(res, 404, "Non trovato");
    const file = path.resolve(ROOT, rel);
    if (!file.startsWith(ROOT + path.sep)) return send(res, 404, "Non trovato");
    const cache = /\.(webp|jpg|png|svg|woff2)$/.test(rel) ? "public, max-age=604800" : "no-cache";
    return serveFile(res, file, { "Cache-Control": cache });
  } catch (e) {
    console.error(e);
    return json(res, e.message === "troppo grande" ? 413 : 400, { errore: e.message === "troppo grande" ? "File troppo grande." : "Richiesta non valida." });
  }
});

importa().catch((e) => console.error("[import] non riuscito:", e.message))
  .finally(() => server.listen(PORT, () => console.log(`inséma: http://localhost:${PORT}  (dati in ${DATA_DIR})`)));
