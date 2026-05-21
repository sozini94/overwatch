import { GameMap, MapRecommendation } from '@/lib/types';

export const maps: GameMap[] = [
  { id: 'kings-row', nameKo: '왕의 길', nameEn: "King's Row", type: 'Hybrid', notes: '좁은 길목과 코너가 많아 러시/브롤 조합 가치가 높습니다.' },
  { id: 'gibraltar', nameKo: '감시 기지: 지브롤터', nameEn: 'Watchpoint: Gibraltar', type: 'Escort', notes: '고지대가 많아 다이브와 기동성 영웅 가치가 높습니다.' },
  { id: 'ilios', nameKo: '일리오스', nameEn: 'Ilios', type: 'Control', notes: '낙사 구간과 근접 교전 구간이 많아 넉백/브롤 픽이 좋습니다.' },
  { id: 'new-queen-street', nameKo: '뉴 퀸 스트리트', nameEn: 'New Queen Street', type: 'Push', notes: '긴 동선과 재합류가 중요해 이동 속도와 포킹 안정성이 좋습니다.' },
  { id: 'suravasa', nameKo: '수라바사', nameEn: 'Suravasa', type: 'Flashpoint', notes: '거점 이동이 잦아 기동성, 생존력, 빠른 교전 전환이 중요합니다.' }
];

