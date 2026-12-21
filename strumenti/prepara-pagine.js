#!/usr/bin/env node
/*
 * Prepara le pagine per Google e per le AI.
 *
 * Il sito si disegna con JavaScript (app.js legge testi.js), ma molti
 * motori di ricerca e quasi tutte le AI non eseguono JavaScript: vedrebbero
 * pagine vuote. Questo script fa disegnare ogni pagina ad app.js (senza
 * browser) e scrive il risultato dentro il file HTML. Per chi visita il sito non
 * cambia nulla: app.js ridisegna la pagina come prima.
 *
 * Aggiorna anche titolo, descrizione, link canonico, sitemap.xml,
 * robots.txt e llms.txt.
 *
 * Va lanciato ogni volta che si cambia testi.js, prima di pubblicare:
 *   node strumenti/prepara-pagine.js
 *
 * Usa solo moduli di Node, niente da installare.
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const SITO = "https://insemacomo.it/";
const leggi = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");

global.window = {};
require(path.join(ROOT, "testi.js"));
const T = window.TESTI;

// le pagine disegnate da app.js. Foto e Stampa cambiano dall'admin: di quelle
// si aggiornano titolo e descrizione, ma il contenuto lo disegna il browser.
const pagine = fs.readdirSync(ROOT).filter((f) => f.endsWith(".html") && leggi(f).includes('<div id="app">')).sort((a, b) =>
  a === "index.html" ? -1 : b === "index.html" ? 1 : a.localeCompare(b));

/* Esegue testi.js e app.js con un finto browser minimo e restituisce
   quello che app.js scrive nella pagina (titolo, descrizione, contenuto). */
