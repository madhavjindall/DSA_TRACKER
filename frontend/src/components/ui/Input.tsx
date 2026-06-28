import React, { forwardRef } from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  label?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', label, error, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-space-2 w-full">
        {label && (
          <label className="text-caption font-semibold text-muted tracking-wide">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={`input-premium bg-background text-foreground border border-border rounded-input px-space-3 py-space-2 text-small w-full transition-all duration-fast ease-standard outline-none focus:border-accent focus:ring-1 focus:ring-accent-border disabled:opacity-50 disabled:pointer-events-none ${
            error ? 'border-danger focus:border-danger focus:ring-danger/20' : ''
          } ${className}`}
          {...props}
        />
        {error && (
          <span className="text-caption text-danger font-medium mt-px">
            {error}
          </span>
        )}
      </div>
    );
  }
);
Input.displayName = 'Input';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: string;
  label?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className = '', label, error, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-space-2 w-full">
        {label && (
          <label className="text-caption font-semibold text-muted tracking-wide">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          className={`input-premium bg-background text-foreground border border-border rounded-input px-space-3 py-space-2 text-small w-full min-h-[100px] transition-all duration-fast ease-standard outline-none focus:border-accent focus:ring-1 focus:ring-accent-border disabled:opacity-50 disabled:pointer-events-none ${
            error ? 'border-danger focus:border-danger' : ''
          } ${className}`}
          {...props}
        />
        {error && (
          <span className="text-caption text-danger font-medium mt-px">
            {error}
          </span>
        )}
      </div>
    );
  }
);
Textarea.displayName = 'Textarea';

export interface SearchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  onClear?: () => void;
}

export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  ({ className = '', onClear, value, ...props }, ref) => {
    return (
      <div className="relative w-full">
        <span className="absolute inset-y-0 left-0 flex items-center pl-space-3 pointer-events-none text-muted">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </span>
        <input
          ref={ref}
          type="text"
          value={value}
          className={`w-full bg-background border border-border text-foreground rounded-input py-space-2 pl-9 pr-12 text-small outline-none focus:border-accent focus:ring-1 focus:ring-accent-border transition-all duration-fast ease-standard ${className}`}
          {...props}
        />
        {!value && (
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none select-none opacity-60 text-[9px] px-1.5 py-0.5 rounded bg-white/[0.04] border border-white/[0.08] font-mono">⌘K</kbd>
        )}
        {value && onClear && (
          <button
            onClick={onClear}
            className="absolute inset-y-0 right-0 flex items-center pr-space-3 text-muted hover:text-foreground cursor-pointer"
            type="button"
            aria-label="Clear search"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}
      </div>
    );
  }
);
SearchInput.displayName = 'SearchInput';
