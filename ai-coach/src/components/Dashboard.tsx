import React, { useState } from 'react';
import type { Problem, Pattern } from '../data/dsaData';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { BookOpen, AlertTriangle, Clock, ChevronRight, Award, Calendar, Layers, Sparkles, Flame, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { PatternDetailView } from './PatternDetailView';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring' as const, stiffness: 260, damping: 20 },
  },
};

interface DashboardProps {
  problems: Problem[];
  patterns: Pattern[];
  solvedIds: Set<string>;
  needRevisionIds: Set<string>;
  weakTopics: string[];
  streaks: number;
  setActiveTab: (tab: string) => void;
  setSelectedProblemId: (id: string) => void;
  setSelectedPatternId: (id: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  problems,
  patterns,
  solvedIds,
  needRevisionIds,
  weakTopics,
  streaks,
  setActiveTab,
  setSelectedProblemId,
  setSelectedPatternId,
}) => {
  // Pattern detail overlay state
  const [selectedDetailPattern, setSelectedDetailPattern] = useState<string | null>(null);

  // Solved Stats & XP System
  const solvedCount = solvedIds.size;
  
  // Calculate XP: Easy = 100XP, Medium = 200XP, Hard = 300XP
  const xp = problems.reduce((total, p) => {
    if (!solvedIds.has(p.id)) return total;
    if (p.diff === 'Easy') return total + 100;
    if (p.diff === 'Medium') return total + 200;
    return total + 300;
  }, 0);

  // Level computation: Level = floor(sqrt(XP / 100)) + 1
  const level = Math.floor(Math.sqrt(xp / 100)) + 1;
  const nextLevelXp = Math.pow(level, 2) * 100;
  const prevLevelXp = Math.pow(level - 1, 2) * 100;
  const levelProgress = Math.round(((xp - prevLevelXp) / (nextLevelXp - prevLevelXp)) * 100) || 0;

  const easySolved = problems.filter(p => p.diff === 'Easy' && solvedIds.has(p.id)).length;
  const easyTotal = problems.filter(p => p.diff === 'Easy').length;
  const mediumSolved = problems.filter(p => p.diff === 'Medium' && solvedIds.has(p.id)).length;
  const mediumTotal = problems.filter(p => p.diff === 'Medium').length;
  const hardSolved = problems.filter(p => p.diff === 'Hard' && solvedIds.has(p.id)).length;
  const hardTotal = problems.filter(p => p.diff === 'Hard').length;

  // Pattern Mastery levels with gaming badges and progress rings
  const masteryData = patterns.map(pat => {
    const patProblems = problems.filter(p => p.pattern === pat.name);
    const patSolved = patProblems.filter(p => solvedIds.has(p.id)).length;
    const ratio = patProblems.length > 0 ? (patSolved / patProblems.length) * 100 : 0;
    
    // XP specific to this pattern
    const patXp = patProblems.reduce((acc, p) => {
      if (!solvedIds.has(p.id)) return acc;
      return acc + (p.diff === 'Easy' ? 100 : p.diff === 'Medium' ? 200 : 300);
    }, 0);

    // Pattern Level
    const patLevel = Math.max(1, Math.floor(patXp / 100) * 2 + (patSolved > 0 ? 1 : 0));

    let badge = "Novice";
    let colorClass = "text-zinc-400 bg-zinc-400/10 border-zinc-500/20";
    let ringColor = "#52525b"; // zinc
    let glowClass = "shadow-zinc-500/10";
    
    if (ratio >= 80) {
      badge = "Grandmaster";
      colorClass = "text-indigo-400 bg-indigo-500/10 border-indigo-500/30";
      ringColor = "#6366f1"; // indigo
      glowClass = "shadow-indigo-500/20 border-indigo-500/40";
    } else if (ratio >= 60) {
      badge = "Master";
      colorClass = "text-purple-400 bg-purple-500/10 border-purple-500/30";
      ringColor = "#a855f7"; // purple
      glowClass = "shadow-purple-500/20 border-purple-500/40";
    } else if (ratio >= 40) {
      badge = "Elite";
      colorClass = "text-blue-400 bg-blue-500/10 border-blue-500/30";
      ringColor = "#3b82f6"; // blue
      glowClass = "shadow-blue-500/20 border-blue-500/30";
    } else if (ratio >= 20) {
      badge = "Apprentice";
      colorClass = "text-amber-400 bg-amber-500/10 border-amber-500/30";
      ringColor = "#f59e0b"; // amber
      glowClass = "shadow-amber-500/20 border-amber-500/30";
    }

    return {
      name: pat.name,
      id: pat.id,
      solved: patSolved,
      total: patProblems.length,
      percentage: Math.round(ratio),
      badge,
      colorClass,
      ringColor,
      glowClass,
      xp: patXp,
      level: patLevel
    };
  });

  // Recharts Weekly activity
  const weeklyData = [
    { name: 'Mon', solved: 2 },
    { name: 'Tue', solved: 5 },
    { name: 'Wed', solved: 3 },
    { name: 'Thu', solved: 6 },
    { name: 'Fri', solved: 4 },
    { name: 'Sat', solved: 8 },
    { name: 'Sun', solved: solvedCount % 3 === 0 ? 3 : 1 },
  ];

  // GitHub contribution mock grid data (26 weeks * 7 days = 182 cells)
  const heatmapData = Array.from({ length: 182 }, (_, i) => {
    const factor = i / 182;
    const rand = Math.random();
    let level = 0;
    if (rand < 0.15 * factor) level = 3;
    else if (rand < 0.35 * factor) level = 2;
    else if (rand < 0.65 * factor) level = 1;
    return level;
  });

  const handleProblemClick = (id: string) => {
    setSelectedProblemId(id);
    setActiveTab('coach');
  };



  return (
    <>
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6 max-w-7xl mx-auto pb-10"
    >
      {/* 🌟 Header Section */}
      <motion.div 
        variants={itemVariants}
        className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800/80 pb-6"
      >
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent flex items-center gap-2">
            Overview Matrix <Sparkles className="w-6 h-6 text-indigo-400 animate-pulse" />
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            Analyze learning velocity, pattern mastery trees, and direct your AI DSA Mentor.
          </p>
        </div>
        <div className="flex items-center gap-4">
          {/* Streak pill with animations */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 px-4 py-2 bg-[#0e0e11] border border-orange-500/30 rounded-full text-orange-400 shadow-[0_0_20px_rgba(249,115,22,0.15)] relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-orange-600/10 to-amber-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <Flame className="w-5 h-5 fill-orange-500/80 text-orange-500 animate-bounce" />
            <span className="font-extrabold text-xs tracking-wider uppercase font-mono">{streaks} DAY STREAK</span>
          </motion.div>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveTab('coach')}
            className="px-5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-lg text-sm transition-all shadow-[0_0_25px_rgba(59,130,246,0.3)] hover:shadow-[0_0_35px_rgba(59,130,246,0.4)]"
          >
            Ask AI Coach
          </motion.button>
        </div>
      </motion.div>

      {/* 🚀 Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        {/* XP Level progression */}
        <motion.div 
          variants={itemVariants}
          className="md:col-span-2 p-6 bg-[#0e0e11]/80 backdrop-blur-md border border-zinc-800/80 rounded-2xl flex flex-col justify-between relative overflow-hidden group hover:border-blue-500/40 transition-all shadow-xl"
        >
          <div className="absolute top-0 right-0 w-36 h-36 bg-gradient-to-br from-blue-500/10 to-indigo-500/5 blur-2xl rounded-full" />
          <div className="flex justify-between items-start z-10">
            <div>
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Level Progression</span>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-4xl font-black bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent tracking-tight">Lvl {level}</span>
                <span className="text-xs text-zinc-400 font-mono">({xp} XP total)</span>
              </div>
            </div>
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
              <Award className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-6 z-10">
            <div className="flex justify-between text-xs font-mono text-zinc-400 mb-2">
              <span>XP to Level {level + 1}</span>
              <span>{xp - prevLevelXp} / {nextLevelXp - prevLevelXp} XP ({levelProgress}%)</span>
            </div>
            <div className="w-full h-3 bg-zinc-950 rounded-full overflow-hidden p-0.5 border border-zinc-800/50">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${levelProgress}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-full" 
              />
            </div>
          </div>
        </motion.div>

        {/* Complexity Breakdown */}
        <motion.div 
          variants={itemVariants}
          className="p-6 bg-[#0e0e11]/80 backdrop-blur-md border border-zinc-800/80 rounded-2xl space-y-4 hover:border-indigo-500/30 transition-all shadow-xl"
        >
          <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Vulnerability Monitor</span>
          
          <div className="space-y-3.5">
            {/* Easy */}
            <div>
              <div className="flex justify-between text-xs font-mono mb-1">
                <span className="text-emerald-400 flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block"></span>Easy</span>
                <span className="text-zinc-300">{easySolved}/{easyTotal}</span>
              </div>
              <div className="w-full h-1.5 bg-zinc-950 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(easySolved / easyTotal) * 100 || 0}%` }}
                  transition={{ duration: 0.6 }}
                  className="h-full bg-emerald-500" 
                />
              </div>
            </div>
            {/* Medium */}
            <div>
              <div className="flex justify-between text-xs font-mono mb-1">
                <span className="text-amber-400 flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-amber-400 inline-block"></span>Medium</span>
                <span className="text-zinc-300">{mediumSolved}/{mediumTotal}</span>
              </div>
              <div className="w-full h-1.5 bg-zinc-950 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(mediumSolved / mediumTotal) * 100 || 0}%` }}
                  transition={{ duration: 0.6 }}
                  className="h-full bg-amber-500" 
                />
              </div>
            </div>
            {/* Hard */}
            <div>
              <div className="flex justify-between text-xs font-mono mb-1">
                <span className="text-red-400 flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-red-400 inline-block"></span>Hard</span>
                <span className="text-zinc-300">{hardSolved}/{hardTotal}</span>
              </div>
              <div className="w-full h-1.5 bg-zinc-950 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(hardSolved / hardTotal) * 100 || 0}%` }}
                  transition={{ duration: 0.6 }}
                  className="h-full bg-red-500" 
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Weak Topic Alerts */}
        <motion.div 
          variants={itemVariants}
          className="p-6 bg-[#0e0e11]/80 backdrop-blur-md border border-zinc-800/80 rounded-2xl flex flex-col justify-between hover:border-red-500/30 transition-all shadow-xl"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Active Alerts</span>
            <AlertTriangle className="w-4 h-4 text-red-500 animate-pulse" />
          </div>
          <div className="mt-3">
            {weakTopics.length > 0 ? (
              <div className="space-y-2">
                {weakTopics.slice(0, 2).map((topic, i) => (
                  <div key={i} className="flex items-center gap-2 px-3 py-1.5 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-[11px] font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-ping"></span>
                    <span>Review: {topic}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-zinc-400 italic">No weaknesses detected. Pointer alignments intact.</p>
            )}
          </div>
          <button 
            onClick={() => setActiveTab('sheets')}
            className="text-left text-xs font-semibold text-blue-400 hover:text-blue-300 mt-4 flex items-center gap-1 transition-colors"
          >
            Open Sheet Builder <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      </div>

      {/* 📅 Contribution Heatmap Section */}
      <motion.div 
        variants={itemVariants}
        className="p-6 bg-[#0e0e11]/80 backdrop-blur-md border border-zinc-800/80 rounded-2xl space-y-4 shadow-xl"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-blue-400" /> Contribution Heatmap
          </span>
          <span className="text-xs text-zinc-400 font-mono">{solvedCount} solved logs</span>
        </div>
        
        {/* Heatmap Grid */}
        <div className="flex flex-col gap-2 overflow-x-auto pb-2">
          <div className="grid grid-flow-col grid-rows-7 gap-1.5 min-w-[650px] py-1">
            {heatmapData.map((level, idx) => (
              <motion.div 
                whileHover={{ scale: 1.25, zIndex: 10 }}
                key={idx} 
                className={`w-3.5 h-3.5 rounded-sm transition-colors duration-200 cursor-pointer ${
                  level === 3 ? 'bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.6)]' :
                  level === 2 ? 'bg-indigo-500/80' :
                  level === 1 ? 'bg-indigo-500/35' :
                  'bg-zinc-900 border border-zinc-800/40'
                }`}
                title={`Activity Factor ${idx + 1}`}
              />
            ))}
          </div>
          <div className="flex justify-between text-[10px] text-zinc-500 font-mono mt-1 px-1">
            <span>6 Months Ago</span>
            <div className="flex items-center gap-1.5">
              <span>Less</span>
              <div className="w-3 h-3 bg-zinc-900 border border-zinc-800/40 rounded-sm" />
              <div className="w-3 h-3 bg-indigo-500/35 rounded-sm" />
              <div className="w-3 h-3 bg-indigo-500/80 rounded-sm" />
              <div className="w-3 h-3 bg-blue-500 rounded-sm shadow-[0_0_6px_rgba(59,130,246,0.4)]" />
              <span>More</span>
            </div>
            <span>Today</span>
          </div>
        </div>
      </motion.div>

      {/* 📊 Charts Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Weekly Activity (BarChart) */}
        <motion.div 
          variants={itemVariants}
          className="md:col-span-2 p-6 bg-[#0e0e11]/80 backdrop-blur-md border border-zinc-800/80 rounded-2xl space-y-4 shadow-xl"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-indigo-400" /> Solve Velocity Pipeline
            </span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="glowBlue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.9} />
                    <stop offset="100%" stopColor="#818cf8" stopOpacity={0.3} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f1f23" vertical={false} />
                <XAxis dataKey="name" stroke="#71717a" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#71717a" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ background: '#0e0e11', borderColor: '#27272a', borderRadius: '12px' }}
                  labelStyle={{ color: '#a1a1aa', fontWeight: 'bold' }}
                />
                <Bar dataKey="solved" fill="url(#glowBlue)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Current learning target */}
        <motion.div 
          variants={itemVariants}
          className="p-6 bg-[#0e0e11]/80 backdrop-blur-md border border-zinc-800/80 rounded-2xl flex flex-col justify-between hover:border-blue-500/30 transition-all shadow-xl"
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Active learning target</span>
              <Layers className="w-4 h-4 text-blue-400 animate-pulse" />
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-zinc-950 border border-zinc-800/60 rounded-xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-500/5 to-indigo-500/5 blur-xl rounded-full" />
                <span className="text-[10px] font-mono text-blue-400 font-bold uppercase tracking-wider">Target Pattern</span>
                <h4 className="text-base font-bold text-zinc-100 mt-1">Backtracking Exploration</h4>
                <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                  Focus on recursive state-space prunings, permutation swaps, and subset decision trees.
                </p>
              </div>
              <div className="p-4 bg-zinc-950 border border-zinc-800/60 rounded-xl hover:border-zinc-700 transition-colors">
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">Next Recommended</span>
                <h5 
                  className="text-xs font-bold text-zinc-200 mt-1 cursor-pointer hover:text-blue-400 transition-colors flex items-center gap-1" 
                  onClick={() => handleProblemClick("subsets")}
                >
                  Subsets (LeetCode 78) <ArrowRight className="w-3 h-3" />
                </h5>
              </div>
            </div>
          </div>
          <button
            onClick={() => setActiveTab('patterns')}
            className="w-full mt-5 py-2.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 hover:text-white font-semibold rounded-lg text-xs border border-zinc-800 transition-colors flex items-center justify-center gap-2"
          >
            Explore Pattern Hub <ChevronRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>

      {/* 🛡️ Pattern Mastery Cards & Revisions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Animated Pattern Cards */}
        <motion.div 
          variants={itemVariants}
          className="lg:col-span-8 p-6 bg-[#0e0e11]/80 backdrop-blur-md border border-zinc-800/80 rounded-2xl space-y-4 shadow-xl"
        >
          <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">Pattern Mastery Grid</span>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {masteryData.map((data, idx) => {
              // Circular progress geometry variables
              const radius = 24;
              const stroke = 3;
              const normalizedRadius = radius - stroke * 2;
              const circumference = normalizedRadius * 2 * Math.PI;
              const strokeDashoffset = circumference - (data.percentage / 100) * circumference;

              return (
                <motion.div 
                  layoutId={`pattern-card-${data.id}`}
                  whileHover={{ scale: 1.03, y: -6, borderColor: 'rgba(59, 130, 246, 0.5)' }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedDetailPattern(data.id)}
                  key={idx} 
                  className={`p-4 bg-zinc-950 border border-zinc-800/80 hover:shadow-[0_8px_30px_rgba(0,0,0,0.4)] rounded-2xl cursor-pointer transition-all flex items-center justify-between group h-36 ${data.glowClass}`}
                >
                  <div className="flex flex-col justify-between h-full flex-1 pr-3">
                    <div>
                      <h4 className="text-xs font-extrabold text-zinc-400 uppercase tracking-wider font-mono">
                        {data.name}
                      </h4>
                      <span className="text-[10px] text-zinc-500 font-mono block mt-1">
                        {data.xp} XP • Level {data.level}
                      </span>
                    </div>

                    <div className="mt-auto">
                      <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border ${data.colorClass}`}>
                        {data.badge}
                      </span>
                    </div>
                  </div>

                  {/* Circular progress with glow */}
                  <div className="relative w-16 h-16 flex items-center justify-center bg-zinc-900 rounded-full border border-zinc-800/50">
                    <svg className="w-16 h-16 transform -rotate-90">
                      <circle
                        stroke="#1f1f23"
                        fill="transparent"
                        strokeWidth={stroke}
                        r={normalizedRadius}
                        cx={32}
                        cy={32}
                      />
                      <motion.circle
                        stroke={data.ringColor}
                        fill="transparent"
                        strokeWidth={stroke}
                        strokeDasharray={circumference + ' ' + circumference}
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset }}
                        transition={{ duration: 1, delay: 0.1 }}
                        r={normalizedRadius}
                        cx={32}
                        cy={32}
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="absolute text-xs font-extrabold font-mono text-zinc-200">
                      {data.percentage}%
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Revision Intelligence pipeline */}
        <motion.div 
          variants={itemVariants}
          className="lg:col-span-4 p-6 bg-[#0e0e11]/80 backdrop-blur-md border border-zinc-800/80 rounded-2xl space-y-4 flex flex-col justify-between shadow-xl"
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-indigo-400" /> Active Study Pipeline
              </span>
              {needRevisionIds.size > 0 && (
                <span className="px-2 py-0.5 bg-red-500/10 text-red-400 border border-red-500/20 text-[10px] font-mono font-bold rounded-full">
                  {needRevisionIds.size} items
                </span>
              )}
            </div>
            
            <div className="space-y-2.5">
              {problems.filter(p => needRevisionIds.has(p.id)).slice(0, 4).map(p => (
                <motion.div 
                  key={p.id}
                  onClick={() => handleProblemClick(p.id)}
                  whileHover={{ x: 4, backgroundColor: 'rgba(39, 39, 42, 0.4)' }}
                  className="flex items-center justify-between p-3 bg-zinc-950 hover:bg-zinc-900 border border-zinc-800/60 rounded-xl cursor-pointer transition-all"
                >
                  <div className="space-y-0.5">
                    <h4 className="text-xs font-bold text-zinc-200 flex items-center gap-1">{p.name}</h4>
                    <span className="text-[10px] font-mono text-zinc-500">{p.pattern}</span>
                  </div>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                    p.diff === 'Easy' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                    p.diff === 'Medium' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                    'bg-red-500/10 text-red-400 border border-red-500/20'
                  }`}>
                    {p.diff}
                  </span>
                </motion.div>
              ))}
              
              {needRevisionIds.size === 0 && (
                <div className="text-center py-8 border border-dashed border-zinc-800/80 rounded-xl text-xs text-zinc-500 italic">
                  No problems flagged for revision. Mark problems in the coach to organize your study loops!
                </div>
              )}
            </div>
          </div>
          
          <button
            onClick={() => setActiveTab('coach')}
            className="w-full mt-5 py-2.5 bg-zinc-950 hover:bg-zinc-900 text-zinc-200 hover:text-white font-semibold rounded-lg text-xs border border-zinc-850 transition-colors flex items-center justify-center gap-2"
          >
            Open Coach Workspace <ChevronRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </motion.div>

    {/* ═══ Pattern Detail Overlay with shared layout transition ═══ */}
    <AnimatePresence>
      {selectedDetailPattern && (() => {
        const pat = patterns.find(p => p.id === selectedDetailPattern);
        const mData = masteryData.find(m => m.id === selectedDetailPattern);
        if (!pat || !mData) return null;
        return (
          <PatternDetailView
            key={selectedDetailPattern}
            pattern={pat}
            mastery={mData}
            problems={problems}
            solvedIds={solvedIds}
            onClose={() => setSelectedDetailPattern(null)}
            onOpenCoach={(problemId) => {
              setSelectedDetailPattern(null);
              setSelectedProblemId(problemId);
              setActiveTab('coach');
            }}
          />
        );
      })()}
    </AnimatePresence>
    </>  
  );
};

