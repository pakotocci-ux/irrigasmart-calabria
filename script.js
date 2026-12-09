// Loop automatico: gli ultimi 7 giorni si generano da soli
// seguendo il calendario, senza toccare più dati.csv.
// L'umidità è un numero a caso (simulato) per ogni giorno:
// stesso giorno = stesso numero, anche se ricarichi la pagina.
const SOGLIA = 30;
const GIORNI_IT = ["Dom", "Lun", "Mar", "Mer", "Gio", "Ven", "Sab"];

// Numero a caso stabile per una data: cambia ogni giorno, ma non a ogni ricarica
function numeroACasoPerData(data) {
  let seme = data.getFullYear() * 10000 + (data.getMonth() + 1) * 100 + data.getDate();
  seme = Math.sin(seme) * 10000;
  const casuale = seme - Math.floor(seme);
  return 20 + Math.floor(casuale * 65); // da 20% a 84%
}

function formatoData(data) {
  const giorno = String(data.getDate()).padStart(2, "0");
  const mese = String(data.getMonth() + 1).padStart(2, "0");
  return `${giorno}/${mese}/${data.getFullYear()}`;
}

// Genera gli ultimi 7 giorni, fino a oggi
const dati = [];
const oggi = new Date();
for (let i = 6; i >= 0; i--) {
  const data = new Date(oggi);
  data.setDate(oggi.getDate() - i);
  const nomeGiorno = GIORNI_IT[data.getDay()];
  // Il sabato è sempre dato mancante, come prima: non si misura
  const umidita = data.getDay() === 6 ? null : numeroACasoPerData(data);
  dati.push({ giorno: `${nomeGiorno} ${formatoData(data)}`, umidita });
}

function decisione(umidita) {
  if (umidita === null) return "Dato non disponibile";
  return umidita < SOGLIA ? "IRRIGA" : "NON IRRIGARE";
}

function classeDecisione(umidita) {
  if (umidita === null) return "mancante";
  return umidita < SOGLIA ? "irriga" : "non-irriga";
}

function mostraAnalisi(dati) {
  const valori = dati.map(d => d.umidita).filter(v => v !== null);
  if (!valori.length) return;
  const media = Math.round(valori.reduce((a, b) => a + b, 0) / valori.length);
  const minimo = Math.min(...valori);
  const massimo = Math.max(...valori);
  const daIrrigare = valori.filter(v => v < SOGLIA).length;
  const differenza = valori[valori.length - 1] - valori[0];
  const tendenza = differenza < 0 ? `in calo di ${Math.abs(differenza)} punti: il terreno si sta asciugando` : differenza > 0 ? `in aumento di ${differenza} punti: il terreno si sta bagnando` : "stabile";
  document.getElementById("media").textContent = `Media: ${media}%`;
  document.getElementById("minmax").textContent = `Minimo: ${minimo}% • Massimo: ${massimo}%`;
  document.getElementById("conteggio").textContent = `Giorni da irrigare: ${daIrrigare} su ${valori.length} (sotto il ${SOGLIA}%)`;
  document.getElementById("tendenza").textContent = `Tendenza: ${tendenza}`;
}

function mostraDati(dati) {
  mostraAnalisi(dati);
  const ultimo = [...dati].reverse().find(d => d.umidita !== null);
  const avviso = document.getElementById("avviso");
  avviso.textContent = decisione(ultimo.umidita);
  avviso.className = classeDecisione(ultimo.umidita);
  document.getElementById("dettaglio").textContent =
    `Ultimo dato valido: ${ultimo.giorno}, umidità ${ultimo.umidita}%. Soglia: ${SOGLIA}%.`;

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

mostraDati(dati);
