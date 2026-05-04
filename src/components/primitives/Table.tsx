import type { ReactNode } from 'react';

type WithChildren = { children?: ReactNode; className?: string };

export function Table({ children, className = '' }: WithChildren) {
  return (
    <div className={`bg-surface border border-line rounded-card overflow-hidden ${className}`}>
      <table className="w-full">{children}</table>
    </div>
  );
}

export function THead({ children }: WithChildren) {
  return (
    <thead className="border-b border-line">
      <tr>{children}</tr>
    </thead>
  );
}

export function TH({ children, className = '' }: WithChildren) {
  return (
    <th className={`px-6 py-4 text-left text-eyebrow text-ink-soft uppercase ${className}`}>
      {children}
    </th>
  );
}

export function TBody({ children }: WithChildren) {
  return <tbody>{children}</tbody>;
}

type TRProps = WithChildren & {
  onClick?: () => void;
};

export function TR({ children, onClick, className = '' }: TRProps) {
  return (
    <tr
      onClick={onClick}
      className={`border-b border-line last:border-b-0 transition-colors ${
        onClick ? 'cursor-pointer hover:bg-mint/40' : ''
      } ${className}`}
    >
      {children}
    </tr>
  );
}

export function TD({ children, className = '' }: WithChildren) {
  return <td className={`px-6 py-5 text-body text-ink ${className}`}>{children}</td>;
}
