# McCloud Ultra Definitive v1.0

Questa è la versione più completa possibile come progetto gratuito statico/PWA: un ambiente desktop Mac-like per iPad con Dock, Launchpad, Finder locale, App Store interno, app web, app personalizzate, note, terminale, impostazioni, backup e scorciatoie da tastiera.

## Cosa contiene

- Boot e login.
- Desktop con wallpaper e icone.
- Menu bar superiore.
- Dock riordinabile.
- Finestre trascinabili, minimizzabili, massimizzabili e ridimensionabili.
- Finder locale con cartelle/file testuali, importazione file, Quick Look e cestino.
- App Store interno con molte app preconfigurate: YouTube, ChatGPT, Gmail, iCloud, Drive, Office, Canva, Figma, Notion, GitHub, VS Code Web, WhatsApp, Telegram, streaming, social e altro.
- Aggiunta manuale di qualunque app tramite nome, icona, categoria e link.
- Browser/Safari-like.
- Notes con salvataggio locale.
- Terminale con comandi interni.
- Calendar, Photos, Calculator, Settings, About This Mac.
- Spotlight con `⌘K`.
- Backup/esportazione JSON e ripristino dati.
- PWA installabile su Home iPad.

## Scorciatoie

- `⌘K` / `Ctrl K`: Spotlight.
- `⌘1`: Finder.
- `⌘2`: Safari.
- `⌘3`: Notes.
- `⌘4`: Terminal.
- `⌘A`: App Store.
- `⌘,`: Settings.
- `⌘W`: chiudi finestra.
- `⌘M`: minimizza finestra.
- `⌘Tab`: cambia finestra.
- `Esc`: chiude overlay.
- `Spazio`: Quick Look sul file selezionato in Finder.

## Limite reale

Non è macOS installato sull'iPad: iPadOS non permette a una PWA o app normale di diventare il sistema operativo, leggere automaticamente tutte le app installate, sostituire Finder/Home o eseguire app Mac native. Questo progetto crea il massimo livello di esperienza desktop possibile dentro Safari/PWA, con funzioni vere dove la piattaforma lo consente.

## Installazione su iPad

1. Pubblica la cartella su GitHub Pages, Netlify, Vercel o un hosting statico.
2. Apri il link con Safari su iPad.
3. Tocca Condividi → Aggiungi alla schermata Home.
4. Apri McCloud dalla Home per usarlo full-screen.

## Test locale

Apri `index.html` oppure servi la cartella con un server statico. Per la PWA e il service worker serve HTTPS o localhost.
