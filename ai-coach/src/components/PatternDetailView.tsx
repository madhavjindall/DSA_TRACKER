import { useState, useEffect } from 'react';
import type { Problem, Pattern } from '../data/dsaData';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, ChevronRight, Play, BookOpen, AlertTriangle, Code2, 
  Terminal, Sparkles, Trophy, Clock, Target, ArrowRight,
  Check, Lock, Zap
} from 'lucide-react';

interface MasteryInfo {
  name: string;
  id: string;
  solved: number;
  total: number;
  percentage: number;
  badge: string;
  colorClass: string;
  ringColor: string;
  glowClass: string;
  xp: number;
  level: number;
}

interface PatternDetailViewProps {
  pattern: Pattern;
  mastery: MasteryInfo;
  problems: Problem[];
  solvedIds: Set<string>;
  onClose: () => void;
  onOpenCoach: (problemId: string) => void;
}

// Roadmap node data for the interactive NeetCode-style flow
const PATTERN_ROADMAP_FLOW: Record<string, { label: string; description: string }[]> = {
  'backtracking': [
    { label: 'Subsets', description: 'Generate all possible subsets using include/exclude branching' },
    { label: 'Combinations', description: 'Choose k elements from n with constraint-based pruning' },
    { label: 'Permutations', description: 'Arrange elements in all possible orderings with swap technique' },
    { label: 'Word Search', description: 'Grid-based DFS backtracking with visited state tracking' },
    { label: 'N-Queens', description: 'Place queens on board with column/diagonal conflict resolution' },
  ],
  'binary-search': [
    { label: 'Standard Binary Search', description: 'Core divide-and-conquer on sorted arrays' },
    { label: 'Search Insert Position', description: 'Find insertion point maintaining sorted order' },
    { label: 'Rotated Sorted Array', description: 'Binary search with pivot detection in rotated arrays' },
    { label: 'Koko Eating Bananas', description: 'Binary search on answer space with feasibility check' },
    { label: 'Median of Sorted Arrays', description: 'Partition-based binary search on two sorted arrays' },
  ],
  'sliding-window': [
    { label: 'Fixed Window Sum', description: 'Maximum sum subarray of fixed size K' },
    { label: 'Longest Substring', description: 'Variable window with character frequency tracking' },
    { label: 'Character Replacement', description: 'Window expansion with replacement budget constraint' },
    { label: 'Minimum Window', description: 'Shrinkable window covering all target characters' },
    { label: 'Window Maximum', description: 'Monotonic deque maintaining window max element' },
  ],
  'dynamic-programming': [
    { label: 'Climbing Stairs', description: 'Fibonacci-style recurrence with memoization' },
    { label: 'House Robber', description: 'Linear DP with adjacent exclusion constraint' },
    { label: 'Coin Change', description: 'Unbounded knapsack with minimization objective' },
    { label: 'LCS', description: 'Two-dimensional DP table for sequence matching' },
    { label: 'Edit Distance', description: 'Classic DP with insert/delete/replace transitions' },
  ],
};

// Staggered section animation
const sectionVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.3 + i * 0.12,
      duration: 0.5,
      ease: 'easeOut' as const,
    },
  }),
};

