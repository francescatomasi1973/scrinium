/* =====================================================================
   DATI DELLA COLLEZIONE
   ---------------------------------------------------------------------
   Questo è il file che cambi per costruire il tuo catalogo.
   Il codice in js/app.js legge questi dati e li trasforma in pagine:
   non serve modificarlo per far funzionare il kit.

   Regole per scrivere i dati:
   - ogni record sta tra parentesi graffe { } e i record sono separati
     da una virgola;
   - i testi vanno tra virgolette doppie "..."; il testo integrale di
     un'opera va tra apici inversi `...`, così può andare a capo;
   - "anno" è un numero, senza virgolette (negativo per le date a.C.);
   - "tipo" vale "oggetto" oppure "testo";
   - "soggetti" è una lista tra parentesi quadre: ["a", "b"].
   - "tei" e "teiStile" sono facoltativi, solo per i testi: il percorso
     del file XML/TEI e del suo foglio di stile, nella cartella tei/.
     L'edizione compare solo nella scheda di quel testo.
   - "immagine", "alt" e "crediti" sono facoltativi: se "immagine" è vuoto
     il catalogo mostra un segnaposto. Metti i file nella cartella immagini/
     e scrivi il percorso, per esempio "immagini/cartolina-01.jpg".
     Se c'è un'immagine, "alt" (la descrizione per chi non la vede) è
     obbligatorio e "crediti" deve dire fonte e licenza.

   ESERCIZIO 3 — esempio svolto: «Dante tra testi e immagini».
   Le schede delle opere riprendono i dati dei cataloghi delle istituzioni
   che le conservano (indicati nella descrizione); i versi della Commedia
   sono di pubblico dominio.
   ===================================================================== */

/* Informazioni sul catalogo: compaiono nell'intestazione e nel piè di pagina. */

const CATALOGO = {
  titolo: "Dante tra testi e immagini",
  sottotitolo: "Cinque opere e tre passi della Commedia",
  curatore: "[Nome dello studente]",
  licenzaDati: "CC BY 4.0",
  indirizzoBase: "https://francescatomasi1973.github.io/scrinium/esercizi/esercizio-3/",
  // L'indirizzo del repository su GitHub: serve al link del piè di pagina
  // e al link alla scheda del dataset nella pagina Dati.
  repository: "https://github.com/francescatomasi1973/scrinium",
  // Il kit sta in una sottocartella del repository: il suo percorso.
  cartella: "esercizi/esercizio-3"
};

