import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Clock } from 'lucide-react';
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
  const easyTotal = allProblems.filter(p => p.diff === 'Easy').length;
  const easySolved = allProblems.filter(p => p.diff === 'Easy' && solvedIds.has(p.id)).length;

  const mediumTotal = allProblems.filter(p => p.diff === 'Medium').length;
  const mediumSolved = allProblems.filter(p => p.diff === 'Medium' && solvedIds.has(p.id)).length;

  const hardTotal = allProblems.filter(p => p.diff === 'Hard').length;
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
  const estRemainingMins = (unsolvedCount * 25) % 60;

  // SVG circular ring properties
  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (overallPercentage / 100) * circumference;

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
          border: 1px solid var(--border-muted);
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
          border: 1px solid var(--border-muted);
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
      `}} />

      <div className="overview-inner">
        {/* Banner */}
        <div className="dashboard-banner-hero">
          <div className="banner-text">
            <div className="banner-tagline" style={{ fontSize: 'var(--font-caption)', textTransform: 'uppercase', color: 'var(--accent)', fontWeight: 700, letterSpacing: '0.1em', marginBottom: 'var(--space-2)' }}>Focus • Outline • Solve</div>
            <h2 className="gradient-title">DSA Tracker Workspace</h2>
            <p style={{ marginTop: 'var(--space-2)', fontSize: 'var(--font-small)', color: 'var(--muted)', maxWidth: '560px', lineHeight: 'var(--line-height)' }}>
              A premium personal algorithm workspace. Trace recursively, study AI-generated pattern documentations, and monitor real-time solved progress.
            </p>
          </div>
          <div className="banner-vector" style={{ opacity: 0.15, transform: 'scale(1.2)' }}>
            <svg width="120" height="90" viewBox="0 0 120 90" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M60 15 L30 50 L90 50 Z" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="3 3" />
              <circle cx="60" cy="15" r="5" fill="var(--accent)" />
              <circle cx="30" cy="50" r="5" fill="var(--accent)" />
              <circle cx="90" cy="50" r="5" fill="var(--accent)" />
            </svg>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="metrics-grid">
          {/* Progress Ring Card */}
          <div className="card-premium flex items-center justify-between" style={{ minHeight: '160px', padding: 'var(--space-4) var(--space-5)' }}>
            <div className="flex flex-col justify-between" style={{ height: '100%' }}>
              <div>
                <span style={{ fontSize: 'var(--font-small)', fontWeight: 600, color: 'var(--muted)', display: 'block', marginBottom: 'var(--space-1)' }}>Overall Progress</span>
                <span style={{ fontSize: 'var(--font-h2)', fontWeight: 700, color: 'var(--foreground)' }}>
                  {solvedCount} <span style={{ fontSize: 'var(--font-small)', color: 'var(--muted-foreground)', fontWeight: 400 }}>/ {grandTotalProblems} solved</span>
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginTop: 'var(--space-2)', color: 'var(--muted-foreground)', fontSize: 'var(--font-caption)' }}>
                <Clock size={12} />
                <span>{unsolvedCount > 0 ? `${estRemainingHrs}h ${estRemainingMins}m est. left` : 'Fully completed'}</span>
              </div>
            </div>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg className="progress-ring" width="80" height="80">
                <circle className="progress-ring-bg" stroke="rgba(255, 255, 255, 0.02)" strokeWidth="5" fill="transparent" r={radius} cx="40" cy="40" />
                <circle
                  className="progress-ring-fill"
                  stroke="var(--accent)"
                  strokeWidth="5"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  fill="transparent"
                  r={radius}
                  cx="40"
                  cy="40"
                  style={{ transition: 'stroke-dashoffset 220ms ease-in-out' }}
                />
              </svg>
              <div style={{ position: 'absolute', fontSize: 'var(--font-small)', fontWeight: 700, color: 'var(--foreground)' }}>{overallPercentage}%</div>
            </div>
          </div>

          {/* Difficulty breakdown card */}
          <div className="card-premium" style={{ minHeight: '160px', padding: 'var(--space-4) var(--space-5)' }}>
            <span style={{ fontSize: 'var(--font-small)', fontWeight: 600, color: 'var(--muted)', display: 'block', marginBottom: 'var(--space-3)' }}>Difficulty Breakdown</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              {/* Easy */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', fontSize: 'var(--font-caption)' }}>
                <span style={{ width: '45px', color: 'var(--muted)' }}>Easy</span>
                <div style={{ flex: 1, height: '4px', background: 'rgba(255,255,255,0.02)', borderRadius: '2px', overflow: 'hidden' }}>
                  <div style={{ width: `${easyTotal > 0 ? (easySolved / easyTotal * 100) : 0}%`, background: 'var(--easy)', height: '100%', borderRadius: '2px' }} />
                </div>
                <span style={{ width: '45px', textAlign: 'right', fontFamily: 'monospace' }}>{easySolved}/{easyTotal}</span>
              </div>
              {/* Med */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', fontSize: 'var(--font-caption)' }}>
                <span style={{ width: '45px', color: 'var(--muted)' }}>Medium</span>
                <div style={{ flex: 1, height: '4px', background: 'rgba(255,255,255,0.02)', borderRadius: '2px', overflow: 'hidden' }}>
                  <div style={{ width: `${mediumTotal > 0 ? (mediumSolved / mediumTotal * 100) : 0}%`, background: 'var(--medium)', height: '100%', borderRadius: '2px' }} />
                </div>
                <span style={{ width: '45px', textAlign: 'right', fontFamily: 'monospace' }}>{mediumSolved}/{mediumTotal}</span>
              </div>
              {/* Hard */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', fontSize: 'var(--font-caption)' }}>
                <span style={{ width: '45px', color: 'var(--muted)' }}>Hard</span>
                <div style={{ flex: 1, height: '4px', background: 'rgba(255,255,255,0.02)', borderRadius: '2px', overflow: 'hidden' }}>
                  <div style={{ width: `${hardTotal > 0 ? (hardSolved / hardTotal * 100) : 0}%`, background: 'var(--hard)', height: '100%', borderRadius: '2px' }} />
                </div>
                <span style={{ width: '45px', textAlign: 'right', fontFamily: 'monospace' }}>{hardSolved}/{hardTotal}</span>
              </div>
            </div>
          </div>

          {/* Study Calendar Card */}
          {renderWeeklyCalendar()}

          {/* Learning Streak Card */}
          <div className="card-premium flex items-center gap-5" style={{ minHeight: '160px', padding: 'var(--space-4) var(--space-5)' }}>
            <div style={{ background: 'rgba(99, 102, 241, 0.05)', borderRadius: 'var(--radius-md)', padding: 'var(--space-3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Flame size={32} className="text-accent" style={{ filter: 'drop-shadow(0 0 8px rgba(99, 102, 241, 0.4))' }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <span style={{ fontSize: 'var(--font-small)', fontWeight: 600, color: 'var(--muted)' }}>Learning Streak</span>
              <span style={{ fontSize: 'var(--font-h1)', fontWeight: 800, color: 'var(--foreground)' }}>
                {streakDays} <span style={{ fontSize: 'var(--font-small)', color: 'var(--muted-foreground)', fontWeight: 400 }}>{streakDays === 1 ? 'day' : 'days'}</span>
              </span>
              <span style={{ fontSize: 'var(--font-caption)', color: 'var(--muted)', marginTop: 'var(--space-1)' }}>
                {streakDays > 0 ? 'Keep the fire burning!' : 'Solve a problem to start a streak'}
              </span>
            </div>
          </div>
        </div>

        {/* Curated Sheets Grid */}
        <div style={{ marginBottom: 'var(--space-8)' }}>
          <h3 style={{ fontSize: 'var(--font-h3)', fontWeight: 700, color: 'var(--foreground)', marginBottom: 'var(--space-4)' }}>Roadmap Sheets</h3>
          <div className="sheet-grid">
            {curatedSheets.map((sheet) => {
              const sheetProblemsCount = sheet.problems.length;
              const sheetSolvedCount = sheet.problems.filter((p: any) => solvedIds.has(p.id)).length;
              const sheetPct = sheetProblemsCount > 0 ? Math.round((sheetSolvedCount / sheetProblemsCount) * 100) : 0;

              const sEasy = sheet.problems.filter((p: any) => p.diff === 'Easy').length;
              const sMedium = sheet.problems.filter((p: any) => p.diff === 'Medium').length;
              const sHard = sheet.problems.filter((p: any) => p.diff === 'Hard').length;

              // Sheet remaining time calculation: 25 mins per unsolved sheet problem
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
                    border: '1px solid var(--border-muted)',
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
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-2)' }}>
                      <span style={{ fontSize: '10px', textTransform: 'uppercase', fontFamily: "'JetBrains Mono', monospace", color: accentColor, fontWeight: 700, letterSpacing: '0.08em' }}>Roadmap Sheet</span>
                      {sheetUnsolved > 0 && (
                        <span style={{ fontSize: '10px', display: 'flex', alignItems: 'center', gap: '3px', color: 'var(--muted)' }}>
                          <Clock size={10} /> {sheetRemainingHrs > 0 ? `${sheetRemainingHrs}h remaining` : `${sheetRemainingMins}m remaining`}
                        </span>
                      )}
                    </div>
                    <h3 style={{ fontSize: 'var(--font-small)', fontWeight: 700, color: 'var(--foreground)', marginBottom: 'var(--space-1)' }}>{sheet.name}</h3>
                    <p style={{ fontSize: 'var(--font-caption)', color: 'var(--muted)', lineHeight: '1.5', marginBottom: 'var(--space-4)' }}>{sheet.description}</p>
                  </div>
                  
                  <div>
                    {/* Stats pills */}
                    <div style={{ display: 'flex', gap: 'var(--space-1)', marginBottom: 'var(--space-3)', flexWrap: 'wrap' }}>
                      {sEasy > 0 && <span className="badge-premium" style={{ fontSize: '10px', padding: '1px 4px' }}>{sEasy} Easy</span>}
                      {sMedium > 0 && <span className="badge-premium" style={{ fontSize: '10px', padding: '1px 4px' }}>{sMedium} Med</span>}
                      {sHard > 0 && <span className="badge-premium" style={{ fontSize: '10px', padding: '1px 4px' }}>{sHard} Hard</span>}
                    </div>
                    <div className="pc-progress" style={{ marginBottom: 'var(--space-2)', height: '4px', borderRadius: '2px', background: 'rgba(255,255,255,0.02)' }}>
                      <div className="pc-progress-fill" style={{ width: `${sheetPct}%`, background: accentColor, height: '100%', borderRadius: '2px' }} />
                    </div>
                    <div className="meta" style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--font-caption)', color: 'var(--muted)' }}>
                      <span>
                        Progress: <b style={{ color: 'var(--foreground)' }}>{sheetSolvedCount}/{sheetProblemsCount}</b>
                      </span>
                      <span style={{ fontWeight: 600, color: 'var(--foreground)' }}>{sheetPct}%</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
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
