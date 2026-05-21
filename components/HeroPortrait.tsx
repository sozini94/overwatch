'use client';

import Image from 'next/image';
import { Sparkles } from 'lucide-react';
import { useHeroImage } from '@/hooks/useHeroImage';
import { Hero } from '@/lib/types';

type Props = {
  hero: Hero;
  size?: 'sm' | 'md' | 'lg';
};

const sizeClass = {
  sm: 'h-14 w-14 rounded-2xl',
  md: 'h-20 w-20 rounded-[1.4rem]',
  lg: 'h-28 w-28 rounded-[2rem]'
};

export function HeroPortrait({ hero, size = 'md' }: Props) {
  const { imageUrl, isLoading } = useHeroImage(hero.slug ?? hero.id);

  return (
    <div className={`relative shrink-0 overflow-hidden border-2 border-white/70 bg-gradient-to-br from-pink-100 via-sky-100 to-amber-100 shadow-lg ${sizeClass[size]}`}>
      {imageUrl ? (
        <Image
          src={imageUrl}
          alt={`${hero.nameKo} portrait`}
          fill
          sizes={size === 'lg' ? '112px' : size === 'md' ? '80px' : '56px'}
          className="object-cover"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-pink-500">
          {isLoading ? <Sparkles className="h-5 w-5 animate-pulse" /> : <span className="text-lg font-black">{hero.nameKo.slice(0, 2)}</span>}
        </div>
      )}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-white/25" />
    </div>
  );
}
