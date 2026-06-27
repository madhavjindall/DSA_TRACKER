import React, { forwardRef } from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'primary', size = 'md', isLoading, children, disabled, ...props }, ref) => {
    const baseStyle = 'inline-flex items-center justify-center font-semibold rounded-button transition-all duration-fast ease-standard focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98] cursor-pointer';
    
    const variants = {
      primary: 'bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-small',
      secondary: 'bg-secondary text-secondary-foreground hover:bg-surface-hover border border-border hover:border-border-hover',
      accent: 'bg-accent text-accent-foreground hover:bg-accent-hover hover:shadow-[0_4px_15px_rgba(242,123,80,0.25)]',
      danger: 'bg-danger text-primary-foreground hover:bg-danger/90 hover:shadow-small',
      ghost: 'bg-transparent text-muted hover:text-foreground hover:bg-surface-hover',
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-caption gap-1.5',
      md: 'px-4 py-2 text-small gap-2',
      lg: 'px-5 py-2.5 text-body gap-2.5',
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
      >
        {isLoading ? (
          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        ) : null}
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  ariaLabel: string;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className = '', variant = 'secondary', size = 'md', ariaLabel, children, ...props }, ref) => {
    const baseStyle = 'inline-flex items-center justify-center rounded-button transition-all duration-fast ease-standard focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.96] cursor-pointer';

    const variants = {
      primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
      secondary: 'bg-secondary text-secondary-foreground hover:bg-surface-hover border border-border hover:border-border-hover',
      ghost: 'bg-transparent text-muted hover:text-foreground hover:bg-surface-hover',
    };

    const sizes = {
      sm: 'p-1.5 w-8 h-8',
      md: 'p-2 w-10 h-10',
      lg: 'p-2.5 w-12 h-12',
    };

    return (
      <button
        ref={ref}
        aria-label={ariaLabel}
        className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);
IconButton.displayName = 'IconButton';