function disegna(f, html) {
  const attr = (n) => (html.match(new RegExp(`<body[^>]*data-${n}="([^"]*)"`)) || [])[1];
  const out = { app: "", descr: "" };
  const nulla = () => null;
  const el = () => ({ classList: { add() {} }, appendChild() {}, addEventListener() {}, style: {} });
  const document = {
    title: (html.match(/<title>([^<]*)<\/title>/) || [])[1] || "",
    body: { dataset: { page: attr("page"), persona: attr("persona") }, classList: { add() {} } },
    head: el(), documentElement: el(), createElement: el,
    querySelector: (q) => (q === 'meta[name="description"]' ? { set content(v) { out.descr = v; } } : null),
    querySelectorAll: () => [],
    getElementById: (id) => (id === "app" ? { set innerHTML(v) { out.app = v; } } : null),
    createTreeWalker: () => { throw new Error("fine"); }, // il resto serve solo nel browser
  };
  const location = { pathname: "/" + f, href: SITO + f, hash: "" };
  const ctx = vm.createContext({ window: {}, document, location, navigator: {}, localStorage: { getItem: nulla, setItem() {} },
    NodeFilter: { SHOW_TEXT: 4 }, console, setTimeout, clearTimeout, URLSearchParams, IntersectionObserver: undefined });
  ctx.window = ctx;
  // ordine casuale ma sempre uguale: così le pagine cambiano solo se cambiano i testi
  vm.runInContext("{ let x = 42; Math.random = () => ((x = (x * 16807) % 2147483647) - 1) / 2147483646; }", ctx);
  vm.runInContext(leggi("testi.js"), ctx, { filename: "testi.js" });
  try { vm.runInContext(leggi("app.js"), ctx, { filename: "app.js" }); } catch (e) { if (e.message !== "fine") throw e; }
  // come brand() nel browser: «inséma» sempre minuscolo anche nei titoli in maiuscolo
  out.app = out.app.replace(/(>[^<]*)/g, (t) => t.replace(/inséma/gi, '<span class="nome">inséma</span>'));
  out.titolo = document.title;
  return out;
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const unesc = (s) => s.replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const urlDi = (f) => SITO + (f === "index.html" ? "" : f);
const setMeta = (html, re, nuovo) => (re.test(html) ? html.replace(re, nuovo) : html);

{
  const info = [];
  for (const f of pagine) {
    const sorgente = leggi(f);
    const r = disegna(f, sorgente);
    const dinamica = /data-page="(foto|stampa)"/.test(sorgente);
    if (!dinamica && r.app.length < 500) throw new Error(`${f}: la pagina non si è disegnata`);
    const titolo = unesc(r.titolo), descr = r.descr;

    let html = sorgente;
    if (!dinamica) html = html.replace(/(<div id="app">)[\s\S]*?(<\/div>\s*<noscript>)/, () => `<div id="app">${r.app}</div>\n<noscript>`);
    html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(titolo)}</title>`);
    html = setMeta(html, /<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(descr)}">`);
    html = setMeta(html, /<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(titolo)}">`);
    html = setMeta(html, /<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(descr)}">`);

    // link canonico, dati strutturati in home
    html = html.replace(/\n<link rel="canonical"[^>]*>/, "").replace(/\n<meta name="robots"[^>]*>/, "")
      .replace(/\n<script type="application\/ld\+json">[\s\S]*?<\/script>/, "");
    let extra = `\n<link rel="canonical" href="${urlDi(f)}">`;
    if (f === "index.html") {
      const S = T.sito;
      const ld = {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: S.nome,
        alternateName: "inséma Como",
        description: S.descrizione,
        url: SITO,
        logo: SITO + "img/logo/logo-magenta.svg",
        image: SITO + "img/anteprima.jpg",
        email: S.email,
        sameAs: [S.instagram],
        areaServed: { "@type": "City", name: "Como" },
        address: { "@type": "PostalAddress", addressLocality: "Como", addressCountry: "IT" },
      };
      extra += `\n<script type="application/ld+json">${JSON.stringify(ld)}</script>`;
    }
    const persona = (sorgente.match(/data-persona="([^"]*)"/) || [])[1];
    const P = persona && T.chiSiamo.persone.lista.find((x) => x.id === persona && x.bio);
    if (P) {
      // nome completo dalla bio: «nome» nel ponte dei 100 ha solo l'iniziale del cognome
      const ld = { "@context": "https://schema.org", "@type": "Person", name: P.bio.sopratitolo || P.nome, url: urlDi(f),
        description: P.bio.descrizione, homeLocation: { "@type": "City", name: "Como" },
        memberOf: { "@type": "Organization", name: T.sito.nome, url: SITO } };
      if (P.bio.foto) ld.image = SITO + P.bio.foto;
      extra += `\n<script type="application/ld+json">${JSON.stringify(ld)}</script>`;
    }
    html = html.replace(/(<meta name="description" content="[^"]*">)/, `$1${extra}`);
    fs.writeFileSync(path.join(ROOT, f), html);
    info.push({ f, titolo, descr });
    console.log(`✓ ${f}`);
  }

  const oggi = new Date().toISOString().slice(0, 10);
  const visibili = info;
  fs.writeFileSync(path.join(ROOT, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    visibili.map((p) => `  <url><loc>${urlDi(p.f)}</loc><lastmod>${oggi}</lastmod></url>`).join("\n") + `\n</urlset>\n`);

  fs.writeFileSync(path.join(ROOT, "robots.txt"),
    `# Benvenuti motori di ricerca e assistenti AI: tutto il sito pubblico è leggibile.\nUser-agent: *\nAllow: /\n\nSitemap: ${SITO}sitemap.xml\n`);

  const S = T.sito;
  fs.writeFileSync(path.join(ROOT, "llms.txt"),
    `# ${S.nome}\n\n> ${S.descrizione}\n\n` +
    `${S.nome} è un movimento civico di Como che si presenta alle elezioni comunali di maggio 2027. ` +
    `Il nome si scrive tutto minuscolo e vuol dire «insieme» in dialetto comasco.\n\n` +
    `- Contatti: ${S.email}\n- Instagram: ${S.instagram}\n\n## Pagine\n\n` +
    visibili.map((p) => `- [${p.titolo}](${urlDi(p.f)}): ${p.descr}`).join("\n") + "\n");
  console.log("✓ sitemap.xml, robots.txt, llms.txt");
}
