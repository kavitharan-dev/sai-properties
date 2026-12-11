# SAI Properties FZ-LLC: website (React + Vite)

## Run locally
    npm install
    npm run dev        # http://localhost:5173

## Build for hosting
    npm run build      # output: dist/

Upload the contents of `dist/` to any static host. Links are relative, so the site also works from a sub-folder (for example GitHub Pages).

- Netlify / Vercel: build command `npm run build`, output folder `dist`.
- GitHub Pages: push `dist/` to the `gh-pages` branch.
- cPanel or any FTP host: upload everything inside `dist/` to `public_html`.

## Where things live
- `src/components/`: one file per section (Hero, WhyChoose, About, WhereWeWork, Services, Projects, Florence, Updates, Videos, Contact, Footer, ...).
- `src/styles/style.css`: all styling.
- `src/site/initSite.js`: motion and interactivity (elevator hero, smooth scroll, sliders, filters, form), started once from `App.jsx`.
- `public/assets/`: images, the hero video and the favicon.
