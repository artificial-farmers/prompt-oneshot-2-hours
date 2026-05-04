import type { ReactNode } from 'react';

type SectionProps = {
  children?: ReactNode;
  className?: string;
  dark?: boolean;
};

export function Section({ children, className = '', dark = false }: SectionProps) {
  if (dark) {
    return (
      <section
        className={`mx-6 my-section bg-ink text-bg rounded-slab bg-sage-radial p-section relative overflow-hidden ${className}`}
      >
        <div className="max-w-container mx-auto">{children}</div>
      </section>
    );
  }

  return (
    <section className={`max-w-container mx-auto px-12 my-section ${className}`}>
      {children}
    </section>
  );
}

type SectionHeaderProps = {
  eyebrow?: string;
  title: ReactNode;
  italic?: ReactNode;
  lead?: ReactNode;
  dark?: boolean;
};

export function SectionHeader({ eyebrow, title, italic, lead, dark = false }: SectionHeaderProps) {
  return (
    <div className="mb-12 max-w-3xl">
      {eyebrow && (
        <p className={`text-eyebrow uppercase mb-4 ${dark ? 'text-sage-light' : 'text-sage'}`}>
          {eyebrow}
        </p>
      )}
      <h2 className={`font-serif text-h2 ${dark ? 'text-bg' : 'text-ink'}`}>
        {title}
        {italic && (
          <>
            {' '}
            <i className={dark ? 'text-sage-light' : 'text-sage'}>{italic}</i>
          </>
        )}
      </h2>
      {lead && (
        <p className={`mt-6 text-lead ${dark ? 'text-bg/80' : 'text-ink-soft'} max-w-2xl`}>
          {lead}
        </p>
      )}
    </div>
  );
}
