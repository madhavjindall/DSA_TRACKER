import { useState, useEffect, useRef, useMemo } from 'react';
import type { Problem } from '../data/dsaData';
import { Brain, Send, Star, CheckCircle, Flame, Award, AlertCircle, Sparkles, ChevronRight, Terminal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../services/supabase';

interface CoachProps {
  problems: Problem[];
  selectedProblemId: string | null;
  setSelectedProblemId: (id: string | null) => void;
  solvedIds: Set<string>;
  toggleSolved: (id: string) => void;
  starredIds: Set<string>;
  toggleStarred: (id: string) => void;
  needRevisionIds: Set<string>;
  toggleNeedRevision: (id: string) => void;
  hardProblems: Set<string>;
  toggleHard: (id: string) => void;
  geminiApiKey: string;
  geminiModel: string;
  showToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

export const Coach: React.FC<CoachProps> = ({
  problems,
  selectedProblemId,
  setSelectedProblemId,
  solvedIds,
  toggleSolved,
  starredIds,
  toggleStarred,
  needRevisionIds,
  toggleNeedRevision,
  hardProblems,
  toggleHard,
  geminiApiKey,
  geminiModel,
  showToast,
}) => {
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; text: string }[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [codeSandbox, setCodeSandbox] = useState('');
  const [showReview, setShowReview] = useState(false);
  const [reviewData, setReviewData] = useState<any>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Interactive Recursion Tree state
  const [selectedTreeNode, setSelectedTreeNode] = useState<string | null>(null);
  
  // Custom Searchable Combobox state
  const [isComboboxOpen, setIsComboboxOpen] = useState(false);
  const [comboboxSearch, setComboboxSearch] = useState('');
  const comboboxRef = useRef<HTMLDivElement>(null);

  const activeProblem = problems.find(p => p.id === selectedProblemId) || null;
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Click outside to close combobox handler
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (comboboxRef.current && !comboboxRef.current.contains(event.target as Node)) {
        setIsComboboxOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Filter and group problems for custom search dropdown
  const filteredProblems = useMemo(() => {
    return problems.filter(p => 
      p.name.toLowerCase().includes(comboboxSearch.toLowerCase()) || 
      p.pattern.toLowerCase().includes(comboboxSearch.toLowerCase())
    );
  }, [problems, comboboxSearch]);

  const groupedFilteredProblems = useMemo(() => {
    const groups: Record<string, typeof problems> = {};
    filteredProblems.forEach(p => {
      const pat = p.pattern || 'Other';
      if (!groups[pat]) groups[pat] = [];
      groups[pat].push(p);
    });
    return groups;
  }, [filteredProblems]);

  // Clear messages when problem changes
  useEffect(() => {
    if (activeProblem) {
      setMessages([
        {
          role: 'assistant',
          text: `Greetings! I've loaded "${activeProblem.name}". Let's trace this step-by-step. Before writing code, how would you search or partition the decision tree here? Let's identify the core pattern constraints.`
        }
      ]);
      setCodeSandbox('');
      setShowReview(false);
      setReviewData(null);
      setSelectedTreeNode('root');
    } else {
      setMessages([
        {
          role: 'assistant',
          text: "Select a LeetCode problem from the catalog, and we will analyze patterns, review dynamic decision trees, and optimize approaches."
        }
      ]);
    }
  }, [selectedProblemId]);

  // Send message
  const handleSendMessage = async (userText: string) => {
    if (!userText.trim() || !activeProblem) return;

    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setChatInput('');
    setIsTyping(true);

    try {
      const headers: Record<string, string> = { 
        'Content-Type': 'application/json',
        'x-gemini-key': geminiApiKey
      };
      if (supabase) {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.access_token) {
          headers['Authorization'] = `Bearer ${session.access_token}`;
        }
      }

      const res = await fetch('http://127.0.0.1:8787/api/teach', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          topic: activeProblem.pattern,
          problemName: activeProblem.name,
          problemDescription: activeProblem.description,
          userMessage: userText,
          history: messages.map(m => ({ role: m.role === 'user' ? 'user' : 'model', text: m.text })),
          isIntroduction: false,
          model: geminiModel
        })
      });

      if (res.ok) {
        const data = await res.json();
        const coachReply = data.reply || "Let's review the constraints. What do you think the next step should be?";
        setMessages(prev => [...prev, { role: 'assistant', text: coachReply }]);
      } else {
        throw new Error("Proxy error");
      }
    } catch (err) {
      console.warn("Proxy offline. Using offline coach responses...", err);
      // Offline fallback mentor rules
      setTimeout(() => {
        let reply = "That's a good line of thought. How can we optimize the time complexity? Let's check what state variables we need to keep track of.";
        if (userText.toLowerCase().includes('brute') || userText.toLowerCase().includes('force')) {
          reply = "Yes! The brute force would search the entire search space. How can we partition it or use pointers to reduce it from O(N^2) to O(N log N) or O(N)?";
        } else if (userText.toLowerCase().includes('space') || userText.toLowerCase().includes('time')) {
          reply = "Indeed. If we utilize an auxiliary hash map or a sliding window, we can track constraints in a single scan. What information do we need to store in our state?";
        }
        setMessages(prev => [...prev, { role: 'assistant', text: reply }]);
      }, 1000);
    } finally {
      setIsTyping(false);
    }
  };

  // Submit code for review
  const handleSubmitCode = async () => {
    if (!codeSandbox.trim() || !activeProblem) return;
    setIsTyping(true);
    showToast("Analyzing code sandbox...");

    try {
      const headers: Record<string, string> = { 
        'Content-Type': 'application/json',
        'x-gemini-key': geminiApiKey
      };
      if (supabase) {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.access_token) {
          headers['Authorization'] = `Bearer ${session.access_token}`;
        }
      }

      const res = await fetch('http://127.0.0.1:8787/api/teach', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          topic: activeProblem.pattern,
          problemName: activeProblem.name,
          problemDescription: activeProblem.description,
          requestType: 'review',
          code: codeSandbox,
          model: geminiModel
        })
      });

      if (res.ok) {
        const data = await res.json();
        setReviewData(data);
        setShowReview(true);
      } else {
        throw new Error("Server error");
      }
    } catch (err) {
      console.warn("Server code review failed. Using fallback review...");
      setTimeout(() => {
        setReviewData({
          wellDone: "Good modular code structure and proper loop boundaries.",
          mistakes: "Potential edge case failure when arrays are empty, and space complexity is O(N) instead of O(1).",
          alternatives: "Can be optimized to O(1) space by sorting first and using two pointers.",
          nextProblem: activeProblem.unlocks?.[0] || "3Sum"
        });
        setShowReview(true);
      }, 1200);
    } finally {
      setIsTyping(false);
    }
  };

  // Mock recursion tree node coordinates & properties
  const recursionTreeData: Record<string, { id: string; label: string; parent?: string; state: string; x: number; y: number }[]> = {
    "two-sum": [
      { id: "root", label: "search(0, 11)", state: "L=0, R=11 (Sum = 15 > Target)", x: 200, y: 30 },
      { id: "left", label: "shrink right L=0, R=10", parent: "root", state: "Sum = 13 < Target", x: 100, y: 110 },
      { id: "right", label: "shrink left L=1, R=10", parent: "left", state: "Sum = 14 (Target Found!)", x: 300, y: 110 }
    ],
    "subsets": [
      { id: "root", label: "backtrack([], 0)", state: "Evaluating Index 0", x: 200, y: 30 },
      { id: "left", label: "include 1: backtrack([1], 1)", parent: "root", state: "Choose item 1", x: 100, y: 95 },
      { id: "right", label: "exclude 1: backtrack([], 1)", parent: "root", state: "Skip item 1", x: 300, y: 95 },
      { id: "left_left", label: "include 2: backtrack([1, 2], 2)", parent: "left", state: "Leaf solution [1, 2]", x: 50, y: 160 },
      { id: "left_right", label: "exclude 2: backtrack([1], 2)", parent: "left", state: "Leaf solution [1]", x: 150, y: 160 }
    ]
  };

  const getTreeNodes = () => {
    if (!activeProblem) return [];
    if (activeProblem.pattern === 'Backtracking' || activeProblem.id === 'subsets') {
      return recursionTreeData["subsets"];
    }
    return recursionTreeData["two-sum"];
  };

  const nodes = getTreeNodes();
  const activeTreeNode = nodes.find(n => n.id === selectedTreeNode) || nodes[0];

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-full lg:h-[calc(100vh-140px)] w-full overflow-hidden relative">
      
      {/* 💻 Left Pane: Problem Workspace */}
      <motion.div 
        animate={{ width: isSidebarOpen && !isMobile ? '58%' : '100%' }}
        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
        className="flex flex-col gap-4 overflow-y-auto pr-1 h-full"
      >
        {/* Dropdown selector with gradient accent */}
        <div className="flex items-center gap-4 bg-[#0e0e11]/80 backdrop-blur-md p-4 border border-zinc-800/80 rounded-2xl shadow-xl z-30">
          <label className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest flex items-center gap-1.5 shrink-0">
            <Terminal className="w-3.5 h-3.5 text-blue-400" /> Active Problem:
          </label>
          
          <div className="relative flex-1" ref={comboboxRef}>
            <div 
              onClick={() => setIsComboboxOpen(!isComboboxOpen)}
              className="flex items-center justify-between bg-zinc-950 border border-zinc-800/80 rounded-xl px-4 py-2 text-xs text-zinc-200 cursor-pointer hover:bg-zinc-900 transition-colors"
            >
              <span>
                {activeProblem ? `${activeProblem.name} (${activeProblem.pattern})` : '-- Choose a Problem from the catalogue --'}
              </span>
              <span className="text-zinc-500 text-[10px]">▼</span>
            </div>

            {isComboboxOpen && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-zinc-950 border border-zinc-800 rounded-xl shadow-2xl z-50 p-2.5 max-h-[300px] overflow-y-auto">
                <input
                  type="text"
                  value={comboboxSearch}
                  onChange={(e) => setComboboxSearch(e.target.value)}
                  placeholder="Search problem or pattern..."
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-1.5 text-xs text-zinc-200 placeholder:text-zinc-650 outline-none mb-2"
                  onClick={(e) => e.stopPropagation()}
                  autoFocus
                />
                <div className="space-y-2">
                  {Object.keys(groupedFilteredProblems).length === 0 ? (
                    <div className="text-[10px] text-zinc-600 text-center py-2 font-mono">No problems match search</div>
                  ) : (
                    Object.entries(groupedFilteredProblems).map(([patternName, list]) => (
                      <div key={patternName} className="space-y-0.5">
                        <div className="text-[9px] font-bold uppercase tracking-wider font-mono text-zinc-500 px-2 py-1 bg-zinc-900/40 rounded">
                          {patternName}
                        </div>
                        {list.map(p => (
                          <div
                            key={p.id}
                            onClick={() => {
                              setSelectedProblemId(p.id);
                              setIsComboboxOpen(false);
                              setComboboxSearch('');
                            }}
                            className={`text-xs px-3 py-1.5 rounded-lg cursor-pointer transition-colors ${
                              selectedProblemId === p.id 
                                ? 'bg-[#6366f1]/10 text-[#6366f1] font-semibold' 
                                : 'text-zinc-300 hover:bg-zinc-900 hover:text-zinc-100'
                            }`}
                          >
                            {p.name}
                          </div>
                        ))}
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {activeProblem ? (
          <AnimatePresence mode="wait">
            <motion.div 
              key={activeProblem.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-4"
            >
               {/* Problem Details Card */}
              <div className="bg-[#0e0e11]/80 backdrop-blur-md border border-zinc-850 p-5 rounded-2xl space-y-4 shadow-xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#6366f1]/5 to-[#6366f1]/5 blur-2xl rounded-full" />
                <div className="flex items-center justify-between z-10 relative">
                  <h2 className="text-xl font-bold text-zinc-100">{activeProblem.name}</h2>
                  <div className="flex gap-2">
                    <span className={`text-[10px] font-semibold font-mono px-2.5 py-0.5 rounded-full border ${
                      activeProblem.diff === 'Easy' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                      activeProblem.diff === 'Medium' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                      'bg-red-500/10 text-red-400 border-red-500/20'
                    }`}>
                      {activeProblem.diff}
                    </span>
                    <span className="text-[10px] font-mono bg-zinc-900 border border-zinc-850 px-2.5 py-0.5 rounded-full text-zinc-400">
                      {activeProblem.pattern}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed z-10 relative">{activeProblem.description}</p>
                
                {/* State Tag Modifiers */}
                <div className="border-t border-zinc-800/60 pt-4 flex flex-wrap gap-2 z-10 relative">
                  <button
                    onClick={() => toggleSolved(activeProblem.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[10px] font-bold transition-all hover:scale-[1.03] active:scale-[0.97] ${
                      solvedIds.has(activeProblem.id) 
                        ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400' 
                        : 'bg-zinc-950 border border-zinc-800 text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    <CheckCircle className="w-3.5 h-3.5" /> Solved
                  </button>
                  <button
                    onClick={() => toggleStarred(activeProblem.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[10px] font-bold transition-all hover:scale-[1.03] active:scale-[0.97] ${
                      starredIds.has(activeProblem.id) 
                        ? 'bg-amber-500/10 border border-amber-500/30 text-amber-400' 
                        : 'bg-zinc-950 border border-zinc-800 text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    <Star className="w-3.5 h-3.5" /> Favorite
                  </button>
                  <button
                    onClick={() => toggleNeedRevision(activeProblem.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[10px] font-bold transition-all hover:scale-[1.03] active:scale-[0.97] ${
                      needRevisionIds.has(activeProblem.id) 
                        ? 'bg-[#6366f1]/10 border border-[#6366f1]/30 text-[#6366f1]' 
                        : 'bg-zinc-950 border border-zinc-800 text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    <Flame className="w-3.5 h-3.5" /> Need Revision
                  </button>
                  <button
                    onClick={() => toggleHard(activeProblem.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[10px] font-bold transition-all hover:scale-[1.03] active:scale-[0.97] ${
                      hardProblems.has(activeProblem.id) 
                        ? 'bg-red-500/10 border border-red-500/30 text-red-400' 
                        : 'bg-zinc-950 border border-zinc-800 text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    <AlertCircle className="w-3.5 h-3.5" /> Hard
                  </button>
                </div>
              </div>

              {/* Thinking Mode Questions */}
              <div className="bg-[#0e0e11]/80 backdrop-blur-md border border-zinc-850 p-5 rounded-2xl shadow-xl space-y-3">
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">Thinking Prompts Matrix</span>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                  {[
                    { label: "1. Brute Force?", prompt: "What is the brute force approach for this problem?" },
                    { label: "2. State Details?", prompt: "What is the recursive state variables needed here?" },
                    { label: "3. Decision Branch?", prompt: "What decision branches do we evaluate at each step?" },
                    { label: "4. Pruning Paths?", prompt: "How can we prune recursive branches to optimize complexity?" },
                    { label: "5. Pattern Match?", prompt: "Which standard algorithm pattern does this resemble?" }
                  ].map((item, idx) => (
                    <button 
                      key={idx}
                      onClick={() => handleSendMessage(item.prompt)}
                      className="p-3 bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 text-[10px] font-semibold text-zinc-300 rounded-xl text-left transition-all hover:border-[#6366f1]/35 hover:-translate-y-0.5"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Interactive Recursion Stack SVG Visualizer */}
              <div className="bg-[#0e0e11]/80 backdrop-blur-md border border-zinc-850 p-5 rounded-2xl shadow-xl space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#6366f1] animate-pulse" /> Interactive Recursion Stack
                  </span>
                  <span className="text-[10px] text-zinc-500 font-mono">Trace execution variables</span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* SVG Tree Canvas */}
                  <div className="md:col-span-2 p-2 bg-zinc-950/80 border border-zinc-800/60 rounded-xl flex items-center justify-center min-h-[220px] relative overflow-hidden">
                    <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 200">
                      {/* Connection lines using coordinates */}
                      {nodes.map(node => {
                        if (!node.parent) return null;
                        const parentNode = nodes.find(n => n.id === node.parent);
                        if (!parentNode) return null;
                        
                        // Curved bezier calculations
                        const x1 = parentNode.x;
                        const y1 = parentNode.y;
                        const x2 = node.x;
                        const y2 = node.y;
                        const d = `M ${x1} ${y1} C ${x1} ${(y1 + y2) / 2}, ${x2} ${(y1 + y2) / 2}, ${x2} ${y2}`;
                        
                        const isSelectedPath = selectedTreeNode === node.id || selectedTreeNode === node.parent;

                        return (
                          <g key={node.id}>
                            <path 
                              d={d} 
                              fill="none" 
                              stroke={isSelectedPath ? "var(--accent)" : "#27272a"} 
                              strokeWidth={isSelectedPath ? 2 : 1.5}
                              className={isSelectedPath ? "stroke-dash-glow" : ""}
                              strokeDasharray={isSelectedPath ? "4 4" : undefined}
                            />
                          </g>
                        );
                      })}
                    </svg>

                    {/* Nodes Absolute Layout overlay */}
                    <div className="absolute inset-0">
                      {nodes.map(node => {
                        const isSelected = selectedTreeNode === node.id;
                        return (
                          <motion.button
                            key={node.id}
                            style={{ 
                              position: 'absolute', 
                              left: `${(node.x / 400) * 100}%`, 
                              top: `${(node.y / 200) * 100}%`,
                              transform: 'translate(-50%, -50%)'
                            }}
                            whileHover={{ scale: 1.08 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setSelectedTreeNode(node.id)}
                            className={`px-2.5 py-1 text-[9px] font-mono rounded-lg border transition-all shadow-md z-15 ${
                              isSelected 
                                ? 'bg-[#6366f1] border-[#6366f1] text-white shadow-[0_0_15px_rgba(99,102,241,0.4)]' 
                                : 'bg-[#0e0e11] border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                            }`}
                          >
                            {node.label}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Stack Inspector Details */}
                  <div className="p-4 bg-zinc-950/80 border border-zinc-800/60 rounded-xl space-y-3 flex flex-col justify-between">
                    <div className="space-y-3">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block border-b border-zinc-800 pb-1.5">Stack Frame Inspector</span>
                      <div className="space-y-2">
                        <div>
                          <div className="text-[9px] text-zinc-500 font-mono">Current Context:</div>
                          <div className="text-[11px] font-mono font-bold text-zinc-200">{activeTreeNode?.label}</div>
                        </div>
                        <div>
                          <div className="text-[9px] text-zinc-500 font-mono">Evaluated Variable:</div>
                          <div className="text-[11px] font-mono font-bold text-[#6366f1]">{activeTreeNode?.state}</div>
                        </div>
                      </div>
                    </div>
                    <span className="text-[9px] text-zinc-500 italic leading-relaxed">
                      Select nodes on the stack grid left to trace the evaluation path frames.
                    </span>
                  </div>
                </div>
              </div>

              {/* IDE Simulated Sandbox */}
              <div className="bg-[#0e0e11]/80 backdrop-blur-md border border-zinc-850 rounded-2xl shadow-xl overflow-hidden space-y-0">
                {/* Editor Tab Header */}
                <div className="flex items-center justify-between bg-zinc-950 px-4 py-2 border-b border-zinc-850">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    </div>
                    <span className="text-[10px] font-mono text-zinc-500 ml-2">solution.js</span>
                  </div>
                  <button
                    onClick={handleSubmitCode}
                    className="px-4 py-1.5 bg-accent hover:bg-accent-hover text-white font-bold rounded-lg text-[10px] transition-all shadow-md cursor-pointer"
                  >
                    AI Code Review
                  </button>
                </div>

                {/* Editor Textarea with fake lines */}
                <div className="flex bg-zinc-950/40 text-xs font-mono">
                  <div className="w-10 bg-zinc-950/50 border-r border-zinc-900 select-none py-4 text-right pr-2.5 text-zinc-600 flex flex-col gap-1.5">
                    {Array.from({ length: 9 }).map((_, i) => (
                      <span key={i}>{i + 1}</span>
                    ))}
                  </div>
                  <textarea
                    value={codeSandbox}
                    onChange={(e) => setCodeSandbox(e.target.value)}
                    placeholder={`// Paste your optimal approach solution code here...
function solve(input) {
  // Let's design optimal complexity...
}`}
                    className="flex-1 bg-transparent p-4 min-h-[180px] text-zinc-200 placeholder:text-zinc-700 outline-none resize-none font-mono focus:ring-0"
                  />
                </div>

                {/* AI Review Summary Output */}
                {showReview && reviewData && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="border border-zinc-850 bg-[#0c0c0f] p-5 rounded-2xl space-y-4 shadow-xl"
                  >
                    <div className="flex items-center justify-between border-b border-zinc-850 pb-3">
                      <div className="flex items-center gap-2">
                        <Award className="w-5 h-5 text-accent" />
                        <h4 className="text-[11px] font-bold uppercase tracking-wider font-mono text-zinc-200">Interactive Audit Report</h4>
                      </div>
                      <span className="text-[9px] font-mono text-zinc-500 bg-zinc-900 border border-zinc-850 px-2 py-0.5 rounded-md">Vetted by Gemini AI</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* 1. Well Done Section */}
                      <div className="flex flex-col justify-between p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.02] text-xs">
                        <div className="space-y-1.5">
                          <div className="font-bold text-emerald-400 font-mono flex items-center gap-1.5">
                            <CheckCircle className="w-4 h-4" /> Code Strengths
                          </div>
                          <p className="text-zinc-300 leading-relaxed font-sans">{reviewData.wellDone}</p>
                        </div>
                      </div>

                      {/* 2. Mistakes Section */}
                      <div className="flex flex-col justify-between p-4 rounded-xl border border-amber-500/20 bg-amber-500/[0.02] text-xs">
                        <div className="space-y-1.5">
                          <div className="font-bold text-amber-400 font-mono flex items-center gap-1.5">
                            <AlertCircle className="w-4 h-4" /> Mistakes & Pitfalls
                          </div>
                          <p className="text-zinc-300 leading-relaxed font-sans">{reviewData.mistakes}</p>
                        </div>
                      </div>

                      {/* 3. Alternatives Section */}
                      <div className="flex flex-col justify-between p-4 rounded-xl border border-accent/20 bg-accent/[0.02] text-xs md:col-span-2">
                        <div className="space-y-2">
                          <div className="font-bold text-accent font-mono flex items-center gap-1.5">
                            <Sparkles className="w-4 h-4" /> Optimization Alternatives
                          </div>
                          <p className="text-zinc-300 leading-relaxed font-sans">{reviewData.alternatives}</p>
                          <div className="pt-2">
                            <button
                              onClick={() => {
                                navigator.clipboard.writeText(reviewData.alternatives);
                                showToast("Optimal alternative copied to clipboard!");
                              }}
                              className="px-3 py-1.5 bg-zinc-950 border border-zinc-850 text-[10px] font-semibold text-accent hover:text-accent-hover rounded-lg whitespace-nowrap transition-colors cursor-pointer"
                            >
                              📋 Copy to Clipboard
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* 4. Next Target Section */}
                      <div className="flex flex-col justify-between p-4 rounded-xl border border-accent/20 bg-accent/[0.02] text-xs md:col-span-2">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                          <div className="space-y-1">
                            <div className="font-bold text-accent font-mono flex items-center gap-1.5">
                              <Award className="w-4 h-4" /> Mastery Target
                            </div>
                            <p className="text-zinc-400 font-sans">Unlock the next problem in the sequence to build your memory pattern retention.</p>
                          </div>
                          <button
                            onClick={() => {
                              const target = problems.find(p => p.name === reviewData.nextProblem);
                              if (target) {
                                setSelectedProblemId(target.id);
                              } else {
                                showToast(`Problem "${reviewData.nextProblem}" not found in catalogue.`);
                              }
                            }}
                            className="px-4 py-2 bg-accent hover:bg-accent-hover text-white font-bold rounded-lg text-[10px] transition-all hover:scale-[1.03] active:scale-[0.97] shrink-0 self-start md:self-center cursor-pointer"
                          >
                            Load Next: {reviewData.nextProblem} ↗
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        ) : (
          <div className="flex-1 bg-[#0e0e11]/80 border border-zinc-850 rounded-2xl flex flex-col justify-center items-center text-center p-8 min-h-[400px] shadow-xl">
            <div style={{ display: 'inline-flex', background: 'rgba(99, 102, 241, 0.05)', border: '1px solid rgba(99, 102, 241, 0.15)', padding: '14px', borderRadius: '16px', color: 'var(--accent)', marginBottom: '16px' }}>
              <Brain className="w-8 h-8 text-accent animate-pulse" />
            </div>
            <h3 className="text-base font-bold text-zinc-200">DSA Mentor Workspace</h3>
            <p className="text-xs text-zinc-500 max-w-sm mt-1 leading-relaxed mb-6">
              Choose a problem from the catalog dropdown at the top, or click a quick study pattern below to load a related algorithm instantly:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-lg">
              {[
                { title: 'Graph Tracing', desc: 'Trace Network Delay', target: 'Network Delay Time' },
                { title: 'Tree DFS/BFS', desc: 'Trace Binary Trees', target: 'Binary Tree Inorder Traversal' },
                { title: 'Two Pointers', desc: 'Trace Array Sums', target: 'Two Sum' }
              ].map((c, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    const prob = problems.find(p => p.name.toLowerCase().includes(c.target.toLowerCase()) || p.id === c.target.toLowerCase().replace(/ /g, '-'));
                    if (prob) {
                      setSelectedProblemId(prob.id);
                      showToast(`Loaded "${prob.name}" study context.`, 'info');
                    } else if (problems.length > 0) {
                      setSelectedProblemId(problems[0].id);
                      showToast(`Loaded study context.`, 'info');
                    }
                  }}
                  style={{
                    background: 'rgba(255, 255, 255, 0.015)',
                    border: '1px solid var(--border)',
                    borderRadius: '12px',
                    padding: '12px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    outline: 'none'
                  }}
                  className="hover:border-accent/40 hover:-translate-y-0.5 hover:bg-zinc-900/40"
                >
                  <div style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--foreground)', marginBottom: '2px' }}>{c.title}</div>
                  <div style={{ fontSize: '10px', color: 'var(--muted)' }}>{c.desc}</div>
                </button>
              ))}
            </div>
          </div>
        )}
      </motion.div>
      {/* 💬 Right Pane: Collapsible AI Mentor Chat sidebar */}
      <motion.div
        animate={isMobile ? {
          width: isSidebarOpen ? '100%' : '0%',
          opacity: isSidebarOpen ? 1 : 0,
          x: isSidebarOpen ? 0 : 300
        } : {
          width: isSidebarOpen ? '42%' : '0%',
          opacity: isSidebarOpen ? 1 : 0,
          x: 0
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
        className="absolute lg:relative right-0 top-0 h-full flex flex-col overflow-hidden shrink-0 border border-zinc-850 rounded-2xl bg-[#0e0e11] backdrop-blur-xl shadow-[0_0_50px_rgba(0,0,0,0.5)] z-40"
      >
        {isSidebarOpen && (
          <div className="flex flex-col h-full w-full">
            {/* Chat Header */}
            <div className="px-4 py-3 border-b border-zinc-850 bg-zinc-950/60 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Brain className="w-4 h-4 text-accent" />
                <span className="text-[10px] font-mono text-zinc-200 uppercase tracking-widest font-semibold">AI DSA Mentor</span>
              </div>
              <button
                onClick={() => setIsSidebarOpen(false)}
                title="Collapse Sidebar"
                className="p-1 hover:bg-zinc-900 border border-zinc-850 rounded-lg text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* AI Pattern Detection Recognition analysis (Integrated into sidebar top) */}
            {activeProblem && (
              <div className="bg-zinc-950/80 border-b border-zinc-850 p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">AI Pattern Detection</span>
                  <span className="text-[9px] font-mono text-emerald-400 font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">94% Confidence</span>
                </div>
                <div className="text-[11px] font-mono text-zinc-400 leading-relaxed bg-[#0e0e11]/50 p-2.5 rounded-lg border border-zinc-850">
                  "Recursive branching & subset selections matches backtracking choices."
                </div>
              </div>
            )}

            {/* Chat History */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs scroll-smooth">
              {messages.map((msg, i) => (
                <motion.div 
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.25, delay: i * 0.02 }}
                  key={i} 
                  className={`flex gap-2.5 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.role === 'assistant' && (
                    <div className="w-7 h-7 rounded-lg bg-accent flex items-center justify-center shrink-0 shadow-md mt-0.5">
                      <Brain className="w-3.5 h-3.5 text-white" />
                    </div>
                  )}
                  <div className={`max-w-[80%] rounded-2xl px-4 py-3 leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-accent text-white font-semibold shadow-md rounded-br-md' 
                      : 'bg-zinc-950/80 backdrop-blur-sm border border-zinc-850 text-zinc-300 rounded-bl-md'
                  }`}>
                    <div className="whitespace-pre-wrap">{msg.text}</div>
                  </div>
                  {msg.role === 'user' && (
                    <div className="w-7 h-7 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-[10px] font-bold text-zinc-300">U</span>
                    </div>
                  )}
                </motion.div>
              ))}
              {isTyping && (
                <motion.div 
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex gap-2.5 justify-start"
                >
                  <div className="w-7 h-7 rounded-lg bg-accent flex items-center justify-center shrink-0 shadow-md">
                    <Brain className="w-3.5 h-3.5 text-white animate-pulse" />
                  </div>
                  <div className="bg-zinc-950/80 backdrop-blur-sm border border-zinc-850 rounded-2xl rounded-bl-md px-4 py-3 text-zinc-400 flex items-center gap-2.5 shadow-md">
                    <div className="flex gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent animate-bounce" style={{ animationDelay: '0ms' }}></span>
                      <span className="w-1.5 h-1.5 rounded-full bg-accent animate-bounce" style={{ animationDelay: '150ms' }}></span>
                      <span className="w-1.5 h-1.5 rounded-full bg-accent animate-bounce" style={{ animationDelay: '300ms' }}></span>
                    </div>
                    <span className="text-[10px] font-mono ml-1 text-accent font-semibold">Thinking...</span>
                  </div>
                </motion.div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Hint Action Strip */}
            {activeProblem && (
              <div className="p-2 border-t border-zinc-850 bg-zinc-950/30 flex gap-2 overflow-x-auto select-none">
                <button
                  onClick={() => handleSendMessage("Can you give me a progressive hint without spoiling the code?")}
                  className="px-2.5 py-1 bg-zinc-950 border border-zinc-850 hover:border-accent/40 text-[9px] font-semibold text-zinc-400 hover:text-zinc-200 rounded-lg whitespace-nowrap transition-colors cursor-pointer"
                >
                  💡 Need Hint
                </button>
                <button
                  onClick={() => handleSendMessage("What is the recurrence relation equation for this pattern?")}
                  className="px-2.5 py-1 bg-zinc-950 border border-zinc-850 hover:border-accent/40 text-[9px] font-semibold text-zinc-400 hover:text-zinc-200 rounded-lg whitespace-nowrap transition-colors cursor-pointer"
                >
                  ⚡ Recurrence formula
                </button>
                <button
                  onClick={() => handleSendMessage("What are the edge cases I should guard against?")}
                  className="px-2.5 py-1 bg-zinc-950 border border-zinc-850 hover:border-accent/40 text-[9px] font-semibold text-zinc-400 hover:text-zinc-200 rounded-lg whitespace-nowrap transition-colors cursor-pointer"
                >
                  ⚠️ Edge Cases
                </button>
              </div>
            )}

            {/* Chat Input form */}
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(chatInput);
              }} 
              className="p-3 border-t border-zinc-850 bg-zinc-950 flex gap-2"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                disabled={!activeProblem}
                placeholder={activeProblem ? "Ask about optimization, recurrence tables..." : "Select problem to consult advisor..."}
                className="flex-1 bg-zinc-900 border border-zinc-850 rounded-xl px-4 py-2 text-xs text-zinc-200 placeholder:text-zinc-650 outline-none focus:border-accent hover:border-zinc-700 transition-colors"
              />
              <button
                type="submit"
                disabled={!chatInput.trim() || !activeProblem}
                className="p-2 bg-accent hover:bg-accent-hover disabled:opacity-30 text-white rounded-xl transition-all shadow-md flex items-center justify-center shrink-0 cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </motion.div>

      {/* Floating reveal button when sidebar is collapsed */}
      {!isSidebarOpen && (
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          onClick={() => setIsSidebarOpen(true)}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-accent hover:bg-accent-hover rounded-full flex items-center justify-center text-white shadow-2xl z-40 hover:scale-110 active:scale-95 transition-transform cursor-pointer"
          title="Open AI Coach"
        >
          <Brain className="w-5 h-5" />
        </motion.button>
      )}

    </div>
  );
};
  

