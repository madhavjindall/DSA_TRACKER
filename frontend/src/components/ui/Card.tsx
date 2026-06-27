import React, { forwardRef } from 'react';
import { motion } from 'framer-motion';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className = '', hoverEffect = false, children, ...props }, ref) => {
    const baseStyle = 'bg-surface border border-border rounded-card p-space-4 shadow-small transition-all duration-medium ease-standard';
    const hoverStyle = hoverEffect ? 'hover:-translate-y-space-1 hover:shadow-medium hover:border-border-hover' : '';
    
    return (
      <div
        ref={ref}
        className={`${baseStyle} ${hoverStyle} ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  }
);
Card.displayName = 'Card';

export interface StatCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
  trend?: string;
  trendType?: 'up' | 'down' | 'neutral';
  highlighted?: boolean;
}

export const StatCard = forwardRef<HTMLDivElement, StatCardProps>(
  ({ className = '', title, value, icon, trend, trendType = 'neutral', highlighted = false, ...props }, ref) => {
    const baseStyle = 'border rounded-card p-space-4 transition-all duration-medium ease-standard shadow-small flex flex-col gap-space-2';
    const variantStyle = highlighted 
      ? 'bg-accent-muted border-accent-border text-foreground' 
      : 'bg-surface border-border text-foreground';

    const trendColors = {
      up: 'text-success',
      down: 'text-danger',
      neutral: 'text-muted',
    };

    return (
      <div ref={ref} className={`${baseStyle} ${variantStyle} ${className}`} {...props}>
        <div className="flex items-center justify-between">
          <span className="text-caption text-muted font-medium uppercase tracking-wider">{title}</span>
          {icon && <div className="text-muted">{icon}</div>}
        </div>
        <div className="flex items-baseline justify-between gap-space-2 mt-space-1">
          <span className="text-h1 font-bold">{value}</span>
          {trend && (
            <span className={`text-caption font-semibold ${trendColors[trendType]}`}>
              {trend}
            </span>
          )}
        </div>
      </div>
    );
  }
);
StatCard.displayName = 'StatCard';

export interface ProblemCardProps extends React.HTMLAttributes<HTMLDivElement> {
  problemName: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  isSolved: boolean;
  isStarred: boolean;
  isActive: boolean;
  hasNotes?: boolean;
  patternName?: string;
  estimatedTime?: string;
  platform?: 'lc' | 'gfg';
  onSolvedToggle?: (e: React.MouseEvent) => void;
  onStarredToggle?: (e: React.MouseEvent) => void;
}

export const ProblemCard = forwardRef<HTMLDivElement, ProblemCardProps>(
  ({ 
    className = '', 
    problemName, 
    difficulty, 
    isSolved, 
    isStarred, 
    isActive, 
    hasNotes = false, 
    patternName, 
    estimatedTime, 
    platform = 'lc',
    onSolvedToggle,
    onStarredToggle,
    ...props 
  }, ref) => {
    const diffColors = {
      Easy: 'text-success bg-success-bg border-success-border',
      Medium: 'text-warning bg-warning-bg border-warning-border',
      Hard: 'text-danger bg-danger-bg border-danger-border',
    };

    return (
      <motion.div
        ref={ref}
        className={`border rounded-card p-space-4 flex items-center justify-between cursor-pointer transition-all duration-medium ease-standard ${
          isActive 
            ? 'bg-accent-muted border-accent' 
            : 'bg-surface/40 border-border hover:border-border-hover hover:bg-surface-hover/50'
        } ${className}`}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        {...(props as any)}
      >
        <div className="flex items-center gap-space-3 min-w-0">
          <button 
            onClick={onSolvedToggle} 
            className={`w-5 h-5 rounded-button border flex items-center justify-center transition-all ${
              isSolved 
                ? 'bg-success border-success text-primary-foreground' 
                : 'border-border hover:border-accent bg-background'
            }`}
            aria-label={isSolved ? 'Mark unsolved' : 'Mark solved'}
          >
            {isSolved && (
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
                <path d="M0 11l2-2 5 5L18 3l2 2L7 18z"/>
              </svg>
            )}
          </button>
          <div className="min-w-0">
            <h4 className={`text-small font-semibold truncate ${isActive ? 'text-accent' : 'text-foreground'}`}>
              {problemName}
            </h4>
            <div className="flex items-center gap-space-2 mt-space-1 text-caption text-muted">
              <span className={`px-1.5 py-0.5 rounded-sm border text-[10px] font-bold ${diffColors[difficulty]}`}>
                {difficulty}
              </span>
              {patternName && <span className="truncate">{patternName}</span>}
              {estimatedTime && <span>• {estimatedTime}</span>}
              {hasNotes && <span title="Has local notes">📝</span>}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-space-2">
          {platform && (
            <span className={`text-[10px] font-mono font-bold uppercase px-1.5 py-0.5 rounded border ${
              platform === 'lc' 
                ? 'text-warning border-warning-border bg-warning-bg' 
                : 'text-success border-success-border bg-success-bg'
            }`}>
              {platform}
            </span>
          )}
          <button 
            onClick={onStarredToggle} 
            className={`p-1.5 rounded-button hover:bg-surface-active transition-all ${isStarred ? 'text-warning' : 'text-muted hover:text-foreground'}`}
            aria-label={isStarred ? 'Remove bookmark' : 'Bookmark problem'}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill={isStarred ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          </button>
        </div>
      </motion.div>
    );
  }
);
ProblemCard.displayName = 'ProblemCard';

export interface StageCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  subtitle?: string;
  problemsCount: number;
  solvedCount: number;
  isActive?: boolean;
  color?: string;
}

export const StageCard = forwardRef<HTMLDivElement, StageCardProps>(
  ({ className = '', title, subtitle, problemsCount, solvedCount, isActive = false, color, ...props }, ref) => {
    const progress = problemsCount > 0 ? (solvedCount / problemsCount) * 100 : 0;
    const accentStyle = color ? { borderColor: color } : {};

    return (
      <div 
        ref={ref} 
        style={isActive ? accentStyle : {}}
        className={`bg-surface border rounded-card p-space-4 shadow-small flex flex-col justify-between cursor-pointer transition-all duration-medium ease-standard ${
          isActive ? 'border-accent ring-1 ring-accent/30' : 'border-border hover:border-border-hover'
        } ${className}`}
        {...props}
      >
        <div>
          <h4 className="text-small font-bold text-foreground line-clamp-1">{title}</h4>
          {subtitle && <p className="text-caption text-muted mt-space-1 line-clamp-2">{subtitle}</p>}
        </div>
        <div className="mt-space-4">
          <div className="flex items-center justify-between text-caption text-muted mb-space-1">
            <span className="font-mono">{solvedCount}/{problemsCount} solved</span>
            <span className="font-semibold text-foreground">{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-background rounded-badge h-1.5 overflow-hidden border border-border">
            <div 
              style={{ width: `${progress}%`, backgroundColor: color || 'var(--color-primary)' }}
              className="h-full rounded-badge transition-all duration-medium ease-standard"
            />
          </div>
        </div>
      </div>
    );
  }
);
StageCard.displayName = 'StageCard';
