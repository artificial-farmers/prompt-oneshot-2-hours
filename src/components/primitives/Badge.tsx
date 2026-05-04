import type { ReactNode } from 'react';

export type BadgeTone =
  | 'pending'
  | 'processing'
  | 'shipping'
  | 'delivered'
  | 'cancelled'
  | 'rejected'
  | 'neutral';

type BadgeProps = {
  tone?: BadgeTone;
  children?: ReactNode;
  className?: string;
};

export function Badge({ tone = 'neutral', children, className = '' }: BadgeProps) {
  const tones: Record<BadgeTone, string> = {
    pending: 'bg-mint text-sage border-sage-soft',
    processing: 'bg-amber-50 text-amber-700 border-amber-200',
    shipping: 'bg-blue-50 text-blue-700 border-blue-200',
    delivered: 'bg-sage/10 text-sage border-sage-soft',
    cancelled: 'bg-stone-100 text-ink-soft border-line',
    rejected: 'bg-red-50 text-red-700 border-red-200',
    neutral: 'bg-surface text-ink-soft border-line',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-pill border text-caption font-medium ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
