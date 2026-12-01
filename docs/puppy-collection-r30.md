# Rounds 21–30: Dog House and player guide

Native source commit: 82c560cd2a825956ad1478b5692bef4537beb734 in ShadyGhalab/Pub-Pub-Go-iOS.

- `PuppyRoster.json`: all 28 entries mapped by native character and authoring folder. The 28 happy poses and four additional Sunny Park poses are byte-identical rollout art (see `assets/puppies/provenance.json` for hashes and paths).
- `PuppyMood.swift` and `PuppyEmote.swift`: reactions and mood explanation; pose preview is still artwork, not native playback.
- `GameProgress.swift`: starting dog, other dog unlocks on clear, five bond levels (0, 2, 5, 9, 14), one point per clear or two for three-star clear, three stars per world, previous-world progression.
- `SunnyTutorial.swift`, `GameSessionRules.swift`, `GameLevel.swift`: controls, scoring, special world hints and magnet rule. Native repository may be newer than the public app.
- Added source-linked portrait cards, static fallbacks, search/access filtering, stable anchors, mood selection, local-only hypothetical bond estimate, EN/DE gameplay guide updates, support/navigation, sitemap and release marker. No new storage or workflows; previous SEO preserved.
- Manual checks: open home, world atlas, Dog House and both player guide languages; try 28/all and two/free filters, world number, empty/reset, deep links, pose buttons and bond calculator; check keyboard and mobile rendering, and JS-off content. Verify `/release.json` and the GitHub Pages run. Native iPad storefront images were not imported in this release.
