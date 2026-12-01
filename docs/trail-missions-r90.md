# Rounds 81–90: Trail Missions

81. Careful Paws: goal and zero unshielded hits on every trail.
82. Combo Pup: goal and six scoring turns in a row.
83. Shield Hero: goal, at least one shield block and zero unshielded hits.
84. Deterministic daily suggestion cycling all 18 course/mission pairs at UTC midnight; every mission remains available at all times.
85. Mission-aware route coach, with score-only fallback when the selected objective is no longer reachable.
86. Live objective counters and finish feedback.
87. Visit-only guided/independent passport; any completed run earns all eligible badges, never duplicates.
88. Shareable course and mission links and distinct replay feedback.
89. Per-turn optimum score-loss review, themed cards and responsive, keyboard-accessible controls.
90. Homepage discovery, privacy disclosure, release markers, deterministic tests and documentation.

## Verification
- park: goal 25; maximum scores for Careful Paws 40, Combo Pup 40, Shield Hero 34.
- snow: goal 28; maximum scores for Careful Paws 38, Combo Pup 38, Shield Hero 32.
- football: goal 30; maximum scores for Careful Paws 43, Combo Pup 43, Shield Hero 33.
- beach: goal 36; maximum scores for Careful Paws 50, Combo Pup 50, Shield Hero 41.
- orbit: goal 42; maximum scores for Careful Paws 55, Combo Pup 55, Shield Hero 46.
- sakura: goal 40; maximum scores for Careful Paws 51, Combo Pup 51, Shield Hero 44.
The mission module was exercised against the existing engine in a JavaScript isolate, including 971 mission, solver, passport, rotation and review assertions using an independent forward solver. 525 controller interaction assertions passed in a simulated DOM, and 293 existing engine assertions passed. Actual browser rendering, screen reader and OS clipboard behavior are not tested by the fixture. The native app, existing courses, storage policy and managed Pages publishing workflow are unchanged.
