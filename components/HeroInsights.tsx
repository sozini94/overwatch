'use client';

import { Swords, Users } from 'lucide-react';
import { useMemo, useState } from 'react';
import { RoleBadge } from '@/components/RoleBadge';
import { HeroPortrait } from '@/components/HeroPortrait';
import { ScorePill } from '@/components/ScorePill';
import { getHero, getHeroCounters, getHeroes, getHeroSynergies } from '@/lib/data';
import { Role } from '@/lib/types';

const roleOptions: Array<{ value: Role | 'All'; label: string }> = [
  { value: 'All', label: '전체 역할' },
  { value: 'Tank', label: '탱커' },
  { value: 'Damage', label: '딜러' },
  { value: 'Support', label: '힐러/서포터' }
];

function targetLabel(role?: Role) {
  if (!role) return '이 캐릭터를 상대하기 좋은 영웅';
  return '이 캐릭터를 상대하기 좋은 영웅';
}

export function HeroInsights() {
  const heroes = getHeroes();
  const [heroId, setHeroId] = useState('winston');
  const [synergyRole, setSynergyRole] = useState<Role | 'All'>('All');
  const selectedHero = getHero(heroId);
  const counters = useMemo(() => getHeroCounters(heroId), [heroId]);
  const synergies = useMemo(() => getHeroSynergies(heroId, synergyRole), [heroId, synergyRole]);

  return (
    <section className="mx-auto mt-12 max-w-6xl">
      <div>
        <p className="text-sm font-bold uppercase tracking-[.3em] text-ow-orange">Hero detail</p>
        <h2 className="mt-2 text-3xl font-black md:text-4xl">캐릭터별 상성 & 팀 조합</h2>
        <p className="mt-3 max-w-2xl text-slate-300">캐릭터를 고르면 상성 캐릭터와 같은 팀일 때 조합이 좋은 캐릭터를 보여줍니다.</p>
      </div>

      <div className="mt-5 grid gap-4 rounded-[2rem] border border-white/10 bg-white/[0.06] p-5 md:grid-cols-[1.2fr_.8fr] md:p-7">
        <label>
          <span className="mb-2 block text-sm font-bold text-slate-300">캐릭터 선택</span>
          <select
            value={heroId}
            onChange={(event) => setHeroId(event.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none ring-ow-blue/40 focus:ring-4"
          >
            {heroes.map((hero) => (
              <option key={hero.id} value={hero.id}>{hero.nameKo} / {hero.nameEn}</option>
            ))}
          </select>
        </label>
        <label>
          <span className="mb-2 block text-sm font-bold text-slate-300">팀 조합 역할 필터</span>
          <select
            value={synergyRole}
            onChange={(event) => setSynergyRole(event.target.value as Role | 'All')}
            className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none ring-ow-blue/40 focus:ring-4"
          >
            {roleOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
        </label>
      </div>

      {selectedHero && (
        <div className="mt-4 flex flex-wrap items-center gap-4 rounded-3xl border border-white/10 bg-ow-card/80 p-5">
          <HeroPortrait hero={selectedHero} size="lg" />
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-2xl font-black">{selectedHero.nameKo}</h3>
              <RoleBadge role={selectedHero.role} />
            </div>
            <span className="text-sm text-slate-400">{selectedHero.nameEn}</span>
          </div>
        </div>
      )}

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-5">
          <div className="flex items-center gap-2 text-xl font-black"><Swords className="h-5 w-5 text-ow-orange" />{targetLabel(selectedHero?.role)}</div>
          <div className="mt-4 space-y-3">
            {counters.length > 0 ? counters.map((item) => {
              const shownHero = item.counterHero;
              return shownHero ? (
                <article key={`${item.enemyHeroId}-${item.counterHeroId}`} className="rounded-2xl border border-white/10 bg-ow-card/90 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <HeroPortrait hero={shownHero} size="sm" />
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="text-lg font-black">{shownHero.nameKo}</h4>
                          <RoleBadge role={shownHero.role} />
                        </div>
                        <p className="mt-1 text-xs text-slate-400">{shownHero.nameEn}</p>
                      </div>
                    </div>
                    <ScorePill score={item.score} />
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-200">{item.reason}</p>
                </article>
              ) : null;
            }) : <p className="rounded-2xl bg-white/5 p-4 text-sm text-slate-300">아직 등록된 상성 데이터가 없습니다.</p>}
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-5">
          <div className="flex items-center gap-2 text-xl font-black"><Users className="h-5 w-5 text-ow-blue" />팀일 때 좋은 조합</div>
          <div className="mt-4 space-y-3">
            {synergies.length > 0 ? synergies.map((item) => item.partnerHero && (
              <article key={`${item.heroId}-${item.partnerHeroId}`} className="rounded-2xl border border-white/10 bg-ow-card/90 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <HeroPortrait hero={item.partnerHero} size="sm" />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-lg font-black">{item.partnerHero.nameKo}</h4>
                        <RoleBadge role={item.partnerHero.role} />
                      </div>
                      <p className="mt-1 text-xs text-slate-400">{item.partnerHero.nameEn}</p>
                    </div>
                  </div>
                  <ScorePill score={item.score} />
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-200">{item.reason}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.tags.map((tag) => <span key={tag} className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-200">#{tag}</span>)}
                </div>
              </article>
            )) : <p className="rounded-2xl bg-white/5 p-4 text-sm text-slate-300">아직 등록된 조합 데이터가 없습니다.</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
