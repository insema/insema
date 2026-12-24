/* =====================================================================
   INSÉMA — costruisce le pagine a partire da testi.js
   (per cambiare i testi NON serve toccare questo file)
   ===================================================================== */
(function () {
  const T = window.TESTI;
  const S = T.sito;
  const body = document.body;
  const page = body.dataset.page;

  // versione di prova (indirizzo provvisorio di Railway o computer locale):
  // fascia «Versione di prova» in alto e modulo che non invia nulla
  const PROVA = /\.up\.railway\.app$|^localhost$|^127\.0\.0\.1$/i.test((typeof location !== "undefined" && location.hostname) || "");

  /* ---------- helpers ---------- */
  const md = (s) => !s ? "" : String(s)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*\w])\*(?!\s)([^*]+?)\*(?!\w)/g, "$1<em>$2</em>")
    .replace(/==(.+?)==/g, '<span class="pink">$1</span>')
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>');
  const paras = (s) => String(s || "").trim().split(/\n\s*\n/).map((p) => `<p>${md(p.trim())}</p>`).join("");
  const num = (v) => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const ext = (l) => /^https?:/.test(l) ? ' target="_blank" rel="noopener"' : "";
  const btn = (b, cls = "") => b ? `<a class="btn ${cls}" href="${b.link}"${ext(b.link)}>${b.testo}</a>` : "";
  const more = (l) => l ? `<a class="more" href="${l.link}">${l.testo}</a>` : "";
  const dial = (d, cls = "") => d ? `<span class="dial ${cls}"><span class="dial-c">${d.frase}</span><span class="dial-it">${d.traduzione}</span></span>` : "";
  const initials = (n) => n.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const two = (k) => String(k + 1).padStart(2, "0");

  const cifra = (v) => { const m = /^([\d.,]+%?)\s*(.*)$/.exec(String(v)); return m ? `<span class="cifra">${m[1]}</span>${m[2] ? ` <span class="unita">${m[2]}</span>` : ""}` : v; };
  const stat = (n) => `<div class="stat"><strong>${cifra(n.valore)}</strong><p>${md(n.testo)}</p>${n.fonte ? `<small>${n.fonte}</small>` : ""}</div>`;


  /* il nome si scrive sempre «inséma», tutto minuscolo, anche nei titoli in maiuscolo */
  const brand = (root) => {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), hits = [];
    while (w.nextNode()) {
      const n = w.currentNode;
      if (/inséma/i.test(n.nodeValue) && !n.parentNode.closest("option, textarea, script, style, .nome")) hits.push(n);
    }
    hits.forEach((n) => {
      const t = document.createElement("span");
      t.innerHTML = n.nodeValue.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/inséma/gi, '<span class="nome">inséma</span>');
      n.replaceWith(...t.childNodes);
    });
  };

  /* ---------- layout comune ---------- */
  function header() {
    const here = location.pathname.split("/").pop() || "index.html";
    const isProg = here.startsWith("programma");
    const links = S.menu.map((m) => {
      const on = m.link === here || (isProg && m.link === "programma.html");
      return `<a href="${m.link}"${on ? ' class="on"' : ""}>${m.testo}</a>`;
    }).join("");
    return `<header class="nav">
      <a href="index.html" class="nav-logo"><img src="img/logo/logo-magenta.svg" alt="${S.nome}: home"></a>
      <button class="burger" aria-label="Apri il menu" aria-expanded="false">☰</button>
      <nav>${links}<a href="${S.bottoneMenu.link}" class="btn btn-small">${S.bottoneMenu.testo}</a></nav>
    </header>`;
  }

  function ticker() {
    const row = S.fascia.map((p) => `${p} ✦ `).join("");
    return `<div class="ticker" aria-hidden="true"><div class="ticker-track"><span>${row}</span><span>${row}</span></div></div>`;
  }

  function footer() {
    const F = S.footer;
    return `<footer class="footer"><div class="wrap footer-grid">
      <div>
        <img src="img/logo/logo-esteso-perla.svg" alt="${S.nome}" class="footer-logo">
        <p class="footer-motto">${F.motto}</p>
        <p class="footer-contacts"><a href="mailto:${S.email}">${S.email}</a><br><a href="${S.instagram}" target="_blank" rel="noopener">Instagram ${S.instagramNome}</a><br><a href="privacy.html">Privacy</a></p>
      </div>
      <nav class="footer-nav"><a href="index.html">Home</a>${S.menu.map((m) => `<a href="${m.link}">${m.testo}</a>`).join("")}${(F.altriLink || []).map((m) => `<a href="${m.link}">${m.testo}</a>`).join("")}<a href="${S.bottoneMenu.link}">${S.bottoneMenu.testo}</a></nav>
      <div class="dizionario">
        <h3>${F.titoloDizionario}</h3>
        <dl>${F.dizionario.map(([d, i]) => `<div><dt>${d}</dt><dd>${i}</dd></div>`).join("")}</dl>
      </div>
    </div></footer>`;
  }

  /* ---------- schede capitoli ---------- */
  const tcard = (t) => `<a class="tcard t-${t.colore}" href="programma.html#${t.id}">
      <span class="tnum">${t.numero}</span>
      <h3>${t.titolo}</h3>
      <p>${md(t.slogan)}</p>
      <span class="tgo" aria-hidden="true">→</span></a>`;

  /* ---------- i 100 pionieri ---------- */
  const FO = T.fondatori;
  const daysLeft = () => Math.ceil((new Date(FO.scadenza + "T23:59:59") - new Date()) / 86400000);
  const counter = (cls = "") => {
    const d = daysLeft();
    const pct = Math.min(100, FO.attuali / FO.obiettivo * 100);
    return `<div class="counter ${cls}">
      <div class="counter-n"><strong>${FO.attuali}</strong><span>${FO.contatore} ${FO.obiettivo}</span></div>
      <div class="counter-bar"><div style="width:${pct}%"></div></div>
      ${d > 0 ? `<p class="counter-d"><strong>${d}</strong> ${FO.giorni}</p>` : ""}
    </div>`;
  };
  const wall = () => {
    const named = T.chiSiamo.persone.lista.map((p) => p.nome).concat(FO.muro.nomi);
    const n = Math.min(FO.attuali, FO.obiettivo);
    const filled = shuffle(named.slice(0, n));
    while (filled.length < n) filled.push("");
    // con un nome: un bottone con le iniziali e il nome intero, che si apre (vedi «ponte dei 100» più sotto)
    const cerchi = filled.map((nm, k) => nm
      ? `<button type="button" class="dot on dot-n c${k % 5}"><span class="dot-ini" aria-hidden="true">${initials(nm)}</span><span class="dot-nome">${nm}</span></button>`
      : `<span class="dot on c${k % 5}"><span>✓</span></span>`);
    for (let k = n; k < FO.obiettivo; k++) {
      cerchi.push(k === n
        ? `<a class="dot you" href="aiutaci.html#modulo" title="${FO.postoLibero}"><span>tu</span></a>`
        : `<span class="dot"></span>`);
    }
    // a capo fisso ogni 20 cerchi (ogni 10 su telefono, con «a-capo-10»): quando un nome si apre,
    // si stringono solo gli spazi della sua riga e i cerchi non passano alla riga dopo
    const html = cerchi.map((c, k) => c + ((k + 1) % 10 || k + 1 === cerchi.length ? ""
      : `<i class="a-capo${(k + 1) % 20 ? " a-capo-10" : ""}" aria-hidden="true"></i>`)).join("");
    return `<div class="wall" aria-label="${FO.attuali} ${FO.contatore} ${FO.obiettivo}">${html}</div>`;
  };
  const deal = () => {
    const box = (b) => b && b.punti && b.punti.length ? `<div>${b.titolo ? `<h3>${b.titolo}</h3>` : ""}<ol>${b.punti.map((p) => `<li><span>${md(p)}</span></li>`).join("")}</ol></div>` : "";
    const boxes = [box(FO.chiediamo), box(FO.ottieni)].filter(Boolean);
    return `<div class="deal${boxes.length === 1 ? " deal-one" : ""}">${boxes.join("")}</div>`;
  };
  const shareUrl = () => location.href.split("#")[0].replace(/[^/]*$/, "");
  const share = () => `<div class="share">
      <h3>${FO.condividi.titolo}</h3><p>${md(FO.condividi.testo)}</p>
      <a class="btn btn-wa" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(FO.condividi.messaggio + shareUrl())}">${FO.condividi.bottone}</a>
    </div>`;
  /* ---------- i 1.000 esploratori ---------- */
  const ES = T.esploratori;
  const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const esploratori = () => {
    let dots = "";
    for (let k = 0; k < ES.obiettivo; k++) dots += `<i${k < ES.attuali ? ' class="on"' : ""}></i>`;
    return `
    <section class="sec s-plum esp">
      <div class="wrap esp-grid">
        <div>
          <p class="kicker">${ES.sopratitolo}</p>
          <h2 class="h2 h2-cream">${ES.titolo}</h2>
          <p class="lead">${md(ES.testo.replace("{n}", fmt(ES.attuali)))}</p>
          <a class="btn btn-yellow" href="${ES.link.link}">${ES.link.testo}</a>
        </div>
        <div class="esp-box" aria-label="${ES.attuali} ${ES.contatore} ${fmt(ES.obiettivo)}">
          <p class="esp-n"><strong>${fmt(ES.attuali)}</strong><span>${ES.contatore} ${fmt(ES.obiettivo)}</span></p>
          <div class="esp-dots" aria-hidden="true">${dots}</div>
        </div>
      </div>
    </section>`;
  };
  const wallSection = (bg = "s-paper") => `
    <section class="sec ${bg}" id="muro">
      <div class="wrap">
        <div class="wall-head"><img class="wall-illo" src="img/ill/mani-blu.webp" alt=""><div><h2 class="h2 h-navy">${FO.muro.titolo}</h2><p class="note">${FO.muro.nota}</p></div><p class="wall-count"><strong>${FO.attuali}</strong>/${FO.obiettivo}</p></div>
        ${wall()}
        ${deal()}
        <div class="ctas center-row">${btn(FO.bottone)}</div>
      </div>
    </section>`;


  /* ---------- illustrazioni disegnate (pagina «Il nostro piano») ---------- */
  // Como di notte: la luna sopra Brunate, la funicolare, il faro, il lago
  const moonArt = () => {
    const stars = [[40,60],[110,140],[190,40],[260,110],[330,30],[380,170],[90,250],[300,230],[420,80],[700,40],[760,120],[730,330],[20,180],[230,300]]
      .map(([x, y], k) => k % 3 ? `<circle cx="${x}" cy="${y}" r="${k % 2 ? 2 : 3}" fill="#fef0e7"/>`
        : `<path d="M${x} ${y - 9}L${x + 2.5} ${y - 2.5}L${x + 9} ${y}L${x + 2.5} ${y + 2.5}L${x} ${y + 9}L${x - 2.5} ${y + 2.5}L${x - 9} ${y}L${x - 2.5} ${y - 2.5}Z" fill="#fcdf6c"/>`).join("");
    const cols = ["#f6b8ca", "#fcdf6c", "#7ea3d6", "#fef0e7", "#4bbecf", "#f8c8d7"];
    let x = 0, houses = "";
    [34, 52, 40, 28, 46, 36, 30, 50, 38, 44, 32].forEach((h, k) => {
      const w = [30, 36, 26, 32][k % 4];
      if (k === 5) { // il Duomo
        houses += `<rect x="${x}" y="${430 - 62}" width="50" height="62" fill="#fef0e7"/><path d="M${x + 6} ${430 - 62}a19 19 0 0 1 38 0z" fill="#4bbecf"/><rect x="${x + 22}" y="${430 - 92}" width="6" height="12" fill="#fef0e7"/><rect x="${x + 18}" y="${430 - 40}" width="14" height="22" rx="7" fill="#6f0f38"/>`;
        x += 50; return;
      }
      houses += `<rect x="${x}" y="${430 - h}" width="${w}" height="${h}" fill="${cols[k % cols.length]}"/><rect x="${x + 7}" y="${430 - h + 9}" width="6" height="8" fill="#e6007e" opacity=".75"/>${w > 28 ? `<rect x="${x + w - 13}" y="${430 - h + 9}" width="6" height="8" fill="#274798" opacity=".6"/>` : ""}`;
      x += w;
    });
    const refl = [[140, .9], [112, .8], [92, .7], [70, .55], [52, .45], [34, .35], [20, .25]]
      .map(([w, o], k) => `<rect x="${560 - w / 2 + (k % 2 ? 8 : -6)}" y="${446 + k * 20}" width="${w}" height="7" rx="3.5" fill="#fef0e7" opacity="${o}"/>`).join("");
    return `<svg class="moon-art" viewBox="0 0 800 620" role="img" aria-label="La luna piena sopra Brunate, la funicolare che sale e il lago di Como">
      ${stars}
      <circle cx="560" cy="170" r="150" fill="#fef0e7" opacity=".08"/>
      <circle cx="560" cy="170" r="118" fill="#fef0e7"/>
      <g fill="#f8c8d7"><circle cx="520" cy="140" r="22"/><circle cx="604" cy="205" r="16"/><circle cx="588" cy="118" r="10"/><circle cx="526" cy="214" r="12"/><circle cx="626" cy="158" r="8"/></g>
      <line x1="482" y1="86" x2="474" y2="26" stroke="#6f0f38" stroke-width="4" stroke-linecap="round"/>
      <path d="M474 26 Q497 22 520 32 L522 58 Q499 48 477 52 Z" fill="#e6007e"/>
      <text x="497" y="49" text-anchor="middle" font-family="Bowlby One, Impact, sans-serif" font-size="22" fill="#fff">é</text>
      <path d="M0 362 C80 330 160 318 240 348 C285 365 325 392 360 430 L0 430Z" fill="#6f0f38" opacity=".55"/>
      <path d="M300 430 C360 400 420 340 500 300 C560 270 620 250 700 246 C740 244 780 250 800 256 L800 430Z" fill="#6f0f38"/>
      <circle cx="777.5" cy="211" r="16" fill="#fcdf6c" opacity=".25"/>
      <rect x="772" y="214" width="11" height="36" fill="#fef0e7"/><rect x="772" y="226" width="11" height="6" fill="#e6007e"/><circle cx="777.5" cy="211" r="6" fill="#fcdf6c"/>
      <g fill="#fcdf6c"><circle cx="652" cy="258" r="3"/><circle cx="668" cy="254" r="3"/><circle cx="684" cy="258" r="3"/><circle cx="742" cy="256" r="3"/><circle cx="758" cy="260" r="3"/></g>
      <line x1="430" y1="432" x2="720" y2="247" stroke="#f6b8ca" stroke-width="10" stroke-dasharray="3 9"/>
      <line x1="430" y1="432" x2="720" y2="247" stroke="#fef0e7" stroke-width="3"/>
      <rect x="414" y="418" width="30" height="14" fill="#fef0e7"/><path d="M410 418h38l-6-8h-26z" fill="#e6007e"/>
      <rect x="706" y="234" width="30" height="14" fill="#fef0e7"/><path d="M702 234h38l-6-8h-26z" fill="#e6007e"/>
      <g class="cabin"><g>
        <rect x="-24" y="-22" width="48" height="20" rx="4" fill="#e6007e"/>
        <rect x="-18" y="-17" width="9" height="8" rx="2" fill="#fef0e7"/><rect x="-5" y="-17" width="9" height="8" rx="2" fill="#fef0e7"/><rect x="8" y="-17" width="9" height="8" rx="2" fill="#fef0e7"/>
        <animateMotion dur="14s" repeatCount="indefinite" rotate="auto" path="M430 432 L720 247" keyPoints="0;1;1;0;0" keyTimes="0;.42;.5;.92;1" calcMode="linear"/>
      </g></g>
      <rect x="0" y="430" width="800" height="190" fill="#0b6780"/>
      ${houses}
      ${refl}
      <g stroke="#4bbecf" stroke-width="3" stroke-linecap="round" opacity=".8"><path d="M60 480h40M150 540h30M340 470h36M420 580h44M680 500h30M720 560h40M300 600h28"/></g>
      <g transform="translate(250 512)"><path d="M-40 0 Q0 16 40 0 L34 9 Q0 22 -34 9Z" fill="#fef0e7"/><path d="M-22 0a10 12 0 0 1 20 0M0 0a10 12 0 0 1 20 0" fill="none" stroke="#fef0e7" stroke-width="2.5"/></g>
    </svg>`;
  };

  // 15 persone attorno a una
  const person = (x, y, s, cls, attrs = "") => `<g class="${cls}" transform="translate(${x} ${y}) scale(${s})"${attrs}>
      <circle cx="0" cy="-16" r="15"/><path d="M-24 28 Q-24 2 0 2 Q24 2 24 28Z"/></g>`;
  const orbit = (state) => {
    const R = 150, out = [], lines = [];
    for (let k = 0; k < 15; k++) {
      const a = (k * 24 - 90) * Math.PI / 180;
      const x = (R * Math.cos(a)).toFixed(1), y = (R * Math.sin(a)).toFixed(1);
      lines.push(`<line x1="0" y1="0" x2="${x}" y2="${y}" class="ray${state[k] ? " on" : ""}"/>`);
      out.push(person(x, y, .78, `p15 c${k % 5}${state[k] ? " on" : ""}`, ` data-k="${k}" role="checkbox" tabindex="0" aria-checked="${!!state[k]}" aria-label="Persona ${k + 1}"`));
    }
    return `<svg class="orbit" viewBox="-200 -200 400 400" aria-label="Una persona al centro e 15 persone attorno">
      <circle r="${R}" class="ring"/>${lines.join("")}
      <circle r="44" class="halo"/>${person(0, 4, 1.25, "p-tu")}
      <text y="74" class="tu-label" text-anchor="middle">tu</text>
      ${out.join("")}</svg>`;
  };

  /* =================================================================
     PAGINE
     ================================================================= */
  const pages = {};

  /* ---------------- HOME ---------------- */
  pages.home = () => {
    const H = T.home;
    return `
    <section class="hero s-cream">
      <div class="wrap hero-grid">
        <div>
          <p class="kicker">${FO.sopratitolo}</p>
          <h1 class="h-hero">${FO.titolo}</h1>
          ${FO.domanda ? `<p class="hero-sub">${FO.domanda}</p>` : ""}
          <p class="lead">${md(FO.testo)}</p>
          <div class="ctas">${btn(FO.bottone)}${btn(FO.bottone2, "btn-ghost")}</div>
        </div>
        <div class="hero-side">
          <img class="hero-illo" src="img/ill/citta-vino.webp" alt="">
          ${counter()}
        </div>
      </div>
    </section>
    ${ticker()}
    ${wallSection()}
    ${esploratori()}
    ${fasciaStampa()}

    <section class="sec s-navy piano-band">
      <div class="wrap piano-band-grid">
        <div>
          <p class="kicker">${H.piano.sopratitolo}</p>
          <h2 class="h2 h2-cream">${H.piano.titolo}</h2>
          <p class="lead">${md(H.piano.testo)}</p>
          <a class="btn" href="${H.piano.link.link}">${H.piano.link.testo}</a>
        </div>
        ${moonArt()}
      </div>
    </section>

    <section class="sec s-paper">
      <div class="wrap">
        <div class="sec-head">${dial(H.comoOggi.dialetto)}<h2 class="h2">${H.comoOggi.titolo}</h2></div>
        <div class="stats stats-4">${H.comoOggi.numeri.map(stat).join("")}</div>
        ${more(H.comoOggi.link)}
      </div>
    </section>

    <section class="sec s-cream valori-sec">
      <div class="wrap valori-grid">
        <div>
          <p class="kicker">${H.valori.sopratitolo}</p>
          <h2 class="h2">${H.valori.titolo}</h2>
          ${more(H.valori.link)}
        </div>
        <ul class="valori-panel">${T.manifesto.valori.map((v) => `<li>${v.titolo}</li>`).join("")}</ul>
      </div>
    </section>

    <section class="sec s-blush">
      <div class="wrap">
        <h2 class="h2">${H.programma.titolo}</h2>
        ${T.programma.pubblicato !== false ? `${H.programma.testo ? `<p class="intro">${md(H.programma.testo)}</p>` : ""}
        <div class="tcards tcards-4">${T.programma.temi.map(tcard).join("")}</div>
        ${more(H.programma.link)}` : `<p class="h-hero h-plum prog-presto-home">Il programma ${T.programma.prossimamente.titolo.charAt(0).toLowerCase()}${T.programma.prossimamente.titolo.slice(1)}</p>`}
      </div>
    </section>

    ${ultimeFoto()}

    <section class="sec s-navy">
      <div class="wrap">
        <h2 class="h2 h2-cream">${H.perche.titolo}</h2>
        <ol class="perche">${H.perche.punti.map((p, k) => `<li><span>${k + 1}</span><p>${md(p)}</p></li>`).join("")}</ol>
      </div>
    </section>

    <section class="sec s-magenta">
      <div class="wrap">
        <h2 class="h-hero h-cream center">${H.chiusura.titolo}</h2>
        <p class="lead center">${md(H.chiusura.testo)}</p>
        <div class="azioni">${H.chiusura.azioni.map((a) => `
          <div class="azione"><h3>${a.titolo}</h3><p>${md(a.testo)}</p>
          <a class="btn btn-navy" href="${a.link}"${ext(a.link)}>${a.bottone}</a></div>`).join("")}
        </div>
      </div>
    </section>`;
  };

  /* ---------------- CHI SIAMO ---------------- */
  pages["chi-siamo"] = () => {
    const C = T.chiSiamo;

    return `
    <section class="page-hero s-cream">
      <div class="wrap">
        <div class="hero-grid">
          <div>
            <h1 class="h-hero h-navy">${C.hero.titolo}</h1>
            <p class="h-hero pink">${C.hero.titolo2}</p>
            <div class="ctas">${btn(C.hero.bottone)}</div>
          </div>
          <img class="hero-illo" src="img/ill/persone-blu.webp" alt="">
        </div>
      </div>
    </section>

    <section class="sec s-blush squadra">
      <div class="wrap">
        <div class="sec-head">${dial(C.squadra.dialetto, "dial-lg")}</div>
        <h2 class="h2">${C.squadra.titolo}</h2>
        <p class="lead">${md(C.squadra.testo)}</p>
        ${C.squadra.scheda ? `<a class="persona-card" href="${C.squadra.scheda.link}">
          <span class="kicker">${C.squadra.scheda.ruolo}</span>
          <strong>${C.squadra.scheda.nome}</strong>
          <span class="more">${C.squadra.scheda.leggi}</span></a>` : more(C.squadra.link)}
      </div>
    </section>
    ${ticker()}
    ${wallSection()}
    ${esploratori()}

    <section class="sec s-paper">
      <div class="wrap two-col">
        <div class="prose"><h2 class="h2">${C.storia.titolo}</h2>${paras(C.storia.testo)}
          <img class="storia-illo illo-deco" src="img/ill/merca-blu.webp" alt="" loading="lazy"></div>
        <div class="name-box"><h2 class="h3">${C.nome.titolo}</h2><p>${md(C.nome.testo)}</p></div>
      </div>
    </section>

    <section class="sec s-navy">
      <div class="wrap">
        <h2 class="h2 h2-cream">${C.obiettivi.titolo}</h2>
        <div class="obiettivi">
          <div><h3>${C.obiettivi.breve.titolo}</h3><p>${md(C.obiettivi.breve.testo)}</p></div>
          <div><h3>${C.obiettivi.lungo.titolo}</h3><p>${md(C.obiettivi.lungo.testo)}</p></div>
        </div>
      </div>
    </section>`;
  };

  /* ---------------- MANIFESTO ---------------- */
  pages.manifesto = () => {
    const M = T.manifesto;
    return `
    <section class="page-hero s-cream">
      <div class="wrap">
        <p class="kicker">${M.hero.sopratitolo}</p>
        <h1 class="h-mega outline gimbo">${M.hero.titolo}</h1>
        <p class="lead">${md(M.hero.testo)}</p>
      </div>
    </section>

    <section class="sec s-paper">
      <div class="wrap">
        <ol class="valori-list">${M.valori.map((v, k) => `
          <li><span class="vnum">${two(k)}</span><h2>${v.titolo}</h2><p>${md(v.testo)}</p></li>`).join("")}
        </ol>
      </div>
    </section>

    ${M.cresce ? `<section class="sec s-blush">
      <div class="wrap two-col">
        <div><h2 class="h2">${M.cresce.titolo}</h2>
          <img class="cresce-illo" src="img/ill/cittaq-vino.webp" alt="" loading="lazy"></div>
        <div class="prose">${paras(M.cresce.testo)}</div>
      </div>
    </section>` : ""}

    ${M.partecipazione ? `<section class="sec s-paper">
      <div class="wrap">
        <div class="name-box pmaiuscola"><h2 class="pm-titolo">${M.partecipazione.titolo}</h2><p>${md(M.partecipazione.testo)}</p></div>
      </div>
    </section>` : ""}

    <section class="sec s-navy">
      <div class="wrap">
        <div class="stile-head">
          <div><h2 class="h2 h2-cream">${M.stile.titolo}</h2><p class="intro">${md(M.stile.testo)}</p></div>
          <img src="img/ill/media-perla.webp" alt="">
        </div>
        <div class="stile">${M.stile.punti.map((p) => `<div><h3>${p.titolo}</h3><p>${md(p.testo)}</p></div>`).join("")}</div>
      </div>
    </section>

    <section class="sec s-magenta">
      <div class="wrap center">
        <p class="h-hero h-cream">${M.chiusura.titolo}</p>
        <p class="h-hero h-plum">${M.chiusura.titolo2}</p>
        ${M.chiusura.testo ? `<p class="lead chiusura-testo">${md(M.chiusura.testo)}</p>` : ""}
      </div>
    </section>`;
  };

  /* ---------------- PROGRAMMA ---------------- */
  // finché T.programma.pubblicato è false: pagina «Uscirà a breve»
  // (anche per i link alle pagine dei capitoli, che così continuano a funzionare)
  const progPubblicato = () => T.programma.pubblicato !== false;
  function progPresto() {
    const X = T.programma.prossimamente;
    document.title = T.programma.titoloPagina;
    return `
    <section class="page-hero s-blush prog-hero prog-presto">
      <div class="wrap center">
        <p class="kicker kicker-navy">${X.sopratitolo}</p>
        <h1 class="h-mega white-out gimbo">${X.titolo}</h1>
        <p class="lead narrow">${md(X.testo)}</p>
        <p>${btn(X.bottone)}</p>
      </div>
    </section>`;
  }

  pages.programma = () => {
    const P = T.programma, E = P.etichette, Q = P.quintoPilastro;
    if (!progPubblicato()) return progPresto();
    const capitolo = (t) => `
    <section class="sec t-${t.colore} capitolo" id="${t.id}">
      <div class="wrap">
        <p class="kicker">${t.numero}</p>
        <h2 class="h2">${t.titolo}</h2>
        <p class="cap-slogan">${md(t.slogan)}</p>
        <div class="prose narrow">${paras(t.testo)}</div>
        ${t.numeri && t.numeri.length ? `<h3 class="cap-sub">${E.numeri}</h3>
        <div class="stats stats-prog stats-${Math.min(t.numeri.length, 3)}">${t.numeri.map(stat).join("")}</div>
        ${t.numeriNota ? `<p class="cap-nota">${md(t.numeriNota)}</p>` : ""}` : ""}
        <h3 class="cap-sub">${E.proposte}</h3>
        <ul class="cap-prop">${t.proposte.map((p) => `<li><p>${md(p.testo)}</p>${p.fonte ? `<small>${md(p.fonte)}</small>` : ""}</li>`).join("")}</ul>
        <div class="finanziamo"><h3>${E.finanziamo}</h3><p>${md(t.finanziamo)}</p></div>
      </div>
    </section>`;
    return `
    <section class="page-hero s-blush prog-hero">
      <div class="wrap">
        <div class="prog-top">
          <div>
            <p class="kicker kicker-navy">${P.hero.sopratitolo}</p>
            <h1 class="h-hero h-navy">${P.hero.titolo}</h1>
          </div>
          <img class="prog-illo illo-deco" src="img/ill/citta-vino.webp" alt="">
        </div>
        <div class="prose narrow prog-intro">${paras(P.hero.testo)}</div>
        <nav aria-label="${E.indice}">
          <p class="cap-sub">${E.indice}</p>
          <ol class="prog-indice">
            ${P.temi.map((t) => `<li><a href="#${t.id}"><span>${t.numero}</span>${t.titolo}</a></li>`).join("")}
            <li><a href="#quinto-pilastro"><span>05</span>${Q.titolo}</a></li>
          </ol>
        </nav>
      </div>
    </section>
    ${P.temi.map(capitolo).join(`<div class="cap-sep" aria-hidden="true"><img src="img/logo/pittogramma-blu.svg" alt=""></div>`)}

    <section class="sec s-magenta" id="quinto-pilastro">
      <div class="wrap center">
        <h2 class="h2">${Q.titolo}</h2>
        <p class="h3 h-plum">${Q.sottotitolo}</p>
        ${Q.testo ? `<p class="lead">${md(Q.testo)}</p>` : ""}
        <div class="ctas center-row">${Q.bottoni.map((b, k) => btn(b, k ? "btn-ghost" : "btn-navy")).join("")}</div>
      </div>
    </section>

    <section class="sec s-paper sec-tight">
      <div class="wrap"><p class="note disclaimer">${md(P.disclaimer)}</p></div>
    </section>`;
  };

  /* ---------------- BIOGRAFIA DI UNA PERSONA ---------------- */
  const persona = () => T.chiSiamo.persone.lista.find((x) => x.id === body.dataset.persona && x.bio);
  pages.bio = () => {
    const x = persona();
    if (!x) return pages.home();
    const B = x.bio;
    return `
    <section class="page-hero s-cream">
      <div class="wrap">
        <a class="back" href="${B.indietro.link}">${B.indietro.testo}</a>
        <p class="kicker">${B.sopratitolo}</p>
        <h1 class="h-hero h-navy">${B.titolo}</h1>
      </div>
    </section>

    <section class="sec s-paper">
      <div class="wrap bio-grid">
        <div class="prose">${paras(B.testo)}
          <p class="ctas">${btn(B.bottone)}</p>
        </div>
        <aside class="bio-side">
          ${B.foto ? `<img class="bio-foto" src="${mini(B.foto)}" alt="${B.fotoAlt}" width="800" height="1000">` : ""}
          <div class="name-box"><h2 class="h3">${B.inBreve.titolo}</h2>
            <ul class="bio-breve">${B.inBreve.punti.map((p) => `<li>${md(p)}</li>`).join("")}</ul>
          </div>
        </aside>
      </div>
    </section>`;
  };


  /* ---------------- IL NOSTRO PIANO ---------------- */
  pages.piano = () => {
    const P = T.piano, M = P.missione;
    const pct = Math.min(100, FO.attuali / FO.obiettivo * 100);
    return `
    <section class="page-hero s-cream piano-hero">
      <div class="wrap hero-grid">
        <div>
          <p class="kicker">${P.hero.sopratitolo}</p>
          <h1 class="h-hero">${P.hero.titolo}</h1>
          <p class="h-hero pink">${P.hero.titolo2}</p>
          <p class="lead">${md(P.hero.testo)}</p>
          <div class="ctas">${btn(P.hero.bottone)}${btn(P.hero.bottone2, "btn-ghost")}</div>
        </div>
        <img class="hero-illo piano-illo" src="img/ill/luna-vino.webp?v=202611231934" alt="">
      </div>
    </section>

    <section class="sec s-yellow invito-sec">
      <div class="wrap">
        <div class="invito">
          <div>
            <p class="invito-tag">${P.invito.etichetta}</p>
            <h2 class="h2">${P.invito.titolo}</h2>
            <p class="lead">${md(P.invito.testo)}</p>
          </div>
          <div class="invito-side">
            <dl>${P.invito.dettagli.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
            <a class="btn" id="accetta" href="#missione">${P.invito.bottone}</a>
          </div>
        </div>
      </div>
    </section>

    <section class="sec s-cream" id="percorso">
      <div class="wrap">
        <div class="sec-head">${dial(P.percorso.dialetto)}<h2 class="h2">${P.percorso.titolo}</h2></div>
        <ol class="tappe">${P.percorso.tappe.map((t, k) => `
          <li class="tappa tappa-${k}">
            <div class="planet"><span>${t.numero}</span></div>
            <p class="kicker">${two(k)} · ${t.fase}</p>
            <h3>${t.numero} ${t.nome}</h3>
            <p class="tappa-when">${t.quando}</p>
            <p>${md(t.testo)}</p>
            ${k === 0 ? `<div class="here"><strong>${P.percorso.siamoQui}</strong> ${FO.attuali}/${FO.obiettivo}<div class="counter-bar"><div style="width:${pct}%"></div></div></div>` : ""}
          </li>`).join("")}
        </ol>
      </div>
    </section>

    <section class="sec s-yellow conti-sec">
      <div class="wrap">
        <h2 class="h2">${P.conti.titolo}</h2>
        <div class="conti">${P.conti.righe.map(([n, l, op]) => `<div><strong>${n}</strong><span>${l}</span></div>${op ? `<b>${op}</b>` : ""}`).join("")}</div>
      </div>
    </section>

    <section class="sec s-paper">
      <div class="wrap prob-grid">
        <div class="prose"><h2 class="h2 h-navy">${P.perche.titolo}</h2>${paras(P.perche.testo)}</div>
        <div class="stats stats-col">${P.perche.numeri.map(stat).join("")}</div>
      </div>
    </section>

    <section class="sec s-blush" id="missione">
      <div class="wrap missione">
        <div>
          <p class="kicker">${M.sopratitolo}</p>
          <h2 class="h2">${M.titolo}</h2>
          <p class="intro">${md(M.testo)}</p>
          <p class="note">${md(M.istruzioni)}</p>
          <p class="m-count"><strong id="m-n">0</strong> ${M.contatore} <button type="button" class="m-reset" id="m-reset">${M.azzera}</button></p>
          <p class="m-done" id="m-done" hidden>${M.completata}</p>
        </div>
        <div id="orbit-box"></div>
      </div>
      <div class="wrap m-cols">
        <div class="m-card">
          <h3>${M.chi.titolo}</h3>
          <ul class="m-chips">${M.chi.lista.map((x) => `<li>${md(x)}</li>`).join("")}</ul>
        </div>
        <div class="m-card">
          <h3>${M.come.titolo}</h3>
          <ol class="m-steps">${M.come.passi.map((x) => `<li><span><strong>${x.titolo}</strong>${md(x.testo)}</span></li>`).join("")}</ol>
          <p class="m-rule">${md(M.come.regola)}</p>
        </div>
      </div>
      <div class="wrap center-row ctas wa-row">
        <img class="wa-illo illo-deco" src="img/ill/tuchetin-blu.webp" alt="" loading="lazy">
        <a class="btn btn-wa" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(M.condividi + shareUrl() + "piano.html")}">${M.bottoneCondividi}</a>
      </div>
    </section>

    <section class="sec s-magenta">
      <div class="wrap center">
        <h2 class="h-hero h-cream">${P.chiusura.titolo}</h2>
        <p class="lead">${md(P.chiusura.testo)}</p>
        <div class="ctas center-row">${btn(P.chiusura.bottone, "btn-navy")}</div>
      </div>
    </section>`;
  };

  /* ---------------- FOTO e STAMPA (contenuti da /admin) ---------------- */
  // i contenuti arrivano da contenuti.js (sul server: generato dall'admin)
  const C = window.CONTENUTI || { timeline: [], eventi: [], stampa: { articoli: [], comunicati: [], contatto: {}, kit: [] } };
  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const safe = (u) => /^(https?:\/\/|\/uploads\/|img\/|assets\/|mailto:)/i.test(u || "") ? esc(u) : "";
  // anteprima leggera (800 px) per le foto preparate in assets/foto
  const mini = (u) => /^assets\/foto\/.+\.webp$/.test(u || "") && !/-800\.webp$/.test(u) ? u.replace(/\.webp$/, "-800.webp") : u;
  const MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];
  const day = (d) => { const [y, m, g] = (d || "").split("-").map(Number); return y ? { g, m: MESI[m - 1], y } : null; };
  const dataLunga = (d) => { const x = day(d); return x ? `${x.g} ${x.m} ${x.y}` : ""; };
  const oggi = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  const byDate = (dir) => (a, b) => dir * String(a.data).localeCompare(String(b.data));
  const out = (u) => /^https?:|\.pdf$/i.test(u) ? ' target="_blank" rel="noopener"' : "";

  pages.foto = () => {
    const X = T.foto;
    const eventi = (C.eventi || []).filter((e) => e.data >= oggi).sort(byDate(1));
    const tappe = (C.timeline || []).filter((t) => t.data < "9999").sort(byDate(-1));
    const evento = (e) => {
      const d = day(e.data);
      return `<article class="evento">
        ${safe(e.immagine) ? `<img class="evento-img" src="${safe(e.immagine)}" alt="" loading="lazy">` : ""}
        <div class="evento-data"><strong>${d ? d.g : ""}</strong><span>${d ? d.m : ""}</span>${e.ora ? `<em>ore ${esc(e.ora)}</em>` : ""}</div>
        <div class="evento-txt">
          <h3>${esc(e.titolo)}</h3>
          ${e.luogo ? `<p class="evento-luogo">${esc(e.luogo)}</p>` : ""}
          ${e.descrizione ? `<p>${esc(e.descrizione)}</p>` : ""}
          ${safe(e.link) ? `<a class="btn btn-small" href="${safe(e.link)}"${out(e.link)}>${X.eventi.info}</a>` : `<a class="btn btn-small" href="aiutaci.html#modulo">${X.eventi.bottone}</a>`}
        </div>
      </article>`;
    };
    const tappa = (t, k) => {
      const foto = (t.foto || []).filter((f) => safe(f.src)), MAX = 4;
      const ph = (f, i) => `<button class="ph${i === 0 ? " ph-cover" : ""}" data-g="${k}" data-i="${i}" aria-label="Apri la foto ${i + 1} di ${foto.length}: ${esc(f.alt || t.titolo)}"><img src="${safe(mini(f.src))}" alt="${esc(f.alt)}"${k || i ? ' loading="lazy"' : ""}>${i === MAX - 1 && foto.length > MAX ? `<span class="ph-more">+${foto.length - MAX}</span>` : ""}</button>`;
      return `<li class="ft-tappa c${k % 5}">
        <p class="ft-tappa-data">${dataLunga(t.data)}</p>
        <article class="ft-tappa-card">
          ${foto.length ? `<div class="ft-tappa-foto" style="--t:${Math.max(1, Math.min(foto.length, MAX) - 1)}">${foto.slice(0, MAX).map(ph).join("")}</div>
          <script type="application/json" class="ft-galleria" data-g="${k}">${JSON.stringify(foto.map((f) => ({ src: f.src, alt: f.alt || "" }))).replace(/</g, "\\u003c")}</script>` : ""}
          <div class="ft-tappa-txt">
            <h3>${esc(t.titolo)}</h3>
            ${t.luogo ? `<p class="ft-tappa-luogo">${esc(t.luogo)}</p>` : ""}
            ${t.racconto ? `<p>${esc(t.racconto)}</p>` : ""}
            ${t.credito && foto.length ? `<p class="ft-tappa-credito">${X.timeline.fotoDi} ${esc(t.credito)}</p>` : ""}
          </div>
        </article>
      </li>`;
    };
    return `
    <section class="page-hero s-cream">
      <div class="wrap">
        <p class="kicker">${X.hero.sopratitolo}</p>
        <h1 class="h-hero h-navy">${X.hero.titolo}</h1>
        <p class="lead">${md(X.hero.testo)}</p>
      </div>
    </section>
    <section class="sec s-navy eventi-sec">
      <div class="wrap">
        <h2 class="h2 h2-cream">${X.eventi.titolo}</h2>
        ${eventi.length ? `<div class="eventi">${eventi.map(evento).join("")}</div>` : `<p class="lead">${X.eventi.vuoto}</p>`}
      </div>
    </section>
    ${ticker()}
    <section class="sec s-paper">
      <div class="wrap">
        <h2 class="h2">${X.timeline.titolo}</h2>
        ${tappe.length ? `<ol class="ft-line">${tappe.map(tappa).join("")}</ol>` : `<p class="lead">${X.timeline.vuoto}</p>`}
      </div>
    </section>
    <section class="sec s-magenta">
      <div class="wrap center">
        <p class="h-hero h-cream">${X.chiusura.titolo}</p>
        <div class="ctas center-row">${btn(X.chiusura.bottone, "btn-navy")}</div>
      </div>
    </section>
    <dialog class="lightbox" aria-label="Foto"><button class="lb-x" aria-label="Chiudi">×</button><button class="lb-nav lb-prev" aria-label="Foto precedente">←</button><img alt=""><button class="lb-nav lb-next" aria-label="Foto successiva">→</button><p></p></dialog>`;
  };

  pages.stampa = () => {
    const X = T.stampa, St = C.stampa || {}, A = X.articoli;
    const art = (St.articoli || []).slice().sort(byDate(-1));
    const com = (St.comunicati || []).slice().sort(byDate(-1));
    const ct = St.contatto || {};
    const kit = (St.kit || []).filter((k) => safe(k.link));
    const email = ct.email || S.email;
    const scheda = (a, k) => {
      const tipo = a.tipo || "articolo", url = safe(a.link);
      return `<article class="articolo${k >= A.visibili ? " in-piu" : ""}">
        <p class="articolo-meta"><strong>${esc(a.testata)}</strong> · ${dataLunga(a.data)}${A.etichette[tipo] ? ` <span class="tag tag-${tipo}">${A.etichette[tipo]}</span>` : ""}</p>
        <h3>${url ? `<a href="${url}"${out(a.link)}>${esc(a.titolo)}</a>` : esc(a.titolo)}</h3>
        ${a.riga ? `<p class="articolo-riga">${esc(a.riga)}</p>` : ""}
        ${url ? `<a class="more" href="${url}"${out(a.link)}>${A.link[tipo] || A.link.articolo}</a>` : ""}
      </article>`;
    };
    return `
    <section class="page-hero s-cream">
      <div class="wrap hero-grid">
        <div>
          <p class="kicker">${X.hero.sopratitolo}</p>
          <h1 class="h-hero h-navy">${X.hero.titolo}</h1>
          <p class="lead">${md(X.hero.testo)}</p>
        </div>
        <img class="hero-illo illo-deco" src="img/ill/media-blu.webp" alt="">
      </div>
    </section>
    <section class="sec s-paper">
      <div class="wrap">
        <h2 class="h2">${A.titolo}</h2>
        ${art.length ? `<div class="articoli" id="articoli">${art.map(scheda).join("")}</div>
        ${art.length > A.visibili ? `<p class="center-row ctas"><button class="btn btn-ghost" id="mostra-tutti" aria-controls="articoli">${A.mostraTutti} (${art.length})</button></p>` : ""}` : `<p class="lead">${A.vuoto}</p>`}
      </div>
    </section>
    <section class="sec s-blush">
      <div class="wrap stampa-grid">
        <div>
          <h2 class="h3 h-navy">${X.comunicati.titolo}</h2>
          ${com.length ? `<ul class="comunicati">${com.map((c) => `<li><span>${dataLunga(c.data)}</span><strong>${esc(c.titolo)}</strong>${safe(c.link) ? `<a href="${safe(c.link)}"${out(c.link)}>${X.comunicati.apri}</a>` : ""}</li>`).join("")}</ul>` : `<p>${X.comunicati.vuoto}</p>`}
        </div>
        <div>
          <div class="contatto-stampa">
            <h2 class="h3">${X.contatto.titolo}</h2>
            <p>${X.contatto.testo}</p>
            ${ct.nome ? `<p><strong>${esc(ct.nome)}</strong></p>` : ""}
            <p><a href="mailto:${esc(email)}">${esc(email)}</a>${ct.telefono ? `<br><a href="tel:${esc(ct.telefono.replace(/[^+\d]/g, ""))}">${esc(ct.telefono)}</a>` : ""}</p>
          </div>
          ${kit.length ? `<div class="kit"><h2 class="h3 h-navy">${X.kit.titolo}</h2><ul>${kit.map((k) => `<li><a href="${safe(k.link)}"${out(k.link)}${/^assets\//.test(k.link) ? " download" : ""}>${esc(k.titolo)} ↓</a></li>`).join("")}</ul><p class="note">${X.kit.testo}</p></div>` : ""}
        </div>
      </div>
    </section>`;
  };

  /* fasce della home che leggono i contenuti dell'admin (solo se ci sono) */
  const ultimeFoto = () => {
    const U = T.home.ultimeFoto;
    const cop = (C.timeline || []).filter((t) => t.foto && t.foto[0] && safe(t.foto[0].src)).sort(byDate(-1)).slice(0, 3);
    if (!U || !cop.length) return "";
    return `<section class="sec s-paper sec-tight ultime-foto">
      <div class="wrap">
        <div class="uf-head"><h2 class="h2">${U.titolo}</h2>${more(U.link)}</div>
        <div class="uf-grid">${cop.map((t) => `<a href="foto.html" class="uf"><img src="${safe(mini(t.foto[0].src))}" alt="${esc(t.foto[0].alt || t.titolo)}" loading="lazy"><span>${esc(t.titolo)} · ${dataLunga(t.data)}</span></a>`).join("")}</div>
      </div>
    </section>`;
  };
  const fasciaStampa = () => {
    const X = T.home.stampa;
    if (!X) return "";
    return `<section class="sec s-cream sec-tight fascia-stampa">
      <div class="wrap">
        <p class="kicker">${X.sopratitolo}</p>
        <p class="testate">${X.testate.map((t) => `<span>${t}</span>`).join("")}</p>
        ${more(X.link)}
      </div>
    </section>`;
  };

  /* ---------------- PRIVACY ---------------- */
  pages.privacy = () => {
    const X = T.privacy;
    return `
    <section class="page-hero s-cream">
      <div class="wrap narrow">
        <h1 class="h-hero">${X.titolo}</h1>
        <p class="note">${X.aggiornata}</p>
        <p class="lead">${md(X.intro)}</p>
      </div>
    </section>
    <section class="sec s-paper">
      <div class="wrap narrow privacy">${X.sezioni.map((x) => `<h2 class="h3 h-navy">${x.titolo}</h2><div class="prose">${paras(x.testo)}</div>`).join("")}</div>
    </section>`;
  };

  /* ---------------- AIUTACI ---------------- */
  pages.aiutaci = () => {
    const A = T.aiutaci, F = A.modulo;
    return `
    <section class="page-hero s-navy">
      <div class="wrap">
        <div class="hero-grid">
          <div>
            <p class="oval">${A.hero.sopratitolo}</p>
            <h1 class="h-hero h-cream">${A.hero.titolo}</h1>
            <p class="lead">${md(A.hero.testo)}</p>
            ${counter("counter-dark")}
          </div>
          <img class="hero-illo" src="img/ill/mani-perla.webp" alt="">
        </div>
      </div>
    </section>
    <section class="sec s-cream" id="gruppi">
      <div class="wrap">
        <h2 class="h2 h-navy">${A.gruppi.titolo}</h2>
        <p class="intro">${md(A.gruppi.testo)}</p>
        <div class="gruppi">${A.gruppi.lista.map((g, k) => `
          <button type="button" class="gruppo" data-g="${g.nome}" aria-pressed="false" style="--r:${(k % 2 ? 1.5 : -1.5)}deg">
            <span class="g-check" aria-hidden="true">✓</span><h3>${g.nome}</h3><p>${md(g.testo)}</p>
          </button>`).join("")}
        </div>
      </div>
    </section>

    <section class="sec s-blush" id="modulo">
      <div class="wrap form-wrap">
        <form class="form" id="join-form" novalidate>
          <h2>${F.titolo}</h2>
          <p class="form-sub">${md(F.sottotitolo)}</p>
          <div class="form-row">
            <input type="text" name="nome" placeholder="${F.nome}" aria-label="${F.nome}" autocomplete="name" required>
            <input type="tel" name="telefono" placeholder="${F.telefono}" aria-label="${F.telefono}" autocomplete="tel" required>
          </div>
          <div class="form-row">
            <input type="email" name="email" placeholder="${F.email}" aria-label="${F.email}" autocomplete="email">
            <input type="text" name="quartiere" placeholder="${F.quartiere}" aria-label="${F.quartiere}" required>
          </div>
          <fieldset><legend>${F.esserci.domanda}</legend>
            <div class="radios">${F.esserci.opzioni.map((o, k) => `<label class="radio"><input type="radio" name="esserci" value="${o}"${k === 0 ? " checked" : ""} required><span>${(F.esserci.etichette || [])[k] || o}</span></label>`).join("")}</div>
          </fieldset>
          <fieldset><legend>${F.gruppi}</legend>
            <div class="chips">${A.gruppi.lista.map((g) => `<label class="chip"><input type="checkbox" name="gruppi" value="${g.nome}"><span>${g.nome}</span></label>`).join("")}</div>
          </fieldset>
          <fieldset><legend>${F.quando.domanda}</legend>
            <div class="chips">${F.quando.opzioni.map((o) => `<label class="chip"><input type="checkbox" name="quando" value="${o}"><span>${o}</span></label>`).join("")}</div>
          </fieldset>
          <input type="text" name="fonte" placeholder="${F.fonte}" aria-label="${F.fonte}">
          <textarea name="messaggio" rows="4" placeholder="${F.messaggio}" aria-label="${F.messaggio}"></textarea>
          <fieldset><legend>${F.ponte.domanda}</legend>
            <div class="radios radios-row">${F.ponte.opzioni.map((o) => `<label class="radio"><input type="radio" name="ponte" value="${o}" required><span>${o}</span></label>`).join("")}</div>
          </fieldset>
          <label class="check"><input type="checkbox" name="privacy" required> <span>${md(F.privacy)}</span></label>
          <button type="submit" class="btn">${F.bottone}</button>
          <p class="form-msg" role="status" hidden></p>
          <div class="after" hidden>${share()}</div>
          ${F.linkGoogle ? `<p class="form-alt">${md(F.linkGoogle).replace("<a ", '<a target="_blank" rel="noopener" ')}</p>` : ""}
        </form>
        <aside class="side-cards">
          <div class="side-card">
            <h3>${A.fondi.titolo}</h3>
            <p>${md(A.fondi.testo)}</p>
            ${S.linkDonazioni ? `<a class="btn btn-navy" href="${S.linkDonazioni}"${ext(S.linkDonazioni)}>${A.fondi.bottone}</a>` : `<p class="small">${md(A.fondi.senzaLink)}</p>`}
          </div>
          <div class="side-card">
            <h3>Contatti</h3>
            <p><a href="mailto:${S.email}">${S.email}</a><br><a href="${S.instagram}" target="_blank" rel="noopener">${S.instagramNome}</a></p>
          </div>
        </aside>
      </div>
    </section>

    <section class="sec s-paper">
      <div class="wrap">
        <h2 class="h2 h-navy">${A.appuntamenti.titolo}</h2>
        <ol class="timeline">${A.appuntamenti.lista.map((x) => `<li><h3>${x.quando}</h3><p>${md(x.cosa)}</p></li>`).join("")}</ol>
      </div>
    </section>

`;
  };

  /* =================================================================
     MONTAGGIO
     ================================================================= */
  if (S.adobeFontsKit) {
    const l = document.createElement("link");
    l.rel = "stylesheet"; l.href = `https://use.typekit.net/${S.adobeFontsKit}.css`;
    document.head.appendChild(l);
    document.documentElement.classList.add("poleno");
  }
  const key = page === "chi-siamo" ? "chiSiamo" : page;
  const info = page === "bio" ? (persona() || {}).bio : T[key];
  if (info && info.titoloPagina) document.title = info.titoloPagina;
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.content = (info && info.descrizione) || S.descrizione;

  const bar = page === "aiutaci" ? "" : `<a class="mobile-bar" href="aiutaci.html#modulo"><span>${FO.attuali}/${FO.obiettivo}</span>${FO.barraMobile}</a>`;
  document.getElementById("app").innerHTML = (PROVA ? `<div class="prova-bar">Versione di prova · non è il sito pubblico</div>` : "") + header() + `<main>${(pages[page] || pages.home)()}</main>` + footer() + bar;
  if (bar) body.classList.add("has-bar");
  brand(document.getElementById("app"));

  /* foto: ingrandimento */
  // Stampa: «Mostra tutti» gli articoli
  const mt = document.getElementById("mostra-tutti");
  if (mt) mt.addEventListener("click", () => { document.getElementById("articoli").classList.add("tutti"); mt.parentNode.remove(); });

  // lightbox: tutte le foto della tappa, con frecce (anche da tastiera) ed Esc per chiudere
  const lb = document.querySelector(".lightbox");
  if (lb) {
    const gal = {}; document.querySelectorAll(".ft-galleria").forEach((x) => { try { gal[x.dataset.g] = JSON.parse(x.textContent); } catch (_) {} });
    let cur = [], at = 0;
    const show = () => { const f = cur[at]; if (!f) return; const im = lb.querySelector("img"); im.src = f.src; im.alt = f.alt; lb.querySelector("p").textContent = `${at + 1}/${cur.length}`; lb.classList.toggle("lb-one", cur.length < 2); };
    const go = (d) => { at = (at + d + cur.length) % cur.length; show(); };
    document.querySelectorAll(".ft-tappa-foto .ph").forEach((b) => b.addEventListener("click", () => {
      cur = gal[b.dataset.g] || []; at = +b.dataset.i; show(); lb.showModal();
    }));
    lb.addEventListener("click", (e) => {
      if (e.target === lb || e.target.classList.contains("lb-x")) lb.close();
      else if (e.target.classList.contains("lb-prev")) go(-1);
      else if (e.target.classList.contains("lb-next")) go(1);
    });
    lb.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") go(-1); if (e.key === "ArrowRight") go(1); });
    // su telefono: scorri col dito per cambiare foto
    let x0 = null;
    lb.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 40 && cur.length > 1) go(dx < 0 ? 1 : -1); });
  }

  /* ponte dei 100: il cerchio si allarga e mostra il nome
     (col mouse passandoci sopra, da tastiera con Tab, sul telefono toccandolo) */
  const nomi = document.querySelectorAll(".dot-n");
  if (nomi.length) {
    // larghezza del testo di ogni nome in em (--t): il CSS ci aggiunge il margine e apre l'etichetta fin lì
    const misura = () => nomi.forEach((b) => {
      const t = b.querySelector(".dot-nome"), r = document.createRange();
      r.selectNodeContents(t);
      const em = r.getBoundingClientRect().width / parseFloat(getComputedStyle(t).fontSize);
      if (em) b.style.setProperty("--t", `${em.toFixed(2)}em`);
    });
    misura();
    if (document.fonts) document.fonts.ready.then(misura); // di nuovo quando arriva il font dei titoli
    let tipo = "";
    document.addEventListener("pointerdown", (e) => { tipo = e.pointerType; });
    const chiudi = (tranne) => nomi.forEach((b) => { if (b !== tranne) b.classList.remove("aperto"); });
    nomi.forEach((b) => b.addEventListener("click", () => {
      if (tipo === "mouse") return; // col mouse basta passarci sopra
      chiudi(b);
      b.classList.toggle("aperto");
    }));
    document.addEventListener("click", (e) => { if (!e.target.closest(".dot-n")) chiudi(); });
  }

  /* menu mobile */
  const burger = document.querySelector(".burger");
  const nav = document.querySelector(".nav nav");
  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
  });

  /* gruppi ↔ modulo */
  const cards = document.querySelectorAll(".gruppo");
  const boxes = document.querySelectorAll('.chips input[name="gruppi"]');
  const sync = () => boxes.forEach((b) => {
    const c = document.querySelector(`.gruppo[data-g="${b.value}"]`);
    if (c) c.setAttribute("aria-pressed", b.checked);
  });
  cards.forEach((c) => c.addEventListener("click", () => {
    const b = [...boxes].find((x) => x.value === c.dataset.g);
    if (b) { b.checked = !b.checked; sync(); }
  }));
  boxes.forEach((b) => b.addEventListener("change", sync));

  /* invio modulo */
  const form = document.getElementById("join-form");
  if (form) {
    const F = T.aiutaci.modulo;
    const msg = form.querySelector(".form-msg");
    const after = form.querySelector(".after");
    const show = (t, ok = true) => { msg.innerHTML = t; brand(msg); msg.hidden = false; if (ok) after.hidden = false; };
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      if (PROVA) { show("Versione di prova: il modulo funziona, ma non invia nulla al Google Form.", false); return; }
      const d = new FormData(form);
      const gruppi = d.getAll("gruppi");
      const G = S.googleForm;
      const submit = form.querySelector('button[type="submit"]');
      if (G && G.id) {
        const c = G.campi, p = new URLSearchParams();
        p.append(c.nome, d.get("nome")); p.append(c.telefono, d.get("telefono"));
        p.append(c.email, d.get("email") || ""); p.append(c.quartiere, d.get("quartiere"));
        p.append(c.esserci, d.get("esserci")); p.append(c.fonte, d.get("fonte") || "");
        gruppi.forEach((g) => p.append(c.gruppi, F.gruppiForm.find((o) => o.startsWith(g + ":")) || g));
        d.getAll("quando").forEach((q) => p.append(c.quando, q));
        p.append(c.messaggio, d.get("messaggio") || ""); p.append(c.ponte, d.get("ponte"));
        p.append(c.privacy, F.privacyForm || F.privacy);
        const url = `https://docs.google.com/forms/d/e/${G.id}/formResponse`;
        // sendBeacon spedisce i dati senza aspettare la risposta di Google
        // (che non arriva mai in modo leggibile e lasciava il bottone bloccato)
        let sent = false;
        try { sent = navigator.sendBeacon && navigator.sendBeacon(url, p); } catch (_) { sent = false; }
        if (!sent) fetch(url, { method: "POST", mode: "no-cors", body: p, keepalive: true }).catch(() => {});
        form.querySelectorAll("input, textarea").forEach((el) => { el.disabled = true; });
        submit.hidden = true; show(F.grazie);
      } else if (S.moduloEndpoint) {
        try {
          const r = await fetch(S.moduloEndpoint, { method: "POST", body: d, headers: { Accept: "application/json" } });
          if (!r.ok) throw new Error();
          form.reset(); sync(); show(F.grazie);
        } catch (_) { show(`${F.errore} <a href="mailto:${S.email}">${S.email}</a>`, false); }
      } else {
        const lines = [
          `Nome: ${d.get("nome")}`, `Telefono: ${d.get("telefono")}`, d.get("email") ? `Email: ${d.get("email")}` : null,
          `Quartiere: ${d.get("quartiere")}`, `Come: ${d.get("esserci")}`,
          gruppi.length ? `Gruppi: ${gruppi.join(", ")}` : null,
          `Ponte dei 100: ${d.get("ponte")}`,
          d.get("messaggio") ? `\n${d.get("messaggio")}` : null,
        ].filter((x) => x !== null).join("\n");
        location.href = `mailto:${S.email}?subject=${encodeURIComponent("Voglio essere uno dei 100 pionieri di inséma")}&body=${encodeURIComponent(lines)}`;
        show(F.grazieMail);
      }
    });
  }


  /* missione: 15 persone (salvate solo nel browser) */
  const ob = document.getElementById("orbit-box");
  if (ob) {
    const KEY = "insema-missione-15";
    let st; try { st = JSON.parse(localStorage.getItem(KEY)) || []; } catch (_) { st = []; }
    const draw = () => {
      ob.innerHTML = orbit(st);
      const n = st.filter(Boolean).length;
      document.getElementById("m-n").textContent = n;
      document.getElementById("m-done").hidden = n < 15;
      try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (_) {}
    };
    const toggle = (el) => { const k = +el.dataset.k; st[k] = !st[k]; draw(); const f = ob.querySelector(`[data-k="${k}"]`); if (f) f.focus(); };
    ob.addEventListener("click", (e) => { const g = e.target.closest(".p15"); if (g) toggle(g); });
    ob.addEventListener("keydown", (e) => { const g = e.target.closest(".p15"); if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); toggle(g); } });
    document.getElementById("m-reset").addEventListener("click", () => { st = []; draw(); });
    draw();
  }
  const acc = document.getElementById("accetta");
  if (acc) {
    const KA = "insema-missione-accettata";
    const done = () => { acc.textContent = T.piano.invito.accettata; acc.classList.add("btn-navy"); };
    try { if (localStorage.getItem(KA)) done(); } catch (_) {}
    acc.addEventListener("click", () => { try { localStorage.setItem(KA, "1"); } catch (_) {} done(); });
  }

  /* ancore (#modulo ecc.) dopo il montaggio */
  if (location.hash) {
    const el = document.querySelector(location.hash);
    if (el) setTimeout(() => el.scrollIntoView(), 50);
  }
})();
