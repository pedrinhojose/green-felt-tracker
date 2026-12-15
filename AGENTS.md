# Architecture rules

- Keep rebuy audio playback isolated from blind timer state; completing audio unlock must never interrupt a newer audible announcement.
- Keep Bun regression tests under tests/ outside the browser TypeScript compilation, so test-only modules do not affect deployment.
- Derive ranking tiebreak statistics from finished season games and actual elimination records in rankingTiebreak; all ranking and prize views use its comparator without rewriting points or past distributions.
- Keep the tiebreak regulation in rankingTiebreak and append it idempotently to House Rules so existing club rules survive.
- Define PokerContext in its own non-component module so provider hot updates cannot split context identity between the layout and its consumers.
