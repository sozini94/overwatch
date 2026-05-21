export function ScorePill({ score }: { score: number }) {
  return (
    <div className="flex items-center gap-1" aria-label={`상성 점수 ${score}점`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <span
          key={index}
          className={`h-2.5 w-2.5 rounded-full ${index < score ? 'bg-ow-orange' : 'bg-white/15'}`}
        />
      ))}
      <span className="ml-2 text-sm font-bold text-ow-orange">{score}/5</span>
    </div>
  );
}