export const PatternDetailView: React.FC<PatternDetailViewProps> = ({
  pattern,
  mastery,
  problems,
  solvedIds,
  onClose,
  onOpenCoach,
}) => {
  const [animatedPercentage, setAnimatedPercentage] = useState(0);
  const [animatedXp, setAnimatedXp] = useState(0);
  const [activeSection, setActiveSection] = useState<'roadmap' | 'templates' | 'mistakes' | 'problems'>('roadmap');

  // Count-up animation for hero stats
  useEffect(() => {
    const duration = 800;
    const steps = 30;
    const stepTime = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setAnimatedPercentage(Math.round(mastery.percentage * eased));
      setAnimatedXp(Math.round(mastery.xp * eased));
      if (step >= steps) clearInterval(timer);
    }, stepTime);

    return () => clearInterval(timer);
  }, [mastery.percentage, mastery.xp]);

  const patternProblems = problems.filter(p => p.pattern === pattern.name);
  const roadmapFlow = PATTERN_ROADMAP_FLOW[pattern.id] || [];

  // Estimated time based on unsolved problems
  const unsolvedCount = patternProblems.filter(p => !solvedIds.has(p.id)).length;
  const estimatedMinutes = unsolvedCount * 35; // ~35 min per problem

  // Progress ring geometry
  const radius = 44;
  const stroke = 5;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (mastery.percentage / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto"
      onClick={onClose}
    >
      {/* Backdrop blur */}
      <motion.div
        initial={{ backdropFilter: 'blur(0px)' }}
        animate={{ backdropFilter: 'blur(20px)' }}
        exit={{ backdropFilter: 'blur(0px)' }}
        transition={{ duration: 0.4 }}
        className="fixed inset-0 bg-black/70"
      />

      {/* Content */}
      <motion.div
        layoutId={`pattern-card-${mastery.id}`}
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 w-full max-w-4xl mx-4 my-8"
        transition={{ type: 'spring', stiffness: 200, damping: 28, mass: 0.8 }}
      >
        {/* Close button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          onClick={onClose}
          className="absolute -top-2 -right-2 z-20 w-10 h-10 bg-zinc-900 border border-zinc-700 rounded-full flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 hover:border-zinc-600 transition-all shadow-xl cursor-pointer"
        >
          <X className="w-4 h-4" />
        </motion.button>

        {/* ═══════════════ HERO SECTION ═══════════════ */}
        <motion.div
          className="bg-[#0c0c10] border border-zinc-800/80 rounded-3xl overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.5)]"
        >
          {/* Hero gradient bar */}
          <div className="h-1.5 w-full bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600" />

          <div className="p-8 pb-6 relative overflow-hidden">
            {/* Ambient background glow */}
            <div className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-20 blur-3xl pointer-events-none"
              style={{ background: `radial-gradient(circle, ${mastery.ringColor}40, transparent 70%)` }}
            />
            <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full opacity-10 blur-3xl pointer-events-none bg-gradient-to-tr from-blue-500 to-indigo-500" />

            <div className="flex items-start justify-between gap-6 relative z-10">
              {/* Left: Pattern info */}
              <div className="flex-1 space-y-4">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                >
                  <span className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-full border ${mastery.colorClass}`}>
                    {mastery.badge}
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-3xl font-black tracking-tight text-white"
                >
                  {pattern.name}
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                  className="text-sm text-zinc-400 leading-relaxed max-w-lg"
                >
                  {pattern.description}
                </motion.p>

                {/* Stats row */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 }}
                  className="flex items-center gap-5 pt-2"
                >
                  <div className="flex items-center gap-1.5 text-xs font-mono">
                    <Trophy className="w-3.5 h-3.5 text-amber-400" />
                    <span className="text-zinc-300 font-bold">{animatedXp}</span>
                    <span className="text-zinc-500">XP</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-mono">
                    <Target className="w-3.5 h-3.5 text-blue-400" />
                    <span className="text-zinc-300 font-bold">{mastery.solved}/{mastery.total}</span>
                    <span className="text-zinc-500">Solved</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-mono">
                    <Clock className="w-3.5 h-3.5 text-indigo-400" />
                    <span className="text-zinc-300 font-bold">~{Math.ceil(estimatedMinutes / 60)}h</span>
                    <span className="text-zinc-500">Remaining</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-mono">
                    <Zap className="w-3.5 h-3.5 text-purple-400" />
                    <span className="text-zinc-300 font-bold">Level {mastery.level}</span>
                  </div>
                </motion.div>

                {/* CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45 }}
                  className="pt-2"
                >
                  <button
                    onClick={() => {
                      const nextUnsolved = patternProblems.find(p => !solvedIds.has(p.id));
                      if (nextUnsolved) onOpenCoach(nextUnsolved.id);
                    }}
                    className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl text-sm hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-current" /> Continue Learning
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              </div>

              {/* Right: Progress ring */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
                className="relative flex items-center justify-center shrink-0"
              >
                <div className="relative w-28 h-28 flex items-center justify-center">
                  <svg className="w-28 h-28 transform -rotate-90">
                    <circle
                      stroke="#1f1f23"
                      fill="transparent"
                      strokeWidth={stroke}
                      r={normalizedRadius}
                      cx={56}
                      cy={56}
                    />
                    <motion.circle
                      stroke={mastery.ringColor}
                      fill="transparent"
                      strokeWidth={stroke}
                      strokeDasharray={circumference + ' ' + circumference}
                      initial={{ strokeDashoffset: circumference }}
                      animate={{ strokeDashoffset }}
                      transition={{ duration: 1.2, delay: 0.4, ease: 'easeOut' }}
                      r={normalizedRadius}
                      cx={56}
                      cy={56}
                      strokeLinecap="round"
                      style={{ filter: `drop-shadow(0 0 8px ${mastery.ringColor}60)` }}
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="text-2xl font-black font-mono text-white">{animatedPercentage}%</span>
                    <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider">Mastered</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* ═══════════════ SECTION TABS ═══════════════ */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="border-t border-zinc-800/60 bg-zinc-950/50 px-8"
          >
            <div className="flex gap-1">
              {[
                { key: 'roadmap' as const, label: 'Roadmap', icon: <Sparkles className="w-3.5 h-3.5" /> },
                { key: 'templates' as const, label: 'Templates', icon: <Code2 className="w-3.5 h-3.5" /> },
                { key: 'mistakes' as const, label: 'Pitfalls', icon: <AlertTriangle className="w-3.5 h-3.5" /> },
                { key: 'problems' as const, label: 'Problems', icon: <BookOpen className="w-3.5 h-3.5" /> },
              ].map(tab => (
                <button
                  key={tab.key}
                  onClick={() => setActiveSection(tab.key)}
                  className={`relative px-4 py-3 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                    activeSection === tab.key
                      ? 'text-white'
                      : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  {tab.icon} {tab.label}
                  {activeSection === tab.key && (
                    <motion.div
                      layoutId="detailTabIndicator"
                      className="absolute bottom-0 left-2 right-2 h-[2px] bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>
          </motion.div>

          {/* ═══════════════ SECTION CONTENT ═══════════════ */}
          <div className="p-8 pt-6 space-y-6 bg-[#0a0a0e]">
            <AnimatePresence mode="wait">
              {/* ── ROADMAP SECTION ── */}
              {activeSection === 'roadmap' && (
                <motion.div
                  key="roadmap"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-0"
                >
                  <div className="flex items-center gap-2 mb-6">
                    <Sparkles className="w-4 h-4 text-blue-400" />
                    <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">Learning Roadmap</span>
                  </div>

                  {/* Interactive vertical roadmap */}
                  <div className="relative pl-8">
                    {/* Vertical line */}
                    <div className="absolute left-[15px] top-4 bottom-4 w-[2px] bg-zinc-800/60" />
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${Math.min(100, mastery.percentage)}%` }}
                      transition={{ duration: 1.2, delay: 0.5, ease: 'easeOut' }}
                      className="absolute left-[15px] top-4 w-[2px] bg-gradient-to-b from-blue-500 to-indigo-500"
                      style={{ maxHeight: 'calc(100% - 32px)' }}
                    />

                    <div className="space-y-1">
                      {roadmapFlow.map((node, idx) => {
                        const isCompleted = idx < mastery.solved;
                        const isCurrent = idx === mastery.solved;
                        const isLocked = idx > mastery.solved;

                        return (
                          <motion.div
                            key={idx}
                            custom={idx}
                            variants={sectionVariants}
                            initial="hidden"
                            animate="visible"
                            className={`relative flex items-start gap-4 p-4 rounded-xl transition-all group ${
                              isCurrent 
                                ? 'bg-blue-500/5 border border-blue-500/20' 
                                : isCompleted
                                ? 'hover:bg-zinc-900/40'
                                : 'opacity-50'
                            }`}
                          >
                            {/* Node dot */}
                            <div className={`absolute -left-[18px] top-5 w-5 h-5 rounded-full border-2 flex items-center justify-center z-10 ${
                              isCompleted
                                ? 'bg-emerald-500 border-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.4)]'
                                : isCurrent
                                ? 'bg-blue-600 border-blue-400 shadow-[0_0_12px_rgba(59,130,246,0.5)] animate-pulse'
                                : 'bg-zinc-900 border-zinc-700'
                            }`}>
                              {isCompleted ? (
                                <Check className="w-2.5 h-2.5 text-white" />
                              ) : isCurrent ? (
                                <Play className="w-2 h-2 text-white fill-current" />
                              ) : (
                                <Lock className="w-2 h-2 text-zinc-500" />
                              )}
                            </div>

                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <h4 className={`text-sm font-bold ${
                                  isCompleted ? 'text-emerald-300' : isCurrent ? 'text-white' : 'text-zinc-500'
                                }`}>
                                  {node.label}
                                </h4>
                                {isCurrent && (
                                  <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-400 border border-blue-500/25">
                                    CURRENT
                                  </span>
                                )}
                                {isCompleted && (
                                  <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">
                                    COMPLETE
                                  </span>
                                )}
                              </div>
                              <p className={`text-xs mt-1 leading-relaxed ${
                                isLocked ? 'text-zinc-600' : 'text-zinc-400'
                              }`}>
                                {node.description}
                              </p>
                            </div>

                            {isCurrent && (
                              <button
                                onClick={() => {
                                  const prob = patternProblems.find(p => !solvedIds.has(p.id));
                                  if (prob) onOpenCoach(prob.id);
                                }}
                                className="shrink-0 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-[10px] font-bold rounded-lg flex items-center gap-1 transition-colors cursor-pointer shadow-[0_0_15px_rgba(59,130,246,0.25)]"
                              >
                                Start <ChevronRight className="w-3 h-3" />
                              </button>
                            )}
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* ── TEMPLATES SECTION ── */}
              {activeSection === 'templates' && (
                <motion.div
                  key="templates"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-5"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Terminal className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">Implementation Template</span>
                  </div>

                  {/* IDE-style code block */}
                  <div className="bg-zinc-950 border border-zinc-800/60 rounded-2xl overflow-hidden shadow-xl">
                    <div className="flex items-center gap-2 bg-zinc-900/80 px-4 py-2.5 border-b border-zinc-800/50">
                      <div className="flex gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                      </div>
                      <span className="text-[10px] font-mono text-zinc-500 ml-2">{pattern.name.toLowerCase().replace(/\s/g, '_')}_template.js</span>
                    </div>
                    <pre className="p-5 text-xs font-mono text-zinc-300 overflow-x-auto leading-relaxed">
                      <code>{pattern.template}</code>
                    </pre>
                  </div>

                  {/* Recognition keywords */}
                  <div className="space-y-3">
                    <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">Pattern Recognition Keywords</span>
                    <div className="flex flex-wrap gap-2">
                      {pattern.keywords.map((kw, idx) => (
                        <motion.span
                          key={idx}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.1 + idx * 0.05 }}
                          className="text-xs font-mono bg-amber-500/10 text-amber-400 border border-amber-500/20 px-3 py-1.5 rounded-full hover:bg-amber-500/15 transition-colors cursor-default"
                        >
                          {kw}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* ── PITFALLS SECTION ── */}
              {activeSection === 'mistakes' && (
                <motion.div
                  key="mistakes"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-5"
                >
                  <div className="flex items-center gap-2 text-red-400 mb-2">
                    <AlertTriangle className="w-4 h-4 animate-pulse" />
                    <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">Common Antipatterns & Pitfalls</span>
                  </div>

                  <div className="space-y-3">
                    {pattern.mistakes.map((mistake, idx) => (
                      <motion.div
                        key={idx}
                        custom={idx}
                        variants={sectionVariants}
                        initial="hidden"
                        animate="visible"
                        className="p-4 bg-red-500/5 border border-red-500/15 rounded-xl flex gap-3 group hover:bg-red-500/8 transition-colors"
                      >
                        <div className="w-7 h-7 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0 mt-0.5">
                          <span className="text-red-400 font-mono font-bold text-[10px]">{idx + 1}</span>
                        </div>
                        <p className="text-xs text-zinc-300 leading-relaxed">{mistake}</p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* ── PROBLEMS SECTION ── */}
              {activeSection === 'problems' && (
                <motion.div
                  key="problems"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-blue-400" />
                      <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">Practice Problems</span>
                    </div>
                    <span className="text-[10px] font-mono text-zinc-500">
                      {mastery.solved}/{mastery.total} completed
                    </span>
                  </div>

                  <div className="space-y-2">
                    {patternProblems.map((prob, idx) => {
                      const isSolved = solvedIds.has(prob.id);
                      return (
                        <motion.div
                          key={prob.id}
                          custom={idx}
                          variants={sectionVariants}
                          initial="hidden"
                          animate="visible"
                          onClick={() => onOpenCoach(prob.id)}
                          className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all group hover:translate-x-1 ${
                            isSolved
                              ? 'bg-emerald-500/5 border-emerald-500/20 hover:border-emerald-500/40'
                              : 'bg-zinc-950 border-zinc-800/60 hover:border-blue-500/40 hover:bg-zinc-900/60'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                              isSolved
                                ? 'bg-emerald-500/15 text-emerald-400'
                                : 'bg-zinc-900 text-zinc-500 group-hover:text-blue-400'
                            }`}>
                              {isSolved ? <Check className="w-4 h-4" /> : <Play className="w-3.5 h-3.5" />}
                            </div>
                            <div>
                              <h4 className={`text-sm font-bold ${isSolved ? 'text-emerald-300' : 'text-zinc-200'}`}>
                                {prob.name}
                              </h4>
                              <p className="text-[10px] text-zinc-500 font-mono mt-0.5">{prob.description.slice(0, 60)}...</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                              prob.diff === 'Easy' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                              prob.diff === 'Medium' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                              'bg-red-500/10 text-red-400 border-red-500/20'
                            }`}>
                              {prob.diff}
                            </span>
                            <ChevronRight className="w-4 h-4 text-zinc-600 group-hover:text-blue-400 transition-colors" />
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};
