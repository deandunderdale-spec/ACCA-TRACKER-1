(function () {
  const data = ACCA_DATA;
  const latest = Stats.latestPlayedWeek(data);
  const upcoming = Stats.upcomingWeek(data);
  const team = Stats.teamSummary(data);
  const table = Stats.leagueTable(data);

  // ---- Coupon -------------------------------------------------------------
  const couponEl = document.getElementById("coupon");
  const eyebrow = document.getElementById("coupon-eyebrow");
  const titleEl = document.getElementById("coupon-title");

  if (latest) {
    eyebrow.textContent = `Week ${latest.week}`;
    titleEl.textContent = latest.result === "W" ? "Last week's four-fold came in" : "Last week's four-fold";

    const legRows = data.players.map(name => {
      const leg = latest.legs[name];
      const pillClass = leg.result === "W" ? "result-pill--w" : "result-pill--l";
      return `
        <li class="coupon__leg">
          <span class="leg-badge">${data.squadNumbers[name]}</span>
          <span class="coupon__leg-name">${name}</span>
          <span class="coupon__leg-odds">${leg.odds.toFixed(2)}</span>
          <span class="result-pill ${pillClass}">${leg.result}</span>
        </li>`;
    }).join("");

    const stampClass = latest.result === "W" ? "stamp--w" : "stamp--l";
    const stampText = latest.result === "W" ? "WON" : "LOST";

    couponEl.innerHTML = `
      <div class="coupon__row">
        <span class="coupon__heading">Four-fold acca</span>
        <span class="coupon__week">Week ${latest.week}</span>
      </div>
      <ul class="coupon__legs">${legRows}</ul>
      <div class="coupon__footer">
        <div class="coupon__combined">
          Combined odds
          <strong>${latest.combinedOdds.toFixed(2)}</strong>
          ${latest.result === "W" ? `Returned ${Stats.money(latest.winnings)}` : "No return this week"}
        </div>
        <div class="stamp ${stampClass}">${stampText}</div>
      </div>
    `;
  } else {
    couponEl.innerHTML = `<p class="empty-state__body">No coupon logged yet — add week 1 to <code>js/data.js</code> to get started.</p>`;
  }

  // ---- Scoreboard -----------------------------------------------------------
  const scoreboardEl = document.getElementById("scoreboard");
  const record = `${team.wins}-${team.losses}`;
  const profitSign = team.profit >= 0 ? "+" : "−";

  const cells = [
    { value: Stats.money(team.totalBanked), label: "Total banked" },
    { value: String(team.weeksPlayed), label: "Weeks played" },
    { value: record, label: "Record (W-L)" },
    { value: Stats.money(team.splitPerPerson), label: "Split per person" },
    { value: team.avgCombinedOdds.toFixed(2), label: "Avg. combined odds" },
    { value: `${profitSign}${Stats.money(Math.abs(team.profit))}`, label: "Season profit" }
  ];
  scoreboardEl.innerHTML = cells.map(c => `
    <div class="scoreboard__cell">
      <div class="scoreboard__value">${c.value}</div>
      <div class="scoreboard__label">${c.label}</div>
    </div>
  `).join("");

  // ---- Mini league snapshot ---------------------------------------------
  const miniEl = document.getElementById("mini-league");
  const rows = table.map((p, i) => `
    <tr>
      <td class="pos-cell">${i + 1}</td>
      <td class="name-cell"><span class="mini-badge">${p.squadNumber}</span>${p.name}</td>
      <td>${p.winPct.toFixed(0)}%</td>
      <td>${p.avgOdds.toFixed(2)}</td>
    </tr>
  `).join("");
  miniEl.innerHTML = `
    <thead><tr><th>Pos</th><th>Player</th><th>Win %</th><th>Avg odds</th></tr></thead>
    <tbody>${rows}</tbody>
  `;

  // ---- Upcoming fixture ---------------------------------------------------
  const upcomingCard = document.getElementById("upcoming-card");
  if (upcoming) {
    upcomingCard.innerHTML = `
      <p class="empty-state__title">Week ${upcoming.week} not logged yet</p>
      <p class="empty-state__body">Once this week's four selections are in, add them to <code>js/data.js</code> under week ${upcoming.week} and the coupon above will update.</p>
    `;
  } else {
    upcomingCard.innerHTML = `
      <p class="empty-state__title">Season complete</p>
      <p class="empty-state__body">All 57 weeks have been played. Extend <code>data.weeks</code> in <code>js/data.js</code> to keep going.</p>
    `;
  }
})();
