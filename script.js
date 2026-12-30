const consegne = [
  { titolo: "Individuazione dei bisogni", descrizione: "Dominio, interviste a utenti target, estremi ed esperti, sondaggio.", file: "C1/presentazione-npcs-c1.pdf" },
  { titolo: "Raffinamento e focus", descrizione: "Nuove interviste, brainstorming, personas e scenari.", file: "C2/presentazione-npcs-c2.pdf" },
  { titolo: "Task, storyboard e primi prototipi", descrizione: "Value proposition, analisi dei task, storyboard.", file: "C3/presentazione-npcs-c3.pdf" },
  { titolo: "Raffinamento del prototipo", descrizione: 'Prototipo rifinito, flusso e scelte di interazione, <a href="C4/materiale-valutazione-euristica.pdf" target="_blank" rel="noopener">readme</a>.', file: "documentazione.html", etichetta: "Apri la documentazione" },
  { titolo: "Valutazione euristica", descrizione: "Analisi di Ciby, l'app del gruppo Maggical, per individuarne i problemi di usabilità in base alle euristiche di Nielsen.", senzaFile: true },
  { titolo: "Test di usabilità", descrizione: "Test del prototipo con sei utenti, risultati dei task e del questionario SUS, raccomandazioni per migliorare Clear.", file: "C6/presentazione-npcs-c6.pdf" },
  { titolo: "Presentazione finale", descrizione: "Il percorso completo di Clear, dalle prime interviste al prototipo high fidelity provato con gli utenti.", file: "CF/presentazione-npcs-cf.pdf", num: "Consegna finale", finale: true },
];

const list = document.getElementById("consegne-list");

if (list) consegne.forEach((c, i) => {
  const li = document.createElement("li");
  li.className = (c.file || c.senzaFile ? "consegna c-green" : "consegna pending") + (c.finale ? " finale" : "");

  const azione = c.file
    ? `<a class="btn" href="${c.file}" target="_blank" rel="noopener">${c.etichetta || "Apri la presentazione"}</a>`
    : `<span class="stato">In arrivo</span>`;

  li.innerHTML = `
    <div class="head">
      <span class="num">${c.num || String(i + 1).padStart(2, "0")}</span>
    </div>
    <div class="body">
      <h4>${c.titolo}</h4>
      <p>${c.descrizione}</p>
      ${c.senzaFile ? "" : azione}
    </div>
  `;
  list.appendChild(li);
});

document.getElementById("year").textContent = new Date().getFullYear();
