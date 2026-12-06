# Maya Chen — cybersecurity portfolio

A modern, minimal portfolio for an offensive security professional. Built as a
dependency-free static site on top of the [Build Crew](https://github.com/MartinGeltl21/build-crew)
repository: the same vanilla HTML/CSS/JS architecture, the same design tokens and
component patterns, and the Build Crew cursor intro on every page.

All personal details are realistic sample content for the fictional persona
**Maya Chen, Senior Offensive Security Engineer (Berlin)**, and are meant to be
swapped for real information.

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
home/index.html     hero, focus areas, selected work, writing, credentials, contact
blog/index.html     featured note, searchable/filterable article index
about/index.html    background, experience, principles, toolkit, credentials, contact
blog/<slug>/        six full sample articles
assets/
  build-crew.js        original engine copied from the Build Crew repository (MIT)
  build-crew-sections.js scroll-section extension of that engine
  styles.css        extended design system from Build Crew's demo page
  site.js           sticky header, mobile menu, blog search + filters
  fonts/            self-hosted Inter, Instrument Serif and IBM Plex Mono
build-crew/         original Build Crew skill and engine (foundation/reference)
examples/, media/, scripts/  original repository demo and tooling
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

## Deploying to a VPS

`cybersecurity-portfolio.zip` contains a single `portfolio/` folder with only
the files the web server needs:

```bash
unzip cybersecurity-portfolio.zip -d /var/www/
sudo chown -R www-data:www-data /var/www/portfolio
# point your Nginx/Apache document root at /var/www/portfolio
```

The site is entirely static: no Node, no build step, no PHP, no external
requests. Clean URLs work because each route is a directory with an
`index.html` (`/home/`, `/blog/`, `/about/`, `/blog/<slug>/`). A sample Nginx
location block is included in the zip as `DEPLOY.txt`.

## Blog

The article index renders all six notes in HTML. `assets/site.js` narrows the
rendered list by category and keyword, keeps the state in `?category=…&q=…`,
exposes the result count with `aria-live`, and provides an empty state with a
reset button. It works with JavaScript disabled as a plain article list.

## Replacing the sample content

Everything is authored directly in the HTML, grouped by section:

1. Identity and contact details: `hello@mayachen.security`, the LinkedIn and
   GitHub URLs, and the "MC" monogram appear in every page's header/footer.
2. Home: hero copy, statistics, focus cards, three project cards, article
   previews, certifications and recognition.
3. About: biography, timeline, principles, skills, credentials and personal notes.
4. Blog: article cards in `blog/index.html` and the body of each
   `blog/<slug>/index.html`.

Titles, descriptions, dates and reading times are repeated in the listing and
the article pages; update both when changing an article.

## Verification performed

- All nine routes return HTTP 200; `/` redirects to `/home/`.
- Checked at 1440 px and 390 px: no horizontal overflow, no console or page
  errors, an `h1` on every page.
- Build Crew sections mode: 8 groups and 32 targets on `/home/`; only the
  header is built on load, each later group builds as it scrolls into view,
  all targets finish, the overlay is removed, and the same run repeats on a
  second refresh with no `build-crew:played` session key.
- Reduced-motion context shows the page immediately with no overlay.
- Dark mode resolves to the dark palette; mobile menu opens and navigates.
- Blog filters, search, empty state and reset behave as expected.
- 56 internal links checked across all pages: no broken destinations.
- Six articles: 700–859 words each, with headings, quote, callout, lists/code
  where relevant and two related links.

## Credits

Build Crew © 2026 Martin Geltl, MIT licensed. Typefaces are self-hosted from
Google Fonts (Inter, Instrument Serif, IBM Plex Mono) under their open licences.
