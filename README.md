# Homagama Village Geo-Platform

A website and Geoportal for **Homagama, Western Province, Sri Lanka**, built for
**PL1106: Communication Technologies — Assignment 2** (University of Moratuwa).

## What's included

| Page | Purpose |
|---|---|
| `index.html` | Home — hero, village facts, "at a glance" cards, scene illustrations |
| `about.html` | History timeline, culture/religion, notable institutions |
| `geoportal.html` | **The Geoportal** — interactive Leaflet map, category filters, search, distance tool, data download |
| `community.html` | Visitor comment board + "suggest a landmark" form + social links |
| `data/landmarks.geojson` | The geospatial dataset behind the Geoportal (12 sample points) |

Built with plain HTML/CSS/JS + [Leaflet.js](https://leafletjs.com) (free, open-source
mapping library) and free OpenStreetMap / Esri World Imagery tiles — no paid services,
API keys, or build tools required.

## 1. Preview it locally

Because the Geoportal loads a local data file, some browsers block it when you just
double-click `index.html` (the `file://` protocol). Easiest fix — run a tiny local
server from this folder:

```bash
# Python 3 (built into most systems)
python3 -m http.server 8000
# then open http://localhost:8000
```

or in VS Code, install the **Live Server** extension and click "Go Live".

(Note: `geoportal.js` also keeps a copy of the data inline, so the map itself will
still work even opened directly — only the "Download all data" link needs a server
or real hosting to be tidy.)

## 2. Make it yours before submitting

- **Photos**: the home/about pages use original SVG illustrations as photo stand-ins.
  Add real photos to a new `assets/photos/` folder and swap the `<svg>...</svg>`
  blocks for `<img src="assets/photos/yourfile.jpg" alt="...">`.
- **Geoportal data**: open `data/landmarks.geojson`, correct/refine coordinates using
  your phone's GPS or Google Maps ("share location" gives exact lat/lng), and replace
  the placeholder "Your local temple (edit me)" entry. Then mirror any edits into the
  `LANDMARKS` array at the top of `js/geoportal.js` (kept in sync manually so the map
  works without a server).
- **Text**: personalise the History, Culture and "everyday life" sections in
  `about.html` with your own knowledge of the village.
- **Social links**: replace the `#` placeholders in the Community page and footer with
  your village's real Facebook/Instagram/WhatsApp links.
- **Comments board**: currently stored in each visitor's own browser
  (`localStorage`) so it works with zero backend. For a shared, public board, connect
  a free form/database service such as Firebase, Supabase, or Formspree.

## 3. Host it for free (for your submission URL)

**Easiest option — GitHub Pages:**
1. Create a free GitHub account and a new repository (e.g. `homagama-geoportal`).
2. Upload every file in this folder to the repository (drag-and-drop on
   github.com, or `git push`).
3. Go to **Settings → Pages**, set Source to the `main` branch, root folder, and save.
4. Your site will be live at `https://<your-username>.github.io/homagama-geoportal/`.

**Alternative — Netlify Drop:** go to https://app.netlify.com/drop and drag this
whole folder in — it gives you a live URL in seconds, no account required for a
first deploy.

Submit that live URL together with a ZIP of this project folder, per the assignment
instructions.

## Data & attribution

- Basemap tiles: © OpenStreetMap contributors / Esri, Maxar, Earthstar Geographics.
- Landmark coordinates are best-effort approximations from public references
  (Wikipedia, OpenStreetMap business listings) — refine them with a GPS survey for
  full accuracy, as noted in `data/landmarks.geojson`.
- Population/area/history facts: Wikipedia — *Homagama* and *Homagama Divisional
  Secretariat* articles.
- Fonts: Fraunces, IBM Plex Sans, IBM Plex Mono (Google Fonts, open license).
- Icons/illustrations: original, created for this project.