/* I record: prima le opere d'arte, poi i testi. */
const RECORD = [
  {
    id: "OGG-D01",
    tipo: "oggetto",
    titolo: "Dante, Firenze e i tre regni della Divina Commedia",
    autore: "Domenico di Michelino, su disegno di Alesso Baldovinetti",
    anno: 1465,
    datazione: "1465",
    luogo: "Firenze",
    tipologia: "Dipinto",
    materia: "Tempera su tela applicata su tavola, cm 232 × 290",
    soggetti: ["ritratto", "Firenze", "aldilà"],
    descrizione: "Commissionato per il bicentenario della nascita di Dante: il poeta, con il libro aperto, tra Firenze e i tre regni. Firenze, Cattedrale di Santa Maria del Fiore (scheda dell'Opera di Santa Maria del Fiore).",
    licenza: "Pubblico dominio",
    immagine: "", alt: "", crediti: ""
  },
  {
    id: "OGG-D02",
    tipo: "oggetto",
    titolo: "Voragine infernale (Mappa dell'Inferno)",
    autore: "Sandro Botticelli (attribuito)",
    anno: 1488,
    datazione: "1480–1495 circa",
    luogo: "Firenze",
    tipologia: "Disegno",
    materia: "Punta d'argento, penna e colori su pergamena",
    soggetti: ["Inferno", "cartografia", "aldilà"],
    descrizione: "La struttura dell'Inferno come un imbuto rovesciato, dal codice illustrato della Commedia. Città del Vaticano, Biblioteca Apostolica Vaticana, Reg. lat. 1896, f. 101r.",
    licenza: "Pubblico dominio",
    immagine: "", alt: "", crediti: ""
  },
  {
    id: "OGG-D03",
    tipo: "oggetto",
    titolo: "Dante Alighieri, dal ciclo degli Uomini e donne illustri",
    autore: "Andrea del Castagno",
    anno: 1449,
    datazione: "1447–1451 circa",
    luogo: "Firenze",
    tipologia: "Dipinto murale",
    materia: "Affresco staccato e riportato su tela",
    soggetti: ["ritratto", "uomini illustri"],
    descrizione: "Dipinto per la loggia di Villa Carducci a Legnaia, oggi alle Gallerie degli Uffizi: uno dei ritratti più antichi di Dante giunti fino a noi.",
    licenza: "Pubblico dominio",
    immagine: "", alt: "", crediti: ""
  },
  {
    id: "OGG-D04",
    tipo: "oggetto",
    titolo: "Francesca da Rimini",
    autore: "Ary Scheffer",
    anno: 1835,
    datazione: "1835",
    luogo: "Parigi",
    tipologia: "Dipinto",
    materia: "Olio su tela, cm 166,5 × 234",
    soggetti: ["Paolo e Francesca", "amore", "Inferno"],
    descrizione: "Paolo e Francesca trascinati dalla bufera, osservati da Dante e Virgilio; la prima delle versioni dipinte da Scheffer. Londra, The Wallace Collection.",
    licenza: "Pubblico dominio",
    immagine: "", alt: "", crediti: ""
  },
  {
    id: "OGG-D05",
    tipo: "oggetto",
    titolo: "L'Inferno di Dante Alighieri colle figure di Gustavo Doré",
    autore: "Gustave Doré",
    anno: 1861,
    datazione: "1861",
    luogo: "Parigi",
    tipologia: "Libro illustrato",
    materia: "Volume in folio con 75 tavole incise su legno",
    soggetti: ["Inferno", "illustrazione", "editoria"],
    descrizione: "La prima parte della Commedia illustrata da Doré, pubblicata da Hachette a spese dell'artista; il Purgatorio e il Paradiso seguirono nel 1868.",
    licenza: "Pubblico dominio",
    immagine: "", alt: "", crediti: ""
  },
  {
    id: "TXT-D01",
    tipo: "testo",
    titolo: "Inferno, canto I, vv. 1-12",
    autore: "Dante Alighieri",
    anno: 1307,
    datazione: "1304–1308 circa",
    luogo: "Italia",
    tipologia: "Poema",
    forma: "Terzine di endecasillabi",
    soggetti: ["selva", "smarrimento", "viaggio"],
    descrizione: "L'inizio del viaggio: a metà della vita, Dante si ritrova in una selva oscura.",
    licenza: "Pubblico dominio",
    testo: `Nel mezzo del cammin di nostra vita
mi ritrovai per una selva oscura,
ché la diritta via era smarrita.

Ahi quanto a dir qual era è cosa dura
esta selva selvaggia e aspra e forte
che nel pensier rinova la paura!

Tant' è amara che poco è più morte;
ma per trattar del ben ch'i' vi trovai,
dirò de l'altre cose ch'i' v'ho scorte.

Io non so ben ridir com' i' v'intrai,
tant' era pien di sonno a quel punto
che la verace via abbandonai.`,
    tei: "tei/inferno-1.xml",
    teiStile: "tei/inferno-1.css",
    immagine: "immagini/selva.svg",
    alt: "Disegno stilizzato: tronchi scuri e chiome fitte su fondo color pergamena, la selva oscura del primo canto",
    crediti: "Disegno originale creato per l'esercizio, CC0 1.0"
  },
  {
    id: "TXT-D02",
    tipo: "testo",
    titolo: "Inferno, canto V, vv. 100-107",
    autore: "Dante Alighieri",
    anno: 1307,
    datazione: "1304–1308 circa",
    luogo: "Italia",
    tipologia: "Poema",
    forma: "Terzine di endecasillabi",
    soggetti: ["Paolo e Francesca", "amore", "morte"],
    descrizione: "Francesca racconta come l'amore abbia condotto lei e Paolo a una sola morte.",
    licenza: "Pubblico dominio",
    testo: `Amor, ch'al cor gentil ratto s'apprende,
prese costui de la bella persona
che mi fu tolta; e 'l modo ancor m'offende.

Amor, ch'a nullo amato amar perdona,
mi prese del costui piacer sì forte,
che, come vedi, ancor non m'abbandona.

Amor condusse noi ad una morte.
Caina attende chi a vita ci spense».`,
    immagine: "", alt: "", crediti: ""
  },
  {
    id: "TXT-D03",
    tipo: "testo",
    titolo: "Paradiso, canto XXXIII, vv. 142-145",
    autore: "Dante Alighieri",
    anno: 1320,
    datazione: "1316–1321 circa",
    luogo: "Ravenna",
    tipologia: "Poema",
    forma: "Terzina e verso di chiusura",
    soggetti: ["visione", "amore", "stelle"],
    descrizione: "Gli ultimi versi del poema: la visione si interrompe e il desiderio si accorda all'amore che muove il cosmo.",
    licenza: "Pubblico dominio",
    testo: `A l'alta fantasia qui mancò possa;
ma già volgeva il mio disio e 'l velle,
sì come rota ch'igualmente è mossa,
l'amor che move il sole e l'altre stelle.`,
    immagine: "", alt: "", crediti: ""
  }
];

/* I collegamenti tra testi e oggetti: tipo, passo citato, motivazione. */
const COLLEGAMENTI = [
  { testo: "TXT-D01", oggetto: "OGG-D01", tipo: "illustra", passo: "Nel mezzo del cammin di nostra vita",
    nota: "Nel dipinto del Duomo Dante regge la Commedia aperta proprio sul primo verso: l'immagine cita il testo." },
  { testo: "TXT-D01", oggetto: "OGG-D02", tipo: "contesto", passo: "selva oscura",
    nota: "Il foglio della Voragine ha sul retro l'illustrazione del primo canto: la mappa mostra dove porta il viaggio che comincia nella selva." },
  { testo: "TXT-D02", oggetto: "OGG-D04", tipo: "illustra", passo: "Amor condusse noi ad una morte",
    nota: "Scheffer dipinge i due amanti uniti nella bufera del secondo cerchio, guardati da Dante e Virgilio: è la scena del canto V." }
];
