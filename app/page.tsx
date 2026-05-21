import { CounterPicker } from '@/components/CounterPicker';
import { HeroInsights } from '@/components/HeroInsights';
import { MapRecommendations } from '@/components/MapRecommendations';
import { patchInfo } from '@/data/matchups';

export default function Home() {
  return (
    <main className="min-h-screen px-5 py-8 md:px-8 md:py-12">
      <section className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-black uppercase tracking-[.35em] text-ow-blue">Overwatch 2</p>
            <h1 className="mt-3 max-w-3xl text-5xl font-black leading-tight md:text-7xl">
              상성 · 맵 · 팀 조합 추천
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
              상대 캐릭터 전체 카운터, 맵별 탱커/딜러/힐러 추천, 캐릭터별 상성과 팀 조합을 한 화면에서 확인합니다.
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-5 text-sm text-slate-300">
            <div className="font-bold text-white">데이터 버전</div>
            <div className="mt-2">{patchInfo.version}</div>
            <div>{patchInfo.updatedAt}</div>
          </div>
        </div>
      </section>

      <CounterPicker />
      <MapRecommendations />
      <HeroInsights />

      <section className="mx-auto mt-10 max-w-6xl rounded-3xl border border-white/10 bg-white/[0.05] p-5 text-sm leading-7 text-slate-300">
        <strong className="text-white">주의:</strong> 현재 데이터는 서비스 시작용 샘플입니다. 실제 배포 전에는 패치 버전별로 검증된 상성/맵/조합 데이터와 출처를 붙여 관리하세요.
      </section>
    </main>
  );
}
