# Portfolio — Sathananthan A

Live at **https://zathazass.github.io/portfolio/**

The hiring-focused portfolio: milestones, experience, products, skills and contact.
The home page that links here lives in the [zathazass.github.io](https://github.com/zathazass/zathazass.github.io) repo and is served at https://zathazass.github.io/.

Plain HTML, CSS and a little JavaScript. There's no build step, framework or `npm install`. GitHub Pages serves the files as they are.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Structure

```
index.html                     Milestones · Experience · Work · Skills · Contact
assets/css/styles.css          Design tokens (light + dark) and components (also copied to zathazass.github.io)
assets/js/main.js              Theme toggle, mobile menu, scroll-spy, reveal, live tenure, copy-email
assets/img/profile.{webp,png}  Portrait cut-out (transparent), 840×907, matches the 1 : 1.08 frame
assets/img/og-profile.jpg      Square crop used for link previews (LinkedIn, WhatsApp, Slack)
assets/img/favicon.svg
assets/docs/Sathananthan_A_Resume.pdf
assets/docs/Sathananthan_A_Certificates.zip
```

## What to edit by hand

- **Résumé:** replace `assets/docs/Sathananthan_A_Resume.pdf` and keep the filename. The home page links to this file too.
- **New role:** in `index.html`, copy a `<li class="role">` block. Move `role--current` and the `Current` badge to it.
- **Tenure:** `data-duration-from="YYYY-MM"` and `data-years-since="YYYY-MM"` are recalculated in the browser.
- **Colors and fonts:** edit the tokens at the top of `styles.css`.
