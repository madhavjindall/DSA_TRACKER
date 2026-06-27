import React from 'react';

export interface ProgressBarProps {
  value: number;
  max?: number;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  color?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  className = '',
  size = 'md',
  color,
}) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  const heights = {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3',
  };

  const bgStyle = color ? { backgroundColor: color } : {};

  return (
    <div className={`w-full bg-surface border border-border rounded-badge overflow-hidden ${heights[size]} ${className}`}>
      <div
        style={{ width: `${percentage}%`, ...bgStyle }}
        className={`h-full rounded-badge transition-all duration-medium ease-standard ${
          !color ? 'bg-primary' : ''
        }`}
      />
    </div>
  );
};

export interface ProgressCircleProps {
  value: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  className?: string;
  color?: string;
  showText?: boolean;
}

export const ProgressCircle: React.FC<ProgressCircleProps> = ({
  value,
  max = 100,
  size = 60,
  strokeWidth = 6,
  className = '',
  color = 'var(--color-primary)',
  showText = true,
}) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className={`inline-flex items-center justify-center relative ${className}`} style={{ width: size, height: size }}>
      <svg className="transform -rotate-90" width={size} height={size}>
        {/* Background Circle */}
        <circle
          className="text-border"
          strokeWidth={strokeWidth}
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        {/* Progress Circle */}
        <circle
          style={{ stroke: color }}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
          className="transition-all duration-medium ease-standard"
        />
      </svg>
      {showText && (
        <span className="absolute text-caption font-bold text-foreground font-mono">
          {Math.round(percentage)}%
        </span>
      )}
    </div>
  );
};
