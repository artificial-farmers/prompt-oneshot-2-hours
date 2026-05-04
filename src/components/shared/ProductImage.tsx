import { Pill as PillIcon } from 'lucide-react';

type Props = {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
};

const SIZES: Record<NonNullable<Props['size']>, string> = {
  sm: 'w-12 h-12',
  md: 'w-24 h-24',
  lg: 'w-48 h-48',
  xl: 'w-full aspect-square',
};

const ICON_SIZES: Record<NonNullable<Props['size']>, number> = {
  sm: 16,
  md: 28,
  lg: 56,
  xl: 96,
};

export default function ProductImage({ size = 'md', className = '' }: Props) {
  return (
    <div
      className={`${SIZES[size]} rounded-card bg-mint flex items-center justify-center text-sage shrink-0 ${className}`}
    >
      <PillIcon size={ICON_SIZES[size]} strokeWidth={1.5} />
    </div>
  );
}
