import React, { useState } from 'react';
import { parseMarkdown } from '../../utils/markdown';
import { highlightJS } from '../../utils/codeHighlighter';

// ── MarkdownRenderer ──
export const MarkdownRenderer: React.FC<{ text: string; className?: string }> = ({ text, className = '' }) => {
  return (
    <div 
      className={`prose-readable text-foreground ${className}`}
      dangerouslySetInnerHTML={{ __html: parseMarkdown(text) }}
    />
  );
};

// ── CodeBlock ──
export const CodeBlock: React.FC<{ code: string; language?: string; className?: string }> = ({ code, language, className = '' }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`relative border border-border bg-[#0c0b0b] rounded-card overflow-hidden group ${className}`}>
      <div className="flex items-center justify-between px-space-4 py-1.5 bg-surface/80 border-b border-border text-caption text-muted">
        <span className="font-mono text-[10px] uppercase font-bold">{language || 'javascript'}</span>
        <button 
          onClick={handleCopy}
          className="hover:text-foreground transition-all duration-fast select-none cursor-pointer outline-none focus-visible:text-foreground text-[11px]"
        >
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <pre className="p-space-4 font-mono text-caption overflow-x-auto leading-relaxed text-accent">
        <code 
          className="white-space-pre-wrap block"
          dangerouslySetInnerHTML={{ __html: highlightJS(code) }}
        />
      </pre>
    </div>
  );
};

// ── PageHeader ──
export const PageHeader: React.FC<{ title: React.ReactNode; description?: React.ReactNode; className?: string }> = ({ title, description, className = '' }) => {
  return (
    <div className={`flex flex-col gap-space-1 mb-space-6 ${className}`}>
      <h1 className="text-display font-bold tracking-tight text-foreground">{title}</h1>
      {description && <p className="text-small text-muted leading-relaxed">{description}</p>}
    </div>
  );
};

// ── SectionHeader ──
export const SectionHeader: React.FC<{ title: React.ReactNode; action?: React.ReactNode; className?: string }> = ({ title, action, className = '' }) => {
  return (
    <div className={`flex items-center justify-between border-b border-border pb-space-2 mb-space-4 ${className}`}>
      <h3 className="text-h3 font-semibold text-foreground m-0">{title}</h3>
      {action && <div className="flex items-center gap-space-2">{action}</div>}
    </div>
  );
};

// ── Timeline ──
export const Timeline: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => {
  return (
    <div className={`relative flex flex-col gap-space-3 pl-space-6 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-border ${className}`}>
      {children}
    </div>
  );
};

// ── TimelineNode ──
export interface TimelineNodeProps {
  active?: boolean;
  solved?: boolean;
  bulletContent?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const TimelineNode: React.FC<TimelineNodeProps> = ({
  active = false,
  solved = false,
  bulletContent,
  children,
  className = '',
  onClick,
}) => {
  return (
    <div className={`relative flex flex-col ${className}`} onClick={onClick}>
      <div 
        className={`absolute left-[-24px] top-4 w-5 h-5 rounded-full border-2 flex items-center justify-center z-10 transition-all duration-medium ease-standard ${
          solved 
            ? 'bg-success border-success text-primary-foreground' 
            : active 
              ? 'bg-accent border-accent text-accent-foreground shadow-[0_0_10px_rgba(242,123,80,0.4)]' 
              : 'bg-background border-border text-muted'
        }`}
      >
        {bulletContent || (solved && (
          <svg className="w-2.5 h-2.5 fill-current text-white" viewBox="0 0 20 20">
            <path d="M0 11l2-2 5 5L18 3l2 2L7 18z"/>
          </svg>
        ))}
      </div>
      <div className="pl-space-1">
        {children}
      </div>
    </div>
  );
};
