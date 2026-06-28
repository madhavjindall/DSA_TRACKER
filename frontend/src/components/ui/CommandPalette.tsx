import React, { useState, useEffect, useRef } from 'react';
import { PATTERNS } from '../../data/dsaData';
import { Search, Terminal, Eye, Code, FileText, Brain, Settings, Command } from 'lucide-react';

export interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTab: (tab: string) => void;
  onSelectProblem: (sectionIdx: number, problemId: string) => void;
  onSelectPreset?: (preset: 'learning' | 'coding' | 'revision' | 'interview' | 'focus') => void;
  onOpenSettings?: () => void;
}

interface CommandItem {
  id: string;
  title: string;
  category: string;
  icon: React.ReactNode;
  action: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onSelectTab,
  onSelectProblem,
  onSelectPreset,
  onOpenSettings,
}) => {
  const [search, setSearch] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Flatten all problems for command searching
  const allProblems = React.useMemo(() => {
    return PATTERNS.flatMap((pattern, pIdx) => 
      pattern.problems.map(prob => ({
        id: prob.id,
        name: prob.name,
        diff: prob.diff,
        patternName: pattern.name,
        patternIndex: pIdx,
      }))
    );
  }, []);

  // System commands list
  const systemCommands: CommandItem[] = React.useMemo(() => {
    const list: CommandItem[] = [
      { id: 'nav-overview', title: 'Go to Overview Tab', category: 'Navigation', icon: <Terminal size={14} />, action: () => onSelectTab('overview') },
      { id: 'nav-all', title: 'Go to All Problems Tab', category: 'Navigation', icon: <Terminal size={14} />, action: () => onSelectTab('all') },
      { id: 'nav-a2z', title: 'Go to A2Z Sheet Tab', category: 'Navigation', icon: <Terminal size={14} />, action: () => onSelectTab('a2z') },
      { id: 'nav-neetcode', title: 'Go to NeetCode 150 Tab', category: 'Navigation', icon: <Terminal size={14} />, action: () => onSelectTab('neetcode150') },
      { id: 'nav-starred', title: 'Go to Starred Tab', category: 'Navigation', icon: <Terminal size={14} />, action: () => onSelectTab('starred') },
      { id: 'nav-coach', title: 'Go to AI DSA Coach Tab', category: 'Navigation', icon: <Brain size={14} />, action: () => onSelectTab('coach') },
    ];

    if (onSelectPreset) {
      list.push(
        { id: 'preset-learning', title: 'Switch layout: Learning Mode', category: 'Workspace Layouts', icon: <Eye size={14} />, action: () => onSelectPreset('learning') },
        { id: 'preset-coding', title: 'Switch layout: Coding Mode', category: 'Workspace Layouts', icon: <Code size={14} />, action: () => onSelectPreset('coding') },
        { id: 'preset-revision', title: 'Switch layout: Revision Mode', category: 'Workspace Layouts', icon: <FileText size={14} />, action: () => onSelectPreset('revision') },
        { id: 'preset-interview', title: 'Switch layout: Interview Mode', category: 'Workspace Layouts', icon: <Terminal size={14} />, action: () => onSelectPreset('interview') },
        { id: 'preset-focus', title: 'Switch layout: Focus Mode (Fullscreen)', category: 'Workspace Layouts', icon: <Command size={14} />, action: () => onSelectPreset('focus') }
      );
    }

    if (onOpenSettings) {
      list.push({ id: 'settings', title: 'Open Settings Panel', category: 'System', icon: <Settings size={14} />, action: onOpenSettings });
    }

    return list;
  }, [onSelectTab, onSelectPreset, onOpenSettings]);

  // Combine and filter items based on search input
  const filteredItems = React.useMemo(() => {
    const query = search.toLowerCase().trim();
    
    // Starred IDs from localStorage
    const savedStars = localStorage.getItem('dsa_starred_ids');
    let starredSet = new Set<string>();
    if (savedStars) {
      try {
        const parsed = JSON.parse(savedStars);
        if (Array.isArray(parsed)) starredSet = new Set<string>(parsed);
      } catch (e) {}
    }

    // Recently Opened from localStorage
    const savedRecents = localStorage.getItem('dsa_recently_opened');
    let recentIds: string[] = [];
    if (savedRecents) {
      try {
        const parsed = JSON.parse(savedRecents);
        if (Array.isArray(parsed)) recentIds = parsed;
      } catch (e) {}
    }

    if (!query) {
      // Show system commands + up to 5 bookmarked + up to 5 recently opened
      const bookmarkedItems = allProblems
        .filter(p => starredSet.has(p.id))
        .slice(0, 5)
        .map(p => ({
          id: 'star-' + p.id,
          title: `${p.name} (${p.diff} • ${p.patternName})`,
          category: '⭐ Bookmarked Problems',
          icon: <span className="text-[10px] font-mono text-warning">★</span>,
          action: () => {
            onSelectTab('all');
            onSelectProblem(p.patternIndex, p.id);
          }
        }));

      const recentItems = allProblems
        .filter(p => recentIds.includes(p.id))
        .slice(0, 5)
        .map(p => ({
          id: 'recent-' + p.id,
          title: `${p.name} (${p.diff} • ${p.patternName})`,
          category: '🕒 Recently Opened',
          icon: <span className="text-[10px] font-mono text-muted">↺</span>,
          action: () => {
            onSelectTab('all');
            onSelectProblem(p.patternIndex, p.id);
          }
        }));

      return [...systemCommands, ...recentItems, ...bookmarkedItems];
    }

    const matchedCommands = systemCommands.filter(c => 
      c.title.toLowerCase().includes(query) || c.category.toLowerCase().includes(query)
    );

    const matchedProblems = allProblems
      .filter(p => p.name.toLowerCase().includes(query) || p.patternName.toLowerCase().includes(query) || p.diff.toLowerCase().includes(query))
      .slice(0, 8) // Cap problem results at 8 for readability
      .map(p => ({
        id: p.id,
        title: `Solve: ${p.name} (${p.diff} • ${p.patternName})`,
        category: 'DSA Problems',
        icon: <span className={`text-[10px] font-mono px-1 rounded-sm ${p.diff === 'Easy' ? 'text-[#52b788] bg-[#52b788]/10' : p.diff === 'Medium' ? 'text-[#f39c12] bg-[#f39c12]/10' : 'text-[#e76f51] bg-[#e76f51]/10'}`}>{p.diff[0]}</span>,
        action: () => {
          onSelectTab('all');
          onSelectProblem(p.patternIndex, p.id);
        }
      }));

    return [...matchedCommands, ...matchedProblems];
  }, [search, systemCommands, allProblems, onSelectTab, onSelectProblem]);

  // Reset selected item index on query change
  useEffect(() => {
    setSelectedIndex(0);
  }, [search]);

  // Keyboard navigation inside Command Palette
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % filteredItems.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + filteredItems.length) % filteredItems.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredItems[selectedIndex]) {
          filteredItems[selectedIndex].action();
          onClose();
        }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredItems, selectedIndex, onClose]);

  // Scroll active item into view
  useEffect(() => {
    if (listRef.current) {
      const activeEl = listRef.current.children[selectedIndex] as HTMLElement;
      if (activeEl) {
        activeEl.scrollIntoView({ block: 'nearest' });
      }
    }
  }, [selectedIndex]);

  // Outside click listener
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
    }
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[99999] flex items-start justify-center pt-[15vh]">
      <div 
        ref={containerRef}
        className="w-full max-w-[540px] bg-[#131211] border border-border rounded-dialog shadow-floating overflow-hidden flex flex-col max-h-[420px]"
      >
        {/* Search header */}
        <div className="flex items-center gap-space-3 px-space-4 border-b border-border h-12 flex-shrink-0">
          <Search size={16} className="text-muted-foreground" />
          <input
            type="text"
            className="flex-1 bg-transparent border-none text-small text-foreground placeholder:text-muted outline-none h-full"
            placeholder="Search problems, sheets, layouts or actions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            autoFocus
          />
          <kbd className="bg-white/[0.04] border border-white/10 rounded px-1.5 py-0.5 text-[9px] font-mono text-muted select-none">ESC</kbd>
        </div>

        {/* Command list */}
        <div ref={listRef} className="flex-1 overflow-y-auto p-space-2 flex flex-col gap-0.5">
          {filteredItems.length === 0 ? (
            <div className="text-caption text-muted text-center py-6 select-none">
              No matching commands or problems found.
            </div>
          ) : (
            filteredItems.map((item, idx) => {
              const isActive = idx === selectedIndex;
              return (
                <div
                  key={item.id + idx}
                  onClick={() => {
                    item.action();
                    onClose();
                  }}
                  className={`flex items-center justify-between px-space-4 py-2.5 rounded-button cursor-pointer select-none transition-colors ${
                    isActive ? 'bg-accent/10 text-accent' : 'text-muted hover:text-foreground hover:bg-surface-hover/50'
                  }`}
                >
                  <div className="flex items-center gap-space-3 min-w-0">
                    <span className={isActive ? 'text-accent' : 'text-muted-foreground'}>
                      {item.icon}
                    </span>
                    <span className="text-caption font-semibold truncate leading-none mt-0.5">
                      {item.title}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest leading-none">
                    {item.category}
                  </span>
                </div>
              );
            })
          )}
        </div>
        
        {/* Footer info bar */}
        <div className="bg-[#1c1a18] border-t border-border px-space-4 py-2 flex items-center justify-between text-[10px] text-muted-foreground select-none font-mono">
          <div className="flex items-center gap-space-2">
            <span>↑↓ Navigate</span>
            <span>•</span>
            <span>Enter Select</span>
          </div>
          <span>DSA Boss CmdPalette</span>
        </div>
      </div>
    </div>
  );
};
