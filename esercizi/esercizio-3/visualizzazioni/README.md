# Visualizzazioni (lezione 12)

Esempio svolto dell'esercizio «Tre visualizzazioni della tua collezione», con due strumenti in più: Gephi per la rete dei collegamenti e Palladio per le viste collegate.

- `index.html`: la pagina. Legge `../dati/dati.js` e disegna la mappa (Leaflet) e la linea del tempo (TimelineJS); mostra il grafico RAWGraphs e offre i file da caricare negli altri strumenti: CSV per RAWGraphs, per il modello Google Sheets di TimelineJS e per Palladio, GEXF per Gephi.
- `tipologie.svg`: il beeswarm esportato da RAWGraphs.
- `rete.gexf`: la rete dei record, dei soggetti e dei collegamenti, nel formato di Gephi, già disposta; si apre in Gephi o in Gephi Lite.
- `rete.svg`: il disegno della rete.
- `visualizzazione.md`: per ogni visualizzazione, la domanda, che cosa mostra e che cosa nasconde.

Per adattarla alla vostra collezione: cambiate il percorso di `dati.js` e l'oggetto `LUOGHI` (coordinate da Wikidata, P625).
Va aperta da un indirizzo web (GitHub Pages o un server locale), non con doppio clic: Leaflet e TimelineJS vengono caricati da Internet.
