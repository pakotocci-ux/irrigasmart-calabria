# IrrigaSmart Calabria

Dashboard per aiutare un'azienda agricola in Calabria a decidere quando irrigare, in base all'umidità del terreno.

## Il problema

L'azienda irrigava a orari fissi e sprecava acqua. Serviva un avviso semplice e immediato: irriga o non irrigare.

## La soluzione

- Raccolta dei dati di umidità del terreno
- Archivio dei dati in formato CSV
- Dashboard in HTML, CSS e JavaScript
- Avviso automatico quando l'umidità scende sotto il 30%

I dati presenti nel progetto sono simulati a scopo didattico.

## Tecnologie

- HTML
- CSS
- JavaScript
- CSV

## Come avviarlo

1. Scarica o clona questo repository.
2. Apri il file `index.html` nel browser.
3. I dati di esempio sono nel file `dati.csv`.

Non serve installare programmi aggiuntivi.

## Struttura del progetto

```text
irrigasmart-calabria/
├── index.html
├── style.css
├── script.js
├── dati.csv
└── README.md
```

## Test fatti

- Soglia al 30%: l'avviso di irrigazione viene mostrato correttamente
- Dato mancante: viene mostrato come "dato non disponibile"
- Caricamento di 7 giorni di dati simulati senza errori

## Cosa ho imparato

- Strutturare un progetto in fasi: analisi, progettazione, sviluppo e test
- Gestire dati mancanti in modo chiaro per l'utente
- Presentare un risultato con grafici e avvisi semplici

## Sviluppi futuri

- Collegare un sensore reale di umidità del terreno
- Aggiungere le previsioni meteo
- Aggiungere notifiche automatiche

## Autore

Pasquale — Diplomato in informatica, Calabria.

Primo progetto portfolio IT / agritech, realizzato per imparare a costruire e documentare un progetto completo da zero.
