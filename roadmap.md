# Rebuy audio verification

- [x] Confirm previous audio changes are saved.
- [x] Verify current version and audio regression test (build OK; 1 regression test passes; browser loads MP3 and confirms audible playback after a click and subsequent programmatic playback).
- [x] Save verification changes and request publication (scheduled for apapoker.lovable.app; security findings unchanged as requested).
- [ ] Verify real mobile rebuy reaches the signed-in desktop and plays audio — blocked by unavailable authenticated testing for external Supabase.
# Ranking tiebreaks
- [x] Implement shared ranking ordering across season views, reports and finalization without changing points or recorded distributions.
- [x] Include approved criteria in House Rules and preserve existing text (2ª Temporada 2026 saved and confirmed).
- [x] Run regression tests and verify ended-season order (9 tests pass; public screen tested with isolated history fixtures; live data confirms four vs two wins).
- [ ] Verify authenticated ranking and new season finalization on real accounts — blocked by user-managed Supabase session availability.

# Preview context recovery
- [x] Isolate PokerContext identity from provider hot updates; verified the affected live mobile dashboard recovers and the sidebar season selector renders. Build OK; 9 regression tests pass.
