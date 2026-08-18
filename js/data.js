/* =========================================================================
   THE FOUR-FOLD — data.js
   -------------------------------------------------------------------------
   This is the ONLY file you need to touch week to week.
   Add a new week's results below and every table, chart, streak and
   scoreboard on the site recalculates itself automatically.

   HOW TO LOG A WEEK
   ------------------
   Find the entry for that week number in ACCA_DATA.weeks and fill it in:

   {
     week: 2,
     combinedOdds: 4.10,      // the acca's total odds
     result: "W",             // "W" if the acca won, "L" if it lost
     winnings: 82.00,         // total returned (0 if it lost)
     legs: {
       Andy: { odds: 1.50, result: "W" },
       Liam: { odds: 1.35, result: "W" },
       Ash:  { odds: 1.20, result: "L" },
       Dean: { odds: 1.68, result: "W" }
     }
   }

   Leave combinedOdds, result, winnings and legs as null until that
   week has actually been played — the site will show it as upcoming.
   ========================================================================= */

const ACCA_DATA = {
  groupName: "The Four-Fold",
  players: ["Andy", "Liam", "Ash", "Dean"],

  // Shirt numbers — purely for flavour, doesn't affect any stats
  squadNumbers: { Andy: 1, Liam: 7, Ash: 9, Dean: 10 },

  // Everyone stakes the same amount on their leg of the acca each week
  stakePerPlayer: 5,

  weeks: [
    {
      week: 1,
      combinedOdds: 3.05,
      result: "W",
      winnings: 61.08,
      legs: {
        Andy: { odds: 1.42, result: "W" },
        Liam: { odds: 1.40, result: "W" },
        Ash: { odds: 1.18, result: "W" },
        Dean: { odds: 1.30, result: "W" }
      }
    }

    // Weeks 2–57 are generated automatically as "upcoming" below —
    // just paste a filled-in block like the one above over the top
    // of the matching week number once it's been played.
  ],

  // Acca Insurance — a separate, backup coupon. Nothing logged yet.
  accaInsurance: {
    weeks: []
  }
};

// Pad out the remaining season to 57 weeks as empty/upcoming fixtures,
// unless a real result has already been entered above.
(function fillRemainingWeeks(data, totalWeeks) {
  const played = new Set(data.weeks.map(w => w.week));
  for (let w = 1; w <= totalWeeks; w++) {
    if (!played.has(w)) {
      data.weeks.push({
        week: w,
        combinedOdds: null,
        result: null,
        winnings: null,
        legs: null
      });
    }
  }
  data.weeks.sort((a, b) => a.week - b.week);
})(ACCA_DATA, 57);
