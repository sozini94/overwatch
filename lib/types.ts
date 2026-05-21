export type Role = 'Tank' | 'Damage' | 'Support';
export type Difficulty = '쉬움' | '보통' | '어려움';
export type MapType = 'Control' | 'Escort' | 'Hybrid' | 'Flashpoint' | 'Push';

export type Hero = {
  id: string;
  nameKo: string;
  nameEn: string;
  role: Role;
  slug?: string;
};

export type Matchup = {
  enemyHeroId: string;
  counterHeroId: string;
  score: 1 | 2 | 3 | 4 | 5;
  difficulty: Difficulty;
  tags: string[];
  reason: string;
  warning?: string;
  goodMaps?: string[];
  badMaps?: string[];
};

export type TeamSynergy = {
  heroId: string;
  partnerHeroId: string;
  score: 1 | 2 | 3 | 4 | 5;
  reason: string;
  tags: string[];
};

export type MapRecommendation = {
  mapId: string;
  heroId: string;
  role: Role;
  score: 1 | 2 | 3 | 4 | 5;
  reason: string;
  tags: string[];
};

export type GameMap = {
  id: string;
  nameKo: string;
  nameEn: string;
  type: MapType;
  notes: string;
};

export type PatchInfo = {
  version: string;
  updatedAt: string;
  note: string;
};
