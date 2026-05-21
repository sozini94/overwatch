import { ScorePill } from '@/components/ScorePill';
import { RoleBadge } from '@/components/RoleBadge';
import { HeroPortrait } from '@/components/HeroPortrait';
import { Hero, Matchup } from '@/lib/types';

type CounterWithHero = Matchup & {
  counterHero?: Hero;
};

export function CounterCard({ matchup }: { matchup: CounterWithHero }) {
  if (!matchup.counterHero) return null;

  return (
    <article className="rounded-3xl border border-white/10 bg-ow-card/90 p-5 shadow-2xl shadow-black/20 transition hover:-translate-y-0.5 hover:border-ow-blue/50">
      <div className="flex items-start gap-4">
        <HeroPortrait hero={matchup.counterHero} size="lg" />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-2xl font-black tracking-tight">{matchup.counterHero.nameKo}</h3>
            <RoleBadge role={matchup.counterHero.role} />
          </div>
          <p className="mt-1 text-sm text-slate-400">{matchup.counterHero.nameEn}</p>
        </div>
        <ScorePill score={matchup.score} />
      </div>

      <p className="mt-4 leading-7 text-slate-100">{matchup.reason}</p>

      {matchup.warning && (
        <div className="mt-4 rounded-2xl border border-amber-400/20 bg-amber-400/10 p-3 text-sm text-amber-100">
          주의: {matchup.warning}
        </div>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        {matchup.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-200">
            #{tag}
          </span>
        ))}
      </div>

      <div className="mt-4 text-sm text-slate-400">난이도: {matchup.difficulty}</div>
    </article>
  );
}
