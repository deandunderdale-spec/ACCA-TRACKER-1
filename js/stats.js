/* =========================================================================
   THE FOUR-FOLD — stats.js
   Turns the raw weeks logged in data.js into every number the site shows.
   Nothing in here needs editing — it just reads ACCA_DATA.
   ========================================================================= */

const Stats = (function () {
  const money = (n) => `£${n.toFixed(2)}`;

  function playedWeeks(data) {
    return data.weeks.filter(w => w.result !== null);
  }

  function upcomingWeek(data) {
    return data.weeks.find(w => w.result === null) || null;
  }

  function latestPlayedWeek(data) {
    const played = playedWeeks(data);
    return played.length ? played[played.length - 1] : null;
  }

  // ---- Team-level -------------------------------------------------------

  function teamSummary(data) {
    const played = playedWeeks(data);
    const wins = played.filter(w => w.result === "W");
    const losses = played.filter(w => w.result === "L");
    const totalBanked = wins.reduce((sum, w) => sum + (w.winnings || 0), 0);
    const totalStaked = played.length * data.stakePerPlayer * data.players.length;
    const avgCombinedOdds = played.length
      ? played.reduce((s, w) => s + w.combinedOdds, 0) / played.length
      : 0;

    return {
      weeksPlayed: played.length,
      wins: wins.length,
      losses: losses.length,
      totalBanked,
      totalStaked,
      profit: totalBanked - totalStaked,
      splitPerPerson: totalBanked / data.players.length,
      avgCombinedOdds
    };
  }

  function bankTimeline(data) {
    // Cumulative bank total after each played week, for the trend chart.
    let running = 0;
    const points = [];
    playedWeeks(data).forEach(w => {
      running += w.result === "W" ? (w.winnings || 0) : 0;
      points.push({ week: w.week, total: running });
    });
    return points;
  }

  // ---- Player-level -------------------------------------------------------

  function playerSummary(data, name) {
    const legs = playedWeeks(data)
      .map(w => ({ week: w.week, ...w.legs[name] }))
      .filter(Boolean);

    const wins = legs.filter(l => l.result === "W");
    const losses = legs.filter(l => l.result === "L");
    const oddsList = legs.map(l => l.odds);
    const winOddsList = wins.map(l => l.odds);
    const lossOddsList = losses.map(l => l.odds);
    const avg = (arr) => (arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0);

    // Current streak: consecutive identical results counting back from
    // the most recently played week.
    let streak = 0;
    let streakResult = null;
    for (let i = legs.length - 1; i >= 0; i--) {
      if (streakResult === null) {
        streakResult = legs[i].result;
        streak = 1;
      } else if (legs[i].result === streakResult) {
        streak++;
      } else {
        break;
      }
    }

    return {
      name,
      squadNumber: data.squadNumbers[name],
      selectionsMade: legs.length,
      wins: wins.length,
      losses: losses.length,
      winPct: legs.length ? (wins.length / legs.length) * 100 : 0,
      avgOdds: avg(oddsList),
      avgWinningOdds: avg(winOddsList),
      avgLosingOdds: avg(lossOddsList),
      highestOdds: oddsList.length ? Math.max(...oddsList) : 0,
      returnsFromWinningLegs: wins.reduce((s, l) => s + data.stakePerPlayer * l.odds, 0),
      streak,
      streakResult
    };
  }

  function allPlayerSummaries(data) {
    return data.players.map(p => playerSummary(data, p));
  }

  function leagueTable(data) {
    // Ranked by win %, then by average odds as the tiebreaker.
    return allPlayerSummaries(data).sort((a, b) => {
      if (b.winPct !== a.winPct) return b.winPct - a.winPct;
      return b.avgOdds - a.avgOdds;
    });
  }

  return {
    money,
    playedWeeks,
    upcomingWeek,
    latestPlayedWeek,
    teamSummary,
    bankTimeline,
    playerSummary,
    allPlayerSummaries,
    leagueTable
  };
})();
