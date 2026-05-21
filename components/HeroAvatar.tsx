'use client';

import { useState } from 'react';
import { Crosshair, HeartPulse, Shield } from 'lucide-react';
import { Hero, Role } from '@/lib/types';

import Image from "next/image";

const roleTheme: Record<Role, { bg: string; badge: string; emoji: string; label: string }> = {
  Tank: { bg: 'from-[#b9e7ff] via-[#83cfff] to-[#6f8cff]', badge: 'bg-[#dff4ff] text-[#246aa2]', emoji: '🛡️', label: '탱' },
  Damage: { bg: 'from-[#ffd0d8] via-[#ff9fae] to-[#ff7a75]', badge: 'bg-[#ffe4e9] text-[#c64757]', emoji: '🎯', label: '딜' },
  Support: { bg: 'from-[#d7ffd7] via-[#93ebb0] to-[#5fcf9c]', badge: 'bg-[#e6ffe9] text-[#2f8a57]', emoji: '💚', label: '힐' }
};

function RoleIcon({ role, className }: { role: Role; className?: string }) {
  if (role === 'Tank') return <Shield className={className} />;
  if (role === 'Damage') return <Crosshair className={className} />;
  return <HeartPulse className={className} />;
}


type Props = {
  name: string;
  imageUrl?: string;
};

export function HeroAvatar({ name, imageUrl }: Props) {
  return (
    <div className="relative h-20 w-20 overflow-hidden rounded-3xl bg-pink-100 shadow-md">
      {imageUrl ? (
        <Image
          src={imageUrl}
          alt={name}
          fill
          className="object-cover"
          sizes="80px"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-2xl font-black text-pink-500">
          {name.slice(0, 2)}
        </div>
      )}
    </div>
  );
}