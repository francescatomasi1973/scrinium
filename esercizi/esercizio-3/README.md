# Esercizio 3, esempio svolto: Dante tra testi e immagini

Il kit di Scrinium adattato a una piccola collezione: cinque opere d'arte e tre passi della *Commedia*, con tre collegamenti motivati.

Indirizzo del sito: https://francescatomasi1973.github.io/scrinium/esercizi/esercizio-3/

## Che cosa è stato fatto, punto per punto

| Passo dell'esercizio | Dove si vede |
| --- | --- |
| Almeno 5 record nuovi, da cataloghi esistenti | `dati/dati.js`: 5 opere e 3 testi |
| 2 collegamenti motivati | `dati/dati.js`, `COLLEGAMENTI`: 3 collegamenti, due «illustra» e un «contesto» |
| CATALOGO compilato | titolo, sottotitolo, curatore, licenza, indirizzo del sito e del repository |
| Un'immagine con alt e crediti | `immagini/selva.svg`, nel record dell'Inferno, canto I |
| Edizione XML/TEI collegata | `tei/inferno-1.xml` e `tei/inferno-1.css`, campi `tei` e `teiStile` del record |
| Palette, caratteri e impaginazione cambiati | `stile/stile.css`: tema scuro, intestazione centrata, catalogo in elenco orizzontale, iniziale decorata nei testi; il `<link>` di `index.html` carica Cinzel, Cormorant Garamond e Source Sans 3 |
| Presentazione | il testo della pagina di apertura in `index.html` |
| Visualizzazioni (lezione 12) | `visualizzazioni/`: mappa Leaflet, beeswarm RAWGraphs, linea del tempo TimelineJS, rete Gephi, viste collegate Palladio, con il commento in `visualizzazione.md`; leggono lo stesso `dati/dati.js`. Voce «Visualizzazioni» nel menu |

`js/app.js` è cambiato in una sola riga, segnata con un commento `MODIFICA`: nella tabella della pagina Dati l'anno passa da `annoLeggibile()`, così le date a.C. si leggono «80 a.C.» e non «-80».

## Due correzioni rispetto al kit

- **Immagini non tagliate.** In `stile/stile.css`, le regole `.miniatura img` e `.figura img` (segnate con `MODIFICA`): nella pagina del record l'immagine si vede intera, con le sue proporzioni; nel catalogo entra tutta nel quadrato della miniatura invece di essere ritagliata.
- **Date avanti Cristo.** Nel campo `anno` si scrive un numero negativo, senza virgolette e senza lettere: `anno: -80,`. La forma per le persone va in `datazione`: `"80 a.C. circa"`. L'anno zero non esiste.

## Fonti

- Domenico di Michelino, *Dante, Firenze e i tre regni*: scheda dell'Opera di Santa Maria del Fiore, Firenze
- Sandro Botticelli (attribuito), *Voragine infernale*: Biblioteca Apostolica Vaticana, Reg. lat. 1896, f. 101r
- Andrea del Castagno, *Dante Alighieri*: Gallerie degli Uffizi
- Ary Scheffer, *Francesca da Rimini*: The Wallace Collection, Londra
- Gustave Doré, *L'Inferno di Dante Alighieri*, Parigi, Hachette, 1861
- I versi della *Commedia* sono di pubblico dominio

Le opere non sono riprodotte: l'unica immagine è un disegno originale con licenza CC0.
