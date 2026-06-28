import React from 'react';
import { 
  LayoutDashboard, 
  Layers, 
  GraduationCap, 
  ListTodo, 
  Star, 
  HelpCircle, 
  Sparkles, 
  Brain 
} from 'lucide-react';

export interface SidebarProps {
  currentTab: string;
  onTabClick: (tab: string) => void;
  totalProblemsCount: number;
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  onOpenSettings: () => void;
  onOpenShortcuts: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onTabClick,
  totalProblemsCount,
  toggleSidebar,
  onOpenSettings,
  onOpenShortcuts,
}) => {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand-row flex items-center justify-between mb-space-6">
        <div className="logo m-0 text-[1.25rem] font-bold text-foreground font-lora">
          dsa<span className="text-accent">.boss</span>
        </div>
        <button 
          className="sidebar-collapse-btn p-1.5 rounded-button text-muted hover:text-foreground hover:bg-surface-hover transition-colors outline-none cursor-pointer"
          onClick={toggleSidebar} 
          title="Collapse Sidebar"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>
      </div>

      <nav className="nav-tabs border-none bg-transparent p-0 m-0 mb-space-6 w-full flex flex-col gap-5" id="navTabs">
        {/* SECTION: EXPLORER */}
        <div className="flex flex-col gap-1">
          <span className="text-[10px] font-bold text-muted uppercase tracking-wider px-space-3 mb-1 select-none">Explorer</span>
          
          {/* Overview */}
          <div 
            className={`nav-tab flex items-center justify-between text-caption px-space-3 py-space-2 rounded-button mb-0.5 transition-all duration-fast select-none cursor-pointer outline-none ${
              currentTab === 'overview' 
                ? 'bg-surface-active text-foreground font-semibold border-l-2 border-accent rounded-l-none' 
                : 'text-muted hover:text-foreground hover:bg-surface-hover'
            }`} 
            onClick={() => onTabClick('overview')}
          >
            <div className="flex items-center gap-space-3">
              <LayoutDashboard className={`flex-shrink-0 ${currentTab === 'overview' ? 'opacity-100' : 'opacity-65'}`} size={14} />
              <span>Overview</span>
            </div>
          </div>

          {/* Topic View */}
          <div 
            className={`nav-tab flex items-center justify-between text-caption px-space-3 py-space-2 rounded-button mb-0.5 transition-all duration-fast select-none cursor-pointer outline-none ${
              currentTab === 'all' 
                ? 'bg-surface-active text-foreground font-semibold border-l-2 border-accent rounded-l-none' 
                : 'text-muted hover:text-foreground hover:bg-surface-hover'
            }`} 
            onClick={() => onTabClick('all')}
          >
            <div className="flex items-center gap-space-3">
              <Layers className={`flex-shrink-0 ${currentTab === 'all' ? 'opacity-100' : 'opacity-65'}`} size={14} />
              <span>Topic View</span>
            </div>
            <span className="bg-background border border-border rounded px-1.5 py-0.5 text-[10px] font-mono text-muted">
              {totalProblemsCount}
            </span>
          </div>

          {/* Starred */}
          <div 
            className={`nav-tab flex items-center justify-between text-caption px-space-3 py-space-2 rounded-button mb-0.5 transition-all duration-fast select-none cursor-pointer outline-none ${
              currentTab === 'starred' 
                ? 'bg-surface-active text-foreground font-semibold border-l-2 border-accent rounded-l-none' 
                : 'text-muted hover:text-foreground hover:bg-surface-hover'
            }`} 
            onClick={() => onTabClick('starred')}
          >
            <div className="flex items-center gap-space-3">
              <Star className={`flex-shrink-0 ${currentTab === 'starred' ? 'opacity-100' : 'opacity-65'}`} size={14} />
              <span>Starred</span>
            </div>
          </div>

          {/* Unsolved */}
          <div 
            className={`nav-tab flex items-center justify-between text-caption px-space-3 py-space-2 rounded-button mb-0.5 transition-all duration-fast select-none cursor-pointer outline-none ${
              currentTab === 'unsolved' 
                ? 'bg-surface-active text-foreground font-semibold border-l-2 border-accent rounded-l-none' 
                : 'text-muted hover:text-foreground hover:bg-surface-hover'
            }`} 
            onClick={() => onTabClick('unsolved')}
          >
            <div className="flex items-center gap-space-3">
              <HelpCircle className={`flex-shrink-0 ${currentTab === 'unsolved' ? 'opacity-100' : 'opacity-65'}`} size={14} />
              <span>Unsolved</span>
            </div>
          </div>
        </div>

        {/* SECTION: STUDY SHEETS */}
        <div className="flex flex-col gap-1">
          <span className="text-[10px] font-bold text-muted uppercase tracking-wider px-space-3 mb-1 select-none">Study Sheets</span>

          {/* A2Z Sheet */}
          <div 
            className={`nav-tab flex items-center justify-between text-caption px-space-3 py-space-2 rounded-button mb-0.5 transition-all duration-fast select-none cursor-pointer outline-none ${
              currentTab === 'a2z' 
                ? 'bg-surface-active text-foreground font-semibold border-l-2 border-accent rounded-l-none' 
                : 'text-muted hover:text-foreground hover:bg-surface-hover'
            }`} 
            onClick={() => onTabClick('a2z')}
          >
            <div className="flex items-center gap-space-3">
              <GraduationCap className={`flex-shrink-0 ${currentTab === 'a2z' ? 'opacity-100' : 'opacity-65'}`} size={14} />
              <span>A2Z Sheet</span>
            </div>
          </div>

          {/* NeetCode 150 */}
          <div 
            className={`nav-tab flex items-center justify-between text-caption px-space-3 py-space-2 rounded-button mb-0.5 transition-all duration-fast select-none cursor-pointer outline-none ${
              currentTab === 'neetcode150' 
                ? 'bg-surface-active text-foreground font-semibold border-l-2 border-accent rounded-l-none' 
                : 'text-muted hover:text-foreground hover:bg-surface-hover'
            }`} 
            onClick={() => onTabClick('neetcode150')}
          >
            <div className="flex items-center gap-space-3">
              <ListTodo className={`flex-shrink-0 ${currentTab === 'neetcode150' ? 'opacity-100' : 'opacity-65'}`} size={14} />
              <span>NeetCode 150</span>
            </div>
          </div>

          {/* Blind 75 */}
          <div 
            className={`nav-tab flex items-center justify-between text-caption px-space-3 py-space-2 rounded-button mb-0.5 transition-all duration-fast select-none cursor-pointer outline-none ${
              currentTab === 'blind75' 
                ? 'bg-surface-active text-foreground font-semibold border-l-2 border-accent rounded-l-none' 
                : 'text-muted hover:text-foreground hover:bg-surface-hover'
            }`} 
            onClick={() => onTabClick('blind75')}
          >
            <div className="flex items-center gap-space-3">
              <ListTodo className={`flex-shrink-0 ${currentTab === 'blind75' ? 'opacity-100' : 'opacity-65'}`} size={14} />
              <span>Blind 75</span>
            </div>
          </div>

          {/* Pratyush Sheet */}
          <div 
            className={`nav-tab flex items-center justify-between text-caption px-space-3 py-space-2 rounded-button mb-0.5 transition-all duration-fast select-none cursor-pointer outline-none ${
              currentTab === 'pratyush' 
                ? 'bg-surface-active text-foreground font-semibold border-l-2 border-accent rounded-l-none' 
                : 'text-muted hover:text-foreground hover:bg-surface-hover'
            }`} 
            onClick={() => onTabClick('pratyush')}
          >
            <div className="flex items-center gap-space-3">
              <GraduationCap className={`flex-shrink-0 ${currentTab === 'pratyush' ? 'opacity-100' : 'opacity-65'}`} size={14} />
              <span>Pratyush Sheet</span>
            </div>
          </div>
        </div>

        {/* SECTION: AI ENGINE */}
        <div className="flex flex-col gap-1">
          <span className="text-[10px] font-bold text-muted uppercase tracking-wider px-space-3 mb-1 select-none">AI Engine</span>

          {/* AI Custom Sheets */}
          <div 
            className={`nav-tab flex items-center justify-between text-caption px-space-3 py-space-2 rounded-button mb-0.5 transition-all duration-fast select-none cursor-pointer outline-none ${
              currentTab === 'ai_custom' 
                ? 'bg-surface-active text-foreground font-bold border-l-2 border-accent rounded-l-none' 
                : 'text-muted hover:text-foreground hover:bg-surface-hover'
            }`} 
            onClick={() => onTabClick('ai_custom')}
          >
            <div className="flex items-center gap-space-3">
              <Sparkles className={`flex-shrink-0 ${currentTab === 'ai_custom' ? 'opacity-100' : 'opacity-65'}`} size={14} />
              <span>Custom Sheets</span>
            </div>
          </div>

          {/* AI DSA Coach */}
          <div 
            className={`nav-tab flex items-center justify-between text-caption px-space-3 py-space-2 rounded-button mb-0.5 transition-all duration-fast select-none cursor-pointer outline-none ${
              currentTab === 'coach' 
                ? 'bg-surface-active text-foreground font-bold border-l-2 border-accent rounded-l-none' 
                : 'text-muted hover:text-foreground hover:bg-surface-hover'
            }`} 
            onClick={() => onTabClick('coach')}
          >
            <div className="flex items-center gap-space-3">
              <Brain className={`flex-shrink-0 ${currentTab === 'coach' ? 'opacity-100' : 'opacity-65'}`} size={14} />
              <span>AI DSA Coach</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="sidebar-footer border-t border-border pt-space-4 flex flex-col gap-space-2 mt-auto">
        <button 
          onClick={onOpenSettings}
          className="w-full bg-white/[0.03] border border-border rounded-button text-foreground hover:bg-surface-hover py-space-2 text-caption flex items-center justify-center gap-space-2 cursor-pointer transition-colors outline-none"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3"/>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
          </svg>
          ⚙️ Settings & Config
        </button>
        <button 
          onClick={onOpenShortcuts}
          className="w-full bg-white/[0.03] border border-border rounded-button text-foreground hover:bg-surface-hover py-space-2 text-caption flex items-center justify-center gap-space-2 cursor-pointer transition-colors outline-none"
        >
          ⌨️ Keyboard Shortcuts
        </button>
      </div>
    </aside>
  );
};
