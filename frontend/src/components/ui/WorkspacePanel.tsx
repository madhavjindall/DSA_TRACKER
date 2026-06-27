import React from 'react';

export interface WorkspacePanelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: React.ReactNode;
  headerAction?: React.ReactNode;
  collapsed?: boolean;
  minWidth?: string | number;
  maxWidth?: string | number;
  width?: string | number;
  isLoading?: boolean;
}

export const WorkspacePanel: React.FC<WorkspacePanelProps> = ({
  className = '',
  title,
  headerAction,
  collapsed = false,
  minWidth,
  maxWidth,
  width,
  isLoading = false,
  children,
  ...props
}) => {
  if (collapsed) return null;

  const style: React.CSSProperties = {
    minWidth,
    maxWidth,
    width,
  };

  return (
    <div
      style={style}
      className={`flex flex-col h-full border-r border-border bg-background overflow-hidden relative ${className}`}
      {...props}
    >
      {/* Header */}
      {title && (
        <div className="bg-[#1c1a18] border-b border-border px-space-4 py-2.5 flex items-center justify-between h-10 flex-shrink-0 select-none">
          <div className="text-caption text-foreground font-semibold flex items-center gap-space-2 uppercase tracking-wider">
            {title}
          </div>
          {headerAction && <div className="flex items-center gap-space-2">{headerAction}</div>}
        </div>
      )}

      {/* Content */}
      <div className="flex-1 overflow-y-auto relative">
        {children}
      </div>

      {/* Loading Overlay */}
      {isLoading && (
        <div className="absolute inset-0 bg-background/50 backdrop-blur-[2px] flex items-center justify-center z-50">
          <svg className="animate-spin h-8 w-8 text-accent" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        </div>
      )}
    </div>
  );
};
