# Cinque visualizzazioni della collezione «Dante tra testi e immagini»

Dati: `../dati/dati.js` (8 record: 5 opere, 3 testi).
Pagina: `index.html`, che legge `dati.js` e disegna mappa e linea del tempo; il grafico RAWGraphs è il file `tipologie.svg`, la rete è `rete.svg` (con i dati in `rete.gexf`, il formato di Gephi). Per Palladio la pagina prepara la tabella da caricare.

## 1. Mappa (Leaflet)

- **Domanda**: dove nascono le opere e i testi della collezione?
- **Che cosa mostra**: Firenze concentra tre opere del Quattrocento; Parigi le due dell'Ottocento; Ravenna è il luogo della fine del poema.
- **Che cosa nasconde**: il campo `luogo` è il luogo di produzione, non quello di conservazione. «Italia» è un'area, non un punto: il segnaposto è approssimato e lo dichiariamo con un cerchio tratteggiato.
- **Fonte delle coordinate**: Wikidata, proprietà P625 (Firenze Q2044, Parigi Q90, Ravenna Q13364, Italia Q38).

## 2. Beeswarm (RAWGraphs)

- **Domanda**: come si distribuiscono nel tempo le tipologie?
- **Mappatura**: X = `anno`, gruppi = `tipologia`, colore = `tipo`.
- **Che cosa mostra**: i testi sono tutti tra il 1304 e il 1321; le immagini vanno dal 1449 al 1861. La collezione racconta la fortuna di Dante.
- **Che cosa nasconde**: le datazioni incerte diventano un punto preciso (il campo `anno`). L'asse usa il formato numerico inglese (1,400).

## 3. Linea del tempo (TimelineJS)

- **Domanda**: che storia racconta la collezione in ordine di data?
- **Che cosa mostra**: il passaggio dalla scrittura alla ricezione, in due gruppi (Testi, Opere).
- **Che cosa nasconde**: ogni evento ha solo una data di inizio; la durata e l'incertezza restano soltanto nella data scritta (`datazione`).

## 4. Rete (Gephi)

- **Domanda**: quali record sono legati tra loro, e attraverso che cosa?
- **Nodi e archi**: nodi = record (opere e testi) e soggetti; archi = i soggetti di ogni record e i collegamenti, con il loro tipo (illustra, contesto).
- **Che cosa mostra**: i collegamenti motivati sono solo tre, ma i soggetti condivisi tengono insieme tutta la collezione: «Inferno» fa da ponte tra Doré, Botticelli e Scheffer, «amore» porta fino al Paradiso, «ritratto» unisce i due ritratti fiorentini.
- **Che cosa nasconde**: i soggetti non sono un vocabolario controllato (i due canti dell'Inferno non hanno il soggetto «Inferno»); la posizione dei nodi è calcolata da un algoritmo e le distanze non hanno significato; un legame motivato e una parola chiave in comune finiscono nello stesso disegno.

## 5. Viste collegate (Palladio)

- **Domanda**: che cosa cambia nei luoghi e nelle relazioni se guardo un solo periodo?
- **Dati**: una tabella con una riga per record; coordinate «latitudine,longitudine» in una colonna; soggetti separati da punto e virgola.
- **Che cosa mostra**: filtrando il Quattrocento la mappa si riduce a Firenze e la rete ai ritratti e alla Voragine; filtrando l'Ottocento restano Parigi, Doré e Scheffer, legati dal soggetto «Inferno».
- **Che cosa nasconde**: la tabella è piatta, quindi dei collegamenti restano solo i titoli, senza tipo, passo e motivazione; il progetto si salva sul computer e non si incorpora nel sito.

## Confronto tra gli strumenti

| Strumento | Che cosa fa bene | Dove vive il risultato |
| --- | --- | --- |
| Leaflet | mappe interattive dentro il proprio sito | nella pagina, scritto in JavaScript |
| RAWGraphs | grafici non convenzionali da una tabella | un file SVG da salvare nel sito |
| TimelineJS | racconti in ordine di tempo, con immagini | una pagina di Knight Lab, incorporabile |
| Gephi | analisi e disegno di reti | un file GEXF e un'immagine esportata |
| Palladio | più viste collegate e filtri su una sola tabella | sul proprio computer: si documenta con schermate |
