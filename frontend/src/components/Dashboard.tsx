import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Clock, ArrowRight } from 'lucide-react';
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

  // Flattened problems list to count by difficulty
  const allProblems = patterns.flatMap(p => p.problems);
  const easySolved = allProblems.filter(p => p.diff === 'Easy' && solvedIds.has(p.id)).length;
  const mediumSolved = allProblems.filter(p => p.diff === 'Medium' && solvedIds.has(p.id)).length;
  const hardSolved = allProblems.filter(p => p.diff === 'Hard' && solvedIds.has(p.id)).length;

  // Calculated learning streak
  const streakDays = React.useMemo(() => {
    const dates = Array.from(new Set(Object.values(solvedDates || {}))).sort();
    if (dates.length === 0) return 0;
    
    let streak = 0;
    const todayStr = new Date().toISOString().split('T')[0];
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];
    
    let checkDate = new Date();
    // Streak is active if user solved something today or yesterday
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

  // General estimated remaining time: 25 mins per unsolved problem
  const unsolvedCount = grandTotalProblems - solvedCount;
  const estRemainingHrs = Math.floor((unsolvedCount * 25) / 60);

  // SVG circular ring properties
  const radius = 30;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (overallPercentage / 100) * circumference;

  // Dynamic "Next Up" recommended problem selection across all patterns
  const nextRecommendedProblem = React.useMemo(() => {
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

  const handleSolveAndLearnClick = () => {
    if (nextRecommendedProblem) {
      setTab('all');
      setActiveSectionIndex(nextRecommendedProblem.patternIndex);
      setActiveProblemId(nextRecommendedProblem.problem.id);
    }
  };

  const recentProblemsList = React.useMemo(() => {
    const list: any[] = [];
    curatedSheets.forEach(sheet => {
      const unsolved = sheet.problems.find((p: any) => !solvedIds.has(p.id));
      if (unsolved && !list.some(x => x.id === unsolved.id)) {
        list.push({
          ...unsolved,
          sheetName: sheet.name,
          sheetId: sheet.id
        });
      }
    });
    return list.slice(0, 4);
  }, [curatedSheets, solvedIds]);

  const renderDashboardHero = () => {
    const greeting = (() => {
      const hr = new Date().getHours();
      if (hr < 12) return 'Good Morning, Madhav 👋';
      if (hr < 17) return 'Good Afternoon, Madhav 👋';
      return 'Good Evening, Madhav 👋';
    })();

    const estTime = nextRecommendedProblem
      ? nextRecommendedProblem.problem.diff === 'Easy' ? '8 min'
        : nextRecommendedProblem.problem.diff === 'Medium' ? '15 min'
        : '25 min'
      : '0 min';

    const streakText = streakDays > 0 ? `${streakDays} Day Streak` : '0 Day Streak';

    return (
      <div className="dashboard-hero-container grid grid-cols-1 md:grid-cols-12 gap-space-6 p-space-6 md:p-space-8 rounded-dialog border border-border bg-gradient-to-br from-surface to-background/50 shadow-floating overflow-hidden relative mb-space-10 select-none">
        {/* Glow effect */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

        {/* Col 1: Welcome (span 5) */}
        <div className="md:col-span-5 flex flex-col justify-between gap-space-6 md:border-r border-border md:pr-space-8">
          <div>
            <h1 className="text-h1 font-extrabold text-foreground tracking-tight leading-tight mb-2">
              {greeting}
            </h1>
            <p className="text-body text-muted leading-relaxed m-0">
              Continue your DSA journey. Focus on core patterns, trace recursive calls, and build consistency.
            </p>
          </div>
          {nextRecommendedProblem && (
            <button 
              onClick={handleSolveAndLearnClick}
              className="btn-premium w-full sm:w-fit bg-accent text-accent-foreground hover:bg-accent-hover px-space-6 py-space-3 rounded-button font-bold text-small flex items-center justify-center gap-2 shadow-glow border-none cursor-pointer outline-none transition-all active:scale-[0.98]"
            >
              Continue Learning <ArrowRight size={14} />
            </button>
          )}
        </div>

        {/* Col 2: Current Problem (span 4) */}
        <div className="md:col-span-4 flex flex-col justify-between gap-space-4 md:border-r border-border md:px-space-8">
          <div>
            <span className="text-[10px] text-muted font-bold uppercase tracking-widest font-mono block mb-2">Current Problem</span>
            {nextRecommendedProblem ? (
              <div className="flex flex-col gap-1.5">
                <h4 className="text-body font-bold text-foreground leading-snug m-0">
                  {nextRecommendedProblem.problem.name}
                </h4>
                <span className="text-caption text-muted font-medium">
                  {nextRecommendedProblem.patternName}
                </span>
                <div>
                  <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded ${
                    nextRecommendedProblem.problem.diff === 'Easy' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/25' : 
                    nextRecommendedProblem.problem.diff === 'Medium' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/25' : 
                    'bg-red-500/10 text-red-400 border border-red-500/25'
                  }`}>
                    {nextRecommendedProblem.problem.diff}
                  </span>
                </div>
              </div>
            ) : (
              <span className="text-small text-success font-semibold">All templates completed! 🎉</span>
            )}
          </div>

          <div>
            <span className="text-[10px] text-muted font-bold uppercase tracking-widest font-mono block mb-1">Estimated Time</span>
            <span className="text-caption text-foreground font-bold font-mono">{estTime}</span>
          </div>
        </div>

        {/* Col 3: Streak & Progress Ring (span 3) */}
        <div className="md:col-span-3 flex flex-col justify-between gap-space-4 md:pl-space-8">
          <div>
            <span className="text-[10px] text-muted font-bold uppercase tracking-widest font-mono block mb-2">Streak</span>
            <div className="flex items-center gap-2">
              <Flame size={16} className="text-accent fill-accent/10" />
              <span className="text-body font-bold text-foreground leading-none">{streakText}</span>
            </div>
          </div>

          <div>
            <span className="text-[10px] text-muted font-bold uppercase tracking-widest font-mono block mb-2">Progress</span>
            <div className="flex items-center gap-space-4">
              <div className="relative flex items-center justify-center">
                <svg className="progress-ring" width="68" height="68">
                  <circle className="progress-ring-bg" stroke="rgba(255, 255, 255, 0.02)" strokeWidth="4" fill="transparent" r={radius} cx="34" cy="34" />
                  <circle
                    className="progress-ring-fill"
                    stroke="var(--accent)"
                    strokeWidth="4"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    fill="transparent"
                    r={radius}
                    cx="34"
                    cy="34"
                    style={{ transition: 'stroke-dashoffset 220ms ease-in-out' }}
                  />
                </svg>
                <div className="absolute text-[10px] font-bold text-foreground font-mono">{overallPercentage}%</div>
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] font-bold text-foreground font-mono">{solvedCount} solved</span>
                <span className="text-[10px] text-muted font-mono">/ {grandTotalProblems} total</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderWeeklyCalendar = () => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const now = new Date();
    const daysElements = [];

    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const dayName = days[d.getDay()];
      const dateNum = d.getDate();
      const count = Object.values(solvedDates || {}).filter(date => date === dateStr).length;
      const isToday = i === 0;

      const statusClass = count > 0 ? (count >= 3 ? 'target-met' : 'active') : '';

      daysElements.push(
        <div
          key={i}
          className={`calendar-day-node ${statusClass} ${isToday ? 'today' : ''}`}
          title={`${dateStr}: ${count} problems solved`}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: isToday ? 'rgba(242, 123, 80, 0.04)' : 'rgba(255, 255, 255, 0.01)',
            border: `1px solid ${isToday ? 'var(--accent)' : 'var(--border)'}`,
            borderRadius: 'var(--radius-sm)',
            padding: 'var(--space-2) var(--space-1)',
            flex: '1',
            cursor: 'pointer',
            transition: 'all 200ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <div className="day-name" style={{ fontSize: 'var(--font-caption)', fontWeight: 600, color: 'var(--muted-foreground)', textTransform: 'uppercase', marginBottom: 'var(--space-1)' }}>{dayName[0]}</div>
          <div className="day-num" style={{ fontSize: 'var(--font-small)', fontWeight: 700, color: 'var(--foreground)', marginBottom: 'var(--space-1)' }}>{dateNum}</div>
          <div className="day-count-indicator" style={{
            fontSize: '10px',
            fontFamily: "'JetBrains Mono', monospace",
            fontWeight: 'bold',
            color: count > 0 ? (count >= 3 ? 'var(--easy)' : 'var(--accent)') : 'var(--muted-foreground)'
          }}>
            {count > 0 ? `+${count}` : '•'}
          </div>
        </div>
      );
    }

    return (
      <div className="card-premium flex flex-col justify-between" style={{ minHeight: '160px', padding: 'var(--space-4) var(--space-5)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', marginBottom: 'var(--space-3)' }}>
          <span style={{ fontSize: 'var(--font-small)', fontWeight: 600, color: 'var(--muted)' }}>Study Calendar</span>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 'var(--font-caption)', color: 'var(--accent)' }}>Target: 3</span>
        </div>
        <div className="calendar-days-row" style={{ display: 'flex', gap: 'var(--space-2)', width: '100%' }}>
          {daysElements}
        </div>
      </div>
    );
  };

  const renderQuickStatsCard = () => {
    return (
      <div className="card-premium flex flex-col gap-space-4 p-space-6 bg-surface/35 border border-border rounded-dialog shadow-medium">
        <h4 className="text-caption font-bold text-muted uppercase tracking-wider m-0">Quick Stats Breakdown</h4>
        
        <div className="flex flex-col gap-3">
          <div className="flex justify-between items-center pb-2 border-b border-white/[0.02]">
            <span className="text-caption text-muted">Daily Target Goal</span>
            <span className="text-caption text-foreground font-bold font-mono">3 Problems / day</span>
          </div>

          <div className="flex justify-between items-center pb-2 border-b border-white/[0.02]">
            <span className="text-caption text-muted">Current Streak</span>
            <span className="text-caption text-accent font-bold font-mono">{streakDays} days</span>
          </div>

          <div className="flex justify-between items-center pb-2 border-b border-white/[0.02]">
            <span className="text-caption text-muted">Estimated Remaining</span>
            <span className="text-caption text-foreground font-bold font-mono">{estRemainingHrs}h remaining</span>
          </div>

          <div className="flex justify-between items-center pb-2 border-b border-white/[0.02]">
            <span className="text-caption text-muted">Remaining Workload</span>
            <span className="text-caption text-foreground font-bold font-mono">{unsolvedCount} problems</span>
          </div>

          <div className="flex flex-col gap-1.5 pt-2">
            <span className="text-[10px] text-muted font-bold uppercase tracking-wider">Difficulty Solved</span>
            <div className="flex items-center gap-3 text-[10px] font-mono justify-between">
              <span className="text-emerald-400 font-bold">{easySolved} Easy</span>
              <span className="text-amber-400 font-bold">{mediumSolved} Medium</span>
              <span className="text-red-400 font-bold">{hardSolved} Hard</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <motion.div 
      className="overview-wrapper"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      style={{ padding: 'var(--space-6) var(--space-6) var(--space-8)' }}
    >
      <div className="overview-inner">
        {/* Banner Hero Section */}
        {renderDashboardHero()}

        {/* Responsive 70/30 grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-10 gap-space-8 items-start">
          
          {/* Left Column (70%) */}
          <div className="lg:col-span-7 flex flex-col gap-space-10">
            
            {/* Roadmap section */}
            <div className="flex flex-col gap-space-4">
              <h3 className="text-h3 font-bold text-foreground m-0">Roadmap Sheets</h3>
              <div className="flex flex-col gap-4">
                {curatedSheets.map((sheet) => {
                  const sheetProblemsCount = sheet.problems.length;
                  const sheetSolvedCount = sheet.problems.filter((p: any) => solvedIds.has(p.id)).length;
                  const sheetPct = sheetProblemsCount > 0 ? Math.round((sheetSolvedCount / sheetProblemsCount) * 100) : 0;

                  const sEasy = sheet.problems.filter((p: any) => p.diff === 'Easy').length;
                  const sMedium = sheet.problems.filter((p: any) => p.diff === 'Medium').length;
                  const sHard = sheet.problems.filter((p: any) => p.diff === 'Hard').length;

                  const sheetUnsolved = sheetProblemsCount - sheetSolvedCount;
                  const sheetRemainingHrs = Math.floor((sheetUnsolved * 25) / 60);
                  const sheetRemainingMins = (sheetUnsolved * 25) % 60;

                  const accentColor = sheet.color || 'var(--accent)';
                  
                  return (
                    <motion.div
                      key={sheet.id}
                      className="roadmap-horizontal-card flex flex-col md:flex-row justify-between items-start md:items-center gap-space-4 border border-border rounded-dialog p-space-6 cursor-pointer select-none bg-surface/40 hover:bg-surface-hover/60 transition-all shadow-medium"
                      whileHover={{ 
                        y: -2, 
                        borderColor: accentColor, 
                        boxShadow: 'var(--shadow-elevated)'
                      }}
                      onClick={() => {
                        setTab(sheet.id);
                        setActiveSectionIndex(0);
                        setActiveProblemId(null);
                      }}
                    >
                      {/* Left: Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-1.5 flex-wrap">
                          <span className="text-[10px] font-mono font-bold tracking-wider uppercase px-2 py-0.5 rounded bg-white/[0.02] border border-white/[0.04]" style={{ color: accentColor }}>
                            Roadmap Sheet
                          </span>
                          {sheetUnsolved > 0 && (
                            <span className="text-[10px] font-mono text-muted flex items-center gap-1.5">
                              <Clock size={12} className="text-muted-foreground" />
                              {sheetRemainingHrs > 0 ? `${sheetRemainingHrs}h remaining` : `${sheetRemainingMins}m remaining`}
                            </span>
                          )}
                        </div>
                        <h3 className="text-body font-bold text-foreground mb-1 leading-snug">{sheet.name}</h3>
                        <p className="text-caption text-muted leading-relaxed m-0 max-w-[420px]">{sheet.description}</p>
                      </div>

                      {/* Middle: Progress bar */}
                      <div className="w-full md:w-48 flex-shrink-0 flex flex-col gap-1.5">
                        <div className="flex justify-between text-caption font-mono text-muted leading-none">
                          <span>Progress</span>
                          <span className="font-bold text-foreground">{sheetSolvedCount}/{sheetProblemsCount} ({sheetPct}%)</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-white/[0.03] overflow-hidden border border-white/[0.01]">
                          <div 
                            className="h-full rounded-full transition-all duration-medium" 
                            style={{ width: `${sheetPct}%`, background: accentColor }} 
                          />
                        </div>
                      </div>

                      {/* Right: Difficulty distribution + Action button */}
                      <div className="flex items-center gap-space-4 w-full md:w-auto justify-between md:justify-end flex-wrap">
                        <div className="flex gap-1.5 flex-wrap">
                          {sEasy > 0 && (
                            <span className="text-[9px] font-bold font-mono px-2 py-0.5 rounded bg-emerald-500/5 border border-emerald-500/10 text-emerald-400">
                              {sEasy} Easy
                            </span>
                          )}
                          {sMedium > 0 && (
                            <span className="text-[9px] font-bold font-mono px-2 py-0.5 rounded bg-amber-500/5 border border-amber-500/10 text-amber-400">
                              {sMedium} Med
                            </span>
                          )}
                          {sHard > 0 && (
                            <span className="text-[9px] font-bold font-mono px-2 py-0.5 rounded bg-red-500/5 border border-red-500/10 text-red-400">
                              {sHard} Hard
                            </span>
                          )}
                        </div>
                        
                        <button className="flex-shrink-0 p-2 rounded-full bg-white/[0.02] border border-border text-muted hover:text-foreground hover:bg-surface-hover transition-colors outline-none cursor-pointer">
                          <ArrowRight size={14} />
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Continue Learning section */}
            {recentProblemsList.length > 0 && (
              <div className="flex flex-col gap-space-4">
                <h3 className="text-h3 font-bold text-foreground m-0">Continue Learning</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-4">
                  {recentProblemsList.map((p) => {
                    return (
                      <motion.div
                        key={p.id}
                        className="card-premium flex flex-col justify-between p-space-6 bg-surface/35 border border-border rounded-dialog cursor-pointer select-none"
                        whileHover={{ y: -2, borderColor: 'var(--accent)' }}
                        onClick={() => {
                          setTab(p.sheetId);
                          const sheet = curatedSheets.find(s => s.id === p.sheetId);
                          if (sheet) {
                            const secIdx = sheet.sections.findIndex((sec: any) => sec.problems.some((pr: any) => pr.id === p.id));
                            if (secIdx !== -1) setActiveSectionIndex(secIdx);
                          }
                          setActiveProblemId(p.id);
                        }}
                      >
                        <div>
                          <div className="flex justify-between items-center text-[10px] text-muted font-bold font-mono uppercase mb-2">
                            <span>{p.sheetName}</span>
                            <span className={p.diff === 'Easy' ? 'text-emerald-400' : p.diff === 'Medium' ? 'text-amber-400' : 'text-red-400'}>{p.diff}</span>
                          </div>
                          <h4 className="text-body font-bold text-foreground m-0 mb-1">{p.name}</h4>
                        </div>
                        <span className="text-[10px] text-accent flex items-center gap-1 mt-4 font-mono">Resume Track ➔</span>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Topics & Outline section */}
            <div className="flex flex-col gap-space-4">
              <h3 className="text-h3 font-bold text-foreground m-0">Topics & Patterns Outline</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-space-4">
                {patterns.map((p, idx) => {
                  const total = p.problems.length;
                  const done = p.problems.filter(pr => solvedIds.has(pr.id)).length;
                  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

                  return (
                    <motion.div
                      key={p.id}
                      className="card-premium flex flex-col justify-between p-space-5 bg-surface/35 border border-border rounded-dialog cursor-pointer select-none"
                      whileHover={{ y: -2, borderColor: 'var(--accent)' }}
                      onClick={() => {
                        setTab('all');
                        setActiveSectionIndex(idx);
                        setActiveProblemId(null);
                      }}
                    >
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-[10px] font-mono text-muted">#{String(idx + 1).padStart(2, '0')}</span>
                        <span className="text-[10px] font-mono text-muted">
                          {pct === 100 ? 'Complete' : `${pct}%`}
                        </span>
                      </div>
                      <h4 className="text-small font-bold text-foreground m-0 mb-3">{p.name}</h4>
                      <div>
                        <div className="w-full h-1 bg-white/[0.02] rounded-full overflow-hidden mb-2">
                          <div className="h-full rounded-full transition-all duration-medium" style={{ width: `${pct}%`, background: p.color || 'var(--accent)' }} />
                        </div>
                        <div className="flex justify-between text-[9px] text-muted font-mono">
                          <span>{total} items</span>
                          <span>{done} solved</span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Column (30%) */}
          <div className="lg:col-span-3 flex flex-col gap-space-8">
            
            {/* Study Calendar */}
            <div className="flex flex-col gap-space-4">
              <h3 className="text-h3 font-bold text-foreground m-0">Calendar</h3>
              {renderWeeklyCalendar()}
            </div>

            {/* Quick stats breakdowns */}
            <div className="flex flex-col gap-space-4">
              <h3 className="text-h3 font-bold text-foreground m-0">Performance Stats</h3>
              {renderQuickStatsCard()}
            </div>

          </div>

        </div>

        <div style={{ textAlign: 'center', fontSize: 'var(--font-caption)', color: 'var(--muted-foreground)', marginTop: 'var(--space-10)', borderTop: '1px solid var(--border)', paddingTop: 'var(--space-6)' }}>
          Select any study sheet or outline topic above to launch the 2-pane workspace dashboard.
        </div>
      </div>
    </motion.div>
  );
};
