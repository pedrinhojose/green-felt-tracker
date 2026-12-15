export interface Player {
  id: string;
  name: string;
  photoUrl?: string;
  phone?: string;
  city?: string;
  birthDate?: Date;
  userId: string;
  organizationId?: string;
  photoBase64?: string;
  createdAt: Date;
  isActive: boolean;
}

export interface Season {
  id: string;
  name: string;
  startDate: Date;
  endDate?: Date;
  expectedEndDate?: Date;
  gameFrequency: 'daily' | 'weekly' | 'biweekly' | 'monthly';
  gamesPerPeriod: number;
  isActive: boolean;
  scoreSchema: ScoreEntry[];
  weeklyPrizeSchema: PrizeEntry[];
  seasonPrizeSchema: PrizeEntry[];
  financialParams: FinancialParams;
  blindStructure: BlindLevel[];
  jackpot: number;
  clubFund: number;
  houseRules: string;
  hostSchedule: HostScheduleEntry[];
  caixinhaBalance?: number;
  eliminationRewardConfig?: EliminationRewardConfig;
  createdAt: Date;
  organizationId?: string;
}

export interface BlindLevel {
  id: string;
  level: number;
  smallBlind: number;
  bigBlind: number;
  ante: number;
  duration: number; // in minutes
  isBreak: boolean;
}

export interface ScoreEntry {
  position: number;
  points: number;
}

export interface PrizeEntry {
  position: number;
  percentage: number;
}

export interface FinancialParams {
  buyIn: number;
  rebuy: number;
  addon: number;
  jackpotContribution: number;
  clubFundContribution: number;
  pixKey?: string;
}

export interface StandaloneGameConfig {
  buyIn: number;
  rebuy: number;
  addon: number;
  weeklyPrizeSchema: PrizeEntry[];
  /** Snapshot opcional da estrutura de blinds (usado quando herdada da temporada) */
  blindStructure?: BlindLevel[];
  /** Origem da configuração: manual ou herdada da temporada ativa */
  source?: 'manual' | 'season';
  /** Nome da temporada de origem, quando herdada */
  sourceSeasonName?: string;
}


export interface Game {
  id: string;
  number: number;
  seasonId: string | null;
  date: Date;
  players: GamePlayer[];
  totalPrizePool: number;
  dinnerCost?: number;
  isFinished: boolean;
  createdAt: Date;
  isStandalone?: boolean;
  standaloneConfig?: StandaloneGameConfig;
}

export interface GamePlayer {
  id: string;
  playerId: string;
  position: number | null;
  buyIn: boolean;
  rebuys: number;
  addons: number;
  joinedDinner: boolean;
  participatesInClubFund: boolean;
  isEliminated: boolean;
  prize: number;
  points: number;
  pointsFromPosition?: number;
  pointsFromEliminations?: number;
  balance: number;
  clubFundContribution: number;
}

export interface RankingEntry {
  positionCounts?: Record<number, number>;
  totalEliminations?: number;
  id: string;
  playerId: string;
  playerName: string;
  photoUrl?: string;
  totalPoints: number;
  pointsFromPosition?: number;
  pointsFromEliminations?: number;
  gamesPlayed: number;
  bestPosition: number;
  seasonId: string; // Adicionando o campo seasonId obrigatório
}

export interface HostScheduleEntry {
  id: string;
  playerId: string;
  playerName: string;
  scheduledDate: Date;
  status: 'scheduled' | 'confirmed' | 'cancelled' | 'completed';
  gameId?: string;
  notes?: string;
}

export interface HostScheduleConfig {
  startDate: Date;
  endDate: Date;
  frequency: 'daily' | 'weekly' | 'biweekly' | 'monthly';
}

export interface EliminationRewardConfig {
  enabled: boolean;
  rewardType: 'points' | 'money';
  rewardValue: number;
  frequency: number;         // A cada X eliminações
  maxRewardsPerGame: number; // 0 = sem limite
}

export interface SeasonJackpotDistribution {
  id: string;
  seasonId: string;
  playerId: string;
  playerName: string;
  position: number;
  percentage: number;
  prizeAmount: number;
  totalJackpot: number;
  distributedAt: Date;
  createdAt: Date;
  organizationId?: string;
  userId: string;
}
