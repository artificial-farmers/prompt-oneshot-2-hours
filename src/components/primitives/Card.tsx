import type { HTMLAttributes, ReactNode } from 'react';

type CardVariant = 'default' | 'dark';

type CardProps = HTMLAttributes<HTMLDivElement> & {
  variant?: CardVariant;
  hoverable?: boolean;
  icon?: ReactNode;
  children?: ReactNode;
};

export function Card({
  variant = 'default',
  hoverable = true,
  className = '',
  children,
  icon,
  ...props
}: CardProps) {
  const base = 'rounded-card p-7 flex flex-col transition-all duration-300';
  const variants: Record<CardVariant, string> = {
    default: `bg-surface border border-line min-h-[280px] ${
      hoverable ? 'hover:-translate-y-0.5 hover:shadow-card-hover hover:border-sage-soft' : ''
    }`,
    dark: 'bg-ink text-bg min-h-[280px] relative overflow-hidden bg-sage-radial',
  };

  return (
    <div className={`${base} ${variants[variant]} ${className}`} {...props}>
      {icon && (
        <div
          className={`w-11 h-11 rounded-xl flex items-center justify-center mb-6 ${
            variant === 'dark' ? 'bg-sage/20 text-sage-light' : 'bg-mint text-sage'
          }`}
        >
          {icon}
        </div>
      )}
      {children}
    </div>
  );
}

type CardTitleProps = {
  variant?: CardVariant;
  className?: string;
  children?: ReactNode;
};

export function CardTitle({ variant = 'default', className = '', children }: CardTitleProps) {
  if (variant === 'dark') {
    return <h3 className={`font-serif text-h3-lg ${className}`}>{children}</h3>;
  }
  return <h3 className={`text-h3 ${className}`}>{children}</h3>;
}

type CardBodyProps = {
  className?: string;
  children?: ReactNode;
};

export function CardBody({ className = '', children }: CardBodyProps) {
  return <p className={`text-body text-ink-soft mt-2 flex-1 ${className}`}>{children}</p>;
}
