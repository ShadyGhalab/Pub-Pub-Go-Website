# Rounds 31–40: World Challenge Lab

Source commit 82c560cd2a825956ad1478b5692bef4537beb734 in ShadyGhalab/Pub-Pub-Go-iOS. `SunnyTutorial.swift` defines five moves, `GameLevel.swift` defines the three special world hints and styles/collectibles, `GameSessionRules.swift` defines chain window, clean jump score, boost cooldown/travel and score multipliers.

Four courses, 14 situations. Choices are illustrative rather than native physics or scoring. All answers are available without JavaScript. Existing six-stop demo and opt-in records remain untouched. No new storage or network calls. Reuses original puppy images imported in R30, not gameplay screenshots.

Manual check: serve repo via `python3 -m http.server 8000`, open `/practice/`, try each course, guided hints, recall, incorrect choice, repeated click, next, results, replay, keyboard focus, narrow layout, and JavaScript disabled. Check `/worlds/?special=1`, special links, guide anchors, 404 fallback, release.json. Run `node tests/practice-engine.test.mjs` locally. Managed Pages publishes on merge; no new workflow.
