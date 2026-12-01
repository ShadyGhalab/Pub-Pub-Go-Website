# Native storefront and world catalog refresh

Native source: https://github.com/ShadyGhalab/Pub-Pub-Go-iOS/tree/82c560cd2a825956ad1478b5692bef4537beb734
- `Bone Parade/GameLevel.swift`: 28 level names, collectibles, play styles and world tint colors.
- `Bone Parade/FullGameAccess.swift`: two free levels, 26 paid worlds and legacy purchase restoration.
- `fastlane/metadata/en-US/description.txt` and public App Store release notes: https://apps.apple.com/us/app/pup-pup-go-dog-adventure/id6776669744

Eight byte-identical copies from `fastlane/storefront/app-store-screenshots/iphone-duo/en-US/` at the native commit; these are promotional compositions, not raw captures.
- `assets/screenshots/native-store/01_happy_pups.jpg` — `70755c51540fa2a2b98dedab7d2b83461fc83c15`
- `assets/screenshots/native-store/02_jump_dodge_play.jpg` — `b0bc803f116f00804e7e1bb545b53743fb36c399`
- `assets/screenshots/native-store/03_magical_worlds.jpg` — `e66bef0a8ddd40d2923f255f42d0090f09b58635`
- `assets/screenshots/native-store/04_collect_pups.jpg` — `5219d05c635788807494f3fd03e072fcc5261930`
- `assets/screenshots/native-store/05_treats_tails.jpg` — `95dfee95ddffd9d88c272c66ae55986557b8caf0`
- `assets/screenshots/native-store/06_power_ups.jpg` — `808bfde4ee840b941c727834215cfb1555350495`
- `assets/screenshots/native-store/07_epic_adventures.jpg` — `146bf1e6d4d6075c5f5ef4b7f77834464b366293`
- `assets/screenshots/native-store/08_big_feelings.jpg` — `5c40a8c218fb842325bb3a47ca803978d0bcb50a`

Existing level captures remain on the website, with corrected level numbers and an earlier-build disclaimer. Beach image is original background artwork, not a gameplay screenshot. iPad capture transfer was not verified, so no iPad-specific capture was added.

## Manual checks
1. Run a static HTTP server and open the homepage at desktop and mobile widths; check full-frame images, nav, browser demo, screenshot viewer, and App Store links.
2. Open /worlds/ and try search, access and style filters, reset, empty results and keyboard navigation. Disable JS and verify all 28 cards still render.
3. Check /worlds/#world-01 and /worlds/#world-28, and verify support links and sitemap.
4. No automatic CI or deployment workflow changes; use existing hosting configuration after review.

## Rounds 11–20
- Native `GameLevel.swift` course durations and finish-score goals mapped to all 28 cards; reference values distinguished from installed builds.
- Added numeric world search, short-title aliases, preset filters, course-duration and screenshot filters, stable deep links, and clearly labeled existing world backgrounds.
- The existing gallery dialog now includes both raw captures and storefront artwork; its captions distinguish them. Original image links remain usable without JavaScript.
- Family guide and support navigation use the public App Store version 1.12 listing (checked 2026-12-01), with grown-up purchase checks, sharing eligibility, supported devices, languages, and accessibility caveats. No new storage or external scripts.
- No new CI workflows. The website is published by managed GitHub Pages when main changes. The iPad storefront asset transfer returned no image content, so iPad artwork was not added.
