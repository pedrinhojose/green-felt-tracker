import { describe, expect, test } from 'bun:test';
import { compareRankings, enrichRankingTiebreaks, withRankingTiebreakRules, RANKING_TIEBREAK_RULES } from '../../src/lib/utils/rankingTiebreak';
import type { RankingEntry, Game } from '../../src/lib/db/models';

const rank = (changes: Partial<RankingEntry> = {}): RankingEntry => ({
  id: 'r', playerId: 'a', playerName: 'A', seasonId: 'season', totalPoints: 104,
  gamesPlayed: 18, bestPosition: 1, ...changes,
});
const game = (changes: Partial<Game> = {}): Game => ({
  id: 'g', seasonId: 'season', isFinished: true, number: 1, date: new Date(), createdAt: new Date(), totalPrizePool: 0,
  players: [{ playerId: 'a', position: 1 } as Game['players'][number]], ...changes,
});

describe('APA season ranking tiebreaks', () => {
  test('points take priority over all tiebreaks', () => {
    expect(compareRankings(rank({ totalPoints: 105 }), rank({ positionCounts: { 1: 9 } }))).toBeLessThan(0);
  });
  test('Deivide stays ahead of Fabio with 104 points and four wins versus two', () => {
    const deivide = rank({ playerName: 'DEIVIDE', positionCounts: { 1: 4 }, gamesPlayed: 18 });
    const fabio = rank({ playerName: 'FABIO 7', positionCounts: { 1: 2 }, gamesPlayed: 21 });
    expect([fabio, deivide].sort(compareRankings).map(r => r.playerName)).toEqual(['DEIVIDE', 'FABIO 7']);
    expect(deivide.totalPoints).toBe(104);
    expect(fabio.totalPoints).toBe(104);
  });
  test('equal wins use second places, then third places and later finishes', () => {
    expect(compareRankings(rank({ positionCounts: { 1: 2, 2: 3 } }), rank({ positionCounts: { 1: 2, 2: 2, 3: 9 } }))).toBeLessThan(0);
    expect(compareRankings(rank({ positionCounts: { 1: 2, 2: 2, 3: 3 } }), rank({ positionCounts: { 1: 2, 2: 2, 3: 2 } }))).toBeLessThan(0);
    expect(compareRankings(rank({ positionCounts: { 10: 2 } }), rank({ positionCounts: { 10: 1 } }))).toBeLessThan(0);
  });
  test('actual eliminations take priority over fewer games, not bonus points', () => {
    expect(compareRankings(rank({ totalEliminations: 9, gamesPlayed: 20, pointsFromEliminations: 2 }), rank({ totalEliminations: 8, gamesPlayed: 18, pointsFromEliminations: 2 }))).toBeLessThan(0);
  });
  test('equal finishes and eliminations use fewer games', () => {
    expect(compareRankings(rank({ gamesPlayed: 18 }), rank({ gamesPlayed: 21 }))).toBeLessThan(0);
  });
  test('full sporting tie does not use name or registration order as a criterion', () => {
    expect(compareRankings(rank({ id: 'z', playerName: 'Z' }), rank({ id: 'a', playerName: 'A' }))).toBe(0);
  });
  test('statistics count only finished games in the same season, excluding standalone games', () => {
    const result = enrichRankingTiebreaks([rank()], [game(), game({ id: 'open', isFinished: false }), game({ id: 'other', seasonId: 'other' }), game({ id: 'solo', isStandalone: true })], [
      { game_id: 'g', eliminator_player_id: 'a' }, { game_id: 'g', eliminator_player_id: 'a' },
      { game_id: 'open', eliminator_player_id: 'a' }, { game_id: 'other', eliminator_player_id: 'a' },
      { game_id: 'solo', eliminator_player_id: 'a' }, { game_id: 'g', eliminator_player_id: null },
    ]);
    expect(result[0].positionCounts).toEqual({ 1: 1 });
    expect(result[0].totalEliminations).toBe(2);
    expect(result[0].totalPoints).toBe(104);
  });
  test('rules preserve club text and do not duplicate on repeated saves', () => {
    const rules = withRankingTiebreakRules('Regras anteriores');
    expect(rules).toBe('Regras anteriores\n\n' + RANKING_TIEBREAK_RULES);
    expect(withRankingTiebreakRules(rules)).toBe(rules);
  });
});
