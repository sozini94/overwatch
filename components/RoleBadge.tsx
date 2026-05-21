import { Role } from '@/lib/types';

const label: Record<Role, string> = {
  Tank: '탱커',
  Damage: '딜러',
  Support: '서포터'
};

export function RoleBadge({ role }: { role: Role }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/10 px-2.5 py-1 text-xs font-semibold text-slate-100">
      {label[role]}
    </span>
  );
}
