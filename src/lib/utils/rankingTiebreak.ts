import type { Game, RankingEntry } from '../db/models';

export const RANKING_TIEBREAK_RULES = `CRITÉRIOS DE DESEMPATE DO RANKING
A classificação considera primeiro o maior total de pontos. Em caso de empate, aplica-se, nesta ordem:
1. Maior número de vitórias (1º lugares).
2. Maior número de 2º lugares, depois de 3º lugares e assim sucessivamente.
3. Maior número de eliminações registradas na temporada.
4. Menor número de partidas disputadas na temporada.
São consideradas apenas partidas encerradas da própria temporada; partidas avulsas não participam. Persistindo igualdade em todos os critérios, o empate esportivo permanece, sem usar o nome ou a ordem de cadastro como critério.
Os critérios são usados nas classificações das temporadas atuais, futuras e encerradas; não recalculam pontos nem alteram pagamentos já registrados.`;

export function withRankingTiebreakRules(rules: string = ''): string {
  if (rules.includes('CRITÉRIOS DE DESEMPATE DO RANKING')) return rules;
  return [rules, RANKING_TIEBREAK_RULES].filter(Boolean).join('\n\n');
}

export interface RankingElimination {
  game_id: string;
  eliminator_player_id: string | null;
}

export function enrichRankingTiebreaks(
  rankings: RankingEntry[], games: Game[], eliminations: RankingElimination[] = []
): RankingEntry[] {
  return rankings.map(ranking => {
    const finished = games.filter(g => g.isFinished && !g.isStandalone && g.seasonId === ranking.seasonId);
    const gameIds = new Set(finished.map(g => g.id));
    const positionCounts: Record<number, number> = {};
    finished.forEach(g => g.players.forEach(p => {
      if (p.playerId === ranking.playerId && p.position > 0) {
        positionCounts[p.position] = (positionCounts[p.position] ?? 0) + 1;
      }
    }));
    return {
      ...ranking,
      positionCounts,
      totalEliminations: eliminations.filter(e => gameIds.has(e.game_id) && e.eliminator_player_id === ranking.playerId).length,
    };
  });
}

export function compareRankings(a: RankingEntry, b: RankingEntry): number {
  const points = b.totalPoints - a.totalPoints;
  if (points) return points;
  const positions = [...new Set([...Object.keys(a.positionCounts ?? {}), ...Object.keys(b.positionCounts ?? {})])]
    .map(Number).sort((x, y) => x - y);
  for (const position of positions) {
    const difference = (b.positionCounts?.[position] ?? 0) - (a.positionCounts?.[position] ?? 0);
    if (difference) return difference;
  }
  const eliminations = (b.totalEliminations ?? 0) - (a.totalEliminations ?? 0);
  if (eliminations) return eliminations;
  return a.gamesPlayed - b.gamesPlayed;
}