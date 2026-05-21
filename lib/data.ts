import { heroes, tanks } from '@/data/heroes';
import { mapRecommendations, maps } from '@/data/maps';
import { matchups } from '@/data/matchups';
import { synergies } from '@/data/synergies';
import { Role } from '@/lib/types';

export function getHero(id: string) {
  return heroes.find((hero) => hero.id === id);
}

export function getHeroes(role: Role | 'All' = 'All') {
  return role === 'All' ? heroes : heroes.filter((hero) => hero.role === role);
}

export function getTanks() {
  return tanks;
}

export function getMaps() {
  return maps;
}

export function getCounters(enemyHeroId: string, role: Role | 'All' = 'All', query = '') {
  const normalizedQuery = query.trim().toLowerCase();

  return matchups
    .filter((matchup) => matchup.enemyHeroId === enemyHeroId)
    .map((matchup) => ({
      ...matchup,
      enemyHero: getHero(matchup.enemyHeroId),
      counterHero: getHero(matchup.counterHeroId)
    }))
    .filter((matchup) => matchup.counterHero)
    .filter((matchup) => role === 'All' || matchup.counterHero?.role === role)
    .filter((matchup) => {
      if (!normalizedQuery) return true;
      const haystack = [
        matchup.counterHero?.nameKo,
        matchup.counterHero?.nameEn,
        matchup.reason,
        matchup.tags.join(' ')
      ].join(' ').toLowerCase();
      return haystack.includes(normalizedQuery);
    })
    .sort((a, b) => b.score - a.score);
}

export function getMapRecommendations(mapId: string, role: Role | 'All' = 'All') {
  return mapRecommendations
    .filter((item) => item.mapId === mapId)
    .map((item) => ({ ...item, hero: getHero(item.heroId), map: maps.find((map) => map.id === item.mapId) }))
    .filter((item) => item.hero)
    .filter((item) => role === 'All' || item.role === role)
    .sort((a, b) => b.score - a.score);
}

export function getHeroCounters(heroId: string) {
  return getCounters(heroId, 'All');
}

export function getHeroSynergies(heroId: string, role: Role | 'All' = 'All') {
  return synergies
    .filter((item) => item.heroId === heroId)
    .map((item) => ({ ...item, hero: getHero(item.heroId), partnerHero: getHero(item.partnerHeroId) }))
    .filter((item) => item.partnerHero)
    .filter((item) => role === 'All' || item.partnerHero?.role === role)
    .sort((a, b) => b.score - a.score);
}
