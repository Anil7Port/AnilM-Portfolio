# Anil M — Portfolio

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

Every push to `main` triggers the GitHub Actions workflow:

1. Check out the repository.
2. Upload the contents of `portfolio/` as the Pages artifact.
3. Deploy the artifact to GitHub Pages.

No build step or dependencies are required — the site is plain HTML, CSS, and
JavaScript with self-hosted fonts.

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

## Content note

The portfolio currently uses the sample persona **Maya Chen** and placeholder
contact links from the supplied template. Replace those details in
`portfolio/home/index.html`, `portfolio/about/index.html`, and the pages under
`portfolio/blog/` before sharing the site publicly.
