// Dati simulati a scopo didattico (stessi valori di dati.csv)
// null = dato mancante, da gestire senza far bloccare la pagina
const dati = [
  { giorno: "Lun 7/12/2016", umidita: 65 },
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

// Stato di oggi: ultimo dato valido
const ultimo = [...dati].reverse().find(d => d.umidita !== null);
document.getElementById("avviso").textContent = decisione(ultimo.umidita);
document.getElementById("dettaglio").textContent =
  `Ultimo dato valido: ${ultimo.giorno}, umidità ${ultimo.umidita}%. Soglia: ${SOGLIA}%.`;

// Tabella e grafico
const tabella = document.getElementById("tabella");
const grafico = document.getElementById("grafico");

dati.forEach(d => {
  const riga = document.createElement("tr");
  riga.innerHTML = `<td>${d.giorno}</td><td>${d.umidita === null ? "—" : d.umidita + "%"}</td><td>${decisione(d.umidita)}</td>`;
  tabella.appendChild(riga);

  if (d.umidita !== null) {
    const etichetta = document.createElement("div");
    etichetta.textContent = `${d.giorno}: ${d.umidita}%`;
    const barra = document.createElement("div");
    barra.className = "barra";
    barra.style.width = d.umidita + "%";
    grafico.appendChild(etichetta);
    grafico.appendChild(barra);
  }
});
