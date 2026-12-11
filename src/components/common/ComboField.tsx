import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export interface ComboFieldProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly string[];
  placeholder?: string;
  required?: boolean;
  className?: string;
  customOptionPrefix?: string;
}

/**
 * Searchable single-box dropdown/input control: users can pick any preset option
 * or type a custom value directly in the same input field.
 */
export function ComboField({
  id,
  value,
  onChange,
  options,
  placeholder,
  required,
  className,
  customOptionPrefix = 'Use custom:',
}: ComboFieldProps) {
  const [open, setOpen] = useState(false);
  const [filterDirty, setFilterDirty] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
        setFilterDirty(false);
        setActiveIndex(-1);
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [open]);

  const trimmedValue = value.trim();

  const visibleOptions = useMemo(() => {
    if (!filterDirty || !trimmedValue) {
      return options;
    }
    const needle = trimmedValue.toLowerCase();
    return options.filter((opt) => opt.toLowerCase().includes(needle));
  }, [filterDirty, options, trimmedValue]);

  const hasExactMatch = useMemo(
    () =>
      trimmedValue.length > 0 &&
      options.some((opt) => opt.toLowerCase() === trimmedValue.toLowerCase()),
    [options, trimmedValue],
  );

  const selectOption = (selected: string) => {
    onChange(selected);
    setOpen(false);
    setFilterDirty(false);
    setActiveIndex(-1);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        setActiveIndex(0);
      } else if (visibleOptions.length > 0) {
        setActiveIndex((prev) =>
          prev < visibleOptions.length - 1 ? prev + 1 : 0,
        );
      }
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (open && visibleOptions.length > 0) {
        setActiveIndex((prev) =>
          prev > 0 ? prev - 1 : visibleOptions.length - 1,
        );
      }
    } else if (event.key === 'Enter' && open) {
      if (activeIndex >= 0 && activeIndex < visibleOptions.length) {
        event.preventDefault();
        selectOption(visibleOptions[activeIndex]);
      } else {
        setOpen(false);
        setFilterDirty(false);
      }
    } else if (event.key === 'Escape') {
      setOpen(false);
      setFilterDirty(false);
      setActiveIndex(-1);
    } else if (event.key === 'Tab') {
      setOpen(false);
      setFilterDirty(false);
    }
  };

  const listboxId = `${id}-listbox`;

  return (
    <div ref={containerRef} className={cn('relative', className)}>
      <Input
        ref={inputRef}
        id={id}
        role="combobox"
        aria-expanded={open}
        aria-controls={open ? listboxId : undefined}
        aria-autocomplete="list"
        autoComplete="off"
        required={required}
        value={value}
        onFocus={() => {
          setOpen(true);
          setFilterDirty(false);
        }}
        onChange={(event) => {
          onChange(event.target.value);
          setOpen(true);
          setFilterDirty(true);
          setActiveIndex(-1);
        }}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className="pr-10"
      />

      <button
        type="button"
        tabIndex={-1}
        aria-label="Toggle options"
        onClick={() => {
          setOpen((prev) => {
            const next = !prev;
            if (next) {
              setFilterDirty(false);
              inputRef.current?.focus();
            }
            return next;
          });
        }}
        className="absolute inset-y-0 right-0 flex w-10 items-center justify-center rounded-r-input text-text-secondary transition-colors hover:text-lime focus-visible:outline-none"
      >
        <ChevronDown
          className={cn(
            'size-4 transition-transform duration-150',
            open && 'rotate-180 text-lime',
          )}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div
          id={listboxId}
          role="listbox"
          className="absolute z-50 mt-1.5 max-h-60 w-full overflow-y-auto rounded-card border border-border bg-surface p-1.5 shadow-2xl"
        >
          {visibleOptions.map((option, idx) => {
            const isSelected =
              option.toLowerCase() === trimmedValue.toLowerCase();
            const isHighlighted = idx === activeIndex;
            return (
              <button
                key={option}
                type="button"
                role="option"
                aria-selected={isSelected}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => selectOption(option)}
                className={cn(
                  'flex min-h-10 w-full items-center justify-between gap-2 rounded-input px-3 py-2 text-left text-sm transition-colors',
                  isSelected
                    ? 'bg-lime/15 font-semibold text-lime'
                    : isHighlighted
                      ? 'bg-surface-raised text-text-primary'
                      : 'text-text-secondary hover:bg-surface-raised hover:text-text-primary',
                )}
              >
                <span className="truncate">{option}</span>
                {isSelected ? (
                  <Check className="size-4 shrink-0 text-lime" aria-hidden="true" />
                ) : null}
              </button>
            );
          })}

          {trimmedValue.length > 0 && !hasExactMatch ? (
            <button
              type="button"
              role="option"
              aria-selected={true}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => selectOption(trimmedValue)}
              className="mt-1 flex min-h-10 w-full items-center justify-between gap-2 rounded-input border border-dashed border-lime/40 bg-lime/10 px-3 py-2 text-left text-xs font-semibold text-lime transition-colors hover:bg-lime/15"
            >
              <span className="truncate">
                {customOptionPrefix} &ldquo;{trimmedValue}&rdquo;
              </span>
              <Check className="size-3.5 shrink-0" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
