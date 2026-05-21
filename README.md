# OW2 Counter App - OverFast 이미지 연동 버전

Next.js + Tailwind CSS로 만든 오버워치 2 상성/맵/팀 조합 추천 앱입니다.

## 실행

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000`으로 접속하세요.

## 이번 버전 변경점

- 상대 캐릭터 선택: 탱커/딜러/서포터 전체 지원
- OverFast API에서 캐릭터 초상화 자동 로딩
- `portrait` 이미지가 없거나 API 호출 실패 시 한글 이니셜 fallback 표시
- `next.config.mjs`에 Blizzard/OverFast 이미지 도메인 허용
- 맵 추천 카드, 상성 카드, 캐릭터 상세 카드에 실제 초상화 표시

## 이미지 연동 파일

- `app/api/heroes/[slug]/route.ts`: OverFast API 프록시 라우트
- `hooks/useHeroImage.ts`: 클라이언트에서 캐릭터 이미지 가져오는 hook
- `components/HeroPortrait.tsx`: 실제 초상화/fallback 표시 컴포넌트
- `next.config.mjs`: 외부 이미지 도메인 허용

## 데이터 수정

- 캐릭터 목록: `data/heroes.ts`
- 상성 데이터: `data/matchups.ts`
- 맵 추천: `data/maps.ts`
- 팀 조합: `data/synergies.ts`

OverFast API 주소는 캐릭터 `id`를 slug로 사용합니다. 예: `dva`, `soldier-76`, `wrecking-ball`.
