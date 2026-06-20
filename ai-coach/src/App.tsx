import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { INITIAL_PROBLEMS, INITIAL_PATTERNS } from './data/dsaData';
import type { Problem, Pattern, CustomSheet } from './data/dsaData';
import { Dashboard } from './components/Dashboard';
import { Coach } from './components/Coach';
import { SheetBuilder } from './components/SheetBuilder';
import { PatternHub } from './components/PatternHub';
import { LayoutDashboard, BrainCircuit, Columns, Layers, Info, RefreshCw, Flame, CheckCircle2, Zap } from 'lucide-react';

// ─── Animation Variants ─────────────────────────────────────────────
const pageVariants: Variants = {
  initial: { opacity: 0, y: 12, filter: 'blur(4px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit: { opacity: 0, y: -8, filter: 'blur(4px)', transition: { duration: 0.2, ease: 'easeIn' } },
};

const sidebarItemVariants: Variants = {
  rest: { scale: 1, x: 0 },
  hover: { scale: 1.02, x: 2, transition: { type: 'spring', stiffness: 400, damping: 25 } },
  tap: { scale: 0.98 },
};

// ─── Nav Tabs Config ─────────────────────────────────────────────────
const NAV_ITEMS = [
  { id: 'dashboard', label: 'Overview Matrix', icon: LayoutDashboard },
  { id: 'coach', label: 'AI DSA Coach', icon: BrainCircuit },
  { id: 'sheets', label: 'Custom Sheets', icon: Columns },
  { id: 'patterns', label: 'Pattern Hub', icon: Layers },
] as const;

const TAB_TITLES: Record<string, string> = {
  dashboard: 'Overview Matrix',
  coach: 'AI DSA Coach',
  sheets: 'Custom Sheets',
  patterns: 'Pattern Hub',
};

const TAB_SUBTITLES: Record<string, string> = {
  dashboard: 'Track your progress across all patterns',
  coach: 'Personalized problem recommendations',
  sheets: 'Build & manage custom problem sets',
  patterns: 'Deep dive into algorithmic patterns',
};

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  
  // Seeding states
  const [problems] = useState<Problem[]>(INITIAL_PROBLEMS);
  const [patterns] = useState<Pattern[]>(INITIAL_PATTERNS);
  
  // Selected detail IDs
  const [selectedProblemId, setSelectedProblemId] = useState<string | null>(null);
  const [selectedPatternId, setSelectedPatternId] = useState<string | null>(null);

  // Solved state managers
  const [solvedIds, setSolvedIds] = useState<Set<string>>(() => {
    const saved = localStorage.getItem('ai_coach_solved');
    return saved ? new Set(JSON.parse(saved)) : new Set<string>();
  });

  const [starredIds, setStarredIds] = useState<Set<string>>(() => {
    const saved = localStorage.getItem('ai_coach_starred');
    return saved ? new Set(JSON.parse(saved)) : new Set<string>();
  });

  const [needRevisionIds, setNeedRevisionIds] = useState<Set<string>>(() => {
    const saved = localStorage.getItem('ai_coach_need_revision');
    return saved ? new Set(JSON.parse(saved)) : new Set<string>();
  });

  const [hardProblems, setHardProblems] = useState<Set<string>>(() => {
    const saved = localStorage.getItem('ai_coach_hard');
    return saved ? new Set(JSON.parse(saved)) : new Set<string>();
  });

  const [favorites, setFavorites] = useState<Set<string>>(() => {
    const saved = localStorage.getItem('ai_coach_favorites');
    return saved ? new Set(JSON.parse(saved)) : new Set<string>();
  });

  // Custom sheets state
  const [customSheets, setCustomSheets] = useState<CustomSheet[]>(() => {
    const saved = localStorage.getItem('ai_coach_custom_sheets');
    return saved ? JSON.parse(saved) : [
      {
        id: "neetcode150",
        name: "NeetCode 150 Core Selection",
        description: "Classic curated problem checklist to establish coding foundations.",
        goal: "placement-ready",
        targetCompany: "Big Tech",
        difficulty: "Mixed",
        timeframe: "45 Days",
        problems: ["two-sum", "longest-substring", "search-rotated", "climbing-stairs", "number-of-islands", "subsets"],
        isAiGenerated: false
      }
    ];
  });
  
  const [activeSheetId, setActiveSheetId] = useState<string | null>(() => {
    const saved = localStorage.getItem('ai_coach_active_sheet_id');
    return saved || "neetcode150";
  });

  const [streaks, setStreaks] = useState<number>(() => {
    const saved = localStorage.getItem('ai_coach_streak');
    return saved ? parseInt(saved, 10) : 5; // Default mock seed streak
  });

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('ai_coach_solved', JSON.stringify(Array.from(solvedIds)));
  }, [solvedIds]);

  useEffect(() => {
    localStorage.setItem('ai_coach_starred', JSON.stringify(Array.from(starredIds)));
  }, [starredIds]);

  useEffect(() => {
    localStorage.setItem('ai_coach_need_revision', JSON.stringify(Array.from(needRevisionIds)));
  }, [needRevisionIds]);

  useEffect(() => {
    localStorage.setItem('ai_coach_hard', JSON.stringify(Array.from(hardProblems)));
  }, [hardProblems]);

  useEffect(() => {
    localStorage.setItem('ai_coach_favorites', JSON.stringify(Array.from(favorites)));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('ai_coach_custom_sheets', JSON.stringify(customSheets));
  }, [customSheets]);

  useEffect(() => {
    if (activeSheetId) localStorage.setItem('ai_coach_active_sheet_id', activeSheetId);
  }, [activeSheetId]);

  // Toggle helpers
  const toggleSolved = (id: string) => {
    setSolvedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
        // Increment streak as a reward
        setStreaks(curr => {
          const nextStreak = curr + 1;
          localStorage.setItem('ai_coach_streak', nextStreak.toString());
          return nextStreak;
        });
      }
      return next;
    });
  };

  const toggleStarred = (id: string) => {
    setStarredIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleNeedRevision = (id: string) => {
    setNeedRevisionIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleHard = (id: string) => {
    setHardProblems(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };



  // Dynamic Weakness calculations: If less than 40% of standard problems are solved in a pattern, or if it has revision items
  const getWeakTopics = () => {
    const weakList: string[] = [];
    
    // Check revision tags first
    const revisionPatterns = new Set(
      problems.filter(p => needRevisionIds.has(p.id)).map(p => p.pattern)
    );
    revisionPatterns.forEach(pat => weakList.push(pat));

    // Check completion ratios
    patterns.forEach(pat => {
      if (weakList.includes(pat.name)) return;
      const patProbs = problems.filter(p => p.pattern === pat.name);
      const solved = patProbs.filter(p => solvedIds.has(p.id)).length;
      if (patProbs.length > 0 && (solved / patProbs.length) < 0.4) {
        weakList.push(pat.name);
      }
    });

    return weakList;
  };

  const weakTopics = getWeakTopics();

  // Reset progress helper
  const handleResetProgress = () => {
    if (window.confirm("Are you sure you want to reset all solved logs, starred tags, and custom AI sheets?")) {
      setSolvedIds(new Set());
      setStarredIds(new Set());
      setNeedRevisionIds(new Set());
      setHardProblems(new Set());
      setFavorites(new Set());
      setStreaks(0);
      localStorage.setItem('ai_coach_streak', '0');
      setCustomSheets([
        {
          id: "neetcode150",
          name: "NeetCode 150 Core Selection",
          description: "Classic curated problem checklist to establish coding foundations.",
          goal: "placement-ready",
          targetCompany: "Big Tech",
          difficulty: "Mixed",
          timeframe: "45 Days",
          problems: ["two-sum", "longest-substring", "search-rotated", "climbing-stairs", "number-of-islands", "subsets"],
          isAiGenerated: false
        }
      ]);
      setActiveSheetId("neetcode150");
      showToast("Progress database reset successfully.");
    }
  };

  const showToast = (msg: string) => {
    const t = document.createElement('div');
    t.className = 'fixed bottom-4 right-4 bg-zinc-900 border border-border px-4 py-2 rounded-lg text-xs font-mono z-50 text-foreground animate-fade-in shadow-lg';
    t.innerText = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2500);
  };

  // Derived stats for command bar
  const solvedCount = solvedIds.size;
  const totalCount = problems.length;
  const completionPct = useMemo(() => totalCount > 0 ? Math.round((solvedCount / totalCount) * 100) : 0, [solvedCount, totalCount]);

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">

      {/* ─── Premium Sidebar ──────────────────────────────────────── */}
      <aside className="w-[272px] shrink-0 flex flex-col justify-between relative overflow-hidden border-r border-white/[0.06]">
        {/* Glassmorphism background layers */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0c0c10] via-[#0a0a0f] to-[#08080c]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.04),transparent_60%)]" />
        <div className="absolute inset-0 backdrop-blur-xl" />

        {/* Content - relative so it's above the background layers */}
        <div className="relative z-10 flex flex-col gap-8 p-6">
          {/* ─── Logo / Title with glow ─── */}
          <motion.div
            className="flex items-center gap-3 group"
            whileHover={{ scale: 1.01 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          >
            <div className="relative">
              {/* Glow ring */}
              <div className="absolute -inset-1.5 bg-blue-500/20 rounded-xl blur-md group-hover:bg-blue-500/30 transition-all duration-500" />
              <div className="relative w-9 h-9 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.35)] group-hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] transition-shadow duration-500">
                <BrainCircuit className="w-5 h-5 text-white" />
              </div>
            </div>
            <div>
              <h2 className="font-extrabold tracking-tight text-[13px] text-white/95">DSA BOSS AI</h2>
              <span className="text-[10px] font-mono text-white/30 uppercase tracking-[0.15em]">Flagship Studio</span>
            </div>
          </motion.div>

          {/* ─── Navigation ─── */}
          <nav className="flex flex-col gap-0.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              const Icon = item.icon;
              return (
                <motion.button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  variants={sidebarItemVariants}
                  initial="rest"
                  whileHover="hover"
                  whileTap="tap"
                  className={`relative flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[12.5px] font-semibold transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? 'text-white'
                      : 'text-white/40 hover:text-white/70'
                  }`}
                >
                  {/* Active pill indicator - animated */}
                  {isActive && (
                    <motion.div
                      layoutId="sidebar-active-pill"
                      className="absolute inset-0 rounded-xl bg-white/[0.07] border border-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
                      transition={{ type: 'spring', stiffness: 350, damping: 30, mass: 0.8 }}
                    />
                  )}
                  {/* Active left accent bar */}
                  {isActive && (
                    <motion.div
                      layoutId="sidebar-active-bar"
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-4 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]"
                      transition={{ type: 'spring', stiffness: 350, damping: 30, mass: 0.8 }}
                    />
                  )}
                  <Icon className="w-4 h-4 relative z-10 shrink-0" />
                  <span className="relative z-10">{item.label}</span>
                </motion.button>
              );
            })}
          </nav>
        </div>

        {/* ─── Sidebar Footer ─── */}
        <div className="relative z-10 p-6 border-t border-white/[0.06] space-y-4">
          {/* Streak mini-card */}
          <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-white/[0.03] border border-white/[0.05]">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-orange-500/20 to-amber-500/10 flex items-center justify-center">
              <Flame className="w-3.5 h-3.5 text-orange-400" />
            </div>
            <div>
              <p className="text-[10px] text-white/30 font-medium uppercase tracking-wider">Streak</p>
              <p className="text-sm font-bold text-white/80">{streaks} days</p>
            </div>
          </div>

          {/* Status & Actions */}
          <div className="flex items-center justify-between text-[10.5px] text-white/25 font-mono">
            <span className="flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-white/35">Connected</span>
            </span>
            <span>v5.2</span>
          </div>

          <div className="flex gap-2">
            <motion.button
              onClick={handleResetProgress}
              title="Reset All Progress"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="flex-1 py-2 bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] hover:border-red-500/20 text-white/30 hover:text-red-400 rounded-lg text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Reset
            </motion.button>
            
            <motion.a
              href="file:///home/madhavjindal/Desktop/DSA_TRACKER/dsa-boss-tracker-fixed.html"
              title="Return to Classic Tracker"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-3 py-2 bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] text-white/30 hover:text-white/60 rounded-lg flex items-center justify-center transition-all duration-200"
            >
              <Info className="w-3.5 h-3.5" />
            </motion.a>
          </div>
        </div>
      </aside>

      {/* ─── Main Content Area ────────────────────────────────────── */}
      <main className="flex-1 flex flex-col overflow-hidden relative bg-background">
        {/* Subtle noise/grain overlay */}
        <div
          className="pointer-events-none absolute inset-0 z-0 opacity-[0.015]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
            backgroundSize: '128px 128px',
          }}
        />
        {/* Top-right radial accent */}
        <div className="pointer-events-none absolute top-0 right-0 w-[600px] h-[400px] bg-[radial-gradient(ellipse_at_top_right,rgba(59,130,246,0.03),transparent_70%)] z-0" />

        {/* ─── Command Bar / Header ─── */}
        <div className="relative z-10 shrink-0 px-8 py-5 border-b border-white/[0.04]">
          <div className="flex items-center justify-between">
            {/* Left: Tab title + subtitle */}
            <div className="flex flex-col gap-0.5">
              <AnimatePresence mode="wait">
                <motion.h1
                  key={activeTab + '-title'}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.2 }}
                  className="text-lg font-bold text-white/90 tracking-tight"
                >
                  {TAB_TITLES[activeTab] ?? activeTab}
                </motion.h1>
              </AnimatePresence>
              <AnimatePresence mode="wait">
                <motion.p
                  key={activeTab + '-subtitle'}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15, delay: 0.05 }}
                  className="text-[11.5px] text-white/25 font-medium"
                >
                  {TAB_SUBTITLES[activeTab] ?? ''}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Right: Quick stats */}
            <div className="flex items-center gap-3">
              {/* Solved pill */}
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400/70" />
                <span className="text-[12px] font-semibold text-white/50">
                  <span className="text-emerald-400/90 font-bold">{solvedCount}</span>
                  <span className="text-white/20 mx-1">/</span>
                  <span>{totalCount}</span>
                </span>
                <span className="text-[10px] text-white/20 font-mono">{completionPct}%</span>
              </div>

              {/* Streak pill */}
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <Flame className="w-3.5 h-3.5 text-orange-400/70" />
                <span className="text-[12px] font-bold text-orange-400/80">{streaks}</span>
                <span className="text-[10px] text-white/20 font-medium">day streak</span>
              </div>

              {/* Weak topics indicator */}
              {weakTopics.length > 0 && (
                <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-500/[0.05] border border-amber-500/[0.1]">
                  <Zap className="w-3.5 h-3.5 text-amber-400/70" />
                  <span className="text-[12px] font-semibold text-amber-400/70">{weakTopics.length}</span>
                  <span className="text-[10px] text-white/20 font-medium">weak</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ─── Page Content with Transitions ─── */}
        <div className="relative z-10 flex-1 overflow-hidden">
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' && (
              <motion.div
                key="dashboard"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="h-full overflow-y-auto p-6 px-8"
              >
                <Dashboard
                  problems={problems}
                  patterns={patterns}
                  solvedIds={solvedIds}
                  needRevisionIds={needRevisionIds}
                  weakTopics={weakTopics}
                  streaks={streaks}
                  setActiveTab={setActiveTab}
                  setSelectedProblemId={setSelectedProblemId}
                  setSelectedPatternId={setSelectedPatternId}
                />
              </motion.div>
            )}

            {activeTab === 'coach' && (
              <motion.div
                key="coach"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="h-full overflow-y-auto p-6 px-8"
              >
                <Coach
                  problems={problems}
                  selectedProblemId={selectedProblemId}
                  setSelectedProblemId={setSelectedProblemId}
                  solvedIds={solvedIds}
                  toggleSolved={toggleSolved}
                  starredIds={starredIds}
                  toggleStarred={toggleStarred}
                  needRevisionIds={needRevisionIds}
                  toggleNeedRevision={toggleNeedRevision}
                  hardProblems={hardProblems}
                  toggleHard={toggleHard}
                />
              </motion.div>
            )}

            {activeTab === 'sheets' && (
              <motion.div
                key="sheets"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="h-full overflow-y-auto p-6 px-8"
              >
                <SheetBuilder
                  problems={problems}
                  solvedIds={solvedIds}
                  toggleSolved={toggleSolved}
                  needRevisionIds={needRevisionIds}
                  toggleNeedRevision={toggleNeedRevision}
                  weakTopics={weakTopics}
                  customSheets={customSheets}
                  setCustomSheets={setCustomSheets}
                  activeSheetId={activeSheetId}
                  setActiveSheetId={setActiveSheetId}
                  setActiveTab={setActiveTab}
                  setSelectedProblemId={setSelectedProblemId}
                />
              </motion.div>
            )}

            {activeTab === 'patterns' && (
              <motion.div
                key="patterns"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="h-full overflow-y-auto p-6 px-8"
              >
                <PatternHub
                  patterns={patterns}
                  problems={problems}
                  solvedIds={solvedIds}
                  selectedPatternId={selectedPatternId}
                  setSelectedPatternId={setSelectedPatternId}
                  setActiveTab={setActiveTab}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
