'use client';

import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CounterCard } from '@/components/CounterCard';
import { getCounters, getHeroes } from '@/lib/data';
import { Role } from '@/lib/types';

const roleOptions: Array<{ value: Role | 'All'; label: string }> = [
  { value: 'All', label: '전체 역할' },
  { value: 'Tank', label: '탱커만' },
  { value: 'Damage', label: '딜러만' },
  { value: 'Support', label: '서포터만' }
];

const enemyRoleOptions: Array<{ value: Role | 'All'; label: string }> = [
  { value: 'All', label: '상대 전체' },
  { value: 'Tank', label: '상대 탱커' },
  { value: 'Damage', label: '상대 딜러' },
  { value: 'Support', label: '상대 힐러/서포터' }
];

export function CounterPicker() {
  const [enemyRole, setEnemyRole] = useState<Role | 'All'>('All');
  const enemyHeroes = getHeroes(enemyRole);
  const allHeroes = getHeroes();
  const [enemyHeroId, setEnemyHeroId] = useState(allHeroes[0]?.id ?? 'winston');
  const [role, setRole] = useState<Role | 'All'>('All');
  const [query, setQuery] = useState('');

  const selectedHero = allHeroes.find((hero) => hero.id === enemyHeroId);
  const counters = useMemo(() => getCounters(enemyHeroId, role, query), [enemyHeroId, role, query]);

  function handleEnemyRoleChange(nextRole: Role | 'All') {
    setEnemyRole(nextRole);
    const nextHeroes = getHeroes(nextRole);
    if (!nextHeroes.some((hero) => hero.id === enemyHeroId)) {
      setEnemyHeroId(nextHeroes[0]?.id ?? allHeroes[0]?.id ?? 'winston');
    }
  }

  return (
    <section className="mx-auto mt-8 max-w-6xl">
      <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-5 shadow-2xl shadow-black/20 backdrop-blur md:p-7">
        <div className="grid gap-4 md:grid-cols-[.9fr_1.2fr_.8fr_1fr]">
          <label className="block">
            <span className="mb-2 block text-sm font-bold text-slate-300">상대 역할</span>
            <select
              value={enemyRole}
              onChange={(event) => handleEnemyRoleChange(event.target.value as Role | 'All')}
              className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none ring-ow-blue/40 focus:ring-4"
            >
              {enemyRoleOptions.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-bold text-slate-300">상대 캐릭터</span>
            <select
              value={enemyHeroId}
              onChange={(event) => setEnemyHeroId(event.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none ring-ow-blue/40 focus:ring-4"
            >
              {enemyHeroes.map((hero) => (
                <option key={hero.id} value={hero.id}>
                  {hero.nameKo} / {hero.nameEn}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-bold text-slate-300">내 역할</span>
            <select
              value={role}
              onChange={(event) => setRole(event.target.value as Role | 'All')}
              className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none ring-ow-blue/40 focus:ring-4"
            >
              {roleOptions.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-bold text-slate-300">검색</span>
            <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 ring-ow-blue/40 focus-within:ring-4">
              <Search className="h-5 w-5 text-slate-400" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="예: 힐밴, 빔, 리퍼"
                className="w-full bg-transparent text-white outline-none placeholder:text-slate-500"
              />
            </div>
          </label>
        </div>
      </div>

      <div className="mt-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-[.3em] text-ow-orange">Counter result</p>
          <h2 className="mt-2 text-3xl font-black md:text-4xl">
            {selectedHero?.nameKo} 상성 추천
          </h2>
        </div>
        <p className="text-sm text-slate-400">총 {counters.length}개 추천</p>
      </div>

      {counters.length > 0 ? (
        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {counters.map((matchup) => (
            <CounterCard key={`${matchup.enemyHeroId}-${matchup.counterHeroId}`} matchup={matchup} />
          ))}
        </div>
      ) : (
        <div className="mt-5 rounded-3xl border border-white/10 bg-white/[0.06] p-10 text-center text-slate-300">
          조건에 맞는 추천이 없습니다. data/matchups.ts에 해당 캐릭터 상성 데이터를 추가하세요.
        </div>
      )}
    </section>
  );
}
