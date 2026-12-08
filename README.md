# Portfolio — Sathananthan A

Personal portfolio for hiring managers and recruiters, live at **https://zathazass.github.io/portfolio/**.

Plain HTML, CSS and a little JavaScript. There's no build step, framework or `npm install`. GitHub Pages serves the files as they are.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Structure

```
index.html                     All page content (sections in reading order)
assets/css/styles.css          Design tokens (light + dark) → base → sections → responsive → print
assets/js/main.js              Theme toggle, mobile menu, scroll-spy, reveal, live tenure, copy-email
assets/img/profile.{webp,jpg}  Portrait, 840×907 (matches the 1 : 1.08 frame)
assets/img/og-profile.jpg      Square crop used for link previews (LinkedIn, WhatsApp, Slack)
assets/img/favicon.svg
assets/docs/Sathananthan_A_Resume.pdf
assets/docs/Sathananthan_A_Certificates.zip
```

## Updating content

- **Résumé:** replace `assets/docs/Sathananthan_A_Resume.pdf` and keep the same filename, so every download button keeps working.
- **New role:** copy a `<li class="role">` block in the Experience section. Move the `role--current` class and the `Current` badge to the new role.
- **Tenure:** elements with `data-duration-from="YYYY-MM"` (e.g. "1 yr 4 mos") and `data-years-since="YYYY-MM"` (e.g. the "4+" years) are recalculated in the browser, so they stay current without edits. The text inside them is the fallback when JavaScript is off.
- **Colors and fonts:** edit the tokens at the top of `styles.css`. The `[data-theme="dark"]` block holds the dark-mode values.
