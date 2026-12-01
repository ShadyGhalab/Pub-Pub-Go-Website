# Pup Pup Go Website

Static GitHub Pages website for Pup Pup Go.

App Store: https://apps.apple.com/us/app/pup-pup-go-dog-adventure/id6776669744

## Pages

- `index.html`
- `privacy.html`
- `support.html`
- `worlds/index.html` — all 28 levels with native course lengths, score targets and filters
- `families/index.html` — family guide based on the public App Store listing
- `puppies/index.html` — 28-character Dog House showcase, five Sunny Park pose previews and local bond estimate
- `puppy-running-guide/index.html` and `de/puppy-running-guide/index.html`
- `practice/index.html` — World Challenge Lab: four courses and 14 untimed situations, with JavaScript-free answers
- `404.html` — helpful missing-page navigation

## Local Preview

Open `index.html` directly in a browser, or serve the folder with any static server.

## Deployment

This repo is intended for GitHub Pages.

```sh
git remote add origin git@github.com:ShadyGhalab/Pub-Pub-Go-Website.git
git branch -M main
git push -u origin main
```

See `docs/native-website-refresh.md` for source commit, artwork hashes, and manual verification steps. Serve the repository with `python3 -m http.server 8000` and open `/` and `/worlds/`.

## Publishing and verification

GitHub Pages has an existing managed build-and-deployment integration on `main`. No additional Actions workflow is introduced. Consolidate website changes into a single merge when possible. Verify the Pages run for that merge and the public homepage, `/worlds/`, `/families/`, `/puppies/`, `/practice/`, `/release.json`, and `/sitemap.xml`; the homepage and atlas carry the `website-release` marker `world-challenge-lab-r40`.

Run the optional local engine checks with `node tests/practice-engine.test.mjs`. No GitHub Actions workflow is added.
