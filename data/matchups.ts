import { Matchup, PatchInfo } from '@/lib/types';

export const patchInfo: PatchInfo = {
  version: 'sample-data-v1',
  updatedAt: '2026-05-21',
  note: '샘플 데이터입니다. 실제 서비스에서는 패치별 검증 데이터로 교체하세요.'
};

export const matchups: Matchup[] = [
  { enemyHeroId: 'winston', counterHeroId: 'reaper', score: 5, difficulty: '쉬움', tags: ['근거리 폭딜', '다이브 대응'], reason: '윈스턴이 점프로 진입한 뒤 가까운 거리에서 싸울 때 리퍼의 산탄 피해가 크게 들어갑니다.' },
  { enemyHeroId: 'winston', counterHeroId: 'bastion', score: 4, difficulty: '보통', tags: ['화력 압박'], reason: '윈스턴 방벽 안팎에서 높은 지속 화력으로 진입 시간을 짧게 만들 수 있습니다.', warning: '포지션이 노출되면 역으로 다이브 대상이 됩니다.' },
  { enemyHeroId: 'winston', counterHeroId: 'brigitte', score: 4, difficulty: '보통', tags: ['아군 보호', '넉백'], reason: '다이브를 받는 아군을 보호하고 윈스턴의 진입 리듬을 끊기 좋습니다.' },

  { enemyHeroId: 'dva', counterHeroId: 'zarya', score: 5, difficulty: '보통', tags: ['방어 매트릭스 무시', '빔'], reason: '자리야의 입자포는 방어 매트릭스로 막기 어렵고, D.Va가 근접할수록 압박이 강해집니다.' },
  { enemyHeroId: 'dva', counterHeroId: 'symmetra', score: 4, difficulty: '보통', tags: ['빔', '근접 압박'], reason: '빔 계열 피해로 매트릭스 의존도를 낮추고 근거리 교전을 압박할 수 있습니다.' },
  { enemyHeroId: 'dva', counterHeroId: 'mei', score: 4, difficulty: '보통', tags: ['고립', '생존'], reason: '벽으로 D.Va의 퇴로를 끊거나 부스터 진입 후 생존하며 시간을 벌 수 있습니다.' },

  { enemyHeroId: 'doomfist', counterHeroId: 'sombra', score: 5, difficulty: '보통', tags: ['해킹', '진입 차단'], reason: '둠피스트는 스킬 연계 의존도가 높아 해킹 타이밍이 맞으면 진입과 탈출이 크게 제한됩니다.' },
  { enemyHeroId: 'doomfist', counterHeroId: 'ana', score: 4, difficulty: '어려움', tags: ['수면총', '힐밴'], reason: '수면총과 생체 수류탄으로 둠피스트의 진입 후 생존력을 낮출 수 있습니다.', warning: '수면총을 빗나가면 위험합니다.' },
  { enemyHeroId: 'doomfist', counterHeroId: 'cassidy', score: 4, difficulty: '보통', tags: ['CC', '근거리 견제'], reason: '근접 진입한 둠피스트를 방해하고 빠르게 체력을 깎는 데 유리합니다.' },

  { enemyHeroId: 'reinhardt', counterHeroId: 'ramattra', score: 4, difficulty: '보통', tags: ['방벽 압박', '근접 맞대응'], reason: '네메시스 폼으로 방벽 뒤 대상을 압박하고 라인하르트의 전진을 늦출 수 있습니다.' },
  { enemyHeroId: 'reinhardt', counterHeroId: 'bastion', score: 5, difficulty: '보통', tags: ['방벽 파괴', '화력'], reason: '강한 화력으로 라인하르트 방벽 자원을 빠르게 소모시켜 공간 장악을 방해합니다.' },
  { enemyHeroId: 'reinhardt', counterHeroId: 'pharah', score: 4, difficulty: '보통', tags: ['고지대', '공중 견제'], reason: '라인하르트가 직접 압박하기 어려운 공중 각도에서 지속적으로 피해를 줄 수 있습니다.' },

  { enemyHeroId: 'zarya', counterHeroId: 'reinhardt', score: 4, difficulty: '보통', tags: ['근접 압박', '방벽 관리'], reason: '자리야 방벽을 무리하게 충전시키지 않으면서 근접 공간 싸움을 강하게 걸 수 있습니다.' },
  { enemyHeroId: 'zarya', counterHeroId: 'pharah', score: 4, difficulty: '보통', tags: ['사거리', '공중'], reason: '자리야의 빔 사거리 밖에서 압박할 수 있어 에너지 높은 자리야를 피하기 좋습니다.' },
  { enemyHeroId: 'zarya', counterHeroId: 'zenyatta', score: 4, difficulty: '어려움', tags: ['부조화', '포커싱'], reason: '부조화의 구슬로 방벽이 빠진 자리야를 빠르게 녹일 수 있습니다.', warning: '자리야 에너지가 높을 때 정면 교전은 피해야 합니다.' },

  { enemyHeroId: 'mauga', counterHeroId: 'ana', score: 5, difficulty: '보통', tags: ['힐밴', '수면'], reason: '마우가는 회복과 지속 교전에 강하므로 생체 수류탄으로 회복을 끊는 가치가 큽니다.' },
  { enemyHeroId: 'mauga', counterHeroId: 'zenyatta', score: 4, difficulty: '보통', tags: ['부조화', '집중 포화'], reason: '큰 히트박스와 전진형 플레이를 부조화로 벌하기 좋습니다.' },
  { enemyHeroId: 'mauga', counterHeroId: 'sigma', score: 4, difficulty: '보통', tags: ['거리 조절', '피해 흡수'], reason: '방벽과 키네틱 손아귀로 마우가의 정면 화력을 흘리며 거리 싸움을 만들 수 있습니다.' },

  { enemyHeroId: 'roadhog', counterHeroId: 'ana', score: 5, difficulty: '보통', tags: ['힐밴', '수면'], reason: '숨 돌리기 회복을 생체 수류탄으로 차단하면 로드호그의 생존력이 크게 떨어집니다.' },
  { enemyHeroId: 'roadhog', counterHeroId: 'zenyatta', score: 4, difficulty: '보통', tags: ['부조화', '큰 히트박스'], reason: '부조화로 큰 체력을 빠르게 깎아 갈고리 이후에도 역압박을 만들 수 있습니다.' },
  { enemyHeroId: 'roadhog', counterHeroId: 'orisa', score: 4, difficulty: '보통', tags: ['갈고리 대응', '밀어내기'], reason: '강화와 투창으로 갈고리 연계를 버티거나 방해하기 좋습니다.' },

  { enemyHeroId: 'sigma', counterHeroId: 'reinhardt', score: 4, difficulty: '보통', tags: ['근접 압박'], reason: '근접 난전으로 들어가면 시그마가 거리와 각도를 유지하기 어려워집니다.' },
  { enemyHeroId: 'sigma', counterHeroId: 'symmetra', score: 4, difficulty: '보통', tags: ['방벽 압박', '빔'], reason: '방벽을 이용해 빔 충전 각을 만들고 좁은 구역에서 압박하기 좋습니다.' },
  { enemyHeroId: 'sigma', counterHeroId: 'tracer', score: 3, difficulty: '어려움', tags: ['후방 압박', '각도 분산'], reason: '시그마가 정면에 집중할 때 후방과 측면을 흔들어 방벽 가치를 낮출 수 있습니다.' },

  { enemyHeroId: 'orisa', counterHeroId: 'zarya', score: 4, difficulty: '보통', tags: ['빔', '방어기 우회'], reason: '오리사의 방어기를 빔으로 압박하고 긴 교전에서 에너지 이득을 볼 수 있습니다.' },
  { enemyHeroId: 'orisa', counterHeroId: 'zenyatta', score: 4, difficulty: '보통', tags: ['부조화', '포커싱'], reason: '단단한 오리사를 부조화로 녹이는 포커싱 운영에 좋습니다.' },
  { enemyHeroId: 'orisa', counterHeroId: 'mei', score: 3, difficulty: '보통', tags: ['고립', '진입 차단'], reason: '벽으로 오리사의 전진을 끊고 아군이 거리를 벌 시간을 만들 수 있습니다.' },

  { enemyHeroId: 'ramattra', counterHeroId: 'ana', score: 4, difficulty: '보통', tags: ['수면', '힐밴'], reason: '네메시스 폼 진입 때 수면총이나 힐밴으로 강한 타이밍을 무력화할 수 있습니다.' },
  { enemyHeroId: 'ramattra', counterHeroId: 'bastion', score: 4, difficulty: '보통', tags: ['화력', '폼 압박'], reason: '네메시스 폼으로 전진하는 라마트라를 높은 화력으로 밀어낼 수 있습니다.' },
  { enemyHeroId: 'ramattra', counterHeroId: 'lucio', score: 3, difficulty: '보통', tags: ['속도', '카이팅'], reason: '라마트라의 궁극기와 네메시스 폼 타이밍에 팀이 빠질 수 있게 도와줍니다.' },

  { enemyHeroId: 'wrecking-ball', counterHeroId: 'sombra', score: 5, difficulty: '보통', tags: ['해킹', '기동성 차단'], reason: '레킹볼의 핵심인 기동성과 진입 후 탈출을 해킹으로 제한할 수 있습니다.' },
  { enemyHeroId: 'wrecking-ball', counterHeroId: 'mei', score: 4, difficulty: '보통', tags: ['둔화', '고립'], reason: '굴러오는 경로를 방해하고 고립시켜 포커싱 시간을 만들 수 있습니다.' },
  { enemyHeroId: 'wrecking-ball', counterHeroId: 'brigitte', score: 4, difficulty: '보통', tags: ['넉백', '아군 보호'], reason: '후방 진입을 견제하고 물린 아군을 보호하는 데 강합니다.' },

  { enemyHeroId: 'junker-queen', counterHeroId: 'kiriko', score: 4, difficulty: '보통', tags: ['정화', '궁 대응'], reason: '정화의 방울로 출혈과 치유 차단 타이밍을 해제할 수 있어 정커퀸의 킬각을 줄입니다.' },
  { enemyHeroId: 'junker-queen', counterHeroId: 'ana', score: 4, difficulty: '보통', tags: ['힐밴', '수면'], reason: '정커퀸의 자기 회복과 난전 유지력을 생체 수류탄으로 끊을 수 있습니다.' },
  { enemyHeroId: 'junker-queen', counterHeroId: 'pharah', score: 3, difficulty: '보통', tags: ['공중', '거리'], reason: '정커퀸이 직접 닿기 어려운 공중과 중거리에서 압박할 수 있습니다.' },

  // Damage heroes as enemy picks
  { enemyHeroId: 'reaper', counterHeroId: 'pharah', score: 4, difficulty: '보통', tags: ['거리 유지', '공중 압박'], reason: '리퍼는 근거리 교전에 강하므로 파라처럼 거리를 벌리고 공중 각을 잡는 영웅이 상대하기 좋습니다.' },
  { enemyHeroId: 'reaper', counterHeroId: 'cassidy', score: 4, difficulty: '보통', tags: ['중거리 견제', '마무리'], reason: '캐서디는 중거리에서 리퍼가 접근하기 전에 체력을 깎고 망령화 이후를 압박할 수 있습니다.' },
  { enemyHeroId: 'bastion', counterHeroId: 'ana', score: 4, difficulty: '보통', tags: ['수면', '힐밴'], reason: '바스티온의 강한 포탑 타이밍을 수면총으로 끊거나 힐밴으로 포커싱하기 좋습니다.' },
  { enemyHeroId: 'bastion', counterHeroId: 'sigma', score: 4, difficulty: '보통', tags: ['피해 흡수', '방벽'], reason: '시그마는 방벽과 키네틱 손아귀로 바스티온의 고화력 타이밍을 흘리기 좋습니다.' },
  { enemyHeroId: 'mei', counterHeroId: 'pharah', score: 4, difficulty: '보통', tags: ['공중', '거리'], reason: '메이는 근거리와 좁은 길목에서 강하므로 공중에서 각을 벌리는 파라가 압박하기 좋습니다.' },
  { enemyHeroId: 'mei', counterHeroId: 'sojourn', score: 4, difficulty: '보통', tags: ['중장거리', '기동성'], reason: '소전은 중장거리 포킹과 슬라이드로 메이의 둔화와 벽 각을 피하며 싸울 수 있습니다.' },
  { enemyHeroId: 'sombra', counterHeroId: 'brigitte', score: 4, difficulty: '보통', tags: ['후방 보호', '견제'], reason: '브리기테는 해킹 후 진입하는 솜브라를 밀어내고 물린 아군을 보호하기 좋습니다.' },
  { enemyHeroId: 'sombra', counterHeroId: 'cassidy', score: 4, difficulty: '보통', tags: ['근거리 대응', '마무리'], reason: '캐서디는 은신 해제 후 가까이 들어온 솜브라를 빠르게 압박하고 킬각을 만들 수 있습니다.' },
  { enemyHeroId: 'cassidy', counterHeroId: 'winston', score: 4, difficulty: '보통', tags: ['다이브', '방벽'], reason: '윈스턴은 방벽으로 캐서디의 시야와 딜각을 끊고 기동성으로 접근 압박을 줄 수 있습니다.' },
  { enemyHeroId: 'cassidy', counterHeroId: 'sigma', score: 3, difficulty: '보통', tags: ['방벽', '거리 조절'], reason: '시그마는 방벽으로 캐서디의 중거리 사격 각을 제한하고 안정적으로 공간을 잡을 수 있습니다.' },
  { enemyHeroId: 'symmetra', counterHeroId: 'pharah', score: 4, difficulty: '보통', tags: ['공중', '터렛 회피'], reason: '파라는 시메트라의 빔과 포탑 영향권 밖에서 압박할 수 있습니다.' },
  { enemyHeroId: 'symmetra', counterHeroId: 'winston', score: 3, difficulty: '보통', tags: ['터렛 정리', '다이브'], reason: '윈스턴은 테슬라 캐논으로 포탑을 정리하고 방벽으로 시메트라의 딜각을 끊을 수 있습니다.' },
  { enemyHeroId: 'pharah', counterHeroId: 'cassidy', score: 5, difficulty: '보통', tags: ['히트스캔', '공중 견제'], reason: '캐서디는 히트스캔 공격으로 공중의 파라를 직접 견제하기 좋습니다.' },
  { enemyHeroId: 'pharah', counterHeroId: 'baptiste', score: 4, difficulty: '보통', tags: ['히트스캔', '고지대'], reason: '바티스트는 점프 부츠와 히트스캔 사격으로 파라를 지속적으로 견제할 수 있습니다.' },
  { enemyHeroId: 'echo', counterHeroId: 'cassidy', score: 4, difficulty: '보통', tags: ['히트스캔', '공중 견제'], reason: '캐서디는 에코가 공중에서 각을 잡을 때 안정적으로 체력을 깎을 수 있습니다.' },
  { enemyHeroId: 'echo', counterHeroId: 'baptiste', score: 4, difficulty: '보통', tags: ['히트스캔', '생존'], reason: '바티스트는 에코의 포커싱을 불사 장치로 버티고 중거리에서 견제할 수 있습니다.' },
  { enemyHeroId: 'sojourn', counterHeroId: 'winston', score: 4, difficulty: '보통', tags: ['다이브', '시야 차단'], reason: '윈스턴은 소전의 포킹 각을 방벽으로 끊고 이동기로 압박할 수 있습니다.' },
  { enemyHeroId: 'sojourn', counterHeroId: 'tracer', score: 3, difficulty: '어려움', tags: ['후방 압박', '기동성'], reason: '트레이서는 소전이 레일건 각을 잡기 어렵게 측후방을 계속 흔들 수 있습니다.' },
  { enemyHeroId: 'tracer', counterHeroId: 'brigitte', score: 5, difficulty: '보통', tags: ['후방 보호', '근접 견제'], reason: '브리기테는 트레이서의 근접 진입을 견제하고 물리는 아군을 보호하기 좋습니다.' },
  { enemyHeroId: 'tracer', counterHeroId: 'cassidy', score: 4, difficulty: '보통', tags: ['근거리 대응', '마무리'], reason: '캐서디는 트레이서가 점멸로 들어온 뒤 체력이 낮은 타이밍을 벌하기 좋습니다.' },
  { enemyHeroId: 'genji', counterHeroId: 'winston', score: 4, difficulty: '보통', tags: ['빔형 공격', '다이브 대응'], reason: '윈스턴의 테슬라 캐논은 튕겨내기로 막기 어렵고 겐지의 기동 경로를 따라 압박할 수 있습니다.' },
  { enemyHeroId: 'genji', counterHeroId: 'brigitte', score: 4, difficulty: '보통', tags: ['후방 보호', '근접 견제'], reason: '브리기테는 겐지가 후방을 물 때 밀어내고 아군 생존을 도울 수 있습니다.' },

  // Support heroes as enemy picks
  { enemyHeroId: 'ana', counterHeroId: 'tracer', score: 4, difficulty: '어려움', tags: ['후방 압박', '스킬 낭비 유도'], reason: '트레이서는 아나의 수면총과 생체 수류탄을 빼게 만들고 후방 압박을 줄 수 있습니다.' },
  { enemyHeroId: 'ana', counterHeroId: 'winston', score: 4, difficulty: '보통', tags: ['다이브', '시야 차단'], reason: '윈스턴은 방벽으로 아나의 힐각과 수면각을 끊으며 진입 압박을 줄 수 있습니다.' },
  { enemyHeroId: 'zenyatta', counterHeroId: 'tracer', score: 5, difficulty: '보통', tags: ['후방 암살', '기동성'], reason: '젠야타는 기동기가 없어 트레이서의 반복 압박에 취약합니다.' },
  { enemyHeroId: 'zenyatta', counterHeroId: 'winston', score: 4, difficulty: '보통', tags: ['다이브', '고립'], reason: '윈스턴은 젠야타를 빠르게 고립시키고 방벽으로 아군 지원을 차단할 수 있습니다.' },
  { enemyHeroId: 'brigitte', counterHeroId: 'pharah', score: 4, difficulty: '보통', tags: ['공중', '거리'], reason: '브리기테는 원거리와 공중 견제 수단이 제한적이라 파라가 안전하게 압박하기 좋습니다.' },
  { enemyHeroId: 'brigitte', counterHeroId: 'bastion', score: 3, difficulty: '보통', tags: ['화력', '방벽 압박'], reason: '바스티온은 브리기테가 전진하기 전에 높은 화력으로 방벽과 체력을 압박할 수 있습니다.' },
  { enemyHeroId: 'kiriko', counterHeroId: 'winston', score: 3, difficulty: '보통', tags: ['다이브', '스킬 강제'], reason: '윈스턴은 키리코의 순보와 정화를 강제로 빼게 만들며 후방을 흔들 수 있습니다.' },
  { enemyHeroId: 'kiriko', counterHeroId: 'tracer', score: 3, difficulty: '어려움', tags: ['후방 압박', '쿨타임 관리'], reason: '트레이서는 키리코의 생존기를 빼게 만들 수 있지만, 키리코가 순보로 빠질 수 있어 추격 판단이 중요합니다.' },
  { enemyHeroId: 'lucio', counterHeroId: 'mei', score: 3, difficulty: '보통', tags: ['둔화', '진입 차단'], reason: '메이는 루시우의 속도 운영을 둔화와 벽으로 끊고 좁은 길목에서 압박할 수 있습니다.' },
  { enemyHeroId: 'lucio', counterHeroId: 'cassidy', score: 3, difficulty: '보통', tags: ['히트스캔', '마무리'], reason: '캐서디는 벽타기로 움직이는 루시우를 중거리에서 견제하고 낮은 체력 타이밍을 마무리하기 좋습니다.' },
  { enemyHeroId: 'baptiste', counterHeroId: 'winston', score: 3, difficulty: '보통', tags: ['다이브', '불사 장치 강제'], reason: '윈스턴은 바티스트의 고지대 포지션을 압박하고 불사 장치를 강제로 빼게 만들 수 있습니다.' },
  { enemyHeroId: 'baptiste', counterHeroId: 'tracer', score: 3, difficulty: '어려움', tags: ['후방 압박', '쿨타임 강제'], reason: '트레이서는 바티스트의 회복 폭발과 불사 장치를 빼게 만들며 팀 교전 전 자원을 소모시킬 수 있습니다.' },
  { enemyHeroId: 'lifeweaver', counterHeroId: 'tracer', score: 4, difficulty: '보통', tags: ['후방 압박', '기동성'], reason: '트레이서는 라이프위버의 위치를 계속 압박해 생명의 손길 타이밍을 어렵게 만들 수 있습니다.' },
  { enemyHeroId: 'lifeweaver', counterHeroId: 'winston', score: 4, difficulty: '보통', tags: ['다이브', '고립'], reason: '윈스턴은 라이프위버의 후방 포지션에 빠르게 접근해 이동기를 강제로 사용하게 만들 수 있습니다.' },
];
