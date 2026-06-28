import React from 'react';
import { SearchInput } from '../components/ui/Input';

export interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  filterDiff: string | null;
  setFilterDiff: (diff: string | null) => void;
  solvedCount: number;
  totalProblemsCount: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  progressPercentage: number;
  toggleSidebar: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  setSearchQuery,
  filterDiff,
  setFilterDiff,
  solvedCount,
  totalProblemsCount,
  easySolved,
  mediumSolved,
  hardSolved,
  progressPercentage,
  toggleSidebar,
}) => {
  return (
    <header className="top-header">
      <div className="flex items-center gap-space-3 flex-1 min-w-0">
        <button 
          className="header-sidebar-toggle p-2 rounded-button text-muted hover:text-foreground hover:bg-surface-hover flex items-center justify-center transition-colors cursor-pointer outline-none" 
          id="headerSidebarToggle" 
          onClick={toggleSidebar} 
          title="Toggle Sidebar"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
            <line x1="9" y1="3" x2="9" y2="21"/>
          </svg>
        </button>
        <div className="search-wrapper w-full max-w-[380px]">
          <SearchInput
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onClear={() => setSearchQuery('')}
            placeholder="Search problem or tag..."
          />
        </div>
      </div>

      <div className="header-actions flex items-center gap-space-4 flex-wrap">
        <div className="difficulty-filters flex items-center gap-2">
          <button 
            className={`filter-btn text-caption font-semibold px-3 py-1.5 rounded-lg border transition-all cursor-pointer outline-none ${
              filterDiff === 'Easy' 
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 font-bold' 
                : 'bg-white/[0.02] text-muted hover:text-foreground border-border hover:bg-white/[0.04]'
            }`} 
            onClick={() => setFilterDiff(filterDiff === 'Easy' ? null : 'Easy')}
          >
            Easy
          </button>
          <button 
            className={`filter-btn text-caption font-semibold px-3 py-1.5 rounded-lg border transition-all cursor-pointer outline-none ${
              filterDiff === 'Medium' 
                ? 'bg-amber-500/10 text-amber-400 border-amber-500/30 font-bold' 
                : 'bg-white/[0.02] text-muted hover:text-foreground border-border hover:bg-white/[0.04]'
            }`} 
            onClick={() => setFilterDiff(filterDiff === 'Medium' ? null : 'Medium')}
          >
            Medium
          </button>
          <button 
            className={`filter-btn text-caption font-semibold px-3 py-1.5 rounded-lg border transition-all cursor-pointer outline-none ${
              filterDiff === 'Hard' 
                ? 'bg-red-500/10 text-red-400 border-red-500/30 font-bold' 
                : 'bg-white/[0.02] text-muted hover:text-foreground border-border hover:bg-white/[0.04]'
            }`} 
            onClick={() => setFilterDiff(filterDiff === 'Hard' ? null : 'Hard')}
          >
            Hard
          </button>
        </div>

        <div className="global-stats flex items-center gap-space-2">
          <div className="stat-pill flex items-center gap-1.5 bg-background border border-border rounded px-2.5 py-1 text-caption font-mono text-muted">
            <span>Solved</span>
            <span className="num text-foreground font-bold" id="statTotal">{solvedCount}/{totalProblemsCount}</span>
          </div>
          <div className="stat-pill flex items-center gap-1.5 bg-background border border-border rounded px-2.5 py-1 text-caption font-mono text-muted">
            <span className="num easy text-success font-bold">{easySolved}</span>
            <span>Easy</span>
          </div>
          <div className="stat-pill flex items-center gap-1.5 bg-background border border-border rounded px-2.5 py-1 text-caption font-mono text-muted">
            <span className="num med text-warning font-bold">{mediumSolved}</span>
            <span>Med</span>
          </div>
          <div className="stat-pill flex items-center gap-1.5 bg-background border border-border rounded px-2.5 py-1 text-caption font-mono text-muted">
            <span className="num hard text-danger font-bold">{hardSolved}</span>
            <span>Hard</span>
          </div>
          <div className="stat-pill highlight flex items-center gap-1.5 bg-accent-muted border border-accent-border rounded px-2.5 py-1 text-caption font-mono text-accent font-bold">
            <span className="num">{progressPercentage}%</span>
          </div>
        </div>
      </div>
    </header>
  );
};
