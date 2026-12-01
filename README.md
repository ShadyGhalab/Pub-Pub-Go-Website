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
- `field-guide/index.html` — all 23 native object types and seven roles, with source-verified Sunny Park art examples
- `strategy/index.html` — four local calculation tools and 28 world star-threshold references
- `play/index.html` — six playable four-lane browser trails (eight or ten turns each), optional route coach and visit-only scores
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

GitHub Pages has an existing managed build-and-deployment integration on `main`. No additional Actions workflow is introduced. Consolidate website changes into a single merge when possible. Verify the Pages run for that merge and the public homepage, `/worlds/`, `/families/`, `/puppies/`, `/practice/`, `/field-guide/`, `/strategy/`, `/play/`, `/release.json`, and `/sitemap.xml`; the homepage and atlas carry the `website-release` marker `trail-missions-r90`.

Run the optional local engine checks with `node tests/practice-engine.test.mjs`. No GitHub Actions workflow is added.

Run the strategy formula checks locally with `node tests/strategy-rules.test.mjs`. No additional CI workflow is added.

Round 60 adds consistent nine-page navigation, the home discovery hub, compact atlas layout and two-world comparison, and native texture references in the Field Guide. See `docs/visual-discovery-r60.md`.

Run the route-game regression tests locally with `node tests/trail-engine.test.mjs`. The route engine, course data and controls are self-contained; no added CI workflow or browser storage. See `docs/puppy-trails-r70.md`.

Round 80: six courses, optimal route coaching, guided and independent in-page personal bests, clean-finish feedback and shareable course links. Run `node tests/trail-engine.test.mjs` and `node tests/trail-coach.test.mjs` locally; see `docs/trail-expedition-r80.md`.

Round 90: 18 optional browser missions, deterministic UTC daily suggestion, mission-aware coach, visit-only guided/independent achievement passport and per-turn optimal-score review. Run `node tests/trail-missions.test.mjs` and `node tests/trail-controller.test.mjs` locally; see `docs/trail-missions-r90.md`.
