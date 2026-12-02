<!-- ESERCIZIO 4, esempio svolto: la documentazione del sito dell'esercizio 3.
     Nel vostro progetto questo file si chiama README.md e sta nella cartella
     del sito, accanto a index.html; la scheda del dataset (dataset.md) sta
     nella cartella dati/. Qui i due file sono separati dal sito solo perché
     siano facili da trovare e confrontare con i modelli del kit. -->

# Dante tra testi e immagini

Un piccolo catalogo che mette accanto tre passi della *Commedia* e cinque opere che, tra il Quattrocento e l'Ottocento, li hanno illustrati o ne hanno fatto il ritratto dell'autore. Permette di chiedersi come il poema sia stato visto nei secoli, quali passi siano diventati immagini e dove queste immagini siano nate.

Indirizzo del sito: https://francescatomasi1973.github.io/scrinium/esercizi/esercizio-3/

## Che cosa contiene

- 5 opere (dipinti, un affresco, un disegno, un libro illustrato) e 3 testi: Inferno I 1-12, Inferno V 100-107, Paradiso XXXIII 142-145
- 3 collegamenti tra testi e opere, ciascuno con il passo citato e una motivazione
- l'edizione XML/TEI dei primi dodici versi dell'Inferno, con il suo foglio di stile
- una pagina con tutti i dati, da esportare in JSON, CSV e Turtle, e un elenco dei collegamenti, anche in RDF
- una pagina con cinque visualizzazioni della collezione: una mappa dei luoghi, un grafico delle tipologie nel tempo, una linea del tempo, la rete dei collegamenti e dei soggetti, e le istruzioni per esplorare tutto insieme in Palladio

## Come aprirlo

Visita l'indirizzo qui sopra. Per aprirlo dal computer, apri `index.html` in un browser: il catalogo funziona anche così. La pagina delle visualizzazioni va invece aperta da un indirizzo web (GitHub Pages, oppure un server locale come l'estensione Live Server di Visual Studio Code), perché la mappa e la linea del tempo usano librerie e servizi esterni.

La pagina di presentazione è scritta in `index.html`. Le altre parti stanno ciascuna nella sua cartella:

- `stile/`: il foglio di stile, `stile.css`
- `dati/`: i dati del catalogo, `dati.js`, e la scheda del dataset, `dataset.md`
- `js/`: il codice, `app.js`
- `immagini/`: l'unica immagine, `selva.svg`
- `tei/`: l'edizione XML/TEI di Inferno I 1-12 (`inferno-1.xml`) e il suo foglio di stile (`inferno-1.css`)
- `visualizzazioni/`: la mappa (Leaflet), il grafico (RAWGraphs), la linea del tempo (TimelineJS), la rete (Gephi, file `rete.gexf`) e la tabella per Palladio, con il commento in `visualizzazione.md`

## Fonti

- **Le opere**: i dati vengono dalle schede delle istituzioni che le conservano:
  - Domenico di Michelino, *Dante, Firenze e i tre regni*: Opera di Santa Maria del Fiore, Firenze
  - Sandro Botticelli (attribuito), *Voragine infernale*: Biblioteca Apostolica Vaticana, Reg. lat. 1896, f. 101r
  - Andrea del Castagno, *Dante Alighieri*: Gallerie degli Uffizi, Firenze
  - Ary Scheffer, *Francesca da Rimini*: The Wallace Collection, Londra
  - Gustave Doré, *L'Inferno di Dante Alighieri*, Parigi, Hachette, 1861
- **I testi**: i versi seguono il testo critico corrente della *Commedia* (Giorgio Petrocchi, *La Commedia secondo l'antica vulgata*, 1966-1967); il testo di Dante è di pubblico dominio.
- **Le coordinate dei luoghi** nella mappa vengono da Wikidata (proprietà P625).

## Scelte e limiti

- **Una collezione sulla fortuna di Dante, non sulla sua vita.** Le opere vanno dal 1449 al 1861: i testi del Trecento e le immagini dei secoli successivi. Le opere sono state scelte perché illustrano un passo preciso o ritraggono l'autore, così che ogni collegamento possa citare dei versi.
- **Nessuna riproduzione delle opere.** Anche se le opere sono di pubblico dominio, le fotografie appartengono a chi le ha scattate e ogni istituzione ha le sue condizioni d'uso. Le schede rimandano alle istituzioni; l'unica immagine è un disegno originale con licenza CC0.
- **Un anno per ogni datazione.** Il campo `anno` contiene un solo numero, compreso nella datazione e di norma quello centrale: «1480–1495 circa» diventa 1488. L'ordinamento e le visualizzazioni perdono così l'incertezza, che resta solo nel campo `datazione`.
- **Il luogo è quello di produzione.** La mappa mostra dove le opere sono state fatte, non dove sono oggi: l'affresco di Andrea del Castagno è nato a Legnaia ed è oggi agli Uffizi, il dipinto di Scheffer è nato a Parigi ed è oggi a Londra. Per i canti dell'Inferno, scritti durante l'esilio, il luogo è «Italia»: sulla mappa è un'area, segnata in modo diverso dai punti precisi.
- **Collocazione e misure non hanno un campo proprio.** Il luogo di conservazione è scritto nella descrizione, le misure nella materia. Con più record andrebbero separati in campi `collocazione` e `misure`, per poterli cercare e ordinare.
- **Brani, non canti interi.** I testi sono estratti brevi, scelti perché citati dalle opere; solo il primo ha un'edizione XML/TEI.
- **Pochi collegamenti.** Tre collegamenti su otto record: due di tipo «illustra», uno di tipo «contesto». Gli altri record sono nella collezione per il contesto, senza un passo esplicito da citare.
- **Modifiche al kit.** Oltre a dati e stile, sono cambiate due cose, segnate nel codice con il commento `MODIFICA`: le immagini non vengono più ritagliate (`stile/stile.css`) e nella pagina Dati gli anni avanti Cristo si leggono «80 a.C.» invece di «-80» (`js/app.js`, una riga).

## Uso dell'intelligenza artificiale

Il codice di partenza è il kit di Scrinium. Con un assistente di intelligenza artificiale (Claude) sono stati scritti: la nuova versione del foglio di stile (palette scura, caratteri, impaginazione), una prima stesura delle descrizioni delle opere, il file XML/TEI e la pagina delle visualizzazioni. Le richieste erano del tipo «adatta il kit a una collezione su Dante con cinque opere e tre testi» e «cambia colori e caratteri in modo che il sito non somigli al kit».

Controlli fatti: date, autori, tecniche e collocazioni sono stati confrontati con le schede delle istituzioni; i versi con il testo critico; il file XML/TEI è stato validato con lo schema TEI (tei_all); i dati esportati in Turtle sono stati letti con un programma RDF per verificare che fossero corretti.

## Licenza

Dati: CC BY 4.0. Testi della *Commedia*: pubblico dominio. Immagine `selva.svg`: CC0 1.0. Codice: kit di Scrinium, adattato per l'esempio dell'esercizio 3.

## Autore

Esempio svolto per il corso di Informatica umanistica, anno accademico 2026/2027.
