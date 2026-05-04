import type { ReactNode } from 'react';

type PillTone = 'default' | 'neutral';

type PillProps = {
  tone?: PillTone;
  pulse?: boolean;
  children?: ReactNode;
  className?: string;
};

export function Pill({ tone = 'default', pulse = false, children, className = '' }: PillProps) {
  const tones: Record<PillTone, string> = {
    default: 'bg-mint border-sage-soft text-sage',
    neutral: 'bg-surface border-line text-ink-soft',
  };

  return (
    <span
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-pill border text-sm ${tones[tone]} ${className}`}
    >
      {pulse && <span className="w-2 h-2 rounded-full bg-sage animate-pulse-soft" />}
      {children}
    </span>
  );
}
