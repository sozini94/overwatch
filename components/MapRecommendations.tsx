'use client';

import { MapPin } from 'lucide-react';
import { useMemo, useState } from 'react';
import { RoleBadge } from '@/components/RoleBadge';
import { HeroPortrait } from '@/components/HeroPortrait';
import { ScorePill } from '@/components/ScorePill';
import { getMapRecommendations, getMaps } from '@/lib/data';
import { Role } from '@/lib/types';

const roleOptions: Array<{ value: Role | 'All'; label: string }> = [
  { value: 'All', label: '전체 역할' },
  { value: 'Tank', label: '탱커' },
  { value: 'Damage', label: '딜러' },
  { value: 'Support', label: '힐러/서포터' }
];

export function MapRecommendations() {
  const maps = getMaps();
  const [mapId, setMapId] = useState(maps[0]?.id ?? 'kings-row');
  const [role, setRole] = useState<Role | 'All'>('All');
  const selectedMap = maps.find((map) => map.id === mapId);
  const recommendations = useMemo(() => getMapRecommendations(mapId, role), [mapId, role]);

  return (
    <section className="mx-auto mt-12 max-w-6xl">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-[.3em] text-ow-blue">Map picks</p>
          <h2 className="mt-2 text-3xl font-black md:text-4xl">맵별 추천 영웅</h2>
          <p className="mt-3 max-w-2xl text-slate-300">맵을 고르면 탱커, 딜러, 힐러/서포터 추천과 추천 이유를 볼 수 있습니다.</p>
        </div>
      </div>

      <div className="mt-5 grid gap-4 rounded-[2rem] border border-white/10 bg-white/[0.06] p-5 md:grid-cols-[1.2fr_.8fr] md:p-7">
        <label>
          <span className="mb-2 block text-sm font-bold text-slate-300">맵</span>
          <select
            value={mapId}
            onChange={(event) => setMapId(event.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none ring-ow-blue/40 focus:ring-4"
          >
            {maps.map((map) => (
              <option key={map.id} value={map.id}>{map.nameKo} / {map.nameEn}</option>
            ))}
          </select>
        </label>
        <label>
          <span className="mb-2 block text-sm font-bold text-slate-300">역할 필터</span>
          <select
            value={role}
            onChange={(event) => setRole(event.target.value as Role | 'All')}
            className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none ring-ow-blue/40 focus:ring-4"
          >
            {roleOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
        </label>
      </div>

      {selectedMap && (
        <div className="mt-4 rounded-3xl border border-white/10 bg-ow-card/80 p-5 text-slate-200">
          <div className="flex items-center gap-2 text-lg font-black"><MapPin className="h-5 w-5 text-ow-orange" />{selectedMap.nameKo}</div>
          <p className="mt-2 text-sm text-slate-400">{selectedMap.type} · {selectedMap.notes}</p>
        </div>
      )}

      <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {recommendations.map((item) => item.hero && (
          <article key={`${item.mapId}-${item.heroId}`} className="rounded-3xl border border-white/10 bg-ow-card/90 p-5 shadow-2xl shadow-black/20">
            <div className="flex items-start gap-4">
              <HeroPortrait hero={item.hero} size="md" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-2xl font-black">{item.hero.nameKo}</h3>
                  <RoleBadge role={item.hero.role} />
                </div>
                <p className="mt-1 text-sm text-slate-400">{item.hero.nameEn}</p>
              </div>
              <ScorePill score={item.score} />
            </div>
            <p className="mt-4 leading-7 text-slate-100">{item.reason}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {item.tags.map((tag) => <span key={tag} className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-200">#{tag}</span>)}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
