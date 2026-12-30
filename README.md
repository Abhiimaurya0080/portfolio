# Abhishek Maurya — SOC Analyst Portfolio

Static personal and professional portfolio built with HTML, CSS and vanilla JavaScript. All site content is real HTML in `index.html`; JavaScript is used only for enhancements.

## Files

- `index.html` — all page content, SEO / Open Graph tags, static JSON-LD
- `styles.css` — dark-by-default "SOC console" theme, light theme, responsive layout
- `app.js` — theme toggle, mobile nav, alert triage demo animation, scroll reveals
- `favicon.svg` — site icon
- `og-image.png` — 1200x630 social preview image
- `404.html` — custom GitHub Pages error page
- `README.md` — run and deploy steps
- `TODO.md` — remaining content tasks (not part of the live site)

## Run locally

No build step or dependencies required.

**Option 1 — open directly:** double-click `index.html`.

**Option 2 — local server (recommended):**

```bash
# Python
python -m http.server 8000

# or Node.js
npx serve .
```

Then open `http://localhost:8000`.

## Update your content

Edit the semantic sections in `index.html` directly. The hero alert triage panel is a clearly labelled demo with synthetic examples, not live telemetry.

Everything is readable with JavaScript disabled. With JavaScript enabled, the theme toggle, mobile menu, demo animation and scroll reveals are added.

## Deploy to GitHub Pages

1. Push this folder to the `portfolio` repository under `Abhiimaurya0080`.
2. In the repository, go to **Settings → Pages**.
3. Under **Build and deployment**, set Source to **Deploy from a branch**, choose `main` and `/ (root)`, then save.
4. Wait for the deployment to finish; the site is served at `https://abhiimaurya0080.github.io/portfolio/`.

Canonical, `og:url`, `og:image` and JSON-LD `url` already point to that address. GitHub Pages automatically serves `404.html` for missing paths.

Alternative (GitHub Actions): add a Pages workflow using `actions/configure-pages`, `actions/upload-pages-artifact` on `.` and `actions/deploy-pages`.
