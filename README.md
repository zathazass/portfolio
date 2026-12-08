# Portfolio — Sathananthan A

Live at **https://zathazass.github.io/portfolio/**

| Page | What it's for |
|---|---|
| `index.html` (home) | What I'm building, what I'm learning, and my journey so far. Pulled live from GitHub. Has the big **See Portfolio** button. |
| `portfolio.html` | The hiring-focused portfolio: milestones, experience, products, skills and contact. |

Plain HTML, CSS and a little JavaScript. There's no build step, framework or `npm install`. GitHub Pages serves the files as they are.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Structure

```
index.html                     Home: Now · GitHub · Learning · Journey · See Portfolio
portfolio.html                 Portfolio: Milestones · Experience · Work · Skills · Contact
assets/css/styles.css          Shared design tokens (light + dark) and components
assets/css/home.css            Home-only styles (See Portfolio button, repo cards, learning log, journey)
assets/js/main.js              Shared: theme toggle, mobile menu, scroll-spy, reveal, live tenure, copy-email
assets/js/home.js              Home: live GitHub repos + learning log, with a 30-minute cache
assets/img/profile.{webp,jpg}  Portrait, 840×907 (matches the 1 : 1.08 frame)
assets/img/og-profile.jpg      Square crop used for link previews (LinkedIn, WhatsApp, Slack)
assets/img/favicon.svg
assets/docs/Sathananthan_A_Resume.pdf
assets/docs/Sathananthan_A_Certificates.zip
```

## What updates itself (home page)

These need no edits to this repo. Push to GitHub and the home page picks them up within 30 minutes:

- **Fresh from GitHub:** the 6 most recently pushed public repos. To hide a repo, add it to `CONFIG.exclude` in `assets/js/home.js`. A repo's description on GitHub becomes its description on the card.
- **Building:** the most recently pushed repo that isn't excluded.
- **Learning log:** reads `LEARNED.md` from `event-booking`. It shows the latest `## Day N (dd-mm-yyyy)` section, the newest lesson in the hero card, and the total lesson count. To follow a different repo or file, change `CONFIG.learningLog`.

If GitHub can't be reached, the snapshot written into `index.html` stays on screen.

## What to edit by hand

- **Now cards, learning focus areas and journey:** plain HTML in `index.html`. Add a journey step by copying a `<li class="journey__item">`. Use `journey__item--career` for job milestones.
- **Résumé:** replace `assets/docs/Sathananthan_A_Resume.pdf` and keep the filename.
- **New role:** in `portfolio.html`, copy a `<li class="role">` block. Move `role--current` and the `Current` badge to it.
- **Tenure:** `data-duration-from="YYYY-MM"` and `data-years-since="YYYY-MM"` are recalculated in the browser.
- **Colors and fonts:** edit the tokens at the top of `styles.css`.
