# Pup Pup Go Website

Static GitHub Pages website for Pup Pup Go.

App Store: https://apps.apple.com/us/app/pup-pup-go/id6776669744

## Pages

- `index.html`
- `privacy.html`
- `support.html`
- `worlds/index.html` — all 28 levels from native GameLevel source
- `puppy-running-guide/index.html` and `de/puppy-running-guide/index.html`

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
