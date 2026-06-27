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

  const renderDashboardHero = () => {
    const streakText = streakDays > 0 ? `${streakDays} Day Streak` : 'No Streak';

    return (
      <div className="dashboard-hero-container grid grid-cols-1 lg:grid-cols-3 gap-space-6 p-space-6 md:p-space-8 rounded-dialog border border-border bg-gradient-to-br from-surface to-background/50 shadow-floating overflow-hidden relative mb-space-8 select-none">
        {/* Glow effect */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

        {/* Left Column: Welcome & Info */}
        <div className="flex flex-col justify-between gap-space-4 lg:col-span-1 border-b lg:border-b-0 lg:border-r border-border pb-space-4 lg:pb-0 lg:pr-space-6">
          <div>
            <div className="text-[10px] text-accent font-bold uppercase tracking-widest font-mono mb-space-1">Focus • Outline • Solve</div>
            <h1 className="text-display font-bold text-foreground tracking-tight leading-none mb-space-2 font-lora">dsa.boss</h1>
            <p className="text-small text-muted leading-relaxed max-w-[320px]">
              A premium personal algorithm workspace. Trace recursively, study AI pattern documentation, and monitor solved progress.
            </p>
          </div>
          
          <div className="flex items-center gap-space-3 flex-wrap">
            <div className="flex items-center gap-space-2 bg-accent/5 border border-accent/20 rounded-button px-space-3 py-space-1.5">
              <Flame size={14} className="text-accent" />
              <span className="text-caption font-bold text-foreground">{streakText}</span>
            </div>
            <div className="flex items-center gap-space-2 bg-white/[0.02] border border-border rounded-button px-space-3 py-space-1.5">
              <Clock size={14} className="text-muted-foreground" />
              <span className="text-caption text-muted">{unsolvedCount > 0 ? `${estRemainingHrs}h remaining` : 'Done'}</span>
            </div>
          </div>
        </div>

        {/* Middle Column: Next recommended problem */}
        <div className="flex flex-col justify-between gap-space-4 lg:col-span-1 border-b lg:border-b-0 lg:border-r border-border pb-space-4 lg:pb-0 lg:pr-space-6">
          <div>
            <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest font-mono block mb-space-2">Next Recommended Problem</span>
            {nextRecommendedProblem ? (
              <div className="flex flex-col gap-space-1">
                <span className="text-body font-bold text-foreground leading-snug">
                  {nextRecommendedProblem.problem.name}
                </span>
                <span className="text-caption text-muted">
                  Topic: {nextRecommendedProblem.patternName} • Diff: <span className={
                    nextRecommendedProblem.problem.diff === 'Easy' ? 'text-success' : 
                    nextRecommendedProblem.problem.diff === 'Medium' ? 'text-warning' : 'text-danger'
                  }>{nextRecommendedProblem.problem.diff}</span>
                </span>
              </div>
            ) : (
              <span className="text-small text-success font-semibold">All problems completed! 🎉</span>
            )}
          </div>

          {nextRecommendedProblem && (
            <button 
              onClick={handleSolveAndLearnClick}
              className="w-full sm:w-fit bg-accent text-accent-foreground hover:bg-accent-hover active:scale-95 transition-all px-space-4 py-space-2 rounded-button text-small font-bold cursor-pointer flex items-center justify-center gap-space-2 shadow-glow border-none outline-none"
            >
              Solve & Learn <ArrowRight size={14} />
            </button>
          )}
        </div>

        {/* Right Column: Progress radial and breakdowns */}
        <div className="flex flex-col justify-between gap-space-4 lg:col-span-1">
          <div>
            <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest font-mono block mb-space-2">Overall Progress</span>
            <div className="flex items-center gap-space-5">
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
                <div className="absolute text-caption font-bold text-foreground">{overallPercentage}%</div>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-body font-bold text-foreground leading-tight">
                  {solvedCount} <span className="text-caption font-normal text-muted">/ {grandTotalProblems} solved</span>
                </span>
                <div className="flex items-center gap-1.5 text-caption">
                  <span className="text-success font-semibold">{easySolved} E</span>
                  <span className="text-muted-foreground text-[10px]">•</span>
                  <span className="text-warning font-semibold">{mediumSolved} M</span>
                  <span className="text-muted-foreground text-[10px]">•</span>
                  <span className="text-danger font-semibold">{hardSolved} H</span>
                </div>
              </div>
            </div>
          </div>

          <div className="text-caption text-muted flex items-center gap-space-2">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span>Consolidated study metrics overview</span>
          </div>
        </div>
      </div>
    );
  };

  // Render weekly study calendar nodes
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
            background: isToday ? 'rgba(99, 102, 241, 0.04)' : 'rgba(255, 255, 255, 0.01)',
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
      <div className="card-premium flex flex-col justify-between" style={{ gridColumn: 'span 1', minHeight: '160px', padding: 'var(--space-4) var(--space-5)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', marginBottom: 'var(--space-3)' }}>
          <span style={{ fontSize: 'var(--font-small)', fontWeight: 600, color: 'var(--muted)' }}>Study Calendar</span>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 'var(--font-caption)', color: 'var(--accent)' }}>Daily Target: 3</span>
        </div>
        <div className="calendar-days-row" style={{ display: 'flex', gap: 'var(--space-2)', width: '100%' }}>
          {daysElements}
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
      style={{ padding: 'var(--space-4) var(--space-4) var(--space-8)' }}
    >
      <style dangerouslySetInnerHTML={{ __html: `
        .dashboard-banner-hero {
          background: radial-gradient(circle at top right, rgba(99, 102, 241, 0.08), transparent 55%),
                      rgba(18, 18, 21, 0.4);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          padding: var(--space-6) var(--space-8);
          position: relative;
          overflow: hidden;
          box-shadow: var(--shadow-soft);
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--space-6);
        }
        .banner-text h2.gradient-title {
          background: linear-gradient(90deg, #fafafa, #a1a1aa);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-weight: 800;
          font-size: var(--font-display);
          letter-spacing: -0.025em;
          line-height: 1.2;
        }
        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: var(--space-4);
          margin-bottom: var(--space-7);
        }
        .calendar-day-node:hover {
          transform: translateY(-2px);
          background: rgba(255, 255, 255, 0.04) !important;
          border-color: rgba(99, 102, 241, 0.4) !important;
        }
        .calendar-day-node.active {
          background: rgba(16, 185, 129, 0.04) !important;
          border-color: rgba(16, 185, 129, 0.25) !important;
        }
        .calendar-day-node.target-met {
          background: rgba(16, 185, 129, 0.08) !important;
          border-color: rgba(16, 185, 129, 0.45) !important;
        }
        .sheet-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
          gap: var(--space-5);
          margin-bottom: var(--space-8);
        }
        .overview-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
          gap: var(--space-4);
          margin-bottom: var(--space-6);
        }
        .pattern-card {
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          padding: var(--space-4);
          cursor: pointer;
          box-shadow: var(--shadow-soft);
          transition: all 200ms cubic-bezier(0.16, 1, 0.3, 1);
        }
        .pattern-card:hover {
          transform: translateY(-2px);
          border-color: var(--accent);
          box-shadow: var(--shadow-elevated);
        }
      `}} />      <div className="overview-inner">
        {/* Banner Hero Section */}
        {renderDashboardHero()}

        {/* Roadmap Grid & Sidebar Layout */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-space-6 mb-space-8">
          {/* Main Column: Roadmap Sheets (span 2) */}
          <div className="xl:col-span-2 flex flex-col gap-space-4">
            <h3 className="text-h3 font-bold text-foreground m-0">Roadmap Sheets</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-space-5">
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
                const cardStyle = {
                  '--accent-glow-color': `${accentColor}22`,
                  '--accent-shadow-color': `${accentColor}05`,
                } as React.CSSProperties;

                return (
                  <motion.div
                    key={sheet.id}
                    className="roadmap-sheet-card flex flex-col justify-between"
                    style={{ 
                      ...cardStyle, 
                      border: '1px solid var(--border)',
                      borderRadius: 'var(--radius-lg)',
                      padding: 'var(--space-5)',
                      background: 'rgba(18, 18, 21, 0.4)',
                      boxShadow: 'var(--shadow-soft)',
                      cursor: 'pointer',
                      minHeight: '220px'
                    }}
                    whileHover={{ 
                      y: -4, 
                      borderColor: accentColor, 
                      boxShadow: 'var(--shadow-elevated)',
                      backgroundColor: 'rgba(22, 22, 26, 0.55)'
                    }}
                    onClick={() => {
                      setTab(sheet.id);
                      setActiveSectionIndex(0);
                      setActiveProblemId(null);
                    }}
                  >
                    <div>
                      <div className="flex justify-between items-center mb-space-2">
                        <span className="text-[10px] text-uppercase font-mono font-bold tracking-wider" style={{ color: accentColor }}>Roadmap Sheet</span>
                        {sheetUnsolved > 0 && (
                          <span className="text-[10px] flex items-center gap-1 text-muted">
                            <Clock size={10} /> {sheetRemainingHrs > 0 ? `${sheetRemainingHrs}h left` : `${sheetRemainingMins}m left`}
                          </span>
                        )}
                      </div>
                      <h3 className="text-small font-bold text-foreground mb-space-1">{sheet.name}</h3>
                      <p className="text-caption text-muted leading-relaxed mb-space-4">{sheet.description}</p>
                    </div>
                    
                    <div>
                      {/* Stats pills */}
                      <div className="flex gap-1 mb-space-3 flex-wrap">
                        {sEasy > 0 && <span className="badge-premium text-[10px] px-2 py-0.5">{sEasy} Easy</span>}
                        {sMedium > 0 && <span className="badge-premium text-[10px] px-2 py-0.5">{sMedium} Med</span>}
                        {sHard > 0 && <span className="badge-premium text-[10px] px-2 py-0.5">{sHard} Hard</span>}
                      </div>
                      <div className="pc-progress mb-space-2 h-1 rounded bg-white/[0.02] overflow-hidden">
                        <div className="pc-progress-fill h-full rounded transition-all duration-medium" style={{ width: `${sheetPct}%`, background: accentColor }} />
                      </div>
                      <div className="meta flex justify-between text-caption text-muted">
                        <span>
                          Progress: <b className="text-foreground">{sheetSolvedCount}/{sheetProblemsCount}</b>
                        </span>
                        <span className="font-semibold text-foreground">{sheetPct}%</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Sidebar column: Activity Calendar */}
          <div className="xl:col-span-1 flex flex-col gap-space-4">
            <h3 className="text-h3 font-bold text-foreground m-0">Activity Calendar</h3>
            {renderWeeklyCalendar()}
          </div>
        </div>

        {/* Topics grid */}
        <div style={{ marginBottom: 'var(--space-6)' }}>
          <h3 style={{ fontSize: 'var(--font-h3)', fontWeight: 700, color: 'var(--foreground)', marginBottom: 'var(--space-4)' }}>Topics & Patterns Outline</h3>
          <div className="overview-grid">
            {patterns.map((p, idx) => {
              const total = p.problems.length;
              const done = p.problems.filter(pr => solvedIds.has(pr.id)).length;
              const pct = total > 0 ? Math.round((done / total) * 100) : 0;

              return (
                <motion.div
                  key={p.id}
                  className="pattern-card flex flex-col justify-between"
                  style={{ minHeight: '120px' }}
                  whileHover={{ y: -3, borderColor: 'var(--accent)' }}
                  onClick={() => {
                    setTab('all');
                    setActiveSectionIndex(idx);
                    setActiveProblemId(null);
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '10px', fontFamily: "'JetBrains Mono', monospace", color: 'var(--muted-foreground)' }}>#{String(idx + 1).padStart(2, '0')}</span>
                    <span style={{ fontSize: 'var(--font-caption)', color: pct === 100 ? 'var(--easy)' : 'var(--muted)' }}>
                      {pct === 100 ? 'Complete' : `${pct}%`}
                    </span>
                  </div>
                  <div style={{ fontSize: 'var(--font-small)', fontWeight: 650, color: 'var(--foreground)', margin: 'var(--space-2) 0' }}>{p.name}</div>
                  <div>
                    <div className="pc-progress" style={{ height: '3px', background: 'rgba(255, 255, 255, 0.02)', borderRadius: '1.5px', marginBottom: 'var(--space-2)', overflow: 'hidden' }}>
                      <div className="pc-progress-fill" style={{ width: `${pct}%`, background: p.color || 'var(--accent)', height: '100%', borderRadius: '1.5px' }} />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: 'var(--muted-foreground)' }}>
                      <span>{total} items</span>
                      <span>{done} solved</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div style={{ textAlign: 'center', fontSize: 'var(--font-caption)', color: 'var(--muted-foreground)', marginTop: 'var(--space-8)', fontFamily: "'JetBrains Mono', monospace", borderTop: '1px solid var(--border)', paddingTop: 'var(--space-6)', marginBottom: 'var(--space-6)' }}>
          Select any roadmap sheet or topic outline above to launch the 2-pane workspace dashboard.
        </div>
      </div>
    </motion.div>
  );
};
