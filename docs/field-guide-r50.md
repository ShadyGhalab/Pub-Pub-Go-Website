# Rounds 41–50: native object field guide and strategy workshop

Native source: ShadyGhalab/Pub-Pub-Go-iOS, commit 82c560cd2a825956ad1478b5692bef4537beb734.

- All 23 GameObjectType cases map to their native GameObjectPresentationProfile role (seven categories). Object behavior and known effects reference GameScene.swift. Visuals and labels vary by world.
- Five original Sunny Park art examples: two existing reward images and three new hazard images. All match native Git SHA and size (assets/objects/provenance.json). Text-only entries use typographic cues, not invented screenshots.
- Field guide is statically readable; progressive search, role, art-only filter and deep links are optional.
- Strategy workshop: all 28 native durations and goals from GameLevel.swift, star thresholds and scoring rules from GameSessionRules.swift, and GameScene.swift's level.number > 2 side-objective condition. Inputs are hypothetical and in-memory. Checkpoint pace illustrates one native retry rule rather than promising a saved run.
- Cross-links from all 28 world cards, homepage, practice, both guide languages, support, privacy and 404; canonical and social metadata, sitemap, release marker.
- Verify with node tests/strategy-rules.test.mjs and manual desktop/mobile browser checks. No extra CI, external script, tracking or native repository edit. Prior demo, atlas, collection and practice session behavior retained.

Validation: source roles and artwork checked, 374 static/formula checks and 17 mocked-DOM interaction cases passed. Use floating-point tolerance for bonus-time tests. Real-browser and public domain verification remains outstanding.
