import { Search } from 'lucide-react';
import type {
  FormHTMLAttributes,
  InputHTMLAttributes,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react';
import { Button } from './Button';

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
};

export function Input({ label, id, type = 'text', error, className = '', ...props }: InputProps) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {label && (
        <label htmlFor={id} className="text-caption font-medium text-ink">
          {label}
        </label>
      )}
      <input
        id={id}
        type={type}
        className={`px-4 py-3 bg-surface border ${
          error ? 'border-red-400' : 'border-line'
        } rounded-card text-body text-ink placeholder:text-ink-soft focus:border-sage outline-none transition-colors`}
        {...props}
      />
      {error && <p className="text-caption text-red-500">{error}</p>}
    </div>
  );
}

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  error?: string;
};

export function Textarea({ label, id, error, className = '', rows = 4, ...props }: TextareaProps) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {label && (
        <label htmlFor={id} className="text-caption font-medium text-ink">
          {label}
        </label>
      )}
      <textarea
        id={id}
        rows={rows}
        className="px-4 py-3 bg-surface border border-line rounded-card text-body text-ink placeholder:text-ink-soft focus:border-sage outline-none transition-colors resize-y"
        {...props}
      />
      {error && <p className="text-caption text-red-500">{error}</p>}
    </div>
  );
}

type SelectOption = { value: string; label: string };

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string;
  options?: SelectOption[];
};

export function Select({ label, id, options = [], className = '', ...props }: SelectProps) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {label && (
        <label htmlFor={id} className="text-caption font-medium text-ink">
          {label}
        </label>
      )}
      <select
        id={id}
        className="px-4 py-3 bg-surface border border-line rounded-card text-body text-ink focus:border-sage outline-none transition-colors"
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

type SearchCardProps = FormHTMLAttributes<HTMLFormElement> & {
  placeholder?: string;
};

export function SearchCard({
  placeholder = 'Tìm thuốc, hoạt chất, công dụng...',
  onSubmit,
  ...props
}: SearchCardProps) {
  return (
    <form
      onSubmit={onSubmit}
      className="bg-surface border border-line rounded-card-lg shadow-soft p-2 flex items-center gap-2"
      {...props}
    >
      <div className="pl-4 text-ink-soft">
        <Search size={20} />
      </div>
      <input
        type="search"
        placeholder={placeholder}
        className="flex-1 bg-transparent outline-none px-2 py-3 text-body text-ink placeholder:text-ink-soft"
      />
      <Button type="submit">Tìm kiếm</Button>
    </form>
  );
}
