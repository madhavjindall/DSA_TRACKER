import React from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { AIPanel } from '../components/AIPanel';

export interface AppShellProps {
  currentTab: string;
  onTabClick: (tab: string) => void;
  totalProblemsCount: number;
  solvedCount: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  progressPercentage: number;
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  onOpenSettings: () => void;
  onOpenShortcuts: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  filterDiff: string | null;
  setFilterDiff: (diff: string | null) => void;
  activeProblemId: string | null;
  activeProblemName?: string;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  currentTab,
  onTabClick,
  totalProblemsCount,
  solvedCount,
  easySolved,
  mediumSolved,
  hardSolved,
  progressPercentage,
  sidebarCollapsed,
  toggleSidebar,
  onOpenSettings,
  onOpenShortcuts,
  searchQuery,
  setSearchQuery,
  filterDiff,
  setFilterDiff,
  activeProblemId,
  activeProblemName,
  children,
}) => {
  return (
    <div className={`app-layout active ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      {/* Mobile Sidebar Backdrop Overlay */}
      <div 
        className="sidebar-overlay" 
        onClick={() => toggleSidebar()} 
      />

      {/* Sidebar Navigation */}
      <Sidebar
        currentTab={currentTab}
        onTabClick={onTabClick}
        totalProblemsCount={totalProblemsCount}
        sidebarCollapsed={sidebarCollapsed}
        toggleSidebar={toggleSidebar}
        onOpenSettings={onOpenSettings}
        onOpenShortcuts={onOpenShortcuts}
      />

      {/* Global Floating AI Coach Panel */}
      <AIPanel
        currentTab={currentTab}
        activeProblemId={activeProblemId}
        activeProblemName={activeProblemName}
      />

      {/* Main Content Area */}
      <div className="content-wrapper flex flex-col flex-1 min-h-0 h-screen overflow-hidden bg-background">
        {/* Header */}
        <Header
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          filterDiff={filterDiff}
          setFilterDiff={setFilterDiff}
          solvedCount={solvedCount}
          totalProblemsCount={totalProblemsCount}
          easySolved={easySolved}
          mediumSolved={mediumSolved}
          hardSolved={hardSolved}
          progressPercentage={progressPercentage}
          toggleSidebar={toggleSidebar}
        />

        {/* Global Progress Bar */}
        <div className="global-progress-bar w-full bg-border h-1 overflow-hidden relative">
          <div 
            className="global-progress-fill h-full bg-accent transition-all duration-medium ease-standard" 
            style={{ width: `${progressPercentage}%` }} 
          />
        </div>

        {/* main page content child */}
        <main className="main-content flex-1 p-0 m-0 w-full min-h-0 flex overflow-hidden">
          {children}
        </main>
      </div>
    </div>
  );
};
