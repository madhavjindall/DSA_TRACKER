import React from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Layers, 
  GraduationCap, 
  ListTodo, 
  Star, 
  HelpCircle, 
  Sparkles, 
  Brain,
  Paintbrush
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
  const explorerItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'all', label: 'Topic View', icon: Layers, badge: totalProblemsCount },
    { id: 'starred', label: 'Starred', icon: Star },
    { id: 'unsolved', label: 'Unsolved', icon: HelpCircle },
  ];
  
  const studyItems = [
    { id: 'a2z', label: 'A2Z Sheet', icon: GraduationCap },
    { id: 'neetcode150', label: 'NeetCode 150', icon: ListTodo },
    { id: 'blind75', label: 'Blind 75', icon: ListTodo },
    { id: 'pratyush', label: 'Pratyush Sheet', icon: GraduationCap },
  ];

  const aiItems = [
    { id: 'ai_custom', label: 'Custom Sheets', icon: Sparkles },
    { id: 'coach', label: 'AI DSA Coach', icon: Brain },
    { id: 'whiteboard', label: 'AI Whiteboard', icon: Paintbrush },
  ];

  const renderNavTab = (id: string, label: string, Icon: React.ComponentType<any>, badge?: number) => {
    const isActive = currentTab === id;
    return (
      <div
        key={id}
        className={`nav-tab relative flex items-center justify-between text-caption px-space-3 py-2 rounded-button mb-0.5 transition-all duration-fast select-none cursor-pointer outline-none ${
          isActive ? 'text-foreground font-semibold' : 'text-muted hover:text-foreground'
        }`}
        onClick={() => onTabClick(id)}
      >
        {isActive && (
          <motion.div
            layoutId="activeWorkspaceTab"
            className="absolute inset-0 bg-surface-active border-l-2 border-accent rounded-l-none -z-10"
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
          />
        )}
        <div className="flex items-center gap-space-3 z-10">
          <Icon className={`flex-shrink-0 ${isActive ? 'opacity-100' : 'opacity-65'}`} size={14} />
          <span>{label}</span>
        </div>
        {badge !== undefined && (
          <span className="bg-background border border-border rounded px-1.5 py-0.5 text-[10px] font-mono text-muted z-10">
            {badge}
          </span>
        )}
      </div>
    );
  };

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
          {explorerItems.map(item => renderNavTab(item.id, item.label, item.icon, item.badge))}
        </div>

        {/* SECTION: STUDY SHEETS */}
        <div className="flex flex-col gap-1">
          <span className="text-[10px] font-bold text-muted uppercase tracking-wider px-space-3 mb-1 select-none">Study Sheets</span>
          {studyItems.map(item => renderNavTab(item.id, item.label, item.icon))}
        </div>

        {/* SECTION: AI ENGINE */}
        <div className="flex flex-col gap-1">
          <span className="text-[10px] font-bold text-muted uppercase tracking-wider px-space-3 mb-1 select-none">AI Engine</span>
          {aiItems.map(item => renderNavTab(item.id, item.label, item.icon))}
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
