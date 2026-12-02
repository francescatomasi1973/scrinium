# Esercizio 1, esempio svolto: due schede, un testo e un oggetto

Due pagine HTML con lo stesso foglio di stile esterno e lo stesso schema: la scheda di un testo (*L'infinito*) e quella di un oggetto con immagine (un astrolabio).

Indirizzo: https://francescatomasi1973.github.io/scrinium/esercizi/esercizio-1/

| File | Che cosa contiene |
| --- | --- |
| `index.html` | la pagina iniziale, con i link alle due schede |
| `testo.html` | la scheda del testo: metadati, versi, link ai dati, nuvola di parole di Voyant in un `<iframe>` |
| `oggetto.html` | la scheda dell'oggetto: immagine con `alt` e crediti, metadati, link ai dati |
| `stile.css` | il foglio di stile esterno, comune alle tre pagine |
| `dati/schema.csv` | lo schema comune: i campi, con tipo, obbligatorietà, a che cosa si applicano e regola |
| `dati/testo.csv`, `dati/testo.json` | la scheda del testo in CSV e in JSON |
| `dati/oggetto.csv`, `dati/oggetto.json` | la scheda dell'oggetto in CSV e in JSON |
| `testo/infinito.txt` | il testo semplice, che Voyant legge dall'indirizzo pubblico |
| `immagini/astrolabio.svg` | l'immagine dell'oggetto: un disegno originale, CC0 |

L'`<iframe>` di Voyant usa l'indirizzo GitHub Pages di `infinito.txt`: finché il file non è pubblicato su GitHub, il riquadro di Voyant resta vuoto o segnala un errore; il resto della pagina funziona anche dal computer.

Con una fotografia vera, al posto del disegno, nei crediti vanno l'autore, la fonte (museo, archivio, Wikimedia Commons) e la licenza.
