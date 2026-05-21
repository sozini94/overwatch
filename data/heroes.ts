import { Hero } from '@/lib/types';

export const heroes: Hero[] = [
  { id: 'dva', nameKo: 'D.Va', nameEn: 'D.Va', role: 'Tank' },
  { id: 'doomfist', nameKo: '둠피스트', nameEn: 'Doomfist', role: 'Tank' },
  { id: 'junker-queen', nameKo: '정커퀸', nameEn: 'Junker Queen', role: 'Tank' },
  { id: 'mauga', nameKo: '마우가', nameEn: 'Mauga', role: 'Tank' },
  { id: 'orisa', nameKo: '오리사', nameEn: 'Orisa', role: 'Tank' },
  { id: 'ramattra', nameKo: '라마트라', nameEn: 'Ramattra', role: 'Tank' },
  { id: 'reinhardt', nameKo: '라인하르트', nameEn: 'Reinhardt', role: 'Tank' },
  { id: 'roadhog', nameKo: '로드호그', nameEn: 'Roadhog', role: 'Tank' },
  { id: 'sigma', nameKo: '시그마', nameEn: 'Sigma', role: 'Tank' },
  { id: 'winston', nameKo: '윈스턴', nameEn: 'Winston', role: 'Tank' },
  { id: 'wrecking-ball', nameKo: '레킹볼', nameEn: 'Wrecking Ball', role: 'Tank' },
  { id: 'zarya', nameKo: '자리야', nameEn: 'Zarya', role: 'Tank' },

  { id: 'reaper', nameKo: '리퍼', nameEn: 'Reaper', role: 'Damage' },
  { id: 'bastion', nameKo: '바스티온', nameEn: 'Bastion', role: 'Damage' },
  { id: 'mei', nameKo: '메이', nameEn: 'Mei', role: 'Damage' },
  { id: 'sombra', nameKo: '솜브라', nameEn: 'Sombra', role: 'Damage' },
  { id: 'cassidy', nameKo: '캐서디', nameEn: 'Cassidy', role: 'Damage' },
  { id: 'symmetra', nameKo: '시메트라', nameEn: 'Symmetra', role: 'Damage' },
  { id: 'pharah', nameKo: '파라', nameEn: 'Pharah', role: 'Damage' },
  { id: 'echo', nameKo: '에코', nameEn: 'Echo', role: 'Damage' },
  { id: 'sojourn', nameKo: '소전', nameEn: 'Sojourn', role: 'Damage' },
  { id: 'tracer', nameKo: '트레이서', nameEn: 'Tracer', role: 'Damage' },
  { id: 'genji', nameKo: '겐지', nameEn: 'Genji', role: 'Damage' },

  { id: 'ana', nameKo: '아나', nameEn: 'Ana', role: 'Support' },
  { id: 'zenyatta', nameKo: '젠야타', nameEn: 'Zenyatta', role: 'Support' },
  { id: 'brigitte', nameKo: '브리기테', nameEn: 'Brigitte', role: 'Support' },
  { id: 'kiriko', nameKo: '키리코', nameEn: 'Kiriko', role: 'Support' },
  { id: 'lucio', nameKo: '루시우', nameEn: 'Lúcio', role: 'Support' },
  { id: 'baptiste', nameKo: '바티스트', nameEn: 'Baptiste', role: 'Support' },
  { id: 'lifeweaver', nameKo: '라이프위버', nameEn: 'Lifeweaver', role: 'Support' }
];

export const tanks = heroes.filter((hero) => hero.role === 'Tank');
