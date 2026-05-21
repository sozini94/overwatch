import { TeamSynergy } from '@/lib/types';

export const synergies: TeamSynergy[] = [
  { heroId: 'reinhardt', partnerHeroId: 'lucio', score: 5, reason: '속도 증폭으로 라인하르트가 원하는 근접 거리를 빠르게 만들 수 있습니다.', tags: ['러시', '속도'] },
  { heroId: 'reinhardt', partnerHeroId: 'mei', score: 5, reason: '빙벽으로 상대를 고립시키면 라인하르트가 근접 교전을 강제하기 쉽습니다.', tags: ['고립', '브롤'] },
  { heroId: 'reinhardt', partnerHeroId: 'baptiste', score: 4, reason: '불사 장치와 광역 힐로 정면 힘싸움을 오래 유지할 수 있습니다.', tags: ['불사', '유지력'] },

  { heroId: 'winston', partnerHeroId: 'tracer', score: 5, reason: '윈스턴이 진입해 시선을 끌 때 트레이서가 후방 킬각을 만들기 좋습니다.', tags: ['다이브', '후방 압박'] },
  { heroId: 'winston', partnerHeroId: 'ana', score: 4, reason: '원거리 힐과 나노 강화로 윈스턴의 진입 성공률을 높입니다.', tags: ['다이브 지원', '나노'] },
  { heroId: 'winston', partnerHeroId: 'brigitte', score: 4, reason: '후방 서포터를 보호해 다이브 조합의 안정성을 높입니다.', tags: ['보호', '안티다이브'] },

  { heroId: 'dva', partnerHeroId: 'ana', score: 4, reason: 'D.Va가 아나를 보호하면서 아나는 원거리에서 안정적으로 힐을 넣을 수 있습니다.', tags: ['보호', '원거리 힐'] },
  { heroId: 'dva', partnerHeroId: 'tracer', score: 4, reason: '동시에 후방을 흔들고 퇴로를 막는 다이브 압박을 만들 수 있습니다.', tags: ['다이브', '기동성'] },
  { heroId: 'dva', partnerHeroId: 'echo', score: 4, reason: '수직 기동성이 좋아 고지대와 공중 각도를 함께 장악하기 쉽습니다.', tags: ['수직 기동', '고지대'] },

  { heroId: 'sigma', partnerHeroId: 'baptiste', score: 5, reason: '방벽, 포킹, 불사 장치가 합쳐져 중장거리 안정성이 높습니다.', tags: ['포킹', '안정성'] },
  { heroId: 'sigma', partnerHeroId: 'zenyatta', score: 4, reason: '부조화와 중거리 화력으로 상대 탱커를 빠르게 압박합니다.', tags: ['포킹', '부조화'] },
  { heroId: 'sigma', partnerHeroId: 'sojourn', score: 4, reason: '시그마가 공간을 버는 동안 소전이 중거리 킬각을 만들기 좋습니다.', tags: ['중거리', '픽오프'] },

  { heroId: 'zarya', partnerHeroId: 'reaper', score: 4, reason: '방벽으로 리퍼의 진입과 궁극기 사용을 보호할 수 있습니다.', tags: ['방벽 지원', '근거리'] },
  { heroId: 'zarya', partnerHeroId: 'lucio', score: 4, reason: '속도 증폭으로 에너지 높은 자리야가 교전 거리를 빠르게 좁힙니다.', tags: ['속도', '브롤'] },
  { heroId: 'zarya', partnerHeroId: 'ana', score: 4, reason: '나노 강화와 방벽이 겹치면 강한 전진 타이밍을 만들 수 있습니다.', tags: ['나노', '전진'] },

  { heroId: 'ana', partnerHeroId: 'winston', score: 4, reason: '나노 강화와 원거리 힐로 윈스턴 다이브를 강하게 지원합니다.', tags: ['나노', '다이브'] },
  { heroId: 'ana', partnerHeroId: 'brigitte', score: 5, reason: '브리기테가 아나를 보호해 후방 안정성을 크게 올립니다.', tags: ['후방 보호', '안정성'] },
  { heroId: 'ana', partnerHeroId: 'genji', score: 5, reason: '나노 용검 조합이 강하지만 현재 샘플 영웅 목록에는 겐지가 없습니다.', tags: ['샘플', '확장 필요'] },

  { heroId: 'kiriko', partnerHeroId: 'junker-queen', score: 5, reason: '정화로 치유 차단 리스크를 줄이고 여우길로 난전 속도를 높입니다.', tags: ['정화', '난전'] },
  { heroId: 'kiriko', partnerHeroId: 'tracer', score: 4, reason: '순보로 기동성 높은 아군에게 합류하며 킬각을 도울 수 있습니다.', tags: ['합류', '기동성'] },
  { heroId: 'lucio', partnerHeroId: 'reinhardt', score: 5, reason: '속도 증폭으로 라인하르트의 전진과 후퇴 타이밍을 만듭니다.', tags: ['러시', '속도'] },
  { heroId: 'baptiste', partnerHeroId: 'sigma', score: 5, reason: '포킹 조합에서 안정적인 유지력과 불사 장치를 제공합니다.', tags: ['포킹', '유지력'] },
  { heroId: 'brigitte', partnerHeroId: 'ana', score: 5, reason: '아나를 지키면서 다이브를 받아치는 후방 코어가 됩니다.', tags: ['보호', '안티다이브'] },

  { heroId: 'reaper', partnerHeroId: 'zarya', score: 4, reason: '자리야 방벽이 리퍼의 근접 진입을 안전하게 만들어줍니다.', tags: ['방벽', '근거리'] },
  { heroId: 'mei', partnerHeroId: 'reinhardt', score: 5, reason: '빙벽 고립 후 라인하르트가 빠르게 마무리하기 좋습니다.', tags: ['고립', '브롤'] },
  { heroId: 'tracer', partnerHeroId: 'winston', score: 5, reason: '윈스턴의 진입 타이밍에 맞춰 후방을 같이 흔들 수 있습니다.', tags: ['다이브', '후방 압박'] },
  { heroId: 'sojourn', partnerHeroId: 'sigma', score: 4, reason: '시그마가 공간과 방벽을 제공하면 소전이 안정적으로 레일건 각을 봅니다.', tags: ['포킹', '픽오프'] }
];
