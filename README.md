# The Four-Fold

A 3-page site tracking a weekly 4-leg football accumulator between Andy, Liam, Ash and Dean — Matchday Hub, League Table, and Results & Fixtures. Built as plain HTML/CSS/JS, no build step, no backend.

## Running it locally

Just open `index.html` in a browser. (Some browsers block local scripts loading other local files via `file://` — if the charts or tables don't appear, run a quick local server instead, e.g. from this folder: `python3 -m http.server`, then visit `http://localhost:8000`.)

## Publishing on GitHub Pages

1. Push this folder to a GitHub repo.
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to "Deploy from a branch", pick your branch (usually `main`) and folder `/ (root)`.
4. Save — GitHub will give you a URL like `https://yourname.github.io/repo-name/` within a minute or two.

## Updating it each week

Everything on the site is calculated from one file: **`js/data.js`**. Open it, find the week you want to fill in, and replace the empty block with the real result:

```js
{
  week: 2,
  combinedOdds: 4.10,
  result: "W",
  winnings: 82.00,
  legs: {
    Andy: { odds: 1.50, result: "W" },
    Liam: { odds: 1.35, result: "W" },
    Ash:  { odds: 1.20, result: "L" },
    Dean: { odds: 1.68, result: "W" }
  }
}
```

Save the file, refresh the site — the coupon, scoreboard, league table, streaks and both charts all update automatically. No other file needs to change.

To log an Acca Insurance bet, add an entry to `ACCA_DATA.accaInsurance.weeks` in the same file.

## File structure

```
index.html          Matchday Hub (homepage)
leaderboard.html     League Table
history.html          Results & Fixtures
css/style.css         All styling
js/data.js            <- edit this weekly
js/stats.js           Turns data.js into every stat shown on the site
js/home.js            Renders the homepage
js/leaderboard.js     Renders the League Table page + charts
js/history.js         Renders the Results & Fixtures page + charts
```

Charts are drawn with [Chart.js](https://www.chartjs.org/), loaded from a CDN — no install needed.
