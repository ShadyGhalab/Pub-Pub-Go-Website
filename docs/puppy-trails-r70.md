# Rounds 61–70: Puppy Trails
The native game is unchanged. The new browser game is intentionally simplified and authored for the website, not a port or replica of native movement, collision, score rules or progression.
- Three eight-turn trails inspired by native worlds 1, 6 and 28. Four lanes; selection can change by at most one lane per committed turn.
- Run, Jump, Bark, Boost; ten tile types, deterministic score and hit rules, one-hit shield, scoring streak, route preview and goal, complete turn-by-turn review.
- Source-verified art already present in website: world-01, world-06, world-28 happy puppy poses; Sunny Park bone, golden bone, cone and toy ball. Other tiles use clear text cues. No synthetic gameplay screenshot.
- All actions are untimed; touch and keyboard lane controls, focus management, live feedback, reduced-motion CSS and static rules. No new storage or network data collection.
- Homepage hero and discovery, primary menu, atlas course links, Challenge Lab, Dog House, family/support/privacy and 404 links. Existing six-stop mini-demo, opt-in records, Challenge Lab and calculators retained.
- Source commit 82c560cd2a825956ad1478b5692bef4537beb734 is the art/reference baseline, not the source of the authored browser rule values.
- Local tests: node tests/trail-engine.test.mjs. Dynamic programming verifies achievable score goals. Browser rendering and public-site checks must be verified separately. Managed Pages publishes on merge; no new CI.

Both English and German player guides link to the new route game. Its lane selection cue is announced as a polite status, and the active lane has a text and shape marker. No persistent data added.
