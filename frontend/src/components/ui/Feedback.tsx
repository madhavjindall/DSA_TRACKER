import React from 'react';
import { motion } from 'framer-motion';

// ── Toast ──
export interface ToastProps {
  message: string;
  type?: 'success' | 'info' | 'error';
  onClose?: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type = 'success', onClose }) => {
  const borderColors = {
    success: 'border-l-success',
    info: 'border-l-primary',
    error: 'border-l-danger',
  };

  const icons = {
    success: <span className="text-success font-bold">✓</span>,
    info: <span className="text-primary font-bold">ℹ</span>,
    error: <span className="text-danger font-bold">✕</span>,
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.15 } }}
      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
      className={`bg-surface border border-border/80 border-l-4 rounded-card px-space-4 py-space-3 min-w-[290px] max-w-[400px] flex items-center gap-space-3 shadow-large pointer-events-auto ${borderColors[type]}`}
    >
      <div className="flex-shrink-0 w-4 h-4 flex items-center justify-center">
        {icons[type]}
      </div>
      <div className="flex-1 text-small text-foreground">{message}</div>
      {onClose && (
        <button
          onClick={onClose}
          className="text-muted hover:text-foreground cursor-pointer transition-colors p-1"
          aria-label="Close"
        >
          ✕
        </button>
      )}
    </motion.div>
  );
};

// ── Skeleton ──
export interface SkeletonProps {
  className?: string;
  width?: string | number;
  height?: string | number;
  variant?: 'text' | 'rect' | 'circle';
}

export const Skeleton: React.FC<SkeletonProps> = ({
  className = '',
  width,
  height,
  variant = 'rect',
}) => {
  const styles: React.CSSProperties = {
    width,
    height,
  };

  const roundedClass = {
    text: 'rounded-sm h-3.5',
    rect: 'rounded-md',
    circle: 'rounded-full',
  };

  return (
    <div
      style={styles}
      className={`skeleton-pulse bg-gradient-to-r from-white/[0.015] via-white/[0.04] to-white/[0.015] bg-[length:200%_100%] animate-[skeleton-shimmer_1.5s_infinite] ${
        roundedClass[variant]
      } ${className}`}
    />
  );
};

// ── EmptyState ──
export interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  icon,
  action,
  className = '',
}) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`flex flex-col items-center justify-center text-center p-space-8 border border-dashed border-border rounded-card bg-surface/20 ${className}`}
    >
      {icon && <div className="text-muted mb-space-3">{icon}</div>}
      <h4 className="text-small font-bold text-foreground mb-space-1">{title}</h4>
      {description && (
        <p className="text-caption text-muted max-w-[300px] mb-space-4 leading-relaxed">
          {description}
        </p>
      )}
      {action && <div>{action}</div>}
    </motion.div>
  );
};
