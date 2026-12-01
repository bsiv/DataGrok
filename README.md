# DataGrok Solutions — Website

Static marketing site for DataGrok Solutions (datagrok.co.nz): Microsoft Fabric and AI consulting, Wellington, New Zealand.

## Structure

- `index.html` — page content: hero, vision, value cards, about, solutions (tabbed accordion), Data & AI maturity model, engagement approach, CTA, footer
- `style.css` — dark theme, responsive layout, animations
- `script.js` — mobile nav, scroll reveal, count-up stats, solution tabs, maturity model

No build step and no dependencies apart from Google Fonts.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Deploy

Works as-is on GitHub Pages, Netlify, Vercel or any static host.
