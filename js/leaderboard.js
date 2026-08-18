(function () {
  const data = ACCA_DATA;
  const table = Stats.leagueTable(data);

  const PITCH = "#1F5C42";
  const CLARET = "#7A2331";
  const AMBER = "#E3A23C";
  const INK = "#1B1B16";

  // ---- League table ---------------------------------------------------------
  const tableEl = document.getElementById("league-table");
  const rows = table.map((p, i) => `
    <tr>
      <td class="pos-cell">${i + 1}</td>
      <td class="name-cell"><span class="mini-badge">${p.squadNumber}</span>${p.name}</td>
      <td>${p.selectionsMade}</td>
      <td>${p.wins}</td>
      <td>${p.losses}</td>
      <td>${p.winPct.toFixed(0)}%</td>
      <td>${p.avgOdds.toFixed(2)}</td>
      <td>${p.avgWinningOdds ? p.avgWinningOdds.toFixed(2) : "—"}</td>
      <td>${p.avgLosingOdds ? p.avgLosingOdds.toFixed(2) : "—"}</td>
      <td>${p.highestOdds ? p.highestOdds.toFixed(2) : "—"}</td>
    </tr>
  `).join("");

  tableEl.innerHTML = `
    <thead>
      <tr>
        <th>Pos</th><th>Player</th><th>P</th><th>W</th><th>L</th>
        <th>Win %</th><th>Avg odds</th><th>Avg win odds</th><th>Avg loss odds</th><th>Highest odds</th>
      </tr>
    </thead>
    <tbody>${rows}</tbody>
  `;

  // ---- Streak pills ---------------------------------------------------------
  const streaksEl = document.getElementById("streaks");
  streaksEl.innerHTML = table.map(p => {
    const dir = p.streak === 0 ? "No form yet" : `${p.streak} ${p.streakResult === "W" ? "win" : "loss"}${p.streak > 1 ? "es" : ""} in a row`;
    return `<span class="wk-pill ${p.streakResult === "L" ? "wk-pill--l" : "wk-pill--w"}" title="${p.name}: ${dir}">${p.squadNumber}</span>`;
  }).join(" ") + `<p class="section__note" style="margin-top:0.8rem;">Hover a badge to see each player's current run.</p>`;

  // ---- Chart: win % by player -------------------------------------------
  new Chart(document.getElementById("chart-winpct"), {
    type: "bar",
    data: {
      labels: table.map(p => p.name),
      datasets: [{
        label: "Win %",
        data: table.map(p => p.winPct),
        backgroundColor: PITCH,
        borderRadius: 4,
        maxBarThickness: 46
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        y: { beginAtZero: true, max: 100, ticks: { callback: v => v + "%" }, grid: { color: "#e7e0c9" } },
        x: { grid: { display: false } }
      }
    }
  });

  // ---- Chart: avg winning vs losing odds ---------------------------------
  new Chart(document.getElementById("chart-odds"), {
    type: "bar",
    data: {
      labels: table.map(p => p.name),
      datasets: [
        {
          label: "Avg winning odds",
          data: table.map(p => Number(p.avgWinningOdds.toFixed(2))),
          backgroundColor: PITCH,
          borderRadius: 4,
          maxBarThickness: 26
        },
        {
          label: "Avg losing odds",
          data: table.map(p => Number(p.avgLosingOdds.toFixed(2))),
          backgroundColor: CLARET,
          borderRadius: 4,
          maxBarThickness: 26
        }
      ]
    },
    options: {
      responsive: true,
      plugins: { legend: { position: "bottom", labels: { color: INK, font: { family: "Space Mono", size: 11 } } } },
      scales: {
        y: { beginAtZero: true, grid: { color: "#e7e0c9" } },
        x: { grid: { display: false } }
      }
    }
  });
})();
