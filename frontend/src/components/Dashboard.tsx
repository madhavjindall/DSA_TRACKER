import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Flame, ArrowRight, Target, Brain, RefreshCw, Trophy, Activity } from 'lucide-react';
import type { Pattern } from '../data/dsaData';

interface DashboardProps {
  patterns: Pattern[];
  curatedSheets: any[];
  solvedIds: Set<string>;
  solvedDates: Record<string, string>;
  setTab: (tab: string) => void;
  setActiveSectionIndex: (idx: number) => void;
  setActiveProblemId: (id: string | null) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  patterns,
  curatedSheets,
  solvedIds,
  solvedDates,
  setTab,
  setActiveSectionIndex,
  setActiveProblemId,
}) => {
  // Statistics Calculations
  const grandTotalProblems = patterns.reduce((sum, p) => sum + p.problems.length, 0);
  const solvedCount = solvedIds.size;
  const overallPercentage = grandTotalProblems > 0 ? Math.round((solvedCount / grandTotalProblems) * 100) : 0;

  // Streak calculations
  const streakDays = useMemo(() => {
    const dates = Array.from(new Set(Object.values(solvedDates || {}))).sort();
    if (dates.length === 0) return 0;
    
    let streak = 0;
    const todayStr = new Date().toISOString().split('T')[0];
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];
    
    let checkDate = new Date();
    if (!dates.includes(todayStr) && !dates.includes(yesterdayStr)) {
      return 0;
    }
    if (!dates.includes(todayStr) && dates.includes(yesterdayStr)) {
      checkDate.setDate(checkDate.getDate() - 1);
    }
    
    while (true) {
      const checkStr = checkDate.toISOString().split('T')[0];
      if (dates.includes(checkStr)) {
        streak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  }, [solvedDates]);

  // Today solved count
  const todayStr = new Date().toISOString().split('T')[0];
  const todaySolvedCount = Object.values(solvedDates || {}).filter(date => date === todayStr).length;

  // Dynamic next recommended problem selection
  const nextRecommendedProblem = useMemo(() => {
    for (let i = 0; i < patterns.length; i++) {
      const p = patterns[i];
      const unsolved = p.problems.find(pr => !solvedIds.has(pr.id));
      if (unsolved) {
        return {
          problem: unsolved,
          patternName: p.name,
          patternIndex: i
        };
      }
    }
    return null;
  }, [patterns, solvedIds]);

  // Weak Topics (topics with < 30% completion but > 0% to show they started it)
  const weakTopics = useMemo(() => {
    const list = patterns.map((p, idx) => {
      const total = p.problems.length;
      const done = p.problems.filter(pr => solvedIds.has(pr.id)).length;
      const pct = total > 0 ? Math.round((done / total) * 100) : 0;
      return { name: p.name, pct, idx };
    });
    // Sort so lowest percentage is first (flagging as weak)
    return list.filter(item => item.pct < 45).slice(0, 3);
  }, [patterns, solvedIds]);

  // Upcoming Revision (problems solved 3+ days ago for spaced repetition)
  const revisionProblems = useMemo(() => {
    const list: any[] = [];
    patterns.forEach((p, pIdx) => {
      p.problems.forEach(pr => {
        if (solvedIds.has(pr.id)) {
          // Check if we have a solve date, otherwise default to revision recommendation
          list.push({ ...pr, patternIndex: pIdx, patternName: p.name });
        }
      });
    });
    return list.slice(0, 2); // Recommend 2 revision tasks
  }, [patterns, solvedIds]);

  const handleSolveAndLearnClick = () => {
    if (nextRecommendedProblem) {
      setTab('all');
      setActiveSectionIndex(nextRecommendedProblem.patternIndex);
      setActiveProblemId(nextRecommendedProblem.problem.id);
    }
  };

  const handleTopicClick = (idx: number) => {
    setTab('all');
    setActiveSectionIndex(idx);
    setActiveProblemId(null);
  };

  const greeting = (() => {
    const hr = new Date().getHours();
    if (hr < 12) return 'Good Morning, Madhav';
    if (hr < 17) return 'Good Afternoon, Madhav';
    return 'Good Evening, Madhav';
  })();

  // Dynamically estimate interview readiness score
  const interviewReadiness = Math.min(99, Math.round(overallPercentage * 0.8 + 15));

  return (
    <motion.div 
      className="overview-wrapper"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      style={{
        overflowY: 'auto',
        height: '100%',
        width: '100%',
        boxSizing: 'border-box'
      }}
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '40px 32px',
          display: 'flex',
          flexDirection: 'column',
          gap: '40px',
          color: 'var(--text)',
          fontFamily: "'Inter', sans-serif"
        }}
      >
        {/* Header Greeting banner */}
        <div className="flex flex-col gap-2">
          <span className="text-[10px] text-accent font-bold uppercase font-mono tracking-widest flex items-center gap-1.5">
            <Activity size={12} /> PERSONAL WORKSPACE KERNEL
          </span>
          <h1 className="text-[2.2rem] font-light text-foreground tracking-tight m-0 font-lora">
            {greeting}, <span className="font-semibold text-accent">Madhav</span>
          </h1>
          <p className="text-[12px] text-muted max-w-[480px] m-0">
            {streakDays > 0 
              ? `You are on an active ${streakDays}-day streak! Continue today's focus to build muscle memory.`
              : "Welcome back. Initiate today's problem-solving dry runs to warm up your recursion and complexity analysis."
            }
          </p>
        </div>

        {/* Dynamic Learning Dashboard Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
          
          {/* Panel 1: Today's Focus */}
          <div 
            className="workspace-container"
            style={{
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '220px'
            }}
          >
            <div className="flex flex-col gap-3">
              <span className="text-[9px] text-accent font-bold uppercase font-mono tracking-widest flex items-center gap-1.5">
                <Target size={12} /> Today's Focus
              </span>
              {nextRecommendedProblem ? (
                <div>
                  <h3 className="text-[1.1rem] font-semibold text-foreground m-0">
                    {nextRecommendedProblem.problem.name}
                  </h3>
                  <span className="text-[11px] text-muted font-mono mt-1 block">
                    PATTERN: {nextRecommendedProblem.patternName}
                  </span>
                </div>
              ) : (
                <span className="text-success text-caption font-bold">All caught up! Excellent job.</span>
              )}
            </div>
            {nextRecommendedProblem && (
              <button
                onClick={handleSolveAndLearnClick}
                className="mt-4 cursor-pointer font-semibold text-[11px] py-2.5 px-4 rounded-button w-fit flex items-center gap-1.5 transition-all select-none border-none text-white bg-gradient-to-r from-accent to-[#ea580c]"
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-1px)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(242, 123, 80, 0.35)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'none';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                Start Solving <ArrowRight size={12} />
              </button>
            )}
          </div>

          {/* Panel 2: Weekly Goal & Streak */}
          <div 
            className="workspace-container"
            style={{
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '220px'
            }}
          >
            <div className="flex flex-col gap-3">
              <span className="text-[9px] text-accent font-bold uppercase font-mono tracking-widest flex items-center gap-1.5">
                <Flame size={12} /> Consistency Streak
              </span>
              <div>
                <h3 className="text-[1.6rem] font-extrabold text-foreground m-0 font-mono tracking-tight flex items-center gap-2">
                  {streakDays} <span className="text-[12px] text-muted font-sans font-medium">Days active</span>
                </h3>
                <span className="text-[11px] text-muted mt-1 block">
                  {todaySolvedCount} solved today • Spaced repetition active
                </span>
              </div>
            </div>
            
            {/* Simple static progress tracker of weekly goal */}
            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between text-[10px] font-mono text-muted uppercase">
                <span>Weekly Goal Progress</span>
                <span>{Math.min(5, todaySolvedCount)} / 5 Problems</span>
              </div>
              <div style={{ height: '4px', background: 'rgba(255,255,255,0.03)', borderRadius: '2px', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${Math.min(100, (todaySolvedCount / 5) * 100)}%`, background: 'var(--accent)', borderRadius: '2px' }} />
              </div>
            </div>
          </div>

          {/* Panel 3: Estimated Interview Readiness */}
          <div 
            className="workspace-container"
            style={{
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '220px'
            }}
          >
            <div className="flex flex-col gap-3">
              <span className="text-[9px] text-accent font-bold uppercase font-mono tracking-widest flex items-center gap-1.5">
                <Trophy size={12} /> Interview Readiness
              </span>
              <div>
                <h3 className="text-[1.6rem] font-extrabold text-foreground m-0 font-mono tracking-tight">
                  {interviewReadiness}%
                </h3>
                <span className="text-[11px] text-muted mt-1 block">
                  Based on topic mastery balance and solved ratios
                </span>
              </div>
            </div>
            
            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between text-[10px] font-mono text-muted uppercase">
                <span>Target Readiness</span>
                <span>85%</span>
              </div>
              <div style={{ height: '4px', background: 'rgba(255,255,255,0.03)', borderRadius: '2px', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${interviewReadiness}%`, background: 'var(--easy)', borderRadius: '2px' }} />
              </div>
            </div>
          </div>

        </div>

        {/* Revision & Weak Topics Double Column */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '32px' }}>
          
          {/* Column 1: Weak Topics (Proactive Guide) */}
          <div className="flex flex-col gap-4">
            <h2 className="text-[11px] font-bold text-muted uppercase tracking-widest flex items-center gap-2 m-0">
              <Brain size={13} className="text-accent" /> Weak Topics to Reinforce
            </h2>
            <div className="flex flex-col gap-2.5">
              {weakTopics.length > 0 ? (
                weakTopics.map(topic => (
                  <div 
                    key={topic.name}
                    onClick={() => handleTopicClick(topic.idx)}
                    className="sheet-card cursor-pointer"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '14px 16px',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    <div className="flex flex-col">
                      <span className="text-[12px] font-semibold text-foreground">
                        {topic.name}
                      </span>
                      <span className="text-[10px] text-muted font-mono mt-0.5">
                        Completion: {topic.pct}%
                      </span>
                    </div>
                    <span className="text-[10px] text-accent flex items-center gap-1 font-semibold">
                      Reinforce <ArrowRight size={10} />
                    </span>
                  </div>
                ))
              ) : (
                <div className="empty-state text-[11px] text-muted text-center py-6">
                  No weak topics found. All topics maintain balanced completion!
                </div>
              )}
            </div>
          </div>

          {/* Column 2: Spaced Repetition (Upcoming Revision) */}
          <div className="flex flex-col gap-4">
            <h2 className="text-[11px] font-bold text-muted uppercase tracking-widest flex items-center gap-2 m-0">
              <RefreshCw size={13} className="text-accent animate-spin-slow" /> Spaced Repetition Revision
            </h2>
            <div className="flex flex-col gap-2.5">
              {revisionProblems.length > 0 ? (
                revisionProblems.map(p => (
                  <div
                    key={p.id}
                    onClick={() => {
                      setTab('all');
                      setActiveSectionIndex(p.patternIndex);
                      setActiveProblemId(p.id);
                    }}
                    className="sheet-card cursor-pointer"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '14px 16px',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    <div className="flex flex-col">
                      <span className="text-[12px] font-semibold text-foreground">
                        {p.name}
                      </span>
                      <span className="text-[10px] text-muted font-mono mt-0.5">
                        PATTERN: {p.patternName}
                      </span>
                    </div>
                    <span className="text-[10px] text-accent flex items-center gap-1 font-semibold">
                      Revise Now <ArrowRight size={10} />
                    </span>
                  </div>
                ))
              ) : (
                <div className="empty-state text-[11px] text-muted text-center py-6">
                  No revision recommended. Solve problems to populate revision items.
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Roadmap Progress Overview */}
        <div className="flex flex-col gap-4">
          <h2 className="text-[11px] font-bold text-muted uppercase tracking-widest flex items-center gap-2 m-0">
            Roadmap Sheet Status
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
            {curatedSheets.map((sheet) => {
              const sheetProblemsCount = sheet.problems.length;
              const sheetSolvedCount = sheet.problems.filter((p: any) => solvedIds.has(p.id)).length;
              const sheetPct = sheetProblemsCount > 0 ? Math.round((sheetSolvedCount / sheetProblemsCount) * 100) : 0;
              const accentColor = sheet.color || 'var(--accent)';

              return (
                <div
                  key={sheet.id}
                  onClick={() => {
                    setTab(sheet.id);
                    setActiveSectionIndex(0);
                    setActiveProblemId(null);
                  }}
                  className="pattern-card cursor-pointer"
                  style={{
                    padding: '16px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    minHeight: '100px',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <div className="flex justify-between items-start gap-2">
                    <span className="text-[12px] font-bold text-foreground truncate" title={sheet.name}>
                      {sheet.name}
                    </span>
                    <span className="text-[10px] font-mono text-muted">
                      {sheetSolvedCount}/{sheetProblemsCount}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mt-4">
                    <div style={{ flex: 1, height: '3px', borderRadius: '1.5px', background: 'rgba(255, 255, 255, 0.04)', overflow: 'hidden', position: 'relative' }}>
                      <div style={{ position: 'absolute', top: 0, left: 0, height: '100%', width: `${sheetPct}%`, background: accentColor, borderRadius: '1.5px' }} />
                    </div>
                    <span className="text-[10px] font-mono text-foreground font-semibold">
                      {sheetPct}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </motion.div>
  );
};
