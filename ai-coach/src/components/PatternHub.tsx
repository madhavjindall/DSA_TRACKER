import { useState, useRef } from 'react';
import type { Pattern, Problem } from '../data/dsaData';
import { BookOpen, Key, AlertTriangle, Play, Lock, Check, ZoomIn, ZoomOut, RotateCcw, ChevronRight, Terminal, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

interface PatternHubProps {
  patterns: Pattern[];
  problems: Problem[];
  solvedIds: Set<string>;
  selectedPatternId: string | null;
  setSelectedPatternId: (id: string | null) => void;
  setActiveTab: (tab: string) => void;
}

// Tree Coordinates for each Pattern's skills
interface SkillNode {
  id: string;
  name: string;
  parent?: string;
  x: number;
  y: number;
  probId?: string; // Links to database problem if exists
  isConcept?: boolean;
}

const skillTrees: Record<string, SkillNode[]> = {
  backtracking: [
    { id: "concept", name: "Backtracking Core Concept", x: 250, y: 40, isConcept: true },
    { id: "subsets", name: "Subsets (LeetCode 78)", parent: "concept", x: 140, y: 120, probId: "subsets" },
    { id: "permutations", name: "Permutations (LeetCode 46)", parent: "subsets", x: 140, y: 220, probId: "permutations" },
    { id: "combinations", name: "Combinations Selection", parent: "concept", x: 360, y: 120 },
    { id: "comb-sum", name: "Combination Sum", parent: "combinations", x: 360, y: 220 },
    { id: "nqueens", name: "N-Queens (LeetCode 51)", parent: "permutations", x: 250, y: 320 }
  ],
  "binary-search": [
    { id: "concept", name: "Binary Search Theory", x: 250, y: 40, isConcept: true },
    { id: "standard", name: "Standard Binary Search", parent: "concept", x: 250, y: 120, probId: "binary-search-std" },
    { id: "rotated", name: "Search in Rotated Sorted", parent: "standard", x: 140, y: 210, probId: "search-rotated" },
    { id: "koko", name: "Koko Eating Bananas", parent: "standard", x: 360, y: 210 },
    { id: "median", name: "Median of Sorted Arrays", parent: "rotated", x: 250, y: 310 }
  ],
  "sliding-window": [
    { id: "concept", name: "Sliding Window Pointer Matrix", x: 250, y: 40, isConcept: true },
    { id: "longest-sub", name: "Longest Substring No Repeats", parent: "concept", x: 150, y: 130, probId: "longest-substring" },
    { id: "min-window", name: "Minimum Window Substring", parent: "longest-sub", x: 150, y: 240, probId: "min-window-substring" },
    { id: "max-k", name: "Maximum Subarray of Size K", parent: "concept", x: 350, y: 130 },
    { id: "max-window", name: "Sliding Window Maximum", parent: "max-k", x: 350, y: 240 }
  ],
  "dynamic-programming": [
    { id: "concept", name: "DP Memoization/Tabulation Theory", x: 250, y: 40, isConcept: true },
    { id: "stairs", name: "Climbing Stairs", parent: "concept", x: 250, y: 120, probId: "climbing-stairs" },
    { id: "robber", name: "House Robber", parent: "stairs", x: 140, y: 210, probId: "house-robber" },
    { id: "coin", name: "Coin Change optimization", parent: "stairs", x: 360, y: 210 },
    { id: "knapsack", name: "0/1 Knapsack Decision", parent: "robber", x: 250, y: 310 }
  ]
};

export const PatternHub: React.FC<PatternHubProps> = ({
  patterns,
  problems,
  solvedIds,
  selectedPatternId,
  setSelectedPatternId,
  setActiveTab,
}) => {
  const activePattern = patterns.find(p => p.id === selectedPatternId) || patterns[0] || null;

  // Zoom & Pan states
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });
  const [selectedNodeInfo, setSelectedNodeInfo] = useState<SkillNode | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);

  // Pan actions
  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('.zoom-controls') || (e.target as HTMLElement).closest('.node-btn')) return;
    setIsPanning(true);
    setPanStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isPanning) return;
    setPan({ x: e.clientX - panStart.x, y: e.clientY - panStart.y });
  };

  const handleMouseUp = () => {
    setIsPanning(false);
  };

  const handleZoomIn = () => setZoom(prev => Math.min(2, prev + 0.1));
  const handleZoomOut = () => setZoom(prev => Math.max(0.6, prev - 0.1));
  const handleResetZoom = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const getTreeNodes = () => {
    if (!activePattern) return [];
    return skillTrees[activePattern.id] || [];
  };

  const nodes = getTreeNodes();

  // Helper to determine node status
  const getNodeStatus = (node: SkillNode): 'solved' | 'unlocked' | 'locked' => {
    if (node.isConcept) return 'solved'; // Concept root is solved by default

    // If node is linked to LeetCode problem, check solved status
    if (node.probId && solvedIds.has(node.probId)) {
      return 'solved';
    }

    // Default unlock rules: unlocked if parent is solved
    if (node.parent) {
      const parentNode = nodes.find(n => n.id === node.parent);
      if (parentNode) {
        const parentStatus = getNodeStatus(parentNode);
        return parentStatus === 'solved' ? 'unlocked' : 'locked';
      }
    }

    return 'unlocked';
  };

  const handleNodeClick = (node: SkillNode) => {
    setSelectedNodeInfo(node);
    if (node.probId) {
      // Find matching problem details
      const prob = problems.find(p => p.id === node.probId);
      if (prob) {
        showToast(`Loaded ${prob.name}. Click "Load in Coach" to practice.`);
      }
    }
  };

  const showToast = (msg: string) => {
    const t = document.createElement('div');
    t.className = 'fixed bottom-4 right-4 bg-zinc-900 border border-zinc-800 px-4 py-2 rounded-lg text-xs font-mono z-50 text-foreground animate-fade-in shadow-lg';
    t.innerText = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2500);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-140px)] w-full overflow-hidden">
      
      {/* CSS style injection for connection dash animations */}
      <style>{`
        @keyframes dashflow {
          to {
            stroke-dashoffset: -20;
          }
        }
        .connection-flow {
          stroke-dasharray: 6 4;
          animation: dashflow 1.2s linear infinite;
        }
        @keyframes nodeGlow {
          0%, 100% { filter: drop-shadow(0 0 6px rgba(59,130,246,0.3)); }
          50% { filter: drop-shadow(0 0 14px rgba(59,130,246,0.6)); }
        }
        .node-unlocked {
          animation: nodeGlow 2.5s ease-in-out infinite;
        }
        @keyframes solvedShine {
          0%, 100% { filter: drop-shadow(0 0 4px rgba(16,185,129,0.25)); }
          50% { filter: drop-shadow(0 0 10px rgba(16,185,129,0.5)); }
        }
        .node-solved {
          animation: solvedShine 3s ease-in-out infinite;
        }
        @keyframes gridPulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.5; }
        }
        .grid-bg {
          animation: gridPulse 8s ease-in-out infinite;
        }
      `}</style>

      {/* 🧭 Left Selector Pane (3 cols) */}
      <div className="lg:col-span-3 flex flex-col gap-3 overflow-y-auto pr-1">
        <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest px-2 flex items-center gap-1.5">
          <Sparkles className="w-3 h-3 text-blue-400" /> Algorithmic Categories
        </span>
        {patterns.map((p, idx) => {
          const patProblems = problems.filter(prob => prob.pattern === p.name);
          const patSolved = patProblems.filter(prob => solvedIds.has(prob.id)).length;
          const ratio = patProblems.length > 0 ? Math.round((patSolved / patProblems.length) * 100) : 0;
          return (
            <motion.div
              whileHover={{ scale: 1.02, x: 3 }}
              whileTap={{ scale: 0.98 }}
              key={p.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => {
                setSelectedPatternId(p.id);
                setSelectedNodeInfo(null);
              }}
              className={`p-4 border rounded-2xl cursor-pointer transition-all flex items-center justify-between group relative overflow-hidden ${
                activePattern?.id === p.id 
                  ? 'bg-blue-600/10 border-blue-500/50 text-white shadow-[0_0_20px_rgba(59,130,246,0.15)]'
                  : 'bg-zinc-950/60 border-zinc-900 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/60'
              }`}
            >
              {activePattern?.id === p.id && (
                <motion.div 
                  layoutId="activePatternIndicator"
                  className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-blue-400 to-indigo-500 rounded-r"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              <div className="pl-1">
                <h4 className="text-xs font-bold font-mono">{p.name}</h4>
                <span className="text-[9px] font-mono mt-1 block text-zinc-500">{p.keywords.slice(0, 2).join(', ')}...</span>
                <div className="flex items-center gap-2 mt-2">
                  <div className="w-16 h-1 bg-zinc-900 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }} 
                      animate={{ width: `${ratio}%` }} 
                      transition={{ duration: 0.6, delay: 0.2 }}
                      className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full" 
                    />
                  </div>
                  <span className="text-[9px] font-mono text-zinc-500">{ratio}%</span>
                </div>
              </div>
              <ChevronRight className={`w-4 h-4 transition-all ${activePattern?.id === p.id ? 'text-blue-400' : 'text-zinc-600 group-hover:text-zinc-400'}`} />
            </motion.div>
          );
        })}
      </div>

      {/* 🚀 Right Viewport Pane (9 cols) */}
      <div className="lg:col-span-9 flex flex-col gap-5 h-full overflow-y-auto pr-1 pb-10">
        
        {activePattern && (
          <>
            {/* Header Description */}
            <div className="bg-[#0e0e11]/80 backdrop-blur-md border border-zinc-800/80 p-5 rounded-2xl shadow-xl space-y-3 relative overflow-hidden shrink-0">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-500/5 to-indigo-500/5 blur-2xl rounded-full" />
              <div className="flex items-center gap-2 text-blue-400 z-10 relative">
                <BookOpen className="w-4 h-4" />
                <span className="text-[10px] font-mono uppercase tracking-wider">Concept Node</span>
              </div>
              <h2 className="text-2xl font-bold text-zinc-100 z-10 relative">{activePattern.name} Tree</h2>
              <p className="text-xs text-zinc-400 leading-relaxed z-10 relative">{activePattern.description}</p>
            </div>

            {/* Interactive gaming tree Canvas */}
            <div 
              ref={containerRef}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              className={`bg-zinc-950/80 border border-zinc-900 rounded-2xl relative min-h-[380px] overflow-hidden select-none shadow-inner cursor-grab ${
                isPanning ? 'cursor-grabbing' : ''
              }`}
            >
              {/* Grid Background */}
              <div className="absolute inset-0 bg-[radial-gradient(#1f1f23_1px,transparent_1px)] [background-size:20px_20px] grid-bg pointer-events-none" />

              {/* Viewport Transform Wrapper */}
              <div 
                style={{
                  transform: `scale(${zoom}) translate(${pan.x}px, ${pan.y}px)`,
                  transformOrigin: 'center center',
                  transition: isPanning ? 'none' : 'transform 0.1s ease-out'
                }}
                className="w-full h-full min-h-[380px] relative flex items-center justify-center"
              >
                {/* SVG connection paths */}
                <svg className="absolute inset-0 w-[500px] h-[400px] pointer-events-none" style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}>
                  {nodes.map(node => {
                    if (!node.parent) return null;
                    const parentNode = nodes.find(n => n.id === node.parent);
                    if (!parentNode) return null;

                    // Status connection logic
                    const parentStatus = getNodeStatus(parentNode);
                    const childStatus = getNodeStatus(node);
                    const isSolvedPath = parentStatus === 'solved' && childStatus === 'solved';
                    const isUnlockedPath = parentStatus === 'solved';

                    let strokeColor = "#27272a"; // Locked/Grayscale
                    let isAnimated = false;

                    if (isSolvedPath) {
                      strokeColor = "#10b981"; // Completed Green
                    } else if (isUnlockedPath) {
                      strokeColor = "#3b82f6"; // Unlocked Blue
                      isAnimated = true;
                    }

                    return (
                      <path
                        key={node.id}
                        d={`M ${parentNode.x} ${parentNode.y} C ${parentNode.x} ${(parentNode.y + node.y) / 2}, ${node.x} ${(parentNode.y + node.y) / 2}, ${node.x} ${node.y}`}
                        fill="none"
                        stroke={strokeColor}
                        strokeWidth={2}
                        className={isAnimated ? "connection-flow" : ""}
                      />
                    );
                  })}
                </svg>

                {/* Nodes Layout Grid */}
                <div className="absolute w-[500px] h-[400px]" style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}>
                  {nodes.map((node, nodeIdx) => {
                    const status = getNodeStatus(node);
                    const isSelected = selectedNodeInfo?.id === node.id;

                    let nodeStyle = "bg-zinc-950 border-zinc-800 text-zinc-500";
                    let icon = <Lock className="w-3 h-3 text-zinc-600" />;
                    let glowClass = "";

                    if (node.isConcept) {
                      nodeStyle = "bg-blue-950/40 border-blue-500/50 text-blue-200 shadow-[0_0_15px_rgba(59,130,246,0.2)]";
                      icon = <Sparkles className="w-3 h-3 text-blue-400" />;
                      glowClass = "node-unlocked";
                    } else if (status === 'solved') {
                      nodeStyle = "bg-emerald-950/40 border-emerald-500/60 text-emerald-200 shadow-[0_0_15px_rgba(16,185,129,0.25)]";
                      icon = <Check className="w-3 h-3 text-emerald-400" />;
                      glowClass = "node-solved";
                    } else if (status === 'unlocked') {
                      nodeStyle = "bg-zinc-900 border-blue-500/50 text-zinc-200 hover:bg-zinc-850 shadow-[0_0_10px_rgba(59,130,246,0.15)]";
                      icon = <Play className="w-3 h-3 text-blue-400 fill-current" />;
                      glowClass = "node-unlocked";
                    }

                    if (isSelected) {
                      nodeStyle += " ring-2 ring-indigo-500 scale-[1.03]";
                    }

                    return (
                      <motion.button
                        key={node.id}
                        onClick={() => handleNodeClick(node)}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: nodeIdx * 0.08, type: 'spring', stiffness: 300, damping: 25 }}
                        whileHover={{ scale: 1.1, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        style={{
                          position: 'absolute',
                          left: `${node.x}px`,
                          top: `${node.y}px`,
                          transform: 'translate(-50%, -50%)'
                        }}
                        className={`node-btn px-3.5 py-1.5 rounded-xl border text-[10px] font-mono font-semibold flex items-center gap-1.5 cursor-pointer shadow-lg transition-colors ${nodeStyle} ${glowClass}`}
                      >
                        {icon}
                        <span>{node.name}</span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Viewport Zoom controls strip */}
              <div className="zoom-controls absolute bottom-4 left-4 bg-zinc-950/95 border border-zinc-850 rounded-xl px-2 py-1 flex items-center gap-1 shadow-lg z-20">
                <button 
                  onClick={handleZoomIn} 
                  title="Zoom In" 
                  className="p-1.5 hover:bg-zinc-900 text-zinc-400 hover:text-white rounded-lg transition-colors cursor-pointer"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button 
                  onClick={handleZoomOut} 
                  title="Zoom Out" 
                  className="p-1.5 hover:bg-zinc-900 text-zinc-400 hover:text-white rounded-lg transition-colors cursor-pointer"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button 
                  onClick={handleResetZoom} 
                  title="Reset View" 
                  className="p-1.5 hover:bg-zinc-900 text-zinc-400 hover:text-white rounded-lg transition-colors cursor-pointer border-l border-zinc-850"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              <div className="absolute top-4 right-4 bg-zinc-950/40 backdrop-blur-md px-3 py-1 rounded-full border border-zinc-850 text-[9px] font-mono text-zinc-500">
                Click nodes to inspect. Drag background to pan.
              </div>
            </div>

            {/* Selected Node Inspector / Details */}
            {selectedNodeInfo && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-[#0e0e11]/85 border border-zinc-800/80 p-5 rounded-2xl shadow-xl space-y-4"
              >
                <div className="flex items-center justify-between border-b border-zinc-850 pb-3">
                  <div>
                    <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest block">Node Inspector</span>
                    <h4 className="text-base font-bold text-zinc-200">{selectedNodeInfo.name}</h4>
                  </div>
                  {selectedNodeInfo.probId && (
                    <button
                      onClick={() => {
                        const prob = problems.find(p => p.id === selectedNodeInfo.probId);
                        if (prob) {
                          // set in App state & shift tab
                          setActiveTab('coach');
                          showToast(`Loaded ${prob.name} in Coach.`);
                        }
                      }}
                      className="px-4 py-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl text-[10px] hover:opacity-95 transition-all shadow-[0_0_15px_rgba(59,130,246,0.15)] cursor-pointer"
                    >
                      Load in Coach Workspace
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                  <div className="space-y-1.5">
                    <span className="text-[10px] text-zinc-500 uppercase tracking-wider block">Unlock Status</span>
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                        getNodeStatus(selectedNodeInfo) === 'solved' 
                          ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                          : getNodeStatus(selectedNodeInfo) === 'unlocked'
                          ? 'bg-blue-500/10 border-blue-500/20 text-blue-400'
                          : 'bg-zinc-950 border-zinc-850 text-zinc-500'
                      }`}>
                        {getNodeStatus(selectedNodeInfo).toUpperCase()}
                      </span>
                      <span className="text-zinc-400">Node Type: {selectedNodeInfo.isConcept ? 'Theory Root' : 'Coding Problem'}</span>
                    </div>
                  </div>
                  
                  {selectedNodeInfo.probId && (
                    <div className="space-y-1">
                      <span className="text-[10px] text-zinc-500 uppercase tracking-wider block">Linked problem ID</span>
                      <span className="text-zinc-300 font-bold">{selectedNodeInfo.probId}</span>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* Template Implementation Codes */}
            <div className="bg-[#0e0e11]/80 backdrop-blur-md border border-zinc-800/80 p-5 rounded-2xl shadow-xl space-y-4">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-emerald-400" />
                <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">Generic Implementation Template</span>
              </div>
              <pre className="p-4 bg-zinc-950 border border-zinc-850 rounded-xl text-xs font-mono text-zinc-300 overflow-x-auto leading-relaxed max-h-[250px]">
                <code>{activePattern.template}</code>
              </pre>
            </div>

            {/* Recognition keywords */}
            <div className="bg-[#0e0e11]/80 backdrop-blur-md border border-zinc-800/80 p-5 rounded-2xl shadow-xl space-y-3">
              <div className="flex items-center gap-2">
                <Key className="w-4 h-4 text-amber-500" />
                <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest font-semibold">Recognition Keywords</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {activePattern.keywords.map((word, idx) => (
                  <span key={idx} className="text-xs font-mono bg-amber-500/10 text-amber-400 border border-amber-500/20 px-3 py-1 rounded-full">
                    {word}
                  </span>
                ))}
              </div>
            </div>

            {/* Common Mistakes & Practice Roadmaps grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Antipatterns */}
              <div className="bg-[#0e0e11]/80 backdrop-blur-md border border-zinc-800/80 p-5 rounded-2xl shadow-xl space-y-3">
                <div className="flex items-center gap-2 text-red-400 border-b border-zinc-850 pb-2">
                  <AlertTriangle className="w-4 h-4 animate-pulse" />
                  <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">Common Antipatterns</span>
                </div>
                <ul className="space-y-3">
                  {activePattern.mistakes.map((mistake, idx) => (
                    <li key={idx} className="flex gap-2 text-xs text-zinc-400 leading-relaxed">
                      <span className="text-red-400 font-bold">•</span>
                      <span>{mistake}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Practice roadmaps list */}
              <div className="bg-[#0e0e11]/80 backdrop-blur-md border border-zinc-800/80 p-5 rounded-2xl shadow-xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-blue-400 border-b border-zinc-850 pb-2">
                    <Sparkles className="w-4 h-4" />
                    <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">Practice progression</span>
                  </div>
                  
                  <div className="mt-4 space-y-3">
                    {activePattern.roadmap.map((prob, idx) => (
                      <div key={idx} className="flex items-center gap-2.5 text-xs font-mono text-zinc-450">
                        <span className="text-blue-500 font-bold">0{idx + 1}.</span>
                        <span>{prob}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <button
                  onClick={() => setActiveTab('coach')}
                  className="w-full mt-6 py-2.5 bg-zinc-950 hover:bg-zinc-900 border border-zinc-850 text-zinc-200 hover:text-white font-semibold rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  Load Pattern in Coach Workspace
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
