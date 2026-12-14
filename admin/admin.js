/* =====================================================================
   inséma · admin contenuti (timeline foto, eventi, stampa)
   Funziona solo con il server (server/server.js), non su GitHub Pages.
   ===================================================================== */
(function () {
  const root = document.getElementById("admin");
  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
  const today = () => new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  const brand = (s) => esc(s).replace(/inséma/gi, '<span class="nome">inséma</span>');

  let data = null, tab = "timeline", dirty = false, saving = false;
  // tasto «Pubblica su insemacomo.it»: stato dal server
  let pub = { configurato: false, quando: null, daPubblicare: false }, pubblicando = false;
  const quandoIt = (iso) => new Date(iso).toLocaleString("it-IT", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" });
  async function statoPub() { try { pub = await api("/api/pubblica"); } catch (_) {} }

  async function api(path, opts = {}) {
    const r = await fetch(path, { credentials: "same-origin", headers: { "Content-Type": "application/json" }, ...opts });
    const body = await r.json().catch(() => ({}));
    if (r.status === 401 && path !== "/api/login") { login(body.errore); throw new Error("auth"); }
    if (!r.ok) throw new Error(body.errore || "Errore del server");
    return body;
  }
  function toast(msg, ko = false) {
    const t = document.createElement("div"); t.className = "toast" + (ko ? " ko" : ""); t.textContent = msg;
    document.body.appendChild(t); setTimeout(() => t.remove(), 3200);
  }

  /* ---------- accesso ---------- */
  function login(msg) {
    root.innerHTML = `<div class="login"><form>
      <img src="/img/logo/logo-magenta.svg" alt="inséma">
      <h1>Admin contenuti</h1>
      <div class="f w6"><label for="pw">Password</label><input type="password" id="pw" autocomplete="current-password" required autofocus></div>
      <p style="margin-top:18px"><button class="btn" type="submit">Entra</button></p>
      ${msg ? `<p class="err">${esc(msg)}</p>` : ""}
    </form></div>`;
    root.querySelector("form").addEventListener("submit", async (e) => {
      e.preventDefault();
      try { await api("/api/login", { method: "POST", body: JSON.stringify({ password: root.querySelector("#pw").value }) }); load(); }
      catch (err) { login(err.message); }
    });
  }

  async function load() {
    try { data = await api("/api/contenuti"); dirty = false; await statoPub(); render(); }
    catch (e) { if (e.message !== "auth") login(e.message); }
  }

  async function save() {
    if (saving) return; saving = true; render();
    try { data = await api("/api/contenuti", { method: "PUT", body: JSON.stringify(data) }); dirty = false; await statoPub(); toast(pub.configurato ? "Salvato ✓ Ora puoi pubblicarlo su insemacomo.it" : "Salvato ✓"); }
    catch (e) { if (e.message !== "auth") toast(e.message, true); }
    saving = false; render();
  }

  async function pubblica() {
    if (dirty) { toast("Prima salva le modifiche.", true); return; }
    if (!confirm("Pubblico su insemacomo.it i contenuti salvati? Saranno visibili a tutti entro pochi minuti.")) return;
    pubblicando = true; render();
    try {
      const r = await api("/api/pubblica", { method: "POST" });
      pub = r; toast(r.cambiato ? "Pubblicato ✓ Su insemacomo.it entro pochi minuti" : "Era già tutto pubblicato ✓");
    } catch (e) { if (e.message !== "auth") toast(e.message, true); }
    pubblicando = false; render();
  }

  /* ---------- foto: ridimensiona nel browser (max 1600 px, toglie i dati GPS) ---------- */
  async function shrink(file) {
    const img = await createImageBitmap(file, { imageOrientation: "from-image" });
    const k = Math.min(1, 1600 / Math.max(img.width, img.height));
    const c = document.createElement("canvas");
    c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL("image/jpeg", 0.82);
  }
  async function upload(files, onDone) {
    toast(`Carico ${files.length} foto…`);
    for (const f of files) {
      if (!/^image\//.test(f.type)) { toast(`${f.name}: non è un'immagine`, true); continue; }
      try { const { src } = await api("/api/foto", { method: "POST", body: JSON.stringify({ dataUrl: await shrink(f) }) }); onDone(src); }
      catch (e) { if (e.message !== "auth") toast(`${f.name}: ${e.message}`, true); }
    }
    dirty = true; render();
  }

  /* ---------- campi ---------- */
  // ogni campo ha data-k = percorso nell'oggetto dati, es. "timeline.2.titolo"
  const get = (path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), data);
  const set = (path, v) => { const ks = path.split("."), last = ks.pop(); ks.reduce((o, k) => o[k], data)[last] = v; };
  const field = (k, label, opts = {}) => {
    const v = get(k), w = opts.w ? ` w${opts.w}` : "";
    const input = opts.area
      ? `<textarea data-k="${k}" maxlength="${opts.max || 600}" placeholder="${esc(opts.ph || "")}">${esc(v)}</textarea>`
      : `<input type="${opts.type || "text"}" data-k="${k}" value="${esc(v)}" maxlength="${opts.max || 240}" placeholder="${esc(opts.ph || "")}">`;
    return `<div class="f${w}"><label>${label}</label>${input}${opts.help ? `<small>${opts.help}</small>` : ""}</div>`;
  };
  const select = (k, label, opts, w = 1) => `<div class="f w${w}"><label>${label}</label><select data-k="${k}">${opts.map(([v, t]) => `<option value="${v}"${get(k) === v ? " selected" : ""}>${t}</option>`).join("")}</select></div>`;
  const check = (k, label, disabled = false) =>
    `<label class="check${disabled ? " off" : ""}"><input type="checkbox" data-k="${k}"${get(k) ? " checked" : ""}${disabled ? " disabled" : ""}> <span>${label}</span></label>`;
  const head = (title, pub, extra = "", del = "") => `<div class="card-head"><h3>${brand(title) || "<em>Senza titolo</em>"}</h3>${extra}<span class="pill${pub ? " ok" : ""}">${pub ? "Pubblicato" : "Bozza"}</span>${del}</div>`;
  const delBtn = (list, i) => `<button class="btn btn-small btn-del" data-del="${list}" data-i="${i}">Elimina</button>`;

  /* ---------- schede ---------- */
  const T = {
    timeline: {
      nome: "Timeline foto",
      intro: "Le tappe di quello che abbiamo fatto, con le foto. Sul sito compaiono dalla più recente, solo se «Pubblica» è spuntato.",
      add: () => data.timeline.unshift({ id: uid(), data: today(), titolo: "", luogo: "", racconto: "", credito: "", foto: [], consenso: false, pubblicato: false }),
      html: () => data.timeline.length ? data.timeline.map((m, i) => {
        const k = `timeline.${i}`;
        return `<div class="card${m.pubblicato ? " pub" : ""}">
          ${head(m.titolo, m.pubblicato, "", delBtn("timeline", i))}
          <div class="grid">
            ${field(`${k}.data`, "Data", { type: "date", w: 1 })}
            ${field(`${k}.titolo`, "Titolo", { w: 3, max: 140, ph: "La prima riunione" })}
            ${field(`${k}.luogo`, "Luogo", { w: 2, max: 140, ph: "Rebbio, Como" })}
            ${field(`${k}.racconto`, "Racconto (max 2 righe)", { w: 4, area: true, max: 600 })}
            ${field(`${k}.credito`, "Foto di", { w: 2, max: 120, help: "Chi ha scattato, o «inséma»" })}
            <div class="foto"><label class="f"><span style="font-size:.8rem;font-weight:700;text-transform:uppercase">Foto (la prima è la copertina)</span></label>
              <div class="foto-list">
                ${m.foto.map((f, j) => `<div class="ph">
                  ${j === 0 ? `<div class="ph-cover">Copertina</div>` : ""}
                  <img src="${esc(f.src)}" alt="">
                  <input type="text" data-k="${k}.foto.${j}.alt" value="${esc(f.alt)}" maxlength="200" placeholder="Cosa si vede (per chi non vede)">
                  <div class="ph-tools">
                    <button title="Sposta prima" data-mv="${i}" data-j="${j}" data-d="-1">◀</button>
                    <button title="Togli" data-rmf="${i}" data-j="${j}">✕</button>
                    <button title="Sposta dopo" data-mv="${i}" data-j="${j}" data-d="1">▶</button>
                  </div></div>`).join("")}
                <label class="upload">＋ Aggiungi foto<input type="file" accept="image/*" multiple data-up="${i}"></label>
              </div>
            </div>
            ${check(`${k}.consenso`, "Le persone riconoscibili nelle foto sono d'accordo (e per i minori un genitore), oppure nessuno è riconoscibile.")}
            ${check(`${k}.pubblicato`, "Pubblica sul sito", !m.consenso)}
          </div></div>`;
      }).join("") : `<p class="vuoto">Ancora nessuna tappa.</p>`,
    },
    eventi: {
      nome: "Prossimi eventi",
      intro: "Gli eventi in arrivo. Sul sito compaiono finché la data non è passata; dopo, raccontateli nella timeline con le foto.",
      add: () => data.eventi.unshift({ id: uid(), data: today(), ora: "", titolo: "", luogo: "", descrizione: "", link: "", immagine: "", pubblicato: false }),
      html: () => data.eventi.length ? data.eventi.map((e, i) => {
        const k = `eventi.${i}`, past = e.data && e.data < today();
        return `<div class="card${e.pubblicato && !past ? " pub" : ""}">
          ${head(e.titolo, e.pubblicato, past ? `<span class="pill passato">Passato</span>` : "", delBtn("eventi", i))}
          <div class="grid">
            ${field(`${k}.data`, "Data", { type: "date", w: 1 })}
            ${field(`${k}.ora`, "Ora", { type: "time", w: 1 })}
            ${field(`${k}.titolo`, "Titolo", { w: 4, max: 140 })}
            ${field(`${k}.luogo`, "Luogo e indirizzo", { w: 3, max: 200, ph: "Nome del posto, via e numero, Como" })}
            ${field(`${k}.link`, "Link per iscriversi o info", { w: 3, type: "url", max: 1000, help: "Vuoto = il bottone porta al modulo «Diventa uno dei 100»" })}
            ${field(`${k}.descrizione`, "Descrizione (max 2 righe)", { w: 6, area: true, max: 600 })}
            <div class="foto"><label class="f"><span style="font-size:.8rem;font-weight:700;text-transform:uppercase">Immagine o locandina (facoltativa)</span></label>
              <div class="foto-list">
                ${e.immagine ? `<div class="ph"><img src="${esc(e.immagine)}" alt=""><div class="ph-tools"><span></span><button title="Togli" data-rmimg="${i}">✕</button><span></span></div></div>` : `<label class="upload">＋ Carica immagine<input type="file" accept="image/*" data-upimg="${i}"></label>`}
              </div>
            </div>
            ${check(`${k}.pubblicato`, "Pubblica sul sito")}
          </div></div>`;
      }).join("") : `<p class="vuoto">Nessun evento in programma.</p>`,
    },
    stampa: {
      nome: "Stampa",
      intro: "Articoli su di noi, comunicati, contatto stampa e kit. Il contatto va sul sito pubblico: usate indirizzi del movimento.",
      html: () => {
        const S = data.stampa;
        const art = S.articoli.map((a, i) => { const k = `stampa.articoli.${i}`; return `<div class="card${a.pubblicato ? " pub" : ""}">
          ${head(a.titolo, a.pubblicato, "", delBtn("stampa.articoli", i))}
          <div class="grid">
            ${field(`${k}.data`, "Data", { type: "date", w: 1 })}
            ${field(`${k}.testata`, "Testata", { w: 2, max: 120 })}
            ${field(`${k}.titolo`, "Titolo dell'articolo", { w: 3, max: 240 })}
            ${field(`${k}.link`, "Link", { w: 3, type: "url", max: 1000 })}
            ${select(`${k}.tipo`, "Tipo", [["articolo", "Articolo"], ["abbonati", "Per abbonati"], ["video", "Video"], ["audio", "Audio"], ["carta", "Su carta"]])}
            ${field(`${k}.riga`, "La nostra riga (una frase scritta da noi, non copiata dall'articolo)", { w: 3, max: 240 })}
            ${check(`${k}.pubblicato`, "Pubblica sul sito")}
          </div></div>`; }).join("");
        const com = S.comunicati.map((a, i) => { const k = `stampa.comunicati.${i}`; return `<div class="card${a.pubblicato ? " pub" : ""}">
          ${head(a.titolo, a.pubblicato, "", delBtn("stampa.comunicati", i))}
          <div class="grid">
            ${field(`${k}.data`, "Data", { type: "date", w: 1 })}
            ${field(`${k}.titolo`, "Titolo", { w: 3, max: 240 })}
            ${field(`${k}.link`, "Link al PDF o al testo", { w: 2, type: "url", max: 1000 })}
            ${check(`${k}.pubblicato`, "Pubblica sul sito")}
          </div></div>`; }).join("");
        const kit = S.kit.map((x, i) => { const k = `stampa.kit.${i}`; return `<div class="card pub">
          <div class="grid">
            ${field(`${k}.titolo`, "Materiale", { w: 3, max: 200, ph: "Logo di inséma (SVG)" })}
            ${field(`${k}.link`, "Link", { w: 2, max: 1000 })}
            <div class="f w1" style="justify-content:end">${delBtn("stampa.kit", i)}</div>
          </div></div>`; }).join("");
        return `
          <div class="intro"><h3 class="section-title">Dicono di noi</h3><button class="btn btn-small" data-add="articoli">＋ Articolo</button></div>
          ${art || `<p class="vuoto">Nessun articolo.</p>`}
          <div class="intro"><h3 class="section-title">Comunicati</h3><button class="btn btn-small" data-add="comunicati">＋ Comunicato</button></div>
          ${com || `<p class="vuoto">Nessun comunicato.</p>`}
          <h3 class="section-title">Contatto stampa</h3>
          <div class="card pub"><div class="grid">
            ${field("stampa.contatto.nome", "Nome", { w: 2, max: 120 })}
            ${field("stampa.contatto.email", "Email", { w: 2, type: "email", max: 160 })}
            ${field("stampa.contatto.telefono", "Telefono", { w: 2, max: 40, help: "Solo se la persona accetta che sia pubblico" })}
          </div></div>
          <div class="intro"><h3 class="section-title">Kit stampa</h3><button class="btn btn-small" data-add="kit">＋ Materiale</button></div>
          ${kit || `<p class="vuoto">Nessun materiale.</p>`}`;
      },
    },
  };
  const addStampa = {
    articoli: () => data.stampa.articoli.unshift({ id: uid(), data: today(), testata: "", titolo: "", link: "", tipo: "articolo", riga: "", citazione: "", pubblicato: false }),
    comunicati: () => data.stampa.comunicati.unshift({ id: uid(), data: today(), titolo: "", link: "", pubblicato: false }),
    kit: () => data.stampa.kit.push({ id: uid(), titolo: "", link: "" }),
  };

  /* ---------- disegno ---------- */
  function render() {
    const X = T[tab];
    const y = scrollY;
    root.innerHTML = `
      <header class="top">
        <img src="/img/logo/logo-perla.svg" alt="inséma"><h1>Admin contenuti</h1>
        <nav class="tabs">${Object.keys(T).map((k) => `<button data-tab="${k}" class="${k === tab ? "on" : ""}">${T[k].nome}</button>`).join("")}</nav>
        <span class="spacer"></span>
        <span class="stato${dirty ? " sporco" : ""}">${saving ? "Salvo…" : dirty ? "Modifiche non salvate" : "Tutto salvato"}</span>
        <button class="btn" data-save ${!dirty || saving ? "disabled" : ""}>Salva</button>
        <span class="pub-box">
          <button class="btn btn-pub" data-pub ${!pub.configurato || dirty || saving || pubblicando ? "disabled" : ""} title="${!pub.configurato ? "Manca la chiave GitHub nelle variabili di Railway" : dirty ? "Prima salva le modifiche" : "Manda i contenuti salvati sul sito pubblico"}">${pubblicando ? "Pubblico…" : "Pubblica su insemacomo.it"}</button>
          <small class="pub-stato${pub.daPubblicare ? " da" : ""}">${!pub.configurato ? "Pubblicazione non ancora attiva" : pub.daPubblicare ? "Ci sono modifiche non ancora pubblicate" : pub.quando ? `Online dal ${esc(quandoIt(pub.quando))}` : ""}</small>
        </span>
        <a class="btn btn-ghost btn-small" href="/${tab === "stampa" ? "stampa" : "foto"}.html" target="_blank" rel="noopener">Vedi la pagina ↗</a>
        <button class="btn btn-ghost btn-small" data-logout>Esci</button>
      </header>
      <main>
        <div class="intro"><div><h2>${X.nome}</h2><p>${X.intro}</p></div>${X.add ? `<button class="btn" data-add="${tab}">＋ Aggiungi</button>` : ""}</div>
        ${X.html()}
      </main>`;
    scrollTo(0, y);
  }

  /* ---------- eventi ---------- */
  root.addEventListener("input", (e) => {
    const k = e.target.dataset.k; if (!k) return;
    set(k, e.target.type === "checkbox" ? e.target.checked : e.target.value);
    if (!dirty) { dirty = true; const s = root.querySelector(".stato"); s.textContent = "Modifiche non salvate"; s.classList.add("sporco"); root.querySelector("[data-save]").disabled = false; }
    if (e.target.type === "checkbox") {
      // senza consenso non si pubblica
      if (/\.consenso$/.test(k) && !e.target.checked) set(k.replace(/consenso$/, "pubblicato"), false);
      render();
    }
  });
  root.addEventListener("change", (e) => {
    const t = e.target;
    if (t.dataset.up != null && t.files.length) { const m = data.timeline[+t.dataset.up]; upload([...t.files], (src) => m.foto.push({ src, alt: "" })); }
    if (t.dataset.upimg != null && t.files.length) { const ev = data.eventi[+t.dataset.upimg]; upload([t.files[0]], (src) => { ev.immagine = src; }); }
  });
  root.addEventListener("click", (e) => {
    const b = e.target.closest("button, [data-tab]"); if (!b) return;
    const d = b.dataset;
    if (d.tab) { tab = d.tab; render(); scrollTo(0, 0); }
    else if (d.save != null) save();
    else if (d.pub != null) pubblica();
    else if (d.logout != null) {
      if (dirty && !confirm("Ci sono modifiche non salvate. Uscire lo stesso?")) return;
      api("/api/logout", { method: "POST" }).finally(() => login());
    }
    else if (d.add) { (T[d.add] && T[d.add].add ? T[d.add].add : addStampa[d.add])(); dirty = true; render(); }
    else if (d.del) {
      if (!confirm("Eliminare questa voce?")) return;
      get(d.del).splice(+d.i, 1); dirty = true; render();
    }
    else if (d.rmf != null) { data.timeline[+d.rmf].foto.splice(+d.j, 1); dirty = true; render(); }
    else if (d.rmimg != null) { data.eventi[+d.rmimg].immagine = ""; dirty = true; render(); }
    else if (d.mv != null) {
      const f = data.timeline[+d.mv].foto, j = +d.j, to = j + +d.d;
      if (to < 0 || to >= f.length) return;
      [f[j], f[to]] = [f[to], f[j]]; dirty = true; render();
    }
  });
  addEventListener("beforeunload", (e) => { if (dirty) { e.preventDefault(); e.returnValue = ""; } });

  load();
})();
