# Anil Mulagulla — Portfolio

A static cybersecurity portfolio website. The site lives in [`portfolio/`](portfolio/)
and is published automatically to GitHub Pages by the workflow in
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

## Live site

Once the workflow has run, the site is available at:

<https://anil7port.github.io/AnilM-Portfolio/>

The root URL redirects to `home/`. All links and assets are relative, so the site
also works from any subdirectory.

## Local preview

```bash
cd portfolio
python3 -m http.server 8000
```

Then open <http://localhost:8000/>.

## Deployment

GitHub Pages is configured to publish the `gh-pages` branch. Every push to
`main` triggers the GitHub Actions workflow, which:

1. Checks out the repository.
2. Splits the `portfolio/` folder into a standalone site.
3. Force-pushes that snapshot to the `gh-pages` branch, which GitHub Pages
   serves.

No build step or dependencies are required — the site is plain HTML, CSS, and
JavaScript with self-hosted fonts. Because `gh-pages` is generated from
`portfolio/`, edit the files in `portfolio/` rather than on `gh-pages`.

To deploy manually after a change, go to **Actions → Deploy portfolio to GitHub
Pages → Run workflow**.

## Structure

```text
portfolio/            the deployable static site
  index.html          redirect to home/
  home/               landing page
  blog/               article index and six posts
  about/              background, experience, and contact
  assets/             CSS, JavaScript, fonts, favicon
  .nojekyll           disable Jekyll processing
.github/workflows/    GitHub Pages deployment workflow
cybersecurity-portfolio (1).zip  original source archive
```

## Content

The portfolio is populated from **Anil Mulagulla's CV** (`AnilMCV2026.pdf`).
The homepage and About page cover his experience, certifications, projects,
toolkit, and contact details. The `blog/` section contains six practical field
notes on Microsoft cloud, endpoint security, vulnerability management, and
detection.

The CV PDF is kept in the repository as the source document. It is not linked
from the live site.
