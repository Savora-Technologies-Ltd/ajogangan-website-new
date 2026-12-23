/** The Ajo circle as a flat drawing: `count` members, one of them receiving. */
export function CircleMark({ count = 10, active = 7, base = "#0b6d57", centre, className = "" }: { count?: number; active?: number; base?: string; centre?: string; className?: string }) {
  const size = Math.min(48, 420 / count);
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden>
      {centre && <circle cx="200" cy="200" r="62" fill={centre} />}
      {Array.from({ length: count }, (_, i) => {
        const a = (i / count) * Math.PI * 2;
        return <circle key={i} cx={(200 + Math.sin(a) * 140).toFixed(1)} cy={(200 - Math.cos(a) * 140).toFixed(1)} r={size} fill={i === active ? "#9fe870" : base} />;
      })}
    </svg>
  );
}
