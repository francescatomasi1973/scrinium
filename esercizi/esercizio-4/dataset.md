# Scheda del dataset: Dante tra testi e immagini

<!-- ESERCIZIO 4, esempio svolto: la scheda del dataset dell'esercizio 3.
     Nel vostro progetto questo file è dati/dataset.md, nella cartella del sito. -->

## 1. Informazioni generali

| Voce | Valore |
| --- | --- |
| Titolo | Dante tra testi e immagini |
| Curatore | esempio svolto per il corso di Informatica umanistica |
| Data | dicembre 2026 |
| Record | 5 oggetti, 3 testi, 3 collegamenti |
| Copertura temporale | 1304 – 1861 (campo `anno`: 1307 – 1861) |
| Copertura geografica | Firenze, Parigi, Ravenna; «Italia» per i canti dell'Inferno, scritti durante l'esilio |
| Licenza dei dati | CC BY 4.0 |
| Immagini | 1 record su 8, con un disegno originale (CC0 1.0); gli altri mostrano un segnaposto |
| Edizioni XML/TEI | 1 testo su 3: Inferno I 1-12 (`tei/inferno-1.xml`, valido rispetto a tei_all) |
| Formato | JavaScript (`dati/dati.js`); i record sono oggetti con campi e valori. Esportazione dalla pagina Dati in JSON, CSV e Turtle |
| Indirizzo | https://francescatomasi1973.github.io/scrinium/esercizi/esercizio-3/ |

## 2. I campi

| Campo | Tipo | Obbligatorio | Si applica a | Vocabolario o regola |
| --- | --- | --- | --- | --- |
| id | testo | sì | tutti | OGG-D01 per gli oggetti, TXT-D01 per i testi: la D distingue i record di questa collezione da quelli del kit |
| tipo | vocabolario | sì | tutti | oggetto, testo |
| titolo | testo | sì | tutti | titolo dato dall'istituzione che conserva l'opera; per i testi cantica, canto e versi: «Inferno, canto I, vv. 1-12» |
| autore | testo | sì | tutti | «Nome Cognome»; attribuzioni incerte con «(attribuito)»; più autori in una frase: «Domenico di Michelino, su disegno di Alesso Baldovinetti» |
| anno | numero | sì | tutti | un anno compreso nella datazione, di norma quello centrale; negativo per le date a.C. |
| datazione | testo | sì | tutti | la data come la scrive l'istituzione; per gli intervalli «1480–1495 circa»; per i testi le date di composizione della cantica |
| luogo | testo | sì | tutti | luogo di produzione dell'opera o di composizione del testo, non luogo di conservazione; «Italia» quando non è determinabile una città |
| tipologia | vocabolario | sì | tutti | oggetti: Dipinto, Dipinto murale, Disegno, Libro illustrato; testi: Poema |
| materia | testo | sì | oggetti | materia e tecnica come nella scheda dell'istituzione, seguite dalle misure quando note |
| forma | testo | sì | testi | forma metrica: «Terzine di endecasillabi», «Terzina e verso di chiusura» |
| soggetti | lista | sì | tutti | da 2 a 3 parole chiave in minuscolo; nomi propri con l'iniziale maiuscola («Firenze», «Paolo e Francesca») |
| descrizione | testo | sì | tutti | una o due frasi; per gli oggetti termina con il luogo di conservazione e la fonte della scheda |
| licenza | vocabolario | sì | tutti | Pubblico dominio (tutti gli 8 record) |
| testo | testo lungo | sì | testi | versi secondo il testo critico di Giorgio Petrocchi; un verso per riga, una riga vuota tra le terzine |
| tei | testo | no | testi | percorso del file XML/TEI: compilato solo per TXT-D01 (`tei/inferno-1.xml`) |
| teiStile | testo | no | testi | percorso del foglio di stile dell'edizione: `tei/inferno-1.css` |
| immagine | testo | no | tutti | percorso nella cartella immagini/; compilato solo per TXT-D01 (`immagini/selva.svg`) |
| alt | testo | sì, se c'è l'immagine | tutti | una frase che descrive che cosa si vede |
| crediti | testo | sì, se c'è l'immagine | tutti | autore e licenza dell'immagine |

## 3. I collegamenti

Ogni collegamento ha cinque campi: `testo` e `oggetto` (gli identificativi dei due record), `tipo`, `passo` (i versi a cui si riferisce) e `nota` (la motivazione, in una o due frasi).

| Tipo | Significato | Quanti |
| --- | --- | --- |
| evoca | il testo nomina o descrive l'oggetto | 0 |
| illustra | l'oggetto raffigura un tema o un passo del testo | 2 |
| motivo | testo e oggetto condividono un motivo | 0 |
| contesto | testo e oggetto condividono un contesto storico o culturale | 1 |

I collegamenti sono:

- Inferno I → dipinto di Domenico di Michelino, **illustra**: Dante regge la *Commedia* aperta sul primo verso.
- Inferno I → *Voragine infernale*, **contesto**: sul retro del foglio è illustrato il primo canto; la mappa mostra dove porta il viaggio cominciato nella selva.
- Inferno V → *Francesca da Rimini* di Scheffer, **illustra**: i due amanti nella bufera del secondo cerchio.

Il tipo «evoca» non è usato: nessuno dei tre passi nomina un'opera della collezione. Il ritratto di Andrea del Castagno, il libro di Doré e il Paradiso non hanno collegamenti: un limite da colmare con nuovi record.

## 4. Fonti e criteri

Le opere sono state scelte per raccontare la fortuna visiva della *Commedia* in quattro secoli: due ritratti di Dante nella Firenze del Quattrocento, un disegno dal codice illustrato attribuito a Botticelli, un dipinto romantico e la prima cantica illustrata da Doré. I dati vengono dalle schede delle istituzioni che le conservano (Opera di Santa Maria del Fiore, Biblioteca Apostolica Vaticana, Gallerie degli Uffizi, The Wallace Collection) e, per Doré, dai dati bibliografici dell'edizione Hachette del 1861. I testi sono brani brevi, scelti perché un'opera della collezione li cita o li illustra, e sono trascritti dal testo critico di Petrocchi.

Controlli: autori, date, tecniche e collocazioni confrontati con le schede delle istituzioni; il file XML/TEI validato con lo schema tei_all; l'esportazione Turtle letta con un programma RDF.

Limiti: le date incerte diventano un solo anno nel campo `anno`, e la linea del tempo e il grafico delle tipologie le mostrano come date precise; il luogo è quello di produzione, quindi la mappa non dice dove le opere si possono vedere oggi; collocazione e misure sono scritte dentro altri campi e non si possono cercare da sole; le opere non sono riprodotte per non usare fotografie senza i diritti necessari.
