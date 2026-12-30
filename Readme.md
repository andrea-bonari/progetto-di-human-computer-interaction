# Clear — Il tuo profilo digitale in chiaro

**Clear** è un progetto di Human-Computer Interaction sviluppato dal gruppo **NPCs** per il corso di Human-Computer Interaction del Politecnico di Milano, A.A. 2026/27.

L'app aiuta gli utenti a capire come i social network li profilano a partire dai contenuti del proprio feed, a riequilibrare i temi che vedono e a scoprire argomenti nuovi senza restare chiusi nella propria bolla.

## Idea

Le piattaforme decidono chi siamo in base a ciò che guardiamo, salviamo e cerchiamo, ma raramente mostrano questa immagine all'utente. Clear nasce per rendere visibile quel profilo e restituire controllo sulle proprie scelte:

- **Vedi** — analizza i primi 100 post del feed e mostra in percentuale come si distribuiscono le categorie.
- **Correggi** — permette di scegliere i temi da cambiare, regolare quanto spazio dare a ciascuno e ricevere consigli concreti da applicare sul social.
- **Scopri** — propone interessi vicini e contenuti alternativi a partire da un tema già seguito, per uscire dalla bolla senza allontanarsi troppo dai propri gusti.

## Sito del progetto

Il sito statico presenta il progetto e documenta il prototipo schermata per schermata:

- [`index.html`](index.html) — home del progetto, con la descrizione dell'idea, delle funzioni, delle consegne e del team.
- [`documentazione.html`](documentazione.html) — documentazione del prototipo: percorso nelle schermate, scelte di progettazione, componenti e pulsanti.

Non è richiesta alcuna build: è sufficiente aprire `index.html` nel browser. In alternativa si può avviare un server locale dalla cartella del progetto, ad esempio:

```bash
python3 -m http.server 8000
```

e visitare `http://localhost:8000`.

### Prototipo

Il prototipo high fidelity è disponibile su Figma:

<https://www.figma.com/proto/T4WD0UnW5KadHOsJFn3idu/Prototipi?node-id=2868-2757&p=f&t=6tZFVMVd6gDh9KF1-0&scaling=min-zoom&content-scaling=fixed&page-id=2868%3A1817&starting-point-node-id=2868%3A2757&show-proto-sidebar=1>

## Consegne

| Consegna | Tema | Materiali |
| --- | --- | --- |
| C1 | Individuazione dei bisogni | [Presentazione](C1/presentazione-npcs-c1.pdf), interviste e sondaggio in `C1/` |
| C2 | Raffinamento e focus | [Presentazione](C2/presentazione-npcs-c2.pdf), interviste e brainstorming in `C2/` |
| C3 | Task, storyboard e primi prototipi | [Presentazione](C3/presentazione-npcs-c3.pdf) |
| C4 | Raffinamento del prototipo | [Materiale di valutazione euristica](C4/materiale-valutazione-euristica.pdf), [foglio di calcolo](C4/clear-valutazione-euristica.xlsx) |
| C5 | Valutazione euristica | [Valutazione condivisa di Ciby](C5/valutazione-euristica-condivisa_ciby-npcs.pdf), [valutazione ricevuta](C5/valutazione-euristica-ricevuta.pdf) |
| C6 | Test di usabilità | [Presentazione](C6/presentazione-npcs-c6.pdf), script, risultati e trascrizioni in `C6/` |
| CF | Presentazione finale | [Presentazione](CF/presentazione-npcs-cf.pdf) |

## Struttura del repository

```text
.
├── index.html            # Home del progetto
├── documentazione.html   # Documentazione del prototipo
├── style.css             # Stili del sito
├── script.js             # Elenco consegne e anno nel footer
├── favicon.svg           # Icona del sito
├── docs/                 # Screenshot e componenti usati dal sito
├── C1/ … C6/, CF/        # Materiali delle consegne
└── Readme.md
```

## Team NPCs

- Andrea Bonari
- Alessandro De Stefano
- Andrea Falco
- Riccardo Ferrari
- Giuly Martino
- Rebecca Giulia Parini

## Privacy

I materiali delle consegne sono pubblicati a scopo didattico. I dati personali dei partecipanti alle attività di ricerca non sono inclusi nel repository.
