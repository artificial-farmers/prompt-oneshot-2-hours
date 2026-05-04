import { ArrowRight } from 'lucide-react';
import type { ButtonHTMLAttributes, ElementType, ReactNode } from 'react';

type Variant = 'primary' | 'ghost' | 'nav' | 'link';

const baseClasses =
  'inline-flex items-center justify-center gap-2 rounded-pill font-medium transition-all duration-200';

const variantClasses: Record<Variant, string> = {
  primary: 'bg-ink text-bg hover:bg-sage px-6 py-3.5',
  ghost: 'bg-transparent text-ink border border-line hover:bg-surface px-6 py-3.5',
  nav: 'bg-ink text-bg hover:bg-sage px-[18px] py-2.5 text-sm',
  link: 'text-sage hover:gap-[10px] gap-[6px] p-0 group',
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  showArrow?: boolean;
  as?: ElementType;
  children?: ReactNode;
};

export function Button({
  variant = 'primary',
  children,
  className = '',
  showArrow = false,
  as: Component = 'button',
  ...props
}: ButtonProps) {
  if (variant === 'link') {
    return (
      <Component
        className={`${baseClasses} ${variantClasses.link} ${className}`}
        {...props}
      >
        {children}
        <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
      </Component>
    );
  }

  return (
    <Component
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
      {showArrow && <ArrowRight size={16} />}
    </Component>
  );
}
