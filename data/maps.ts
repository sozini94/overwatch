import { GameMap, MapRecommendation } from '@/lib/types';

export const maps: GameMap[] = [
  // HYBRID
  { id: 'blizzard-world', nameKo: '블리자드 월드', nameEn: 'Blizzard World', type: 'Hybrid', notes: '좁은 입구와 고지대가 섞여 브롤과 포킹이 모두 가능합니다.' },
  { id: 'eichenwalde', nameKo: '아이헨발데', nameEn: 'Eichenwalde', type: 'Hybrid', notes: '다리와 성문 구간에서 방벽 압박과 포킹이 강력합니다.' },
  { id: 'hollywood', nameKo: '할리우드', nameEn: 'Hollywood', type: 'Hybrid', notes: '코너와 고지대가 섞여 중거리 압박이 좋습니다.' },
  { id: 'midtown', nameKo: '미드타운', nameEn: 'Midtown', type: 'Hybrid', notes: '러시 조합과 고지대 견제가 모두 중요합니다.' },
  { id: 'numbani', nameKo: '눔바니', nameEn: 'Numbani', type: 'Hybrid', notes: '고지대 활용도가 높아 다이브 운영이 강력합니다.' },
  { id: 'paraiso', nameKo: '파라이소', nameEn: 'Paraiso', type: 'Hybrid', notes: '수직 구조가 많아 기동성이 중요합니다.' },

  // ESCORT
  { id: 'circuit-royal', nameKo: '서킷 로얄', nameEn: 'Circuit Royal', type: 'Escort', notes: '저격과 장거리 포킹 가치가 매우 높습니다.' },
  { id: 'dorado', nameKo: '도라도', nameEn: 'Dorado', type: 'Escort', notes: '고지대와 우회로 활용이 중요합니다.' },
  { id: 'havana', nameKo: '하바나', nameEn: 'Havana', type: 'Escort', notes: '긴 시야 덕분에 포킹 조합이 강합니다.' },
  { id: 'junkertown', nameKo: '정크타운', nameEn: 'Junkertown', type: 'Escort', notes: '원거리 저격과 픽오프 가치가 큽니다.' },
  { id: 'rialto', nameKo: '리알토', nameEn: 'Rialto', type: 'Escort', notes: '좁은 다리와 수로에서 변수 창출이 가능합니다.' },
  { id: 'route-66', nameKo: '66번 국도', nameEn: 'Route 66', type: 'Escort', notes: '고지대 장악과 중거리 화력이 중요합니다.' },
  { id: 'shambali', nameKo: '샴발리 수도원', nameEn: 'Shambali Monastery', type: 'Escort', notes: '긴 진입 구간에서 포킹 조합이 강합니다.' },

  // CONTROL
  { id: 'antarctic-peninsula', nameKo: '남극 반도', nameEn: 'Antarctic Peninsula', type: 'Control', notes: '좁은 실내 난전이 자주 발생합니다.' },
  { id: 'busan', nameKo: '부산', nameEn: 'Busan', type: 'Control', notes: '맵별 특성이 달라 다양한 조합이 사용됩니다.' },
  { id: 'lijiang', nameKo: '리장 타워', nameEn: 'Lijiang Tower', type: 'Control', notes: '낙사와 근접 교전이 강력합니다.' },
  { id: 'nepal', nameKo: '네팔', nameEn: 'Nepal', type: 'Control', notes: '수직 구조와 좁은 거점 싸움이 특징입니다.' },
  { id: 'oasis', nameKo: '오아시스', nameEn: 'Oasis', type: 'Control', notes: '기동성과 환경 킬 가치가 높습니다.' },
  { id: 'samoa', nameKo: '사모아', nameEn: 'Samoa', type: 'Control', notes: '근접 교전과 넓은 측면 활용이 가능합니다.' },

  // PUSH
  { id: 'colosseo', nameKo: '콜로세오', nameEn: 'Colosseo', type: 'Push', notes: '긴 직선 시야와 빠른 재합류가 중요합니다.' },
  { id: 'esperanca', nameKo: '이스페란사', nameEn: 'Esperança', type: 'Push', notes: '기동성과 포킹이 강력한 맵입니다.' },
  { id: 'runasapi', nameKo: '루나사피', nameEn: 'Runasapi', type: 'Push', notes: '교전 템포와 측면 운영이 중요합니다.' },

  // FLASHPOINT
  { id: 'new-junk-city', nameKo: '뉴 정크 시티', nameEn: 'New Junk City', type: 'Flashpoint', notes: '넓은 교전 범위와 빠른 로테이션이 핵심입니다.' },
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
  { mapId: 'suravasa', heroId: 'lifeweaver', role: 'Support', score: 4, reason: '넓은 지형에서 구원의 손길로 고립된 아군을 살리기 좋습니다.', tags: ['구출', '생존'] },

  // BLIZZARD WORLD
  { mapId: 'blizzard-world', heroId: 'reinhardt', role: 'Tank', score: 4, reason: '좁은 입구와 코너 교전에서 방벽 운영이 강력합니다.', tags: ['브롤', '방벽'] },
  { mapId: 'blizzard-world', heroId: 'cassidy', role: 'Damage', score: 4, reason: '중거리 안정성과 플랭커 견제가 좋습니다.', tags: ['중거리', '견제'] },
  { mapId: 'blizzard-world', heroId: 'baptiste', role: 'Support', score: 4, reason: '좁은 진입 구간에서 광역 힐 효율이 높습니다.', tags: ['광역 힐', '유지력'] },

  // EICHENWALDE
  { mapId: 'eichenwalde', heroId: 'sigma', role: 'Tank', score: 4, reason: '다리와 성문 구간에서 포킹 운영이 강력합니다.', tags: ['포킹', '방벽'] },
  { mapId: 'eichenwalde', heroId: 'hanzo', role: 'Damage', score: 5, reason: '좁은 입구와 긴 시야에서 화살 압박이 뛰어납니다.', tags: ['포킹', '픽오프'] },
  { mapId: 'eichenwalde', heroId: 'ana', role: 'Support', score: 4, reason: '긴 시야에서 안정적인 힐 지원이 가능합니다.', tags: ['원거리', '힐밴'] },

  // HOLLYWOOD
  { mapId: 'hollywood', heroId: 'ramattra', role: 'Tank', score: 4, reason: '코너 중심 교전에서 압박 유지력이 좋습니다.', tags: ['브롤', '압박'] },
  { mapId: 'hollywood', heroId: 'ashe', role: 'Damage', score: 4, reason: '고지대와 중거리 화력 활용이 좋습니다.', tags: ['고지대', '중거리'] },
  { mapId: 'hollywood', heroId: 'kiriko', role: 'Support', score: 4, reason: '우회로가 많아 순간 합류 가치가 높습니다.', tags: ['기동성', '정화'] },

  // MIDTOWN
  { mapId: 'midtown', heroId: 'reinhardt', role: 'Tank', score: 5, reason: '좁은 길목과 러시 운영이 매우 강력합니다.', tags: ['러시', '브롤'] },
  { mapId: 'midtown', heroId: 'mei', role: 'Damage', score: 5, reason: '빙벽으로 교전 분리가 매우 쉽습니다.', tags: ['빙벽', '고립'] },
  { mapId: 'midtown', heroId: 'lucio', role: 'Support', score: 5, reason: '속도 증폭 러시 가치가 매우 높습니다.', tags: ['속도', '러시'] },

  // NUMBANI
  { mapId: 'numbani', heroId: 'winston', role: 'Tank', score: 5, reason: '고지대 활용과 다이브 진입이 매우 강력합니다.', tags: ['다이브', '고지대'] },
  { mapId: 'numbani', heroId: 'tracer', role: 'Damage', score: 5, reason: '후방 압박과 측면 운영이 좋습니다.', tags: ['플랭킹', '다이브'] },
  { mapId: 'numbani', heroId: 'zenyatta', role: 'Support', score: 4, reason: '긴 시야에서 부조화 가치가 높습니다.', tags: ['포킹', '부조화'] },

  // PARAISO
  { mapId: 'paraiso', heroId: 'dva', role: 'Tank', score: 4, reason: '수직 구조 대응과 아군 보호가 뛰어납니다.', tags: ['기동성', '보호'] },
  { mapId: 'paraiso', heroId: 'echo', role: 'Damage', score: 4, reason: '수직 교전에서 높은 가치가 있습니다.', tags: ['공중', '기동성'] },
  { mapId: 'paraiso', heroId: 'kiriko', role: 'Support', score: 4, reason: '순간 합류와 생존력이 좋습니다.', tags: ['합류', '정화'] },

  // CIRCUIT ROYAL
  { mapId: 'circuit-royal', heroId: 'sigma', role: 'Tank', score: 5, reason: '긴 시야에서 안정적인 포킹 운영이 가능합니다.', tags: ['포킹', '장거리'] },
  { mapId: 'circuit-royal', heroId: 'widowmaker', role: 'Damage', score: 5, reason: '긴 직선 구간에서 저격 가치가 극대화됩니다.', tags: ['저격', '픽오프'] },
  { mapId: 'circuit-royal', heroId: 'ana', role: 'Support', score: 4, reason: '긴 시야에서 안정적인 지원이 가능합니다.', tags: ['원거리', '힐밴'] },

  // DORADO
  { mapId: 'dorado', heroId: 'winston', role: 'Tank', score: 4, reason: '고지대 진입과 후방 압박이 쉽습니다.', tags: ['다이브', '고지대'] },
  { mapId: 'dorado', heroId: 'genji', role: 'Damage', score: 4, reason: '측면과 수직 이동 활용도가 높습니다.', tags: ['플랭킹', '기동성'] },
  { mapId: 'dorado', heroId: 'mercy', role: 'Support', score: 4, reason: '고지대 이동과 딜러 지원 가치가 높습니다.', tags: ['고지대', '지원'] },

  // HAVANA
  { mapId: 'havana', heroId: 'sigma', role: 'Tank', score: 5, reason: '장거리 포킹 운영이 매우 강력합니다.', tags: ['포킹', '방벽'] },
  { mapId: 'havana', heroId: 'ashe', role: 'Damage', score: 5, reason: '긴 시야에서 폭발적인 압박이 가능합니다.', tags: ['저격', '중거리'] },
  { mapId: 'havana', heroId: 'zenyatta', role: 'Support', score: 4, reason: '부조화 구슬 가치가 높습니다.', tags: ['포킹', '부조화'] },

  // JUNKERTOWN
  { mapId: 'junkertown', heroId: 'sigma', role: 'Tank', score: 5, reason: '긴 직선 시야에서 포킹 운영이 뛰어납니다.', tags: ['포킹', '거리 조절'] },
  { mapId: 'junkertown', heroId: 'widowmaker', role: 'Damage', score: 5, reason: '초장거리 저격 가치가 매우 높습니다.', tags: ['저격', '원거리'] },
  { mapId: 'junkertown', heroId: 'mercy', role: 'Support', score: 4, reason: '저격 딜러와 궁합이 매우 좋습니다.', tags: ['포켓', '지원'] },

  // RIALTO
  { mapId: 'rialto', heroId: 'sigma', role: 'Tank', score: 4, reason: '좁은 다리와 코너 구간에서 안정적인 포킹 운영이 가능합니다.', tags: ['포킹', '거리 유지'] },
  { mapId: 'rialto', heroId: 'cassidy', role: 'Damage', score: 4, reason: '중거리 견제와 플랭커 대응이 안정적입니다.', tags: ['중거리', '견제'] },
  { mapId: 'rialto', heroId: 'ana', role: 'Support', score: 4, reason: '긴 시야에서 안정적으로 힐과 수면총 지원이 가능합니다.', tags: ['원거리', '지원'] },

  // ROUTE 66
  { mapId: 'route-66', heroId: 'sigma', role: 'Tank', score: 5, reason: '고지대와 긴 직선 구간에서 방벽 운영이 강력합니다.', tags: ['포킹', '고지대'] },
  { mapId: 'route-66', heroId: 'sojourn', role: 'Damage', score: 5, reason: '긴 시야에서 레일건 킬각을 만들기 좋습니다.', tags: ['중거리', '픽오프'] },
  { mapId: 'route-66', heroId: 'baptiste', role: 'Support', score: 4, reason: '고지대 유지와 광역 힐 가치가 높습니다.', tags: ['광역 힐', '고지대'] },

  // SHAMBALI
  { mapId: 'shambali', heroId: 'sigma', role: 'Tank', score: 5, reason: '긴 진입 구간에서 포킹 조합 운영이 매우 강력합니다.', tags: ['포킹', '장거리'] },
  { mapId: 'shambali', heroId: 'widowmaker', role: 'Damage', score: 5, reason: '긴 시야와 높은 고지대 활용도가 뛰어납니다.', tags: ['저격', '픽오프'] },
  { mapId: 'shambali', heroId: 'zenyatta', role: 'Support', score: 4, reason: '부조화 구슬과 장거리 지원 가치가 높습니다.', tags: ['포킹', '부조화'] },

  // ANTARCTIC PENINSULA
  { mapId: 'antarctic-peninsula', heroId: 'reinhardt', role: 'Tank', score: 5, reason: '좁은 실내 난전에서 브롤 운영이 매우 강력합니다.', tags: ['브롤', '난전'] },
  { mapId: 'antarctic-peninsula', heroId: 'mei', role: 'Damage', score: 5, reason: '빙벽으로 좁은 입구를 차단하기 좋습니다.', tags: ['빙벽', '고립'] },
  { mapId: 'antarctic-peninsula', heroId: 'lucio', role: 'Support', score: 5, reason: '근접 러시 조합에서 속도 증폭 가치가 높습니다.', tags: ['속도', '러시'] },

  // BUSAN
  { mapId: 'busan', heroId: 'dva', role: 'Tank', score: 4, reason: '맵별 수직 구조와 고지대 대응이 뛰어납니다.', tags: ['기동성', '고지대'] },
  { mapId: 'busan', heroId: 'soldier-76', role: 'Damage', score: 4, reason: '안정적인 중거리 화력과 고지대 활용이 좋습니다.', tags: ['중거리', '안정성'] },
  { mapId: 'busan', heroId: 'kiriko', role: 'Support', score: 4, reason: '빠른 합류와 생존력이 강력합니다.', tags: ['정화', '합류'] },

  // LIJIANG
  { mapId: 'lijiang', heroId: 'roadhog', role: 'Tank', score: 5, reason: '낙사 구간에서 갈고리 변수 창출이 매우 강력합니다.', tags: ['낙사', '픽오프'] },
  { mapId: 'lijiang', heroId: 'reaper', role: 'Damage', score: 5, reason: '좁은 실내 난전에서 근거리 화력이 강력합니다.', tags: ['근거리', '브롤'] },
  { mapId: 'lijiang', heroId: 'lucio', role: 'Support', score: 5, reason: '낙사 변수와 속도 증폭 모두 강력합니다.', tags: ['낙사', '속도'] },

  // NEPAL
  { mapId: 'nepal', heroId: 'ramattra', role: 'Tank', score: 4, reason: '좁은 거점에서 압박 유지력이 뛰어납니다.', tags: ['브롤', '압박'] },
  { mapId: 'nepal', heroId: 'pharah', role: 'Damage', score: 4, reason: '수직 구조와 개방 구간 활용이 좋습니다.', tags: ['공중', '압박'] },
  { mapId: 'nepal', heroId: 'ana', role: 'Support', score: 4, reason: '긴 시야와 난전 지원 모두 안정적입니다.', tags: ['힐밴', '원거리'] },

  // OASIS
  { mapId: 'oasis', heroId: 'doomfist', role: 'Tank', score: 4, reason: '기동성을 활용한 빠른 진입과 난전 운영이 강력합니다.', tags: ['다이브', '교란'] },
  { mapId: 'oasis', heroId: 'tracer', role: 'Damage', score: 5, reason: '넓은 측면 동선 활용이 매우 좋습니다.', tags: ['플랭킹', '기동성'] },
  { mapId: 'oasis', heroId: 'kiriko', role: 'Support', score: 4, reason: '순간 합류와 생존력이 뛰어납니다.', tags: ['정화', '기동성'] },

  // SAMOA
  { mapId: 'samoa', heroId: 'junker-queen', role: 'Tank', score: 4, reason: '근접 난전 유지력이 매우 뛰어납니다.', tags: ['브롤', '난전'] },
  { mapId: 'samoa', heroId: 'genji', role: 'Damage', score: 4, reason: '측면 진입과 수직 이동 활용도가 높습니다.', tags: ['기동성', '다이브'] },
  { mapId: 'samoa', heroId: 'lucio', role: 'Support', score: 5, reason: '러시 조합과 재합류 운영이 강력합니다.', tags: ['속도', '러시'] },

  // COLOSSEO
  { mapId: 'colosseo', heroId: 'sigma', role: 'Tank', score: 5, reason: '긴 직선 구간에서 포킹 운영이 강력합니다.', tags: ['포킹', '방벽'] },
  { mapId: 'colosseo', heroId: 'sojourn', role: 'Damage', score: 5, reason: '중장거리 레일건 압박 가치가 높습니다.', tags: ['중거리', '픽오프'] },
  { mapId: 'colosseo', heroId: 'baptiste', role: 'Support', score: 4, reason: '긴 시야에서 안정적인 유지력을 제공합니다.', tags: ['광역 힐', '중거리'] },

  // ESPERANCA
  { mapId: 'esperanca', heroId: 'winston', role: 'Tank', score: 4, reason: '측면 진입과 고지대 활용이 뛰어납니다.', tags: ['다이브', '기동성'] },
  { mapId: 'esperanca', heroId: 'tracer', role: 'Damage', score: 5, reason: '긴 동선에서 후방 압박이 매우 강력합니다.', tags: ['플랭킹', '다이브'] },
  { mapId: 'esperanca', heroId: 'kiriko', role: 'Support', score: 4, reason: '순간 합류와 생존력이 강력합니다.', tags: ['합류', '정화'] },

  // RUNASAPI
  { mapId: 'runasapi', heroId: 'dva', role: 'Tank', score: 4, reason: '빠른 로테이션과 아군 보호가 뛰어납니다.', tags: ['기동성', '보호'] },
  { mapId: 'runasapi', heroId: 'sombra', role: 'Damage', score: 4, reason: '후방 교란과 정보전 가치가 높습니다.', tags: ['해킹', '교란'] },
  { mapId: 'runasapi', heroId: 'lifeweaver', role: 'Support', score: 4, reason: '넓은 맵에서 아군 생존 지원이 좋습니다.', tags: ['구출', '생존'] },

  // NEW JUNK CITY
  { mapId: 'new-junk-city', heroId: 'doomfist', role: 'Tank', score: 5, reason: '넓은 전장에서 빠른 교전 전환이 가능합니다.', tags: ['기동성', '다이브'] },
  { mapId: 'new-junk-city', heroId: 'echo', role: 'Damage', score: 4, reason: '수직 이동과 순간 화력 활용도가 높습니다.', tags: ['공중', '기동성'] },
  { mapId: 'new-junk-city', heroId: 'kiriko', role: 'Support', score: 5, reason: '빠른 합류와 생존 지원 가치가 높습니다.', tags: ['정화', '합류'] },
];
