type StatProps = {
  number: string | number;
  unit?: string;
  label: string;
  className?: string;
};

export function Stat({ number, unit, label, className = '' }: StatProps) {
  return (
    <div className={`p-8 ${className}`}>
      <p className="font-serif text-stat text-ink">
        {number}
        {unit && <span className="text-sage">{unit}</span>}
      </p>
      <p className="mt-2 text-caption text-ink-soft">{label}</p>
    </div>
  );
}

type StatStripProps = {
  stats: StatProps[];
};

export function StatStrip({ stats }: StatStripProps) {
  return (
    <div className="grid grid-cols-4 gap-px bg-line border border-line">
      {stats.map((s, i) => (
        <div key={i} className="bg-bg">
          <Stat {...s} />
        </div>
      ))}
    </div>
  );
}
