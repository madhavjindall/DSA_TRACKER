import React, { forwardRef } from 'react';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info';
  size?: 'sm' | 'md';
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className = '', variant = 'secondary', size = 'md', children, ...props }, ref) => {
    const baseStyle = 'inline-flex items-center justify-center font-semibold rounded-badge border font-mono tracking-wide';
    
    const variants = {
      primary: 'bg-primary/10 text-primary border-primary/20',
      secondary: 'bg-surface border-border text-muted',
      success: 'bg-success-bg border-success-border text-success',
      warning: 'bg-warning-bg border-warning-border text-warning',
      danger: 'bg-danger-bg border-danger-border text-danger',
      info: 'bg-accent-muted border-accent-border text-accent',
    };

    const sizes = {
      sm: 'px-1.5 py-0.5 text-[10px]',
      md: 'px-2 py-0.5 text-caption',
    };

    return (
      <span
        ref={ref}
        className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
      >
        {children}
      </span>
    );
  }
);
Badge.displayName = 'Badge';

export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  active?: boolean;
  onRemove?: (e: React.MouseEvent) => void;
  clickable?: boolean;
}

export const Tag = forwardRef<HTMLSpanElement, TagProps>(
  ({ className = '', active = false, onRemove, clickable = false, children, ...props }, ref) => {
    const baseStyle = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm text-caption border font-medium transition-all duration-fast ease-standard select-none';
    const activeStyle = active 
      ? 'bg-accent text-accent-foreground border-accent' 
      : 'bg-surface hover:bg-surface-hover text-muted hover:text-foreground border-border hover:border-border-hover';
    const clickStyle = clickable ? 'cursor-pointer active:scale-95' : '';

    return (
      <span
        ref={ref}
        className={`${baseStyle} ${activeStyle} ${clickStyle} ${className}`}
        {...props}
      >
        {children}
        {onRemove && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onRemove(e);
            }}
            className="text-muted hover:text-foreground hover:bg-surface-active rounded-full p-0.5 cursor-pointer"
            type="button"
            aria-label="Remove tag"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}
      </span>
    );
  }
);
Tag.displayName = 'Tag';
