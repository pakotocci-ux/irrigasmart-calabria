// Dati di riserva, usati solo se dati.csv non si riesce a leggere
// (ad esempio se apri index.html direttamente dal computer)
const datiDiRiserva = [
  { giorno: "Lun 7/12/2026", umidita: 65 },
  { giorno: "Mar 8/12/2026", umidita: 38 },
  { giorno: "Mer 9/12/2026", umidita: 29 },
  { giorno: "Gio 10/12/2026", umidita: 80 },
  { giorno: "Ven 11/12/2026", umidita: 75 },
  { giorno: "Sab 12/12/2026", umidita: null },
  { giorno: "Dom 13/12/2026", umidita: 21 },
];

const SOGLIA = 30;

function decisione(umidita) {
  if (umidita === null) return "Dato non disponibile";
  return umidita < SOGLIA ? "IRRIGA" : "NON IRRIGARE";
}

function classeDecisione(umidita) {
  if (umidita === null) return "mancante";
  return umidita < SOGLIA ? "irriga" : "non-irriga";
}

function mostraDati(dati) {
  // Stato di oggi: ultimo dato valido
  const ultimo = [...dati].reverse().find(d => d.umidita !== null);
  const avviso = document.getElementById("avviso");
  avviso.textContent = decisione(ultimo.umidita);
  avviso.className = classeDecisione(ultimo.umidita);
  document.getElementById("dettaglio").textContent =
    `Ultimo dato valido: ${ultimo.giorno}, umidità ${ultimo.umidita}%. Soglia: ${SOGLIA}%.`;

  // Tabella e grafico
  const tabella = document.getElementById("tabella");
  const grafico = document.getElementById("grafico");
  tabella.innerHTML = "";
  grafico.innerHTML = "";

  dati.forEach(d => {
    const riga = document.createElement("tr");
    riga.innerHTML = `<td>${d.giorno}</td><td>${d.umidita === null ? "—" : d.umidita + "%"}</td><td class="${classeDecisione(d.umidita)}">${decisione(d.umidita)}</td>`;
    tabella.appendChild(riga);

    if (d.umidita !== null) {
      const etichetta = document.createElement("div");
      etichetta.className = "etichetta";
      etichetta.innerHTML = `<span>${d.giorno}</span><span>${d.umidita}%</span>`;
      const barra = document.createElement("div");
      barra.className = "barra " + (d.umidita < SOGLIA ? "bassa" : "alta");
      barra.style.width = d.umidita + "%";
      grafico.appendChild(etichetta);
      grafico.appendChild(barra);
    }
  });
}

// Legge i dati da dati.csv: basta aggiornare quel file
fetch("dati.csv")
  .then(risposta => risposta.text())
  .then(testo => {
    const righe = testo.trim().split("\n").slice(1); // salta l'intestazione
    const dati = righe.map(riga => {
      const [giorno, umidita] = riga.split(",");
      return { giorno: giorno.trim(), umidita: umidita && umidita.trim() !== "" ? Number(umidita) : null };
    });
    mostraDati(dati);
  })
  .catch(() => mostraDati(datiDiRiserva));
