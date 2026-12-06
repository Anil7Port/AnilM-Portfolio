# Anil Mulagulla — cybersecurity portfolio

A modern, minimal portfolio for a cybersecurity professional. Built as a
dependency-free static site on top of the [Build Crew](https://github.com/MartinGeltl21/build-crew)
repository: the same vanilla HTML/CSS/JS architecture, the same design tokens and
component patterns, and the Build Crew cursor intro on every page.

All content is based on Anil Mulagulla's CV: Microsoft cloud and identity,
endpoint security, vulnerability and patch management, detection and response,
and a selection of practical field notes.

## Run locally

```bash
python3 -m http.server 8000
```

Then open:

- <http://localhost:8000/home/>
- <http://localhost:8000/blog/>
- <http://localhost:8000/about/>
- <http://localhost:8000/> redirects to `/home/`

No install step, build step, framework, CDN request or tracking code.

## Structure

```text
index.html          redirect to /home/
home/index.html     hero, focus areas, selected work, field notes, credentials, contact
blog/index.html     featured note, searchable/filterable article index
about/index.html    background, experience, principles, toolkit, credentials, contact
blog/<slug>/        six full field notes
assets/
  build-crew.js        original engine copied from the Build Crew repository (MIT)
  build-crew-sections.js scroll-section extension of that engine
  styles.css        extended design system from Build Crew's demo page
  site.js           sticky header, mobile menu, blog search + filters
  fonts/            self-hosted Inter, Instrument Serif and IBM Plex Mono
LICENSE             Build Crew MIT licence
```

## Build Crew integration

`assets/build-crew-sections.js` is the original Build Crew engine (MIT, header
intact) extended with one documented option: `mode="sections"`. Instead of
building everything visible at load, it watches the page's
`[data-build-section]` groups — the header, each body section, and the footer —
and sends the cursors in to assemble **that group only** when it scrolls into
view. The cursor arrows, selection frames, size labels and wipe animations are
all the original engine's.

```html
<header class="site-header" data-build-section>…</header>
<section class="hero wrap" data-build-section>…</section>
<footer class="site-footer" data-build-section>…</footer>

<script
  src="../assets/build-crew-sections.js"
  data-agents="5"
  data-names="Scope,Recon,Access,Report,Remediate"
  data-colors="#2f6b55,#9a5a24,#3e5f8a,#7b4b3a,#5f6b4f"
  data-mode="sections"
  data-speed="0.75"
  data-safety="60000"
  data-targets="section, .stats, .stat, .card, .credential, .site-footer, .footer-col"
></script>
```

- `data-speed="0.75"` deliberately slows the build.
- There is **no** `data-once`, so it replays on every refresh.
- `data-safety="60000"` is only a last-resort fallback for a very slow scroll.
- Visitors who prefer reduced motion get the finished page immediately.
- To remove the effect, delete the Build Crew `<script>` tags; the pages remain
  completely unchanged and usable.

## Deployment

The site is deployed to GitHub Pages from the `gh-pages` branch. The workflow at
`.github/workflows/deploy.yml` splits the `portfolio/` directory into a
standalone site and pushes it to `gh-pages` on every push to `main`.

For a manual deployment, run **Actions → Deploy portfolio to GitHub Pages → Run
workflow**. The live URL is:

<https://anil7port.github.io/AnilM-Portfolio/>

The site is entirely static: no Node, no build step, no PHP, no external
requests. Clean URLs work because each route is a directory with an
`index.html` (`/home/`, `/blog/`, `/about/`, `/blog/<slug>/`).

## Blog

The article index renders all six notes in HTML. `assets/site.js` narrows the
rendered list by category and keyword, keeps the state in `?category=…&q=…`,
exposes the result count with `aria-live`, and provides an empty state with a
reset button. It works with JavaScript disabled as a plain article list.

## Updating content

Everything is authored directly in the HTML, grouped by section:

1. **Identity and contact details:** Anil Mulagulla, `anilreddy.de7@gmail.com`,
   the LinkedIn and GitHub URLs, and the "AM" monogram appear in every page's
   header/footer.
2. **Home:** hero copy, statistics, focus cards, three project cards, article
   previews, certifications and highlights.
3. **About:** biography, experience timeline, principles, skills, credentials
   and personal notes.
4. **Blog:** article cards in `blog/index.html` and the body of each
   `blog/<slug>/index.html`.

Titles, descriptions, dates and reading times are repeated in the listing and
the article pages; update both when changing an article.

## Credits

Build Crew © 2026 Martin Geltl, MIT licensed. Typefaces are self-hosted from
Google Fonts (Inter, Instrument Serif, IBM Plex Mono) under their open licences.
