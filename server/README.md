# inséma su Railway: sito + admin contenuti

Questo ramo (`railway-admin`) aggiunge:

- **server/server.js**: serve il sito, la pagina `/admin` e le foto caricate. Usa solo Node, senza dipendenze.
- **admin/**: la pagina per gestire la timeline delle foto, i prossimi eventi e la stampa.
- **foto.html** e **stampa.html**: le due pagine nuove. Per ora hanno `noindex` e non sono nel menu.
- **contenuti.js**: i contenuti di esempio. Sul server viene sostituito da quelli salvati dall'admin.

> Non unire questo ramo a `main` finché il sito è su GitHub Pages: lì non c'è il server, quindi le pagine nuove mostrerebbero solo gli esempi.

## Provarlo in locale

```
npm run dev
```

Poi apri http://localhost:8080. L'admin è su http://localhost:8080/admin e la password di prova è `prova`. I dati finiscono nella cartella `data/`, che è esclusa da git.

## Metterlo su Railway, senza toccare il sito vero

1. Su Railway: **New Project → Deploy from GitHub repo → insema/insema**, ramo `railway-admin`.
2. **Volume**: aggiungilo al servizio con mount path `/data`. Lì restano i contenuti e le foto anche dopo i riavvii.
3. **Variables**:
   - `ADMIN_PASSWORD`: una password lunga, da tenere fuori da chat e documenti condivisi.
   - `SESSION_SECRET`: una stringa casuale lunga, per esempio il risultato di `openssl rand -hex 32`.
   - `DATA_DIR=/data`
4. Railway dà un indirizzo provvisorio `….up.railway.app`: prova lì il sito e l'admin.
5. Solo quando è tutto a posto: in Railway aggiungi il dominio `insemacomo.it` e su register.it cambia i record DNS come indica Railway. **Non toccare i record MX della posta.**

## Sicurezza, in breve

- L'admin funziona solo con `ADMIN_PASSWORD` impostata. L'accesso dura 12 ore e il cookie è HttpOnly, SameSite=Strict e Secure.
- Dopo 8 password sbagliate in 15 minuti da uno stesso indirizzo l'accesso si blocca.
- Il server non serve mai `server/`, `data/`, i file nascosti, `package.json` o i file di lavoro.
- Le foto vengono rimpicciolite nel browser (max 1600 px) e perdono i dati GPS. Il server accetta solo JPEG, PNG o WebP veri.
- Una tappa della timeline si può pubblicare solo con la spunta sul consenso delle persone ritratte.
- Ogni salvataggio fa una copia dei contenuti precedenti in `data/backup/` (ultime 30).
