import React, { useState, useEffect, useRef, useMemo } from 'react';
import type { ProblemItem } from '../data/dsaData';
import { PROBLEM_LINKS } from '../data/dsaData';
import { parseMarkdown } from '../utils/markdown';
import { supabase } from '../services/supabase';
import { FileText, Eye, Code, Brain, ArrowRight, Sparkles, Check, X, Copy, Star, Clock, Flame } from 'lucide-react';
import { motion } from 'framer-motion';

function highlightJS(code: string): string {
  if (!code) return '';
  let html = code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  const comments: string[] = [];
  const strings: string[] = [];

  // Protect comments
  html = html.replace(/(\/\/.*|\/\*[\s\S]*?\*\/)/g, (match) => {
    comments.push(`<span style="color: #6a9955; font-style: italic;">${match}</span>`);
    return `___COMMENT_PLACEHOLDER_${comments.length - 1}___`;
  });

  // Protect strings
  html = html.replace(/(["'`])(?:\\.|[^\\])*?\1/g, (match) => {
    strings.push(`<span style="color: #ce9178;">${match}</span>`);
    return `___STRING_PLACEHOLDER_${strings.length - 1}___`;
  });

  // Highlight keywords
  const keywords = /\b(function|const|let|var|return|for|while|if|else|class|new|break|continue|true|false|null|undefined|import|from|export|default|async|await|try|catch)\b/g;
  html = html.replace(keywords, '<span style="color: #569cd6; font-weight: bold;">$&</span>');

  // Highlight standard built-ins and custom methods
  const builtins = /\b(console|log|push|pop|solve|shift|unshift|Map|Set|Array|Math|min|max)\b/g;
  html = html.replace(builtins, '<span style="color: #dcdcaa;">$&</span>');

  // Highlight numeric values
  html = html.replace(/\b(\d+)\b/g, '<span style="color: #b5cea8;">$&</span>');

  // Restore protected strings
  strings.forEach((strHtml, index) => {
    html = html.replace(`___STRING_PLACEHOLDER_${index}___`, strHtml);
  });

  // Restore protected comments
  comments.forEach((commentHtml, index) => {
    html = html.replace(`___COMMENT_PLACEHOLDER_${index}___`, commentHtml);
  });

  return html;
}

interface WorkspaceProps {
  title: string;
  sections: { title: string; problems: ProblemItem[] }[];
  activeSectionIndex: number;
  setActiveSectionIndex: (idx: number) => void;
  activeProblemId: string | null;
  setActiveProblemId: (id: string | null) => void;
  solvedIds: Set<string>;
  toggleSolved: (id: string) => void;
  starredIds: Set<string>;
  toggleStarred: (id: string) => void;
  searchQuery: string;
  filterDiff: string | null;
  geminiApiKey: string;
  geminiModel: string;
  showToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
  solvedDates: Record<string, string>;
  layoutPreset: 'learning' | 'coding' | 'revision' | 'interview' | 'focus';
  setLayoutPreset: (preset: 'learning' | 'coding' | 'revision' | 'interview' | 'focus') => void;
}

export const Workspace: React.FC<WorkspaceProps> = ({
  title,
  sections,
  activeSectionIndex,
  setActiveSectionIndex,
  activeProblemId,
  setActiveProblemId,
  solvedIds,
  toggleSolved,
  starredIds,
  toggleStarred,
  searchQuery,
  filterDiff,
  geminiApiKey,
  geminiModel,
  showToast,
  solvedDates,
  layoutPreset,
  setLayoutPreset,
}) => {
  const [activeDetailsTab, setActiveDetailsTab] = useState<'preview' | 'code' | 'notes' | 'ai'>('preview');
  const [noteText, setNoteText] = useState('');
  const [codeText, setCodeText] = useState('');
  const [sandboxMode, setSandboxMode] = useState<'edit' | 'preview'>('edit');
  const [copiedCode, setCopiedCode] = useState(false);

  // AI Mentor 2.0 Sub-states
  const [aiMentorSubTab, setAiMentorSubTab] = useState<'chat' | 'hints' | 'dryrun' | 'complexity' | 'summary'>('chat');
  const [aiHints, setAiHints] = useState<string[]>([]);
  const [unlockedHintLevel, setUnlockedHintLevel] = useState<number>(0);
  const [aiDryRun, setAiDryRun] = useState<string>('');
  const [aiComplexity, setAiComplexity] = useState<string>('');
  const [aiSummary, setAiSummary] = useState<string>('');
  
  // Learning Panel Resizing states
  const [panelWidth, setPanelWidth] = useState<number>(() => {
    const saved = localStorage.getItem('dsa_panel_width');
    return saved ? parseInt(saved, 10) : 480;
  });
  const [isResizing, setIsResizing] = useState(false);
  const [panelCollapsed, setPanelCollapsed] = useState(false);

  // AI Mentor chat states
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; text: string }[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // AI Document guide state
  const [isGeneratingGuide, setIsGeneratingGuide] = useState(false);

  // Auto-scroll chat to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Load notes, code and reset AI chat when problem changes
  useEffect(() => {
    if (activeProblemId) {
      const savedNote = localStorage.getItem(`dsa_notes_${activeProblemId}`) || '';
      const savedCode = localStorage.getItem(`dsa_code_${activeProblemId}`) || '';
      setNoteText(savedNote);
      setCodeText(savedCode);
      setPanelCollapsed(false); // Automatically expand the panel when a problem is selected

      const allProbs = sections.flatMap(s => s.problems);
      const p = allProbs.find(prob => prob.id === activeProblemId);
      if (p) {
        setMessages([
          {
            role: 'assistant',
            text: `Greetings! I've loaded "${p.name}". Let's trace this step-by-step. Before writing code, how would you approach this problem? Let me know if you need a hint, time complexity analysis, or optimal template.`
          }
        ]);
      }
    }
  }, [activeProblemId, sections]);

  // Drag resizing helper effect
  useEffect(() => {
    if (!isResizing) return;
    const handleMouseMove = (e: MouseEvent) => {
      const newWidth = window.innerWidth - e.clientX;
      if (newWidth > 320 && newWidth < window.innerWidth * 0.75) {
        setPanelWidth(newWidth);
        localStorage.setItem('dsa_panel_width', String(newWidth));
      }
    };
    const handleMouseUp = () => {
      setIsResizing(false);
      document.body.style.cursor = 'default';
      document.body.style.userSelect = 'auto';
    };
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing]);

  // Empty state handling
  if (sections.length === 0) {
    return (
      <div className="empty-state" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--muted)' }}>
        <div className="icon" style={{ fontSize: '2rem', marginBottom: '12px' }}>📁</div>
        <p>No sections found for this tab.</p>
      </div>
    );
  }

  const normalizedSectionIndex = activeSectionIndex >= sections.length ? 0 : activeSectionIndex;
  const activeSection = sections[normalizedSectionIndex];

  // Filter problems in active section
  const rawProblems = activeSection ? activeSection.problems : [];
  const filteredProblems = rawProblems.filter(p => {
    if (filterDiff && p.diff !== filterDiff) return false;
    if (searchQuery && !p.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  // Keyboard navigation for Workspace checklist
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA') {
        return;
      }

      const activeIdx = filteredProblems.findIndex(p => p.id === activeProblemId);

      if (e.key === 'ArrowDown' || e.key === 'j') {
        e.preventDefault();
        const nextIdx = activeIdx < filteredProblems.length - 1 ? activeIdx + 1 : 0;
        if (filteredProblems[nextIdx]) {
          setActiveProblemId(filteredProblems[nextIdx].id);
        }
      } else if (e.key === 'ArrowUp' || e.key === 'k') {
        e.preventDefault();
        const prevIdx = activeIdx > 0 ? activeIdx - 1 : filteredProblems.length - 1;
        if (filteredProblems[prevIdx]) {
          setActiveProblemId(filteredProblems[prevIdx].id);
        }
      } else if (e.key === 'c' || e.key === 'x') {
        if (activeProblemId) {
          e.preventDefault();
          toggleSolved(activeProblemId);
          const p = filteredProblems.find(item => item.id === activeProblemId);
          if (p) {
            const isSolved = solvedIds.has(activeProblemId);
            showToast(`${isSolved ? 'Marked unsolved' : 'Solved'} problem: ${p.name}`, 'success');
          }
        }
      } else if (e.key === 's') {
        if (activeProblemId) {
          e.preventDefault();
          toggleStarred(activeProblemId);
          const p = filteredProblems.find(item => item.id === activeProblemId);
          if (p) {
            const isStarred = starredIds.has(activeProblemId);
            showToast(`${isStarred ? 'Removed bookmark' : 'Bookmarked'} problem: ${p.name}`, 'info');
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [filteredProblems, activeProblemId, setActiveProblemId, toggleSolved, toggleStarred, solvedIds, starredIds, showToast]);


  // Dynamic streakDays calculation inside Workspace
  const streakDays = useMemo(() => {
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

  // Dynamic "Next Up" unsolved problem selection
  const nextProblemToLearn = useMemo(() => {
    if (sections.length === 0) return null;
    
    // 1. Search active section first
    const unsolvedInActive = activeSection?.problems.find(p => !solvedIds.has(p.id));
    if (unsolvedInActive) {
      return {
        problem: unsolvedInActive,
        sectionTitle: activeSection.title,
        sectionIndex: normalizedSectionIndex
      };
    }
    
    // 2. Search other sections in order
    for (let i = 0; i < sections.length; i++) {
      const sec = sections[i];
      const unsolved = sec.problems.find(p => !solvedIds.has(p.id));
      if (unsolved) {
        return {
          problem: unsolved,
          sectionTitle: sec.title,
          sectionIndex: i
        };
      }
    }
    return null;
  }, [sections, activeSection, normalizedSectionIndex, solvedIds]);

  // Let's compute overall sheet variables:
  const sheetTotalProblems = useMemo(() => sections.reduce((sum, s) => sum + s.problems.length, 0), [sections]);
  const sheetSolvedCount = useMemo(() => sections.reduce((sum, s) => sum + s.problems.filter(p => solvedIds.has(p.id)).length, 0), [sections, solvedIds]);
  const sheetUnsolvedCount = sheetTotalProblems - sheetSolvedCount;
  const sheetEstHrs = Math.floor((sheetUnsolvedCount * 25) / 60);
  const sheetProgressPct = sheetTotalProblems > 0 ? Math.round((sheetSolvedCount / sheetTotalProblems) * 100) : 0;

  const isFocusMode = useMemo(() => layoutPreset === 'focus', [layoutPreset]);

  const renderWorkspaceHero = () => {
    return (
      <div className="workspace-hero-container grid grid-cols-1 md:grid-cols-3 gap-space-6 p-space-6 rounded-dialog border border-border bg-gradient-to-br from-surface to-background/30 shadow-floating relative overflow-hidden select-none mb-space-2">
        {/* Glow effect */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-[80px] pointer-events-none" />

        {/* Title column */}
        <div className="flex flex-col justify-between gap-space-3 md:col-span-2 border-b md:border-b-0 md:border-r border-border pb-space-4 md:pb-0 md:pr-space-6">
          <div>
            <span className="text-[10px] text-accent font-bold uppercase tracking-wider font-mono">Roadmap Workspace</span>
            <h2 className="text-h2 font-bold text-foreground m-0 tracking-tight">{title}</h2>
            <p className="text-small text-muted leading-relaxed m-0 mt-space-1 max-w-[480px]">
              Track your steps, visualize progress, and complete algorithmic checklists with automated AI assistant mentorship.
            </p>
          </div>
          
          <div className="flex items-center gap-space-3 flex-wrap">
            <div className="flex items-center gap-space-2 bg-accent/5 border border-accent/20 rounded-button px-space-3 py-space-1">
              <Flame size={12} className="text-accent" />
              <span className="text-caption font-bold text-foreground">{streakDays} Day Streak</span>
            </div>
            <div className="flex items-center gap-space-2 bg-white/[0.02] border border-border rounded-button px-space-3 py-space-1">
              <Clock size={12} className="text-muted-foreground" />
              <span className="text-caption text-muted">{sheetUnsolvedCount > 0 ? `${sheetEstHrs}h remaining` : 'Done'}</span>
            </div>
            <div className="flex items-center gap-space-2 bg-white/[0.02] border border-border rounded-button px-space-3 py-space-1">
              <span className="text-caption text-muted">Overall Completion: <b>{sheetSolvedCount}/{sheetTotalProblems} ({sheetProgressPct}%)</b></span>
            </div>
          </div>
        </div>

        {/* Recommended next problem CTA column */}
        <div className="flex flex-col justify-between gap-space-3 md:col-span-1">
          <div>
            <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider font-mono block mb-space-1">What to study next?</span>
            {nextProblemToLearn ? (
              <div className="flex flex-col gap-0.5">
                <span className="text-small font-bold text-foreground leading-snug">
                  {nextProblemToLearn.problem.name}
                </span>
                <span className="text-caption text-muted">
                  {nextProblemToLearn.sectionTitle} • <span className={
                    nextProblemToLearn.problem.diff === 'Easy' ? 'text-success' :
                    nextProblemToLearn.problem.diff === 'Medium' ? 'text-warning' : 'text-danger'
                  }>{nextProblemToLearn.problem.diff}</span>
                </span>
              </div>
            ) : (
              <span className="text-small text-success font-semibold flex items-center gap-1">✓ Roadmap Completed!</span>
            )}
          </div>

          {nextProblemToLearn && (
            <button
              onClick={() => {
                setActiveSectionIndex(nextProblemToLearn.sectionIndex);
                setActiveProblemId(nextProblemToLearn.problem.id);
              }}
              className="w-full bg-accent text-accent-foreground hover:bg-accent-hover active:scale-98 transition-all py-space-2 rounded-button text-caption font-bold cursor-pointer flex items-center justify-center gap-space-2 shadow-glow border-none outline-none animate-pulse"
            >
              Solve & Learn <ArrowRight size={12} />
            </button>
          )}
        </div>
      </div>
    );
  };

  const renderActiveStageOverview = () => {
    if (!activeSection) return null;

    // Calculate counts
    const total = activeSection.problems.length;
    const solved = activeSection.problems.filter(p => solvedIds.has(p.id)).length;
    const pct = total > 0 ? Math.round((solved / total) * 100) : 0;
    const remaining = total - solved;

    const sEasy = activeSection.problems.filter(p => p.diff === 'Easy').length;
    const sMed = activeSection.problems.filter(p => p.diff === 'Medium').length;
    const sHard = activeSection.problems.filter(p => p.diff === 'Hard').length;

    // Next unsolved problem in this active stage
    const nextProblemInStage = activeSection.problems.find(p => !solvedIds.has(p.id));

    return (
      <div className="stage-overview-panel p-space-6 rounded-card border border-border bg-surface/30 backdrop-blur-sm flex flex-col gap-space-4 mb-space-2 select-none">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-space-3">
          <div>
            <span className="text-[10px] text-accent font-bold uppercase tracking-wider font-mono">Active Stage 0{normalizedSectionIndex + 1}</span>
            <h3 className="text-h3 font-bold text-foreground m-0">{activeSection.title}</h3>
          </div>
          <div className="sm:text-right">
             <span className="text-caption text-muted block font-medium">Stage Progress</span>
             <span className="text-small font-bold text-foreground">
               {solved} <span className="text-caption font-normal text-muted">/ {total} solved ({pct}%)</span>
             </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-white/[0.02] border border-border h-1.5 rounded-full overflow-hidden">
          <div 
            className="bg-accent h-full rounded-full transition-all duration-medium ease-standard"
            style={{ width: `${pct}%` }}
          />
        </div>

        {/* Detailed stats grids */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-4 border-t border-border/50 pt-space-4 mt-space-1">
          {/* Diff Distribution */}
          <div className="flex flex-col gap-1">
            <span className="text-caption text-muted font-semibold uppercase font-mono tracking-wider">Difficulty Distribution</span>
            <div className="flex items-center gap-space-2 text-small">
              {sEasy > 0 && <span className="text-success font-medium">{sEasy} Easy</span>}
              {sEasy > 0 && (sMed > 0 || sHard > 0) && <span className="text-muted-foreground">•</span>}
              {sMed > 0 && <span className="text-warning font-medium">{sMed} Med</span>}
              {sMed > 0 && sHard > 0 && <span className="text-muted-foreground">•</span>}
              {sHard > 0 && <span className="text-danger font-medium">{sHard} Hard</span>}
            </div>
          </div>

          {/* Next problem in stage */}
          <div className="flex flex-col gap-1">
            <span className="text-caption text-muted font-semibold uppercase font-mono tracking-wider">Next Problem In Stage</span>
            {nextProblemInStage ? (
              <button
                onClick={() => setActiveProblemId(nextProblemInStage.id)}
                className="text-small text-foreground font-bold hover:text-accent transition-colors text-left bg-transparent border-none p-0 outline-none cursor-pointer w-fit"
              >
                🎯 {nextProblemInStage.name}
              </button>
            ) : (
              <span className="text-small text-success font-semibold flex items-center gap-1">✓ Stage Completed!</span>
            )}
          </div>

          {/* Time remaining */}
          <div className="flex flex-col gap-1">
            <span className="text-caption text-muted font-semibold uppercase font-mono tracking-wider">Est. Remaining Time</span>
            <div className="flex items-center gap-space-2 text-small font-bold text-foreground">
              <Clock size={12} className="text-muted-foreground" />
              <span>
                {remaining > 0 ? `${Math.floor((remaining * 25) / 60)}h ${(remaining * 25) % 60}m` : 'Completed'}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // AI Mentor Chat submit handler
  const handleSendChatMessage = async () => {
    if (!chatInput.trim() || !activeProblemId) return;
    const userText = chatInput;
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setChatInput('');
    setIsTyping(true);

    const allProbs = sections.flatMap(s => s.problems);
    const p = allProbs.find(prob => prob.id === activeProblemId);
    if (!p) return;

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
          topic: p.tags || title,
          problemName: p.name,
          problemDescription: p.note || `Solving ${p.name} on LeetCode/GFG.`,
          userMessage: userText,
          history: messages.map(m => ({ role: m.role === 'user' ? 'user' : 'model', text: m.text })),
          isIntroduction: false,
          model: geminiModel
        })
      });

      if (res.ok) {
        const data = await res.json();
        const replyText = data.reply || "";

        // Extract hints
        const hints: string[] = [];
        for (let level = 1; level <= 6; level++) {
          const match = replyText.match(new RegExp(`<hint_${level}>([\\s\\S]*?)<\\/hint_${level}>`));
          if (match) {
            hints.push(match[1].trim());
          }
        }
        
        // Extract dry run
        const dryRunMatch = replyText.match(/<dry_run>([\s\S]*?)<\/dry_run>/);
        // Extract complexity
        const complexityMatch = replyText.match(/<complexity>([\s\S]*?)<\/complexity>/);
        // Extract summary
        const summaryMatch = replyText.match(/<summary>([\s\S]*?)<\/summary>/);

        const cleanText = replyText
          .replace(/<hint_\d>[\s\S]*?<\/hint_\d>/g, '')
          .replace(/<dry_run>[\s\S]*?<\/dry_run>/g, '')
          .replace(/<complexity>[\s\S]*?<\/complexity>/g, '')
          .replace(/<summary>[\s\S]*?<\/summary>/g, '')
          .trim();

        if (hints.length > 0) {
          setAiHints(hints);
          setUnlockedHintLevel(1);
        }
        if (dryRunMatch) setAiDryRun(dryRunMatch[1].trim());
        if (complexityMatch) setAiComplexity(complexityMatch[1].trim());
        if (summaryMatch) setAiSummary(summaryMatch[1].trim());

        setMessages(prev => [...prev, { role: 'assistant', text: cleanText || "Let's whiteboard the brute force complexity first." }]);
      } else {
        throw new Error("Proxy error");
      }
    } catch (err) {
      console.warn("AI Coach offline or error. Replying with mock mentor templates.", err);
      setTimeout(() => {
        const mockReply = `I've analyzed "${p.name}". I've initialized some Socratic study items inside the tabs above to help you solve this!
To start, let's look at the constraints:
1. What is the maximum size of input data?
2. What are the edge cases (empty array, null elements)?

Let's discuss. What is the brute force approach for this?

<hint_1>Level 1: Focus on the constraints. Can we do this in linear time?</hint_1>
<hint_2>Level 2: This is a classic Two Pointer problem or Sliding Window optimization.</hint_2>
<hint_3>Level 3: HashMap or Array tracking would improve lookup times to O(1).</hint_3>
<hint_4>Level 4: Track the left boundary and expand the right boundary sequentially.</hint_4>
<hint_5>Level 5: 
\`\`\`
l = 0
for r in range(len):
   update(state)
   while invalid:
       shrink(l)
\`\`\`</hint_5>
<hint_6>Level 6: Full Linear complexity algorithm using hash key index mapping.</hint_6>

<dry_run>
| Step | Pointer L | Pointer R | Current State | Action |
|---|---|---|---|---|
| 0 | 0 | 0 | [2] | Expand |
| 1 | 0 | 1 | [2, 7] | Solved! |
</dry_run>

<complexity>
- **Target Time Complexity**: O(N)
- **Target Space Complexity**: O(N) or O(1)
- **Trade-offs**: Time optimized to linear lookup, at the cost of O(N) space map.
</complexity>

<summary>
- **Key Takeaway**: Sliding window shrinks dynamically on invalid criteria.
- **Pattern**: Two-pointers / Shrinking window.
- **Mistakes to avoid**: Off-by-one pointer increments.
</summary>`;

        const hints: string[] = [];
        for (let level = 1; level <= 6; level++) {
          const match = mockReply.match(new RegExp(`<hint_${level}>([\\s\\S]*?)<\\/hint_${level}>`));
          if (match) hints.push(match[1].trim());
        }
        const dryRunMatch = mockReply.match(/<dry_run>([\s\S]*?)<\/dry_run>/);
        const complexityMatch = mockReply.match(/<complexity>([\s\S]*?)<\/complexity>/);
        const summaryMatch = mockReply.match(/<summary>([\s\S]*?)<\/summary>/);

        const cleanText = mockReply
          .replace(/<hint_\d>[\s\S]*?<\/hint_\d>/g, '')
          .replace(/<dry_run>[\s\S]*?<\/dry_run>/g, '')
          .replace(/<complexity>[\s\S]*?<\/complexity>/g, '')
          .replace(/<summary>[\s\S]*?<\/summary>/g, '')
          .trim();

        if (hints.length > 0) {
          setAiHints(hints);
          setUnlockedHintLevel(1);
        }
        if (dryRunMatch) setAiDryRun(dryRunMatch[1].trim());
        if (complexityMatch) setAiComplexity(complexityMatch[1].trim());
        if (summaryMatch) setAiSummary(summaryMatch[1].trim());

        setMessages(prev => [...prev, { role: 'assistant', text: cleanText }]);
      }, 800);
    } finally {
      setIsTyping(false);
    }
  };

  // Generate AI Documentation guide template
  const handleGenerateAIDocs = async () => {
    if (!activeProblemId) return;
    const allProbs = sections.flatMap(s => s.problems);
    const p = allProbs.find(prob => prob.id === activeProblemId);
    if (!p) return;

    setIsGeneratingGuide(true);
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
          topic: p.tags || title,
          problemName: p.name,
          problemDescription: `Write a structured documentation study guide for the problem: ${p.name}.`,
          userMessage: `Draft a comprehensive developer-ready study guide in Markdown. Break it down using EXACTLY these headings:
### 📖 Explanation
Explain the problem goal and conceptual overview in plain English.
### 💡 Intuition
Explain the core logical leap or mathematical insight that makes the solution work.
### 🧠 Pattern
State the pattern (e.g. DFS, Sliding Window) and explain how this problem connects to it.
### 🧪 Dry Run
Show a line-by-line step execution tracing a sample input.
### ⚡ Complexity
Details on Time Complexity and Space Complexity with reasoning.`,
          isIntroduction: false,
          model: geminiModel
        })
      });

      if (res.ok) {
        const data = await res.json();
        const docsResult = data.reply || '';
        if (docsResult) {
          setNoteText(docsResult);
          localStorage.setItem(`dsa_notes_${p.id}`, docsResult);
          // Sync with DB if logged in
          if (supabase) {
            const { data: { session } } = await supabase.auth.getSession();
            if (session?.access_token) {
              fetch('http://127.0.0.1:8787/api/db/save-progress', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  'Authorization': `Bearer ${session.access_token}`
                },
                body: JSON.stringify({
                  solvedIds: Array.from(solvedIds),
                  starredIds: Array.from(starredIds),
                  needRevisionIds: [],
                  hardProblems: [],
                  favorites: []
                })
              }).catch(() => {});
            }
          }
        }
      } else {
        throw new Error("Doc generation failed");
      }
    } catch (err) {
      showToast("AI server offline. Added default documentation template to notes.", "error");
      const defaultTemplate = `### 📖 Explanation
A summary of the problem requirements.

### 💡 Intuition
The logic insight to solve the problem.

### 🧠 Pattern
Standard Pattern classification.

### 🧪 Dry Run
Trace details for sample array.

### ⚡ Complexity
- **Time Complexity**: O(N)
- **Space Complexity**: O(1)`;
      setNoteText(defaultTemplate);
      localStorage.setItem(`dsa_notes_${p.id}`, defaultTemplate);
    } finally {
      setIsGeneratingGuide(false);
    }
  };

  // Parse notes content into structured guide components
  const parsedDocs = useMemo(() => {
    if (!noteText.trim()) return null;
    
    // Custom parser to split by standard titles
    const sections = {
      explanation: '',
      intuition: '',
      pattern: '',
      dryRun: '',
      complexity: '',
      general: ''
    };

    const lines = noteText.split('\n');
    let currentKey: keyof typeof sections = 'general';
    let currentContent: string[] = [];

    lines.forEach(line => {
      const normalizedLine = line.toLowerCase().trim();
      if (normalizedLine.includes('explanation')) {
        sections[currentKey] += currentContent.join('\n');
        currentKey = 'explanation';
        currentContent = [];
      } else if (normalizedLine.includes('intuition')) {
        sections[currentKey] += currentContent.join('\n');
        currentKey = 'intuition';
        currentContent = [];
      } else if (normalizedLine.includes('pattern')) {
        sections[currentKey] += currentContent.join('\n');
        currentKey = 'pattern';
        currentContent = [];
      } else if (normalizedLine.includes('dry run') || normalizedLine.includes('dryrun')) {
        sections[currentKey] += currentContent.join('\n');
        currentKey = 'dryRun';
        currentContent = [];
      } else if (normalizedLine.includes('complexity')) {
        sections[currentKey] += currentContent.join('\n');
        currentKey = 'complexity';
        currentContent = [];
      } else {
        currentContent.push(line);
      }
    });
    sections[currentKey] += currentContent.join('\n');

    return sections;
  }, [noteText]);

  // Selected active problem details
  const activeProblem = useMemo(() => {
    if (!activeProblemId) return null;
    return sections.flatMap(s => s.problems).find(p => p.id === activeProblemId) || null;
  }, [activeProblemId, sections]);

  return (
    <div className="workspace-container" style={{ display: 'flex', width: '100%', height: '100%', overflow: 'hidden', position: 'relative' }}>
      <style dangerouslySetInnerHTML={{ __html: `
        /* Premium Layout rules */
        .stage-track {
          display: flex;
          gap: var(--space-3);
          overflow-x: auto;
          padding-bottom: var(--space-2);
          scrollbar-width: thin;
        }
        .stage-card {
          flex-shrink: 0;
          width: 200px;
          background: rgba(255, 255, 255, 0.015);
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          padding: var(--space-3) var(--space-4);
          cursor: pointer;
          transition: all 200ms cubic-bezier(0.16, 1, 0.3, 1);
          user-select: none;
        }
        .stage-card:hover {
          background: rgba(255, 255, 255, 0.04);
          border-color: rgba(255, 255, 255, 0.1);
          transform: translateY(-1.5px);
        }
        .stage-card.active {
          background: rgba(99, 102, 241, 0.04);
          border-color: var(--accent);
          box-shadow: var(--shadow-soft);
        }
        .problems-timeline {
          position: relative;
          padding-left: var(--space-6);
          margin-left: var(--space-3);
          border-left: 1.5px solid var(--border);
        }
        .problem-timeline-node {
          position: relative;
          margin-bottom: var(--space-3);
        }
        .timeline-bullet {
          position: absolute;
          left: -32px;
          top: 50%;
          transform: translateY(-50%);
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: #09090b;
          border: 2px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 180ms cubic-bezier(0.16, 1, 0.3, 1);
          z-index: 10;
        }
        .problem-timeline-node:hover .timeline-bullet {
          border-color: var(--accent);
          transform: translateY(-50%) scale(1.15);
        }
        .problem-timeline-node.solved .timeline-bullet {
          background: var(--easy);
          border-color: var(--easy);
        }
        .problem-timeline-node.active .timeline-bullet {
          background: var(--accent);
          border-color: var(--accent);
          box-shadow: 0 0 10px rgba(99, 102, 241, 0.5);
        }
        .premium-card {
          background: rgba(18, 18, 21, 0.4);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          padding: var(--space-4) var(--space-5);
          display: flex;
          align-items: center;
          justify-content: space-between;
          cursor: pointer;
          transition: all 200ms cubic-bezier(0.16, 1, 0.3, 1);
        }
        .doc-section-card {
          background: rgba(255, 255, 255, 0.01);
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          padding: var(--space-4) var(--space-5);
          margin-bottom: var(--space-4);
          box-shadow: var(--shadow-soft);
        }
        .doc-section-title {
          font-size: var(--font-small);
          font-weight: 700;
          font-family: 'JetBrains Mono', monospace;
          color: var(--accent);
          margin-bottom: var(--space-3);
          display: flex;
          align-items: center;
          gap: var(--space-2);
        }
        .doc-section-body {
          font-size: var(--font-body);
          line-height: var(--line-height);
          color: var(--foreground);
          max-width: 75ch; /* 70-80 chars readable text width */
        }
        .doc-section-body p {
          margin-bottom: var(--space-3);
        }
        .doc-section-body p:last-child {
          margin-bottom: 0;
        }
      `}} />

      {/* ─── PANE 1: Roadmap Workspace (65-70%) ─── */}
      {!isFocusMode && (
        <div 
          className="roadmap-container"
          style={{
            flex: 1,
          height: '100%',
          overflowY: 'auto',
          padding: 'clamp(12px, 3vw, 24px) clamp(16px, 4vw, 36px)',
          display: 'flex',
          flexDirection: 'column',
          gap: '24px',
          background: 'var(--bg)'
        }}
      >
        {/* Consolidated Workspace Hero Section */}
        {renderWorkspaceHero()}

        {/* Stage Navigation Switcher */}
        <div className="stage-navigation-tabs flex gap-space-2 overflow-x-auto pb-space-2 border-b border-border select-none">
          {sections.map((sec, idx) => {
            const isSecActive = idx === normalizedSectionIndex;
            const solved = sec.problems.filter(p => solvedIds.has(p.id)).length;
            const total = sec.problems.length;
            
            return (
              <button
                key={idx}
                onClick={() => {
                  setActiveSectionIndex(idx);
                  setActiveProblemId(null);
                }}
                className={`flex items-center gap-space-2 px-space-4 py-space-2 rounded-button font-bold text-caption transition-colors outline-none cursor-pointer whitespace-nowrap border ${
                  isSecActive
                    ? 'bg-accent/10 border-accent/30 text-accent font-extrabold'
                    : 'bg-transparent border-transparent text-muted hover:text-foreground hover:bg-surface-hover'
                }`}
              >
                <span>Stage 0{idx + 1}</span>
                <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${isSecActive ? 'bg-accent/20 text-accent' : 'bg-white/[0.04] text-muted-foreground'}`}>
                  {solved}/{total}
                </span>
              </button>
            );
          })}
        </div>

        {/* Premium Stage Summary Overview Widget */}
        {renderActiveStageOverview()}

        {/* Stage Checklist Timeline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', fontFamily: "'JetBrains Mono', monospace", color: 'var(--muted)', fontWeight: 700, letterSpacing: '0.08em' }}>
              Stage Checklist Timeline
            </span>
            <span style={{ fontSize: '0.7rem', color: 'var(--muted)' }}>
              Showing {filteredProblems.length} problems
            </span>
          </div>

          <div className="problems-timeline">
            {filteredProblems.length === 0 ? (
              <div 
                style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  padding: '48px var(--space-4)',
                  textAlign: 'center',
                  background: 'rgba(255, 255, 255, 0.01)',
                  border: '1px dashed var(--border)',
                  borderRadius: 'var(--radius-md)',
                  margin: 'var(--space-4) 0'
                }}
              >
                <div style={{ 
                  background: 'rgba(255, 255, 255, 0.02)', 
                  border: '1px solid var(--border)', 
                  padding: 'var(--space-2) var(--space-3)', 
                  borderRadius: '50%',
                  marginBottom: '12px',
                  color: 'var(--muted)'
                }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                  </svg>
                </div>
                <h4 style={{ margin: '0 0 4px 0', fontSize: 'var(--font-small)', fontWeight: 700, color: 'var(--foreground)' }}>No matching problems found</h4>
                <p style={{ margin: 0, fontSize: 'var(--font-caption)', color: 'var(--muted)', maxWidth: '300px', lineHeight: 1.4 }}>
                  No algorithms match your query "{searchQuery}" or difficulty filter. Try adjusting your settings above.
                </p>
              </div>
            ) : (
              filteredProblems.map(p => {
                const isSolved = solvedIds.has(p.id);
                const isStarred = starredIds.has(p.id);
                const isActive = p.id === activeProblemId;
                const hasNotes = (localStorage.getItem(`dsa_notes_${p.id}`) || '').trim().length > 0;
                const linkInfo = PROBLEM_LINKS[p.name];
                const patternName = p.tags || activeSection?.title || 'DSA';
                const estTime = p.diff === 'Easy' ? '15m' : p.diff === 'Medium' ? '30m' : '45m';

                return (
                  <motion.div 
                    key={p.id}
                    className={`problem-timeline-node ${isSolved ? 'solved' : ''} ${isActive ? 'active' : ''}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                  >
                    {/* Visual connected timeline bullet */}
                    <div 
                      className="timeline-bullet"
                      style={{
                        background: isSolved ? 'var(--easy)' : isActive ? 'var(--accent)' : '#09090b',
                        borderColor: isSolved ? 'var(--easy)' : isActive ? 'var(--accent)' : 'var(--border)',
                        boxShadow: isActive ? '0 0 10px rgba(99, 102, 241, 0.5)' : 'none',
                        transition: 'all 180ms ease'
                      }}
                    >
                      {isSolved && <Check size={8} style={{ color: '#fff' }} />}
                    </div>

                    {/* Problem card widget */}
                    <motion.div 
                      className={`premium-card ${isActive ? 'active' : ''}`}
                      style={{
                        background: isActive ? 'rgba(99, 102, 241, 0.04)' : 'rgba(18, 18, 21, 0.4)',
                        borderColor: isActive ? 'var(--accent)' : 'var(--border)',
                        boxShadow: isActive ? 'var(--shadow-elevated)' : 'var(--shadow-soft)',
                        borderRadius: 'var(--radius-lg)',
                        padding: 'var(--space-4) var(--space-5)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        cursor: 'pointer',
                        transition: 'border-color 180ms ease, background-color 180ms ease'
                      }}
                      whileHover={{
                        scale: 1.01,
                        x: 2,
                        borderColor: isActive ? 'var(--accent)' : 'rgba(255, 255, 255, 0.1)',
                        backgroundColor: isActive ? 'rgba(99, 102, 241, 0.06)' : 'rgba(25, 25, 30, 0.55)'
                      }}
                      whileTap={{ scale: 0.995 }}
                      onClick={() => setActiveProblemId(p.id)}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', flex: 1 }}>
                        {/* Custom checkbox check handle */}
                        <button 
                          role="checkbox"
                          aria-checked={isSolved}
                          tabIndex={0}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSolved(p.id);
                          }}
                          style={{
                            width: '18px',
                            height: '18px',
                            border: `1.5px solid ${isSolved ? 'var(--easy)' : 'var(--border)'}`,
                            borderRadius: 'var(--radius-sm)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            background: isSolved ? 'var(--easy)' : 'transparent',
                            color: '#fff',
                            fontSize: '0.68rem',
                            fontWeight: 'bold',
                            outline: 'none',
                            transition: 'all 180ms ease'
                          }}
                        >
                          {isSolved && <Check size={10} strokeWidth={3} />}
                        </button>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                            <span style={{ fontSize: 'var(--font-body)', fontWeight: 650, color: 'var(--foreground)' }}>
                              {p.name}
                            </span>
                            {linkInfo && (
                              <a
                                href={linkInfo.url}
                                target="_blank"
                                rel="noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="badge-premium"
                                style={{
                                  fontSize: '10px',
                                  padding: '1px 5px',
                                  background: linkInfo.platform === 'lc' ? 'rgba(245,158,11,0.08)' : 'rgba(16,185,129,0.08)',
                                  color: linkInfo.platform === 'lc' ? '#f59e0b' : '#10b981',
                                  borderColor: linkInfo.platform === 'lc' ? 'rgba(245,158,11,0.15)' : 'rgba(16,185,129,0.15)',
                                  textDecoration: 'none',
                                  transition: 'color 180ms ease'
                                }}
                                title={`Open on ${linkInfo.platform === 'lc' ? 'LeetCode' : 'GeeksforGeeks'}`}
                              >
                                {linkInfo.platform === 'lc' ? 'LC ↗' : 'GFG ↗'}
                              </a>
                            )}
                          </div>
                          
                          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
                            <span 
                              className={`badge-premium ${p.diff}`} 
                              style={{ 
                                fontSize: 'var(--font-caption)', 
                                padding: '1px 5px',
                                color: p.diff === 'Easy' ? 'var(--easy)' : p.diff === 'Medium' ? 'var(--medium)' : 'var(--hard)',
                                borderColor: p.diff === 'Easy' ? 'rgba(16, 185, 129, 0.15)' : p.diff === 'Medium' ? 'rgba(245, 158, 11, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                                background: p.diff === 'Easy' ? 'rgba(16, 185, 129, 0.03)' : p.diff === 'Medium' ? 'rgba(245, 158, 11, 0.03)' : 'rgba(239, 68, 68, 0.03)'
                              }}
                            >
                              {p.diff}
                            </span>
                            <span className="badge-premium" style={{ fontSize: 'var(--font-caption)', padding: '1px 5px', color: 'var(--muted-foreground)' }}>
                              {patternName}
                            </span>
                            <span className="badge-premium" style={{ fontSize: 'var(--font-caption)', padding: '1px 5px', display: 'flex', alignItems: 'center', gap: '3px', color: 'var(--muted-foreground)' }}>
                              <Clock size={10} /> {estTime}
                            </span>
                            {hasNotes && (
                              <span style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: 'var(--font-caption)', color: 'var(--easy)' }}>
                                <FileText size={10} /> Notes
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }} onClick={(e) => e.stopPropagation()}>
                        {/* Bookmark Button */}
                        <button
                          onClick={() => toggleStarred(p.id)}
                          style={{
                            background: 'transparent',
                            border: 'none',
                            cursor: 'pointer',
                            color: isStarred ? 'var(--accent)' : 'var(--muted-foreground)',
                            transition: 'color 180ms ease',
                            outline: 'none',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: 'var(--space-1)'
                          }}
                          title={isStarred ? "Remove Favorite" : "Favorite"}
                        >
                          <Star size={16} fill={isStarred ? "var(--accent)" : "none"} strokeWidth={1.75} />
                        </button>
                      </div>
                    </motion.div>
                  </motion.div>
                );
              })
            )}
          </div>
        </div>
        </div>
      )}

      {/* ─── Resizable Divider handle ─── */}
      {activeProblemId && !panelCollapsed && !isFocusMode && (
        <div 
          className={`resize-gutter ${isResizing ? 'active' : ''}`}
          onMouseDown={() => setIsResizing(true)}
          onDoubleClick={() => {
            setPanelWidth(480);
            localStorage.setItem('dsa_panel_width', '480');
          }}
          style={{
            width: '4px',
            cursor: 'col-resize',
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: `calc(100% - ${panelWidth}px)`,
            zIndex: 100
          }}
        />
      )}

      {/* ─── PANE 2: Learning Panel (30-35% / Resizable) ─── */}
      {activeProblemId && !panelCollapsed && (
        <div 
          className="learning-panel"
          style={{
            width: isFocusMode ? '100%' : `${panelWidth}px`,
            position: 'relative'
          }}
        >
          {/* Header controls */}
          <div 
            style={{
              height: '42px',
              borderBottom: '1px solid var(--border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 12px',
              background: '#131211'
            }}
          >
            <div className="workspace-tabs" style={{ display: 'flex', gap: '2px' }}>
              <button 
                className={`workspace-tab ${activeDetailsTab === 'preview' ? 'active' : ''}`} 
                onClick={() => setActiveDetailsTab('preview')}
                title="View Guide & Explanations"
              >
                <Eye className="workspace-tab-icon" size={12} />
                <span>Learn</span>
              </button>
              <button 
                className={`workspace-tab ${activeDetailsTab === 'code' ? 'active' : ''}`} 
                onClick={() => {
                  setActiveDetailsTab('code');
                  if (layoutPreset === 'revision') setLayoutPreset('coding');
                }}
                title="Code Reference Sandbox"
              >
                <Code className="workspace-tab-icon" size={12} />
                <span>Sandbox</span>
              </button>
              <button 
                className={`workspace-tab ${activeDetailsTab === 'notes' ? 'active' : ''}`} 
                onClick={() => {
                  setActiveDetailsTab('notes');
                  if (layoutPreset === 'coding') setLayoutPreset('revision');
                }}
                title="Edit Outline Notes"
              >
                <FileText className="workspace-tab-icon" size={12} />
                <span>Notes</span>
              </button>
              <button 
                className={`workspace-tab ${activeDetailsTab === 'ai' ? 'active' : ''}`} 
                onClick={() => setActiveDetailsTab('ai')}
                title="Consult AI Mentor"
              >
                <Brain className="workspace-tab-icon" size={12} />
                <span>Mentor</span>
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {/* Preset Selector */}
              <select
                value={layoutPreset}
                onChange={(e) => {
                  const val = e.target.value as any;
                  setLayoutPreset(val);
                  
                  // Map presets to details tabs
                  if (val === 'learning') setActiveDetailsTab('preview');
                  else if (val === 'coding') setActiveDetailsTab('code');
                  else if (val === 'revision') setActiveDetailsTab('notes');
                  else if (val === 'interview') setActiveDetailsTab('code');
                }}
                className="bg-[#1c1a18] text-muted-foreground border border-border rounded px-space-2 py-1 text-[10px] outline-none focus:border-accent cursor-pointer font-bold font-mono"
              >
                <option value="learning">🎓 Learn Preset</option>
                <option value="coding">💻 Code Preset</option>
                <option value="revision">📝 Revise Preset</option>
                <option value="interview">⏱️ Interview Preset</option>
                <option value="focus">👁️ Focus Preset</option>
              </select>

              {/* Collapse Button */}
              <button
                onClick={() => setPanelCollapsed(true)}
                title="Collapse Panel"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--muted)',
                  cursor: 'pointer',
                  padding: '4px',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <X size={14} />
              </button>
            </div>
          </div>

          {/* Independently Scrollable Container */}
          <div 
            className="learning-panel-content"
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: '24px 20px',
              background: '#181615'
            }}
          >
            {activeProblem ? (
              <div style={{ maxWidth: '750px', marginLeft: 'auto', marginRight: 'auto', display: 'flex', flexDirection: 'column', gap: '18px' }}>
                
                {/* Header Information */}
                <div>
                  <span style={{ fontSize: '0.62rem', fontFamily: "'JetBrains Mono', monospace", color: 'var(--accent)' }}>Active Workspace Details</span>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text)', margin: '4px 0 6px 0' }}>{activeProblem.name}</h3>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }}>
                    <span className={`problem-difficulty ${activeProblem.diff}`} style={{ fontSize: '0.65rem' }}>{activeProblem.diff}</span>
                    <span className="stat-pill" style={{ fontSize: '0.68rem', padding: '1px 5px' }}>ID: {activeProblem.id}</span>
                    {activeProblem.tags && <span className="stat-pill" style={{ fontSize: '0.68rem', padding: '1px 5px' }}>{activeProblem.tags}</span>}
                  </div>
                </div>

                {/* Sub-tab 1: 📖 Docs / Learn */}
                {activeDetailsTab === 'preview' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    
                    {isGeneratingGuide && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {[1, 2, 3].map(i => (
                          <div key={i} className="doc-section-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <div className="skeleton-pulse" style={{ height: '16px', width: '30%', borderRadius: '4px' }} />
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                              <div className="skeleton-pulse" style={{ height: '12px', width: '100%', borderRadius: '3px' }} />
                              <div className="skeleton-pulse" style={{ height: '12px', width: '90%', borderRadius: '3px' }} />
                              <div className="skeleton-pulse" style={{ height: '12px', width: '75%', borderRadius: '3px' }} />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {!isGeneratingGuide && !noteText.trim() && (
                      <div 
                        style={{
                          background: 'rgba(255,255,255,0.01)',
                          border: '1px dashed var(--border)',
                          borderRadius: '12px',
                          padding: '24px',
                          textAlign: 'center',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: '12px'
                        }}
                      >
                        <Brain size={32} style={{ color: 'var(--accent)', opacity: 0.6 }} />
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                          <h4 style={{ fontSize: '0.85rem', fontWeight: 700, margin: 0 }}>No study guide created yet</h4>
                          <p style={{ fontSize: '0.72rem', color: 'var(--muted)', margin: 0, maxWidth: '280px', lineHeight: 1.4 }}>
                            Generate an AI developer study guide containing explanation, intuition, dry run, and complexities.
                          </p>
                        </div>
                        <button
                          onClick={handleGenerateAIDocs}
                          disabled={isGeneratingGuide}
                          style={{
                            background: 'var(--accent)',
                            color: '#131211',
                            border: 'none',
                            padding: '8px 16px',
                            borderRadius: '8px',
                            fontWeight: 'bold',
                            fontSize: '0.75rem',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px'
                          }}
                        >
                          <Sparkles size={12} /> {isGeneratingGuide ? 'Generating...' : 'Generate AI Study Guide'}
                        </button>
                      </div>
                    )}

                    {!isGeneratingGuide && noteText.trim() && parsedDocs && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        
                        {/* 📖 Explanation */}
                        {parsedDocs.explanation && (
                          <div className="doc-section-card">
                            <div className="doc-section-title">
                              <span>📖 Explanation</span>
                            </div>
                            <div className="doc-section-body" dangerouslySetInnerHTML={{ __html: parseMarkdown(parsedDocs.explanation) }} />
                          </div>
                        )}

                        {/* 💡 Intuition */}
                        {parsedDocs.intuition && (
                          <div className="doc-section-card">
                            <div className="doc-section-title">
                              <span>💡 Intuition</span>
                            </div>
                            <div className="doc-section-body" dangerouslySetInnerHTML={{ __html: parseMarkdown(parsedDocs.intuition) }} />
                          </div>
                        )}

                        {/* 🧠 Pattern */}
                        {parsedDocs.pattern && (
                          <div className="doc-section-card">
                            <div className="doc-section-title">
                              <span>🧠 Pattern</span>
                            </div>
                            <div className="doc-section-body" dangerouslySetInnerHTML={{ __html: parseMarkdown(parsedDocs.pattern) }} />
                          </div>
                        )}

                        {/* 🧪 Dry Run */}
                        {parsedDocs.dryRun && (
                          <div className="doc-section-card">
                            <div className="doc-section-title">
                              <span>🧪 Dry Run</span>
                            </div>
                            <div className="doc-section-body" style={{ fontFamily: 'monospace' }} dangerouslySetInnerHTML={{ __html: parseMarkdown(parsedDocs.dryRun) }} />
                          </div>
                        )}

                        {/* ⚡ Complexity */}
                        {parsedDocs.complexity && (
                          <div className="doc-section-card">
                            <div className="doc-section-title">
                              <span>⚡ Complexity</span>
                            </div>
                            <div className="doc-section-body" dangerouslySetInnerHTML={{ __html: parseMarkdown(parsedDocs.complexity) }} />
                          </div>
                        )}

                        {/* General / Miscellaneous */}
                        {parsedDocs.general && (
                          <div className="doc-section-card">
                            <div className="doc-section-title">
                              <span>📝 Concept Outline Notes</span>
                            </div>
                            <div className="doc-section-body" dangerouslySetInnerHTML={{ __html: parseMarkdown(parsedDocs.general) }} />
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Sub-tab 2: 💻 Code Sandbox */}
                {activeDetailsTab === 'code' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '0.72rem', textTransform: 'uppercase', fontFamily: "'JetBrains Mono', monospace", color: 'var(--muted)' }}>Sandbox solution.js</span>
                        <div style={{ display: 'inline-flex', background: 'rgba(255, 255, 255, 0.04)', borderRadius: '4px', padding: '2px', gap: '2px' }}>
                          <button 
                            className="details-btn" 
                            style={{ margin: 0, padding: '2px 6px', fontSize: '0.6rem', border: 'none', background: sandboxMode === 'edit' ? 'rgba(255, 255, 255, 0.05)' : 'transparent', color: sandboxMode === 'edit' ? 'var(--text)' : 'var(--muted)', cursor: 'pointer' }}
                            onClick={() => setSandboxMode('edit')}
                          >
                            Edit
                          </button>
                          <button 
                            className="details-btn" 
                            style={{ margin: 0, padding: '2px 6px', fontSize: '0.6rem', border: 'none', background: sandboxMode === 'preview' ? 'rgba(255, 255, 255, 0.05)' : 'transparent', color: sandboxMode === 'preview' ? 'var(--text)' : 'var(--muted)', cursor: 'pointer' }}
                            onClick={() => setSandboxMode('preview')}
                          >
                            Syntax View
                          </button>
                        </div>
                      </div>
                      
                      <button
                        className="details-btn"
                        style={{
                          padding: '4px 10px',
                          fontSize: '0.68rem',
                          margin: 0,
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          border: copiedCode ? '1px solid #10b981' : '1px solid var(--border)',
                          color: copiedCode ? '#10b981' : 'var(--text)',
                          transition: 'all 0.2s ease'
                        }}
                        onClick={() => {
                          navigator.clipboard.writeText(codeText);
                          setCopiedCode(true);
                          showToast("Code solution template copied!", "success");
                          setTimeout(() => setCopiedCode(false), 1500);
                        }}
                      >
                        {copiedCode ? <Check size={12} /> : <Copy size={12} />}
                        {copiedCode ? 'Copied!' : 'Copy Code'}
                      </button>
                    </div>

                    {sandboxMode === 'edit' ? (
                      <textarea
                        className="notepad-textarea"
                        style={{ background: '#09090b', fontFamily: "'JetBrains Mono', monospace", flex: 1, minHeight: '300px', fontSize: '0.76rem', border: '1px solid var(--border)', borderRadius: '8px', padding: '12px' }}
                        placeholder={`// Paste your optimal approach solution code here...
function solve(input) {
  // Let's design optimal complexity...
}`}
                        value={codeText}
                        onChange={(e) => {
                          setCodeText(e.target.value);
                          localStorage.setItem(`dsa_code_${activeProblem.id}`, e.target.value);
                        }}
                      />
                    ) : (
                      <div
                        style={{
                          flex: 1,
                          minHeight: '300px',
                          background: '#09090b',
                          border: '1px solid var(--border)',
                          borderRadius: '8px',
                          padding: '12px',
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: '0.76rem',
                          whiteSpace: 'pre',
                          color: '#d4d4d4',
                          overflow: 'auto',
                          lineHeight: 1.5
                        }}
                        dangerouslySetInnerHTML={{ __html: highlightJS(codeText) }}
                      />
                    )}
                  </div>
                )}

                {/* Sub-tab 3: 📝 Notes Editor */}
                {activeDetailsTab === 'notes' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.72rem', textTransform: 'uppercase', fontFamily: "'JetBrains Mono', monospace", color: 'var(--muted)' }}>Approach notes (Markdown supported)</span>
                      <span style={{ fontSize: '0.62rem', color: 'var(--easy)' }}>Auto-saving...</span>
                    </div>
                    <textarea
                      className="notepad-textarea"
                      style={{ background: '#09090b', minHeight: '350px', fontSize: '0.78rem', border: '1px solid var(--border)', borderRadius: '8px', padding: '12px' }}
                      placeholder="Jot down the key insights, complexity, or pseudo-code..."
                      value={noteText}
                      onChange={(e) => {
                        setNoteText(e.target.value);
                        localStorage.setItem(`dsa_notes_${activeProblem.id}`, e.target.value);
                      }}
                    />
                  </div>
                )}

                {/* Sub-tab 4: 🤖 AI Mentor */}
                {activeDetailsTab === 'ai' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                      <span style={{ fontSize: '0.72rem', textTransform: 'uppercase', fontFamily: "'JetBrains Mono', monospace", color: 'var(--muted)' }}>AI Mentor 2.0 (FAANG DSA Tutor)</span>
                      
                      {/* Sub-tab Switcher */}
                      <div className="flex gap-1 select-none">
                        {(['chat', 'hints', 'dryrun', 'complexity', 'summary'] as const).map(tab => (
                          <button
                            key={tab}
                            onClick={() => setAiMentorSubTab(tab)}
                            className={`px-2 py-0.5 border text-[10px] font-bold rounded cursor-pointer transition-colors ${
                              aiMentorSubTab === tab 
                                ? 'bg-accent/15 border-accent/30 text-accent' 
                                : 'bg-transparent border-transparent text-muted hover:text-foreground'
                            }`}
                          >
                            {tab === 'chat' ? '💬 Chat' :
                             tab === 'hints' ? '💡 Hints' :
                             tab === 'dryrun' ? '📊 Dry Run' :
                             tab === 'complexity' ? '⏱️ Complexity' : '📋 Summary'}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div
                      style={{
                        background: '#09090b',
                        border: '1px solid var(--border)',
                        borderRadius: '12px',
                        padding: '14px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '12px',
                        height: '460px',
                        overflow: 'hidden'
                      }}
                    >
                      {aiMentorSubTab === 'chat' && (
                        <>
                          {/* Messages logs */}
                          <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '14px', paddingRight: '4px' }}>
                            {messages.map((m, idx) => {
                              const isUser = m.role === 'user';
                              return (
                                <div
                                  key={idx}
                                  style={{
                                    alignSelf: isUser ? 'flex-end' : 'flex-start',
                                    background: isUser ? 'rgba(59, 130, 246, 0.05)' : 'rgba(255, 255, 255, 0.02)',
                                    border: isUser ? '1px solid rgba(59, 130, 246, 0.15)' : '1px solid var(--border)',
                                    borderRadius: isUser ? '12px 12px 2px 12px' : '12px 12px 12px 2px',
                                    padding: '10px 14px',
                                    maxWidth: '85%',
                                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                                  }}
                                >
                                  <div
                                    style={{
                                      fontSize: '0.58rem',
                                      fontFamily: "'JetBrains Mono', monospace",
                                      fontWeight: 'bold',
                                      textTransform: 'uppercase',
                                      letterSpacing: '0.05em',
                                      marginBottom: '4px',
                                      color: isUser ? 'var(--accent)' : 'var(--easy)'
                                    }}
                                  >
                                    {isUser ? 'Student' : 'FAANG Mentor'}
                                  </div>
                                  <div
                                    style={{ fontSize: '0.76rem', lineHeight: 1.5, color: 'var(--text)' }}
                                    dangerouslySetInnerHTML={{ __html: parseMarkdown(m.text) }}
                                  />
                                </div>
                              );
                            })}
                            {isTyping && (
                              <div
                                style={{
                                  alignSelf: 'flex-start',
                                  background: 'rgba(255, 255, 255, 0.02)',
                                  border: '1px solid var(--border)',
                                  borderRadius: '12px 12px 12px 2px',
                                  padding: '10px 14px',
                                  maxWidth: '85%',
                                }}
                              >
                                <div style={{ fontSize: '0.58rem', fontFamily: "'JetBrains Mono', monospace", fontWeight: 'bold', color: 'var(--easy)', marginBottom: '4px' }}>FAANG Mentor</div>
                                <div style={{ fontSize: '0.74rem', color: 'var(--muted)', fontFamily: 'monospace' }} className="animate-pulse">&gt; thinking...</div>
                              </div>
                            )}
                            <div ref={chatEndRef} />
                          </div>
                          
                          {/* Message Input fields */}
                          <div style={{ display: 'flex', gap: '6px', borderTop: '1px solid var(--border)', paddingTop: '10px' }}>
                            <input
                              type="text"
                              value={chatInput}
                              onChange={(e) => setChatInput(e.target.value)}
                              onKeyDown={(e) => { if (e.key === 'Enter') handleSendChatMessage(); }}
                              placeholder="Whiteboard your logic or query with the mentor..."
                              style={{ flex: 1, background: '#131211', border: '1px solid var(--border)', color: 'var(--text)', outline: 'none', borderRadius: '6px', padding: '6px 10px', fontSize: '0.75rem' }}
                            />
                            <button
                              onClick={handleSendChatMessage}
                              style={{ background: 'var(--accent)', border: 'none', color: '#131211', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '0.75rem', fontWeight: 'bold' }}
                            >
                              Send
                            </button>
                          </div>
                        </>
                      )}

                      {aiMentorSubTab === 'hints' && (
                        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                          <h4 className="text-caption font-bold text-foreground font-mono m-0 mb-1">💡 PROGRESSIVE STUDY HINTS</h4>
                          {aiHints.length === 0 ? (
                            <p className="text-caption text-muted text-center py-8">No hints generated yet. Ask the Socratic Mentor a question to initialize hints.</p>
                          ) : (
                            <div className="flex flex-col gap-space-3">
                              {aiHints.map((hint, idx) => {
                                const isUnlocked = idx < unlockedHintLevel;
                                return (
                                  <div 
                                    key={idx} 
                                    className="p-space-4 border rounded-card transition-all"
                                    style={{
                                      background: isUnlocked ? 'rgba(255, 255, 255, 0.015)' : 'rgba(255, 255, 255, 0.005)',
                                      borderColor: isUnlocked ? 'var(--border)' : 'rgba(255, 255, 255, 0.02)',
                                      opacity: isUnlocked ? 1 : 0.6
                                    }}
                                  >
                                    <div className="flex items-center justify-between mb-space-2 select-none">
                                      <span className="text-[10px] text-accent font-bold uppercase font-mono">
                                        {idx === 0 ? 'Concept nudge' :
                                         idx === 1 ? 'Algorithm Family' :
                                         idx === 2 ? 'Data Structure' :
                                         idx === 3 ? 'Core Insight' :
                                         idx === 4 ? 'Pseudocode' : 'Full Explanation'} (Level {idx + 1})
                                      </span>
                                      {!isUnlocked && idx === unlockedHintLevel && (
                                        <button 
                                          onClick={() => setUnlockedHintLevel(prev => prev + 1)} 
                                          className="bg-accent text-accent-foreground border-none font-bold text-[9px] px-space-2 py-0.5 rounded cursor-pointer hover:bg-accent-hover transition-colors"
                                        >
                                          Unlock Level {idx + 1}
                                        </button>
                                      )}
                                    </div>
                                    {isUnlocked ? (
                                      <div className="text-small text-foreground leading-relaxed font-medium" dangerouslySetInnerHTML={{ __html: parseMarkdown(hint) }} />
                                    ) : (
                                      <div className="text-caption text-muted font-mono italic filter blur-[2px]">Locked nudge detail</div>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      )}

                      {aiMentorSubTab === 'dryrun' && (
                        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                          <h4 className="text-caption font-bold text-foreground font-mono m-0 mb-1">📊 ACTIVE DRY RUN ASSISTANT</h4>
                          {aiDryRun ? (
                            <div className="text-small text-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: parseMarkdown(aiDryRun) }} />
                          ) : (
                            <p className="text-caption text-muted text-center py-8">No dry run trace tables populated. Ask the Socratic Mentor for an example walkthrough.</p>
                          )}
                        </div>
                      )}

                      {aiMentorSubTab === 'complexity' && (
                        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                          <h4 className="text-caption font-bold text-foreground font-mono m-0 mb-1">⏱️ COMPLEXITY COACH ANALYSIS</h4>
                          {aiComplexity ? (
                            <div className="text-small text-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: parseMarkdown(aiComplexity) }} />
                          ) : (
                            <p className="text-caption text-muted text-center py-8">No complexity trade-off details logged yet.</p>
                          )}
                        </div>
                      )}

                      {aiMentorSubTab === 'summary' && (
                        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                          <h4 className="text-caption font-bold text-foreground font-mono m-0 mb-1">📋 SESSION LEARNING SUMMARY</h4>
                          {aiSummary ? (
                            <div className="text-small text-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: parseMarkdown(aiSummary) }} />
                          ) : (
                            <p className="text-caption text-muted text-center py-8">The learning summary will generate automatically once the problem is solved.</p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div style={{ textAlign: 'center', color: 'var(--muted)', fontSize: '0.8rem', padding: '40px 0' }}>Problem not found.</div>
            )}
          </div>
        </div>
      )}

      {/* Collapsed vertical sidebar tabs for panel access */}
      {activeProblemId && panelCollapsed && (
        <div className="collapsed-vertical-bar flex flex-col items-center py-space-4 gap-space-4 bg-[#131211] border-l border-border w-10 h-full select-none flex-shrink-0 z-[100]">
          <button 
            onClick={() => { setPanelCollapsed(false); setActiveDetailsTab('preview'); }} 
            className="p-2 text-muted hover:text-accent transition-colors cursor-pointer border-none bg-transparent outline-none flex items-center justify-center animate-fade-in" 
            title="Expand Learn Tab"
          >
            <Eye size={16} />
          </button>
          <button 
            onClick={() => { setPanelCollapsed(false); setActiveDetailsTab('code'); }} 
            className="p-2 text-muted hover:text-accent transition-colors cursor-pointer border-none bg-transparent outline-none flex items-center justify-center animate-fade-in" 
            title="Expand Sandbox Tab"
          >
            <Code size={16} />
          </button>
          <button 
            onClick={() => { setPanelCollapsed(false); setActiveDetailsTab('notes'); }} 
            className="p-2 text-muted hover:text-accent transition-colors cursor-pointer border-none bg-transparent outline-none flex items-center justify-center animate-fade-in" 
            title="Expand Notes Tab"
          >
            <FileText size={16} />
          </button>
          <button 
            onClick={() => { setPanelCollapsed(false); setActiveDetailsTab('ai'); }} 
            className="p-2 text-muted hover:text-accent transition-colors cursor-pointer border-none bg-transparent outline-none flex items-center justify-center animate-fade-in" 
            title="Expand Mentor Tab"
          >
            <Brain size={16} />
          </button>
        </div>
      )}
    </div>
  );
};
