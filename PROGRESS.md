# Progress — Pebble Picnic

T1–T30 are complete. Play offline with `PLAY.cmd` or `index.html`.

## 6 December 2026 — Adventure expansion v1.4.0

- Shipped 15 Adventure levels and eight Quick play scenes. The Garden builds from a porch and domino train to arcs, a rebound shelter and twin glass bays. Sunny shore adds beach-ball transfers, stepped ledges, counterweights and a timed-bomb pocket. Snowy hills combines golden crate chains, a low rebound arch, breakable bridge clasps and a two-ramp rollout before the finale.
- The opener, rolling relay and Ribbon bridge were browser-tested as pilots. Tuning raised bridge cargo to make the drop rewarding, steadied the catapult with a breakable catch and cleared blocked follow-up lanes. Destroying a rope attachment wakes the deck and its cargo, and Undo restores the original connection.
- Quick play preserves the original five layouts and adds Peekaboo porch, Bubble drop and Golden pop. Levels groups Adventure by chapter, resumes at the first unearned sticker and maps all ten legacy sticker positions to stable level IDs.
- Final `npm test` passed 197 checks across 11 suites in 43.82 seconds. Frozen SHA-256 `a8e3f41fe86361ca6ec6bfaa454e2c806377751a07c46b1227d37a10ef9f72ed` matched the working tree and the audit was published under the project's temp directory. Run `test-results/2026-12-06T13-26-33-049Z-7436-0a331a`. Standalone physics, Quick play and projectile routes passed 47/47, 30/30 and 13/13. The runner self-test passed 10/10 on its isolated rerun.
- All 15 Adventure starts stayed intact for two simulated minutes awake, with at most 6.494px of settling. Each campaign route won within typed ammo on 5–9 of nine nearby aim samples. All five snowy stops have a second winning route. All six one-shot Quick scenes won on five nearby aims each. The 100 seeded stress games resolved 463 shots, with at most 32 bodies.
- Localhost Chromium played all 15 stops in order through **Next picnic** with simulated frame time, reached 15/15 stickers and reported zero warnings or errors on the final run. Manual play verified mouse launch and Bubble drop replay, keyboard launch and Undo, shared turns and Undo, and the chapter picker and Continue. At 540×610 the picker scrolled inside the dialog with no horizontal overflow.
- Input `4017500`. Lead wrote the layouts, rope physics, fixtures and handoff. The navigation and checks helpers owned their respective UI and test files. The offline references and launcher passed automated checks. The browser's URL policy prevented a direct `file:` launch, so manual checks used localhost. The public website was outside this local release. No running jobs.

## Earlier handoffs

- [October 2026 maintenance and publication](docs/history/PROGRESS-2026-10-12-maintenance.md)
- [Original gameplay handoffs](docs/history/PROGRESS-2026-10-12.md)
