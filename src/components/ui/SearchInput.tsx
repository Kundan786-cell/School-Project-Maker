import { useRef, type ChangeEvent, type InputHTMLAttributes, type Ref } from 'react';
import { Search, X } from 'lucide-react';
import { Input } from './Input';
import { cn } from '../../utils/cn';

export interface SearchInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  hint?: string;
  error?: string;
  value: string;
  onValueChange?: (value: string) => void;
  onClear?: () => void;
  containerClassName?: string;
  ref?: Ref<HTMLInputElement>;
}

export function SearchInput({
  label,
  hint,
  error,
  value,
  onChange,
  onValueChange,
  onClear,
  placeholder = 'Search projects, materials, or topics...',
  className,
  containerClassName,
  'aria-label': ariaLabel,
  ref,
  ...props
}: SearchInputProps) {
  const localRef = useRef<HTMLInputElement | null>(null);

  const assignRef = (node: HTMLInputElement | null) => {
    localRef.current = node;
    if (typeof ref === 'function') {
      ref(node);
    } else if (ref) {
      ref.current = node;
    }
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange?.(event);
    onValueChange?.(event.target.value);
  };

  const handleClear = () => {
    onValueChange?.('');
    onClear?.();
    localRef.current?.focus();
  };

  const clearButton =
    value.length > 0 ? (
      <button
        type="button"
        onClick={handleClear}
        aria-label="Clear search"
        className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-ink-subtle transition-colors hover:bg-surface-muted hover:text-ink"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    ) : undefined;

  return (
    <Input
      ref={assignRef}
      type="search"
      label={label}
      aria-label={label ? undefined : ariaLabel ?? 'Search'}
      hint={hint}
      error={error}
      value={value}
      onChange={handleChange}
      placeholder={placeholder}
      leftIcon={<Search className="h-4 w-4" />}
      rightElement={clearButton}
      containerClassName={containerClassName}
      className={cn(
        '[&::-webkit-search-cancel-button]:appearance-none',
        className,
      )}
      {...props}
    />
  );
}
