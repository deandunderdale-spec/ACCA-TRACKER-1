(function () {
  const data = ACCA_DATA;
  const timeline = Stats.bankTimeline(data);

  // ---- Bank trend chart -----------------------------------------------------
  new Chart(document.getElementById("chart-bank"), {
    type: "line",
    data: {
      labels: timeline.map(p => `Wk ${p.week}`),
      datasets: [{
        label: "Cumulative bank",
        data: timeline.map(p => p.total),
        borderColor: "#1F5C42",
        backgroundColor: "rgba(63,160,107,0.15)",
        fill: true,
        tension: 0.25,
        pointRadius: 3,
        pointBackgroundColor: "#1F5C42"
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        y: { beginAtZero: true, ticks: { callback: v => "£" + v }, grid: { color: "#e7e0c9" } },
        x: { grid: { display: false } }
      }
    }
  });

  // ---- Full history table -----------------------------------------------
  const historyEl = document.getElementById("history-table");
  const rows = data.weeks.map(w => {
    if (w.result === null) {
      return `
        <tr class="is-upcoming">
          <td>${w.week}</td><td>—</td><td>—</td><td>—</td><td>—</td>
        </tr>`;
    }
    const pillClass = w.result === "W" ? "result-pill--w" : "result-pill--l";
    return `
      <tr>
        <td>${w.week}</td>
        <td>${w.combinedOdds.toFixed(2)}</td>
        <td><span class="result-pill ${pillClass}">${w.result}</span></td>
        <td>${Stats.money(w.winnings)}</td>
        <td>${Stats.money(w.winnings / data.players.length)}</td>
      </tr>`;
  }).join("");

  historyEl.innerHTML = `
    <thead>
      <tr><th>Week</th><th>Combined odds</th><th>Result</th><th>Winnings</th><th>Split per person</th></tr>
    </thead>
    <tbody>${rows}</tbody>
  `;

  // ---- Acca Insurance ------------------------------------------------------
  const insuranceEl = document.getElementById("insurance-section");
  const insuranceWeeks = data.accaInsurance.weeks;

  if (!insuranceWeeks.length) {
    insuranceEl.innerHTML = `
      <div class="empty-state">
        <p class="empty-state__title">The insurance coupon is empty</p>
        <p class="empty-state__body">No backup selections have been logged yet. When one's placed, add it to <code>ACCA_DATA.accaInsurance.weeks</code> in <code>js/data.js</code> and it'll show up here with its own table and stats.</p>
      </div>
    `;
  } else {
    // Left ready for when insurance data starts getting logged.
    const rows2 = insuranceWeeks.map(w => `
      <tr>
        <td>${w.week}</td>
        <td>${w.combinedOdds.toFixed(2)}</td>
        <td>${w.result}</td>
        <td>${Stats.money(w.winnings || 0)}</td>
      </tr>
    `).join("");
    insuranceEl.innerHTML = `
      <div class="table-card">
        <div class="table-scroll">
          <table>
            <thead><tr><th>Week</th><th>Combined odds</th><th>Result</th><th>Winnings</th></tr></thead>
            <tbody>${rows2}</tbody>
          </table>
        </div>
      </div>
    `;
  }
})();
