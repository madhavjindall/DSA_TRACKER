import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ── Accordion ──
export interface AccordionItem {
  id: string;
  title: React.ReactNode;
  content: React.ReactNode;
}

export interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
  className?: string;
}

export const Accordion: React.FC<AccordionProps> = ({ items, allowMultiple = false, className = '' }) => {
  const [openIds, setOpenIds] = useState<Set<string>>(new Set());

  const toggleItem = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        if (!allowMultiple) next.clear();
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div className={`flex flex-col gap-space-2 w-full ${className}`}>
      {items.map((item) => {
        const isOpen = openIds.has(item.id);
        return (
          <div key={item.id} className="border border-border rounded-card bg-surface overflow-hidden">
            <button
              onClick={() => toggleItem(item.id)}
              className="w-full flex items-center justify-between px-space-4 py-space-3 font-semibold text-small text-foreground hover:bg-surface-hover transition-colors text-left outline-none focus-visible:bg-surface-hover"
              aria-expanded={isOpen}
            >
              <span>{item.title}</span>
              <svg
                className={`w-4 h-4 text-muted transition-transform duration-medium ease-standard ${
                  isOpen ? 'transform rotate-180 text-foreground' : ''
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: 'auto' }}
                  exit={{ height: 0 }}
                  transition={{ duration: 0.2, ease: 'easeInOut' }}
                >
                  <div className="px-space-4 pb-space-4 text-small text-muted border-t border-border pt-space-2 leading-relaxed">
                    {item.content}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};

// ── Tabs ──
export interface TabOption {
  id: string;
  label: React.ReactNode;
  icon?: React.ReactNode;
  badge?: React.ReactNode;
}

export interface TabsProps {
  options: TabOption[];
  activeId: string;
  onChange: (id: string) => void;
  className?: string;
  orientation?: 'horizontal' | 'vertical';
}

export const Tabs: React.FC<TabsProps> = ({
  options,
  activeId,
  onChange,
  className = '',
  orientation = 'horizontal',
}) => {
  const isVertical = orientation === 'vertical';

  return (
    <div className={`flex ${isVertical ? 'flex-col' : 'flex-row border-b border-border'} gap-px ${className}`}>
      {options.map((opt) => {
        const isActive = opt.id === activeId;
        return (
          <button
            key={opt.id}
            onClick={() => onChange(opt.id)}
            className={`relative flex items-center gap-space-2 px-space-4 py-2.5 text-small font-semibold transition-all duration-fast select-none cursor-pointer outline-none ${
              isActive 
                ? 'text-foreground font-bold' 
                : 'text-muted hover:text-foreground'
            } ${
              isVertical 
                ? 'w-full justify-start rounded-button hover:bg-surface-hover' 
                : 'pb-3'
            }`}
          >
            {opt.icon && <span className="flex-shrink-0">{opt.icon}</span>}
            <span>{opt.label}</span>
            {opt.badge && <span className="flex-shrink-0">{opt.badge}</span>}
            {isActive && !isVertical && (
              <motion.div
                layoutId="activeTabIndicator"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
            {isActive && isVertical && (
              <motion.div
                layoutId="activeTabVerticalIndicator"
                className="absolute left-0 top-1 bottom-1 w-0.5 bg-accent rounded-full"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
};

// ── Dropdown ──
export interface DropdownItem {
  id: string;
  label: React.ReactNode;
  onClick?: () => void;
  icon?: React.ReactNode;
  danger?: boolean;
}

export interface DropdownProps {
  trigger: React.ReactNode;
  items: DropdownItem[];
  className?: string;
  align?: 'left' | 'right';
}

export const Dropdown: React.FC<DropdownProps> = ({
  trigger,
  items,
  className = '',
  align = 'right',
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`relative inline-block text-left ${className}`}>
      <div onClick={() => setIsOpen(!isOpen)} className="cursor-pointer">
        {trigger}
      </div>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 5 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className={`absolute z-50 mt-space-2 w-48 rounded-card border border-border bg-surface p-space-1 shadow-large focus:outline-none ${
              align === 'right' ? 'right-0' : 'left-0'
            }`}
          >
            {items.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setIsOpen(false);
                  if (item.onClick) item.onClick();
                }}
                className={`w-full flex items-center gap-space-2 px-space-3 py-2 text-small text-left rounded-button hover:bg-surface-hover outline-none transition-colors cursor-pointer ${
                  item.danger ? 'text-danger hover:bg-danger-bg' : 'text-foreground'
                }`}
              >
                {item.icon && <span className="text-muted">{item.icon}</span>}
                <span className="flex-1">{item.label}</span>
              </button>
            ))}
          </motion.div>
        </>
      )}
    </div>
  );
};