export const mapRecommendations: MapRecommendation[] = [
  { mapId: 'kings-row', heroId: 'reinhardt', role: 'Tank', score: 5, reason: '좁은 코너와 근접 교전이 많아 방벽으로 전진 각을 만들기 좋습니다.', tags: ['브롤', '코너 싸움'] },
  { mapId: 'kings-row', heroId: 'ramattra', role: 'Tank', score: 4, reason: '네메시스 폼으로 좁은 길목을 밀어붙이기 쉽습니다.', tags: ['브롤', '방벽 압박'] },
  { mapId: 'kings-row', heroId: 'mei', role: 'Damage', score: 5, reason: '빙벽으로 상대 탱커를 고립시키고 코너 싸움을 강제하기 좋습니다.', tags: ['고립', '브롤'] },
  { mapId: 'kings-row', heroId: 'reaper', role: 'Damage', score: 4, reason: '좁은 교전 거리에서 높은 근거리 화력을 낼 수 있습니다.', tags: ['근거리', '탱커 압박'] },
  { mapId: 'kings-row', heroId: 'lucio', role: 'Support', score: 5, reason: '속도 증폭으로 러시 진입/이탈 타이밍을 만들기 좋습니다.', tags: ['속도', '러시'] },
  { mapId: 'kings-row', heroId: 'baptiste', role: 'Support', score: 4, reason: '좁은 길목에서 불사 장치와 광역 힐 가치가 높습니다.', tags: ['광역 힐', '불사'] },

  { mapId: 'gibraltar', heroId: 'winston', role: 'Tank', score: 5, reason: '고지대 장악과 후방 진입이 쉬워 다이브 운영에 적합합니다.', tags: ['다이브', '고지대'] },
  { mapId: 'gibraltar', heroId: 'dva', role: 'Tank', score: 4, reason: '부스터로 고지대와 페이로드 주변을 빠르게 오갈 수 있습니다.', tags: ['기동성', '고지대'] },
  { mapId: 'gibraltar', heroId: 'tracer', role: 'Damage', score: 5, reason: '넓은 측면 동선으로 후방 서포터를 흔들기 좋습니다.', tags: ['플랭킹', '다이브'] },
  { mapId: 'gibraltar', heroId: 'sojourn', role: 'Damage', score: 4, reason: '고지대 각도에서 중거리 압박과 킬 결정력을 만들기 좋습니다.', tags: ['중거리', '고지대'] },
  { mapId: 'gibraltar', heroId: 'ana', role: 'Support', score: 4, reason: '긴 시야를 활용해 다이브 탱커를 원거리에서 지원하기 좋습니다.', tags: ['원거리 힐', '힐밴'] },
  { mapId: 'gibraltar', heroId: 'brigitte', role: 'Support', score: 4, reason: '아나/젠야타 같은 후방 서포터를 다이브로부터 지키기 좋습니다.', tags: ['보호', '안티다이브'] },

  { mapId: 'ilios', heroId: 'roadhog', role: 'Tank', score: 4, reason: '낙사 구간에서 갈고리 변수와 근접 압박을 만들 수 있습니다.', tags: ['낙사', '픽오프'] },
  { mapId: 'ilios', heroId: 'orisa', role: 'Tank', score: 4, reason: '거점 싸움에서 밀리지 않고 투창으로 낙사 각도도 만들 수 있습니다.', tags: ['거점 유지', '밀어내기'] },
  { mapId: 'ilios', heroId: 'pharah', role: 'Damage', score: 4, reason: '개방된 구간과 낙사 지형을 활용해 공중 압박을 만들기 좋습니다.', tags: ['공중', '낙사'] },
  { mapId: 'ilios', heroId: 'cassidy', role: 'Damage', score: 4, reason: '근중거리 교전에서 플랭커와 공중 영웅을 견제하기 좋습니다.', tags: ['견제', '중거리'] },
  { mapId: 'ilios', heroId: 'lucio', role: 'Support', score: 5, reason: '넉백과 속도로 거점 싸움, 낙사 변수, 재진입 모두에 강합니다.', tags: ['낙사', '속도'] },
  { mapId: 'ilios', heroId: 'kiriko', role: 'Support', score: 4, reason: '순보로 생존과 합류가 쉽고 정화로 난전 변수를 줄일 수 있습니다.', tags: ['생존', '정화'] },

  { mapId: 'new-queen-street', heroId: 'sigma', role: 'Tank', score: 4, reason: '긴 시야에서 방벽과 포킹으로 안정적인 전진이 가능합니다.', tags: ['포킹', '거리 조절'] },
  { mapId: 'new-queen-street', heroId: 'junker-queen', role: 'Tank', score: 4, reason: '빠른 교전 전환과 난전 유지력이 푸시 맵 운영에 잘 맞습니다.', tags: ['난전', '속도'] },
  { mapId: 'new-queen-street', heroId: 'sojourn', role: 'Damage', score: 5, reason: '긴 교전 거리에서 레일건 킬각을 만들기 좋습니다.', tags: ['중거리', '픽오프'] },
  { mapId: 'new-queen-street', heroId: 'sombra', role: 'Damage', score: 4, reason: '긴 동선에서 후방 교란과 핵심 스킬 차단 가치가 높습니다.', tags: ['교란', '해킹'] },
  { mapId: 'new-queen-street', heroId: 'lucio', role: 'Support', score: 4, reason: '로봇 재합류와 교전 개시에 속도 증폭이 유용합니다.', tags: ['재합류', '속도'] },
  { mapId: 'new-queen-street', heroId: 'baptiste', role: 'Support', score: 4, reason: '중거리 화력 보조와 안정적인 광역 힐을 동시에 제공합니다.', tags: ['중거리', '광역 힐'] },

  { mapId: 'suravasa', heroId: 'dva', role: 'Tank', score: 5, reason: '거점 이동이 잦아 기동성과 아군 보호 능력이 크게 작동합니다.', tags: ['기동성', '보호'] },
  { mapId: 'suravasa', heroId: 'doomfist', role: 'Tank', score: 4, reason: '빠른 진입/탈출로 넓은 전장과 분산 교전에 대응하기 좋습니다.', tags: ['다이브', '교란'] },
  { mapId: 'suravasa', heroId: 'tracer', role: 'Damage', score: 5, reason: '넓은 맵에서 단독 압박과 빠른 합류가 가능합니다.', tags: ['기동성', '플랭킹'] },
  { mapId: 'suravasa', heroId: 'echo', role: 'Damage', score: 4, reason: '수직 이동과 순간 화력으로 분산된 목표를 마무리하기 좋습니다.', tags: ['기동성', '마무리'] },
  { mapId: 'suravasa', heroId: 'kiriko', role: 'Support', score: 5, reason: '순보로 먼 거리 합류가 쉽고 정화로 급사 변수를 줄입니다.', tags: ['합류', '정화'] },
  { mapId: 'suravasa', heroId: 'lifeweaver', role: 'Support', score: 4, reason: '넓은 지형에서 구원의 손길로 고립된 아군을 살리기 좋습니다.', tags: ['구출', '생존'] }
];
