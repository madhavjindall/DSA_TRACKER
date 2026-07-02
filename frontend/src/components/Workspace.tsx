import React, { useState, useEffect, useRef, useMemo } from 'react';
import type { ProblemItem } from '../data/dsaData';
import { parseMarkdown } from '../utils/markdown';
import { supabase } from '../services/supabase';
import type { CanonicalProblem, CanonicalSheetProblem } from '../utils/dbHelper';
import { CANONICAL_TOPICS } from '../utils/dbHelper';
import { FileText, Eye, Code, Brain, Sparkles, Check, X, Copy, Star, Clock, Search, ChevronRight, ChevronDown, SlidersHorizontal, Maximize2, Minimize2, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function highlightJS(code: string): string {
  if (!code) return '';
  let html = code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  const comments: string[] = [];
  const strings: string[] = [];

  // Protect comments (line and block comments)
  html = html.replace(/(\/\/.*|\/\*[\s\S]*?\*\/)/g, (match) => {
    comments.push(`<span style="color: #6a9955; font-style: italic;">${match}</span>`);
    return `___COMMENT_PLACEHOLDER_${comments.length - 1}___`;
  });

  // Protect strings (double quote, single quote, template literal)
  html = html.replace(/(["'`])(?:\\.|[^\\])*?\1/g, (match) => {
    strings.push(`<span style="color: #ce9178;">${match}</span>`);
    return `___STRING_PLACEHOLDER_${strings.length - 1}___`;
  });

  // Highlight control flow keywords in purple (like VS Code / Monaco)
  const controlKeywords = /\b(return|if|else|for|while|do|break|continue|switch|case|default|try|catch|finally|throw)\b/g;
  html = html.replace(controlKeywords, '<span style="color: #c586c0;">$&</span>');

  // Highlight declaration keywords in blue
  const declKeywords = /\b(function|const|let|var|class|new|import|from|export|default|async|await|extends|implements|interface|type|public|private|protected|static)\b/g;
  html = html.replace(declKeywords, '<span style="color: #569cd6;">$&</span>');

  // Highlight special values and references
  const valueKeywords = /\b(true|false|null|undefined|this|super)\b/g;
  html = html.replace(valueKeywords, '<span style="color: #569cd6;">$&</span>');

  // Highlight standard built-ins and custom methods (words followed by parenthesis)
  html = html.replace(/\b(\w+)(?=\s*\()/g, '<span style="color: #dcdcaa;">$1</span>');

  // Highlight types and class names (capitalized words)
  html = html.replace(/\b([A-Z]\w*)\b/g, '<span style="color: #4ec9b0;">$1</span>');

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
  layoutPreset: 'learning' | 'coding' | 'revision' | 'interview' | 'focus' | 'coach' | 'contest' | 'whiteboard';
  setLayoutPreset: (preset: 'learning' | 'coding' | 'revision' | 'interview' | 'focus' | 'coach' | 'contest' | 'whiteboard') => void;
  isTopicView?: boolean;
  canonicalDb?: { problems: CanonicalProblem[]; sheetProblems: CanonicalSheetProblem[] };
}

export const Workspace: React.FC<WorkspaceProps> = ({
  title,
  sections,
  activeSectionIndex,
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
  layoutPreset,
  setLayoutPreset,
  isTopicView = false,
  canonicalDb = { problems: [], sheetProblems: [] },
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
    return saved ? parseInt(saved, 10) : 540;
  });
  const [isResizing, setIsResizing] = useState(false);
  const [panelCollapsed, setPanelCollapsed] = useState(false);

  // AI Mentor chat states
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; text: string }[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const [isGeneratingGuide, setIsGeneratingGuide] = useState(false);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; probId: string; patternIdx: number } | null>(null);
  const [expandedSections, setExpandedSections] = useState<Record<number, boolean>>({ 0: true });

  // Local states for Topic View filters, sorting & accordions
  const [topicSearch, setTopicSearch] = useState('');
  const [topicDiff, setTopicDiff] = useState<string>('All');
  const [topicSheet, setTopicSheet] = useState<string>('All');
  const [topicStatus, setTopicStatus] = useState<string>('All');
  const [topicSort, setTopicSort] = useState<string>('Alphabetical');
  const [expandedTopics, setExpandedTopics] = useState<Set<string>>(new Set<string>());
  const [expandedSubtopics, setExpandedSubtopics] = useState<Set<string>>(new Set<string>());
  const [subtopicLimits, setSubtopicLimits] = useState<Record<string, number>>({});

  // Canonical problems grouped by Topic & Subtopic, filtered & sorted
  const groupedData = useMemo(() => {
    // Group all canonical problems by topic and subtopic
    const map = new Map<string, Map<string, CanonicalProblem[]>>();
    
    // Initialize topics
    CANONICAL_TOPICS.forEach(topic => {
      map.set(topic, new Map<string, CanonicalProblem[]>());
    });
    
    const allProblems = canonicalDb?.problems || [];
    
    allProblems.forEach(p => {
      let topicMap = map.get(p.topic);
      if (!topicMap) {
        topicMap = new Map<string, CanonicalProblem[]>();
        map.set(p.topic, topicMap);
      }
      
      let subtopicList = topicMap.get(p.subtopic);
      if (!subtopicList) {
        subtopicList = [];
        topicMap.set(p.subtopic, subtopicList);
      }
      subtopicList.push(p);
    });
    
    // Build the final structured array with overall stats and filtered lists
    const structure: {
      topic: string;
      total: number;
      solved: number;
      pct: number;
      subtopics: {
        name: string;
        total: number;
        solved: number;
        pct: number;
        problems: CanonicalProblem[];
      }[];
      hasMatchingProblems: boolean;
    }[] = [];
    
    let totalFiltered = 0;
    
    map.forEach((subtopicMap, topicName) => {
      let overallTotal = 0;
      let overallSolved = 0;
      
      const subtopicsArray: {
        name: string;
        total: number;
        solved: number;
        pct: number;
        problems: CanonicalProblem[];
      }[] = [];
      
      let topicHasMatches = false;
      
      subtopicMap.forEach((probs, subName) => {
        const subTotal = probs.length;
        const subSolved = probs.filter(p => p.originalIds.some(id => solvedIds.has(id))).length;
        const subPct = subTotal > 0 ? Math.round((subSolved / subTotal) * 100) : 0;
        
        overallTotal += subTotal;
        overallSolved += subSolved;
        
        // Filter subtopic problems
        let filteredProbs = [...probs];
        
        // Apply Sheet Filter
        if (topicSheet !== 'All') {
          filteredProbs = filteredProbs.filter(p => {
            const mappings = (canonicalDb?.sheetProblems || []).filter(sp => sp.problemId === p.id);
            if (topicSheet === 'a2z') return mappings.some(m => m.sheetId === 'a2z');
            if (topicSheet === 'neetcode150') return mappings.some(m => m.sheetId === 'neetcode150');
            if (topicSheet === 'blind75') return mappings.some(m => m.sheetId === 'blind75');
            if (topicSheet === 'pratyush') return mappings.some(m => m.sheetId === 'pratyush');
            if (topicSheet === 'ai_custom') return mappings.some(m => m.sheetId.startsWith('ai_'));
            return true;
          });
        }
        
        // Apply Difficulty Filter
        if (topicDiff !== 'All') {
          filteredProbs = filteredProbs.filter(p => p.difficulty === topicDiff);
        }
        
        // Apply Status Filter
        if (topicStatus !== 'All') {
          filteredProbs = filteredProbs.filter(p => {
            const isSolved = p.originalIds.some(id => solvedIds.has(id));
            const isStarred = p.originalIds.some(id => starredIds.has(id));
            const isAttempted = !isSolved && p.originalIds.some(id => {
              const hasNotes = (localStorage.getItem(`dsa_notes_${id}`) || '').trim().length > 0;
              const hasCode = (localStorage.getItem(`dsa_code_${id}`) || '').trim().length > 0;
              return hasNotes || hasCode;
            });
            
            if (topicStatus === 'Solved') return isSolved;
            if (topicStatus === 'Attempted') return isAttempted;
            if (topicStatus === 'Unsolved') return !isSolved && !isAttempted;
            if (topicStatus === 'Bookmarked') return isStarred;
            return true;
          });
        }
        
        // Apply Search Query
        if (topicSearch.trim() !== '') {
          const q = topicSearch.toLowerCase();
          filteredProbs = filteredProbs.filter(p => p.title.toLowerCase().includes(q) || (p.leetcodeId && p.leetcodeId.toLowerCase().includes(q)));
        }
        
        // Apply Sorting
        filteredProbs.sort((a, b) => {
          if (topicSort === 'Difficulty') {
            const diffWeight = { Easy: 1, Medium: 2, Hard: 3 };
            return diffWeight[a.difficulty] - diffWeight[b.difficulty];
          }
          if (topicSort === 'Completion') {
            const aSolved = a.originalIds.some(id => solvedIds.has(id)) ? 1 : 0;
            const bSolved = b.originalIds.some(id => solvedIds.has(id)) ? 1 : 0;
            return aSolved - bSolved; // Unsolved first
          }
          if (topicSort === 'Sheet count') {
            const aCount = (canonicalDb?.sheetProblems || []).filter(sp => sp.problemId === a.id).length;
            const bCount = (canonicalDb?.sheetProblems || []).filter(sp => sp.problemId === b.id).length;
            return bCount - aCount;
          }
          return a.title.localeCompare(b.title);
        });
        
        if (filteredProbs.length > 0) {
          topicHasMatches = true;
          totalFiltered += filteredProbs.length;
        }
        
        subtopicsArray.push({
          name: subName,
          total: subTotal,
          solved: subSolved,
          pct: subPct,
          problems: filteredProbs
        });
      });
      
      // Sort subtopics alphabetically
      subtopicsArray.sort((a, b) => a.name.localeCompare(b.name));
      
      const overallPct = overallTotal > 0 ? Math.round((overallSolved / overallTotal) * 100) : 0;
      
      structure.push({
        topic: topicName,
        total: overallTotal,
        solved: overallSolved,
        pct: overallPct,
        subtopics: subtopicsArray,
        hasMatchingProblems: topicHasMatches
      });
    });
    
    // Sort overall topics as defined in CANONICAL_TOPICS order
    structure.sort((a, b) => CANONICAL_TOPICS.indexOf(a.topic) - CANONICAL_TOPICS.indexOf(b.topic));
    
    return {
      structure,
      totalFiltered
    };
  }, [canonicalDb, topicSheet, topicDiff, topicStatus, topicSearch, topicSort, solvedIds, starredIds]);

  const handleExpandAll = () => {
    const nextTopics = new Set<string>();
    const nextSubtopics = new Set<string>();
    
    groupedData.structure.forEach(t => {
      nextTopics.add(t.topic);
      t.subtopics.forEach(sub => {
        nextSubtopics.add(`${t.topic}:${sub.name}`);
      });
    });
    
    setExpandedTopics(nextTopics);
    setExpandedSubtopics(nextSubtopics);
  };

  const handleCollapseAll = () => {
    setExpandedTopics(new Set());
    setExpandedSubtopics(new Set());
  };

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



  const isFocusMode = useMemo(() => layoutPreset === 'focus', [layoutPreset]);

  const getBadges = (canId: string) => {
    if (!canonicalDb || !canonicalDb.sheetProblems) return [];
    const mappings = canonicalDb.sheetProblems.filter(sp => sp.problemId === canId);
    const sheets = new Set<string>();
    mappings.forEach(m => {
      if (m.sheetId === 'a2z') sheets.add('Striver');
      else if (m.sheetId === 'neetcode150') sheets.add('NeetCode');
      else if (m.sheetId === 'blind75') sheets.add('Blind75');
      else if (m.sheetId === 'pratyush') sheets.add('Pratyush');
      else sheets.add('AI Sheet');
    });
    return Array.from(sheets);
  };

  const normalizeString = (val: string) => {
    return String(val || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
  };

  const renderTopicExplorer = () => {
    return (
      <div 
        className="roadmap-container topic-explorer"
        style={{
          flex: 1,
          height: '100%',
          overflowY: 'auto',
          padding: 'clamp(12px, 3vw, 24px) clamp(16px, 4vw, 36px)',
          display: 'flex',
          flexDirection: 'column',
          gap: '24px',
          background: '#0c0c0e'
        }}
      >
        {/* Sticky Top Bar */}
        <div 
          style={{
            position: 'sticky',
            top: '-24px',
            margin: '-24px -36px 0px -36px',
            padding: '20px 36px 16px 36px',
            background: 'rgba(9, 9, 11, 0.85)',
            backdropFilter: 'blur(12px)',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
            zIndex: 30,
            display: 'flex',
            flexDirection: 'column',
            gap: '14px'
          }}
        >
          {/* Search, Action Buttons */}
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative', flex: 1, minWidth: '240px' }}>
              <Search size={14} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
              <input 
                type="text"
                placeholder="Search problems by name or ID (e.g. 'sum')..."
                value={topicSearch}
                onChange={(e) => setTopicSearch(e.target.value)}
                style={{
                  width: '100%',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '8px',
                  padding: '8px 12px 8px 32px',
                  fontSize: '12px',
                  color: 'var(--foreground)',
                  outline: 'none',
                  transition: 'all 180ms ease',
                }}
              />
            </div>

            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <button
                onClick={handleExpandAll}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '7px 12px',
                  fontSize: '11px',
                  borderRadius: '6px',
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  color: 'var(--foreground)',
                  cursor: 'pointer',
                  fontWeight: 600,
                  outline: 'none',
                  transition: 'all 150ms ease'
                }}
                className="btn-premium"
              >
                <Maximize2 size={12} />
                Expand All
              </button>

              <button
                onClick={handleCollapseAll}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '7px 12px',
                  fontSize: '11px',
                  borderRadius: '6px',
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  color: 'var(--foreground)',
                  cursor: 'pointer',
                  fontWeight: 600,
                  outline: 'none',
                  transition: 'all 150ms ease'
                }}
                className="btn-premium"
              >
                <Minimize2 size={12} />
                Collapse All
              </button>

              <button
                onClick={() => setTopicStatus(prev => prev === 'Bookmarked' ? 'All' : 'Bookmarked')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '7px 12px',
                  fontSize: '11px',
                  borderRadius: '6px',
                  background: topicStatus === 'Bookmarked' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(255,255,255,0.02)',
                  border: '1px solid',
                  borderColor: topicStatus === 'Bookmarked' ? 'var(--accent)' : 'rgba(255,255,255,0.08)',
                  color: topicStatus === 'Bookmarked' ? 'var(--accent)' : 'var(--foreground)',
                  cursor: 'pointer',
                  fontWeight: 600,
                  outline: 'none',
                  transition: 'all 150ms ease'
                }}
              >
                <Star size={12} fill={topicStatus === 'Bookmarked' ? 'var(--accent)' : 'none'} />
                Bookmarks
              </button>
            </div>
          </div>

          {/* Filters list */}
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
              {/* Sheet */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ fontSize: '10px', textTransform: 'uppercase', color: 'var(--muted)', fontWeight: 700, fontFamily: 'monospace', letterSpacing: '0.05em' }}>Sheet:</span>
                <select
                  value={topicSheet}
                  onChange={(e) => setTopicSheet(e.target.value)}
                  style={{
                    background: '#121214',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '6px',
                    padding: '4px 10px 4px 6px',
                    fontSize: '11px',
                    color: 'var(--foreground)',
                    cursor: 'pointer',
                    outline: 'none'
                  }}
                >
                  <option value="All">All Sheets</option>
                  <option value="a2z">Striver A2Z</option>
                  <option value="neetcode150">NeetCode 150</option>
                  <option value="blind75">Blind 75</option>
                  <option value="pratyush">Padho with Pratyush</option>
                  <option value="ai_custom">Custom AI Sheets</option>
                </select>
              </div>

              {/* Difficulty */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ fontSize: '10px', textTransform: 'uppercase', color: 'var(--muted)', fontWeight: 700, fontFamily: 'monospace', letterSpacing: '0.05em' }}>Diff:</span>
                <select
                  value={topicDiff}
                  onChange={(e) => setTopicDiff(e.target.value)}
                  style={{
                    background: '#121214',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '6px',
                    padding: '4px 10px 4px 6px',
                    fontSize: '11px',
                    color: 'var(--foreground)',
                    cursor: 'pointer',
                    outline: 'none'
                  }}
                >
                  <option value="All">All Difficulties</option>
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>

              {/* Status */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ fontSize: '10px', textTransform: 'uppercase', color: 'var(--muted)', fontWeight: 700, fontFamily: 'monospace', letterSpacing: '0.05em' }}>Status:</span>
                <select
                  value={topicStatus === 'Bookmarked' ? 'All' : topicStatus}
                  onChange={(e) => setTopicStatus(e.target.value)}
                  style={{
                    background: '#121214',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '6px',
                    padding: '4px 10px 4px 6px',
                    fontSize: '11px',
                    color: 'var(--foreground)',
                    cursor: 'pointer',
                    outline: 'none'
                      }}
                    >
                      <option value="All">All Statuses</option>
                      <option value="Solved">Solved</option>
                      <option value="Attempted">Attempted</option>
                      <option value="Unsolved">Unsolved</option>
                    </select>
                  </div>

                  {/* Sort */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ fontSize: '10px', textTransform: 'uppercase', color: 'var(--muted)', fontWeight: 700, fontFamily: 'monospace', letterSpacing: '0.05em' }}>Sort:</span>
                    <select
                      value={topicSort}
                      onChange={(e) => setTopicSort(e.target.value)}
                      style={{
                        background: '#121214',
                        border: '1px solid rgba(255,255,255,0.08)',
                        borderRadius: '6px',
                        padding: '4px 10px 4px 6px',
                        fontSize: '11px',
                        color: 'var(--foreground)',
                        cursor: 'pointer',
                        outline: 'none'
                      }}
                    >
                      <option value="Alphabetical">Alphabetical</option>
                      <option value="Difficulty">Difficulty</option>
                      <option value="Completion">Completion</option>
                      <option value="Sheet count">Sheet count</option>
                    </select>
                  </div>
                </div>

                <div style={{ fontSize: '11px', color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span>Showing <strong style={{ color: 'var(--foreground)' }}>{groupedData.totalFiltered}</strong> unique problems</span>
                  {(topicSearch || topicDiff !== 'All' || topicSheet !== 'All' || topicStatus !== 'All') && (
                    <button
                      onClick={() => {
                        setTopicSearch('');
                        setTopicDiff('All');
                        setTopicSheet('All');
                        setTopicStatus('All');
                      }}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--accent)',
                        cursor: 'pointer',
                        fontSize: '11px',
                        fontWeight: 700,
                        padding: 0,
                        outline: 'none'
                      }}
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Knowledge Explorer Body */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', paddingBottom: '32px' }}>
              {groupedData.totalFiltered === 0 ? (
                /* Empty state when no problems found */
                <div 
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '80px 24px',
                    textAlign: 'center',
                    background: 'rgba(20, 20, 23, 0.4)',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    borderRadius: '16px',
                    marginTop: '12px'
                  }}
                >
                  <div style={{
                    background: 'rgba(245, 158, 11, 0.05)',
                    border: '1px solid rgba(245, 158, 11, 0.1)',
                    padding: '16px',
                    borderRadius: '50%',
                    marginBottom: '16px',
                    color: 'var(--accent)'
                  }}>
                    <SlidersHorizontal size={24} />
                  </div>
                  <h3 style={{ margin: '0 0 8px 0', fontSize: '15px', fontWeight: 700, color: 'var(--foreground)' }}>
                    No matching problems found
                  </h3>
                  <p style={{ margin: 0, fontSize: '12px', color: 'var(--muted)', maxWidth: '360px', lineHeight: 1.5 }}>
                    We couldn't find any problems matching your search "{topicSearch}" or current filters. Try refining your selections in the top bar.
                  </p>
                </div>
              ) : (
                /* Grouped Topics list */
                groupedData.structure.map(t => {
                  if (!t.hasMatchingProblems) return null;
                  
                  const isExpanded = expandedTopics.has(t.topic);
                  
                  return (
                    <div 
                      key={t.topic}
                      style={{
                        background: 'rgba(20, 20, 23, 0.55)',
                        border: '1px solid rgba(255, 255, 255, 0.04)',
                        borderRadius: '16px',
                        boxShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.3)',
                        overflow: 'hidden',
                        transition: 'border-color 180ms ease'
                      }}
                    >
                      {/* Topic Card Header */}
                      <div 
                        onClick={() => {
                          setExpandedTopics(prev => {
                            const next = new Set(prev);
                            if (next.has(t.topic)) next.delete(t.topic);
                            else next.add(t.topic);
                            return next;
                          });
                        }}
                        style={{
                          padding: '16px 20px',
                          cursor: 'pointer',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '10px',
                          userSelect: 'none',
                          background: 'rgba(255, 255, 255, 0.005)'
                        }}
                        className="hover-card-header"
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <motion.div
                              animate={{ rotate: isExpanded ? 90 : 0 }}
                              transition={{ duration: 0.15 }}
                              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--muted)' }}
                            >
                              <ChevronRight size={16} />
                            </motion.div>
                            <h3 style={{ fontSize: '15px', fontWeight: 800, color: 'var(--foreground)', margin: 0, letterSpacing: '-0.02em' }}>
                              {t.topic}
                            </h3>
                          </div>

                          <div style={{ fontSize: '12px', color: 'var(--muted)', fontWeight: 600 }}>
                            <span style={{ color: 'var(--foreground)' }}>{t.solved}</span>
                            <span style={{ color: 'var(--muted-foreground)' }}> / {t.total} Solved</span>
                            <span style={{ marginLeft: '8px', color: 'var(--accent)', background: 'rgba(245, 158, 11, 0.08)', padding: '2px 6px', borderRadius: '4px', fontSize: '10px', fontWeight: 700 }}>
                              {t.pct}%
                            </span>
                          </div>
                        </div>

                        {/* Topic Progress Bar */}
                        <div style={{ width: '100%', height: '5px', background: 'rgba(255,255,255,0.03)', borderRadius: '2.5px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.01)' }}>
                          <div 
                            style={{ 
                              width: `${t.pct}%`, 
                              height: '100%', 
                              background: 'linear-gradient(90deg, var(--accent) 0%, #f97316 100%)', 
                              borderRadius: '2.5px',
                              transition: 'width 0.3s ease-in-out',
                              boxShadow: '0 0 8px rgba(245, 158, 11, 0.3)'
                            }} 
                          />
                        </div>
                      </div>

                      {/* Subtopics Accordion */}
                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2, ease: 'easeInOut' }}
                            style={{ overflow: 'hidden', background: 'rgba(9, 9, 11, 0.2)', borderTop: '1px solid rgba(255, 255, 255, 0.02)' }}
                          >
                            <div style={{ padding: '16px 20px 20px 20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                              {t.subtopics.map(sub => {
                                if (sub.problems.length === 0) return null;
                                
                                const subKey = `${t.topic}:${sub.name}`;
                                const isSubExpanded = expandedSubtopics.has(subKey);
                                const subLimit = subtopicLimits[subKey] || 30;
                                const hasMoreProblems = sub.problems.length > subLimit;
                                
                                return (
                                  <div 
                                    key={sub.name}
                                    style={{
                                      background: 'rgba(20, 20, 23, 0.3)',
                                      border: '1px solid rgba(255, 255, 255, 0.03)',
                                      borderRadius: '12px',
                                      overflow: 'hidden'
                                    }}
                                  >
                                    {/* Subtopic Header */}
                                    <div 
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setExpandedSubtopics(prev => {
                                          const next = new Set(prev);
                                          if (next.has(subKey)) next.delete(subKey);
                                          else next.add(subKey);
                                          return next;
                                        });
                                      }}
                                      style={{
                                        padding: '12px 16px',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '8px',
                                        background: 'rgba(255, 255, 255, 0.005)',
                                        userSelect: 'none'
                                      }}
                                      className="hover-subcard-header"
                                    >
                                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                          <motion.div
                                            animate={{ rotate: isSubExpanded ? 90 : 0 }}
                                            transition={{ duration: 0.15 }}
                                            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--muted)' }}
                                          >
                                            <ChevronRight size={14} />
                                          </motion.div>
                                          <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--foreground)' }}>
                                            {sub.name}
                                          </span>
                                        </div>
                                        <div style={{ fontSize: '11px', color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                          <span>{sub.solved} / {sub.total} Solved</span>
                                          <span style={{ color: 'var(--easy)', fontWeight: 600 }}>({sub.pct}%)</span>
                                        </div>
                                      </div>

                                      {/* Subtopic Progress Bar */}
                                      <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.02)', borderRadius: '2px', overflow: 'hidden' }}>
                                        <div 
                                          style={{ 
                                            width: `${sub.pct}%`, 
                                            height: '100%', 
                                            background: 'rgba(16, 185, 129, 0.65)',
                                            borderRadius: '2px',
                                            transition: 'width 0.25s ease-in-out'
                                          }} 
                                        />
                                      </div>
                                    </div>

                                    {/* Problems Checklist */}
                                    <AnimatePresence initial={false}>
                                      {isSubExpanded && (
                                        <motion.div
                                          initial={{ height: 0, opacity: 0 }}
                                          animate={{ height: 'auto', opacity: 1 }}
                                          exit={{ height: 0, opacity: 0 }}
                                          transition={{ duration: 0.18, ease: 'easeInOut' }}
                                          style={{ overflow: 'hidden', background: 'rgba(9, 9, 11, 0.15)', borderTop: '1px solid rgba(255, 255, 255, 0.015)' }}
                                        >
                                          <div style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                            {sub.problems.slice(0, subLimit).map(p => {
                                              const isSolved = p.originalIds.some(id => solvedIds.has(id));
                                              const isStarred = p.originalIds.some(id => starredIds.has(id));
                                              const isActive = p.id === activeProblemId;
                                              const hasNotes = p.originalIds.some(id => (localStorage.getItem(`dsa_notes_${id}`) || '').trim().length > 0);
                                              const sheetBadges = getBadges(p.id);
                                              const estTime = p.difficulty === 'Easy' ? '15m' : p.difficulty === 'Medium' ? '30m' : '45m';

                                              return (
                                                <motion.div 
                                                  key={p.id}
                                                  className={`dsa-problem-card ${isActive ? 'is-active' : ''} ${isSolved ? 'is-solved' : ''}`}
                                                  style={{
                                                    margin: '0 0 10px 0',
                                                    flex: 1
                                                  }}
                                                  whileHover={{ y: -1 }}
                                                  onClick={() => setActiveProblemId(p.id)}
                                                >
                                                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1 }}>
                                                    {/* Custom checkbox */}
                                                    <button 
                                                      role="checkbox"
                                                      aria-checked={isSolved}
                                                      tabIndex={0}
                                                      onClick={(e) => {
                                                        e.stopPropagation();
                                                        toggleSolved(p.id);
                                                      }}
                                                      className={`dsa-checkbox ${isSolved ? 'is-checked' : ''}`}
                                                      style={{
                                                        width: '18px',
                                                        height: '18px',
                                                        border: `1.5px solid ${isSolved ? '#4ade80' : '#3f3f46'}`,
                                                        borderRadius: '6px',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        background: isSolved ? '#4ade80' : 'transparent',
                                                        color: '#fff',
                                                        cursor: 'pointer',
                                                        outline: 'none',
                                                        transition: 'all 180ms ease'
                                                      }}
                                                    >
                                                      {isSolved && <Check size={10} strokeWidth={3.5} />}
                                                    </button>
                                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                                       <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                         <span style={{ fontSize: '0.95rem', fontWeight: 600, color: isActive ? '#fff' : 'rgba(255, 255, 255, 0.9)' }}>
                                                           {p.title}
                                                         </span>
                                                         
                                                         {p.leetcodeId && (
                                                           <a 
                                                             href={p.canonicalSolveUrl || `https://leetcode.com/problems/${normalizeString(p.title)}/`}
                                                             target="_blank" 
                                                             rel="noopener noreferrer"
                                                             onClick={(e) => e.stopPropagation()}
                                                             className={`dsa-meta-badge dsa-badge-${p.platform === 'lc' ? 'lc' : 'gfg'}`}
                                                             title={`Open on ${p.platform === 'lc' ? 'LeetCode' : 'GeeksforGeeks'}`}
                                                           >
                                                             {p.platform === 'lc' ? `LC ${p.leetcodeId} ↗` : 'GFG ↗'}
                                                           </a>
                                                         )}
                                                       </div>

                                                       <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                                                         <span className={`dsa-meta-badge ${p.difficulty}`}>
                                                           {p.difficulty}
                                                         </span>

                                                         <span className="dsa-meta-badge">
                                                           <Clock size={10} /> {estTime}
                                                         </span>

                                                         {hasNotes && (
                                                           <span className="dsa-meta-badge easy">
                                                             <FileText size={10} /> Notes
                                                           </span>
                                                         )}

                                                         {sheetBadges.map(badge => (
                                                           <span key={badge} className="dsa-meta-badge dsa-badge-company">
                                                             {badge}
                                                           </span>
                                                         ))}
                                                       </div>
                                                     </div>
                                                   </div>

                                                   <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }} onClick={(e) => e.stopPropagation()}>
                                                     <button
                                                       onClick={() => toggleStarred(p.id)}
                                                       style={{
                                                         background: 'transparent',
                                                         border: 'none',
                                                         cursor: 'pointer',
                                                         color: isStarred ? 'var(--color-accent)' : 'var(--color-muted-foreground)',
                                                         transition: 'color 180ms ease',
                                                         outline: 'none',
                                                         display: 'flex',
                                                         alignItems: 'center',
                                                         justifyContent: 'center',
                                                         padding: '4px'
                                                       }}
                                                       title={isStarred ? "Remove Bookmark" : "Bookmark"}
                                                     >
                                                       <Star size={14} fill={isStarred ? "var(--color-accent)" : "none"} strokeWidth={2} />
                                                     </button>
                                                   </div>
                                                </motion.div>
                                              );
                                            })}

                                            {/* Show more problems */}
                                            {hasMoreProblems && (
                                              <button
                                                onClick={(e) => {
                                                  e.stopPropagation();
                                                  setSubtopicLimits(prev => ({
                                                    ...prev,
                                                    [subKey]: subLimit + 50
                                                  }));
                                                }}
                                                style={{
                                                  background: 'rgba(255, 255, 255, 0.02)',
                                                  border: '1px solid rgba(255, 255, 255, 0.04)',
                                                  borderRadius: '6px',
                                                  color: 'var(--accent)',
                                                  fontSize: '11px',
                                                  fontWeight: 700,
                                                  cursor: 'pointer',
                                                  padding: '8px',
                                                  textAlign: 'center',
                                                  width: '100%',
                                                  outline: 'none',
                                                  marginTop: '4px',
                                                  transition: 'all 150ms ease'
                                                }}
                                                className="btn-show-more"
                                              >
                                                Show more (+{sub.problems.length - subLimit} problems)
                                              </button>
                                            )}
                                          </div>
                                        </motion.div>
                                      )}
                                    </AnimatePresence>
                                  </div>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        );
      };

  const renderStudySheetExplorer = () => {
    // Let's compute overall sheets stats:
    const allProblems = sections.flatMap(s => s.problems);
    const totalProblemsCount = allProblems.length;
    const solvedProblemsCount = allProblems.filter(p => solvedIds.has(p.id)).length;
    const progressPct = totalProblemsCount > 0 ? Math.round((solvedProblemsCount / totalProblemsCount) * 100) : 0;

    // Let's get a nice custom description for each sheet:
    let sheetDescription = "Track, solve, and master core algorithmic problem structures with dedicated AI assistant feedback.";
    if (title.includes("A2Z") || title.includes("Striver")) {
      sheetDescription = "Striver's A2Z DSA Sheet: A structured step-by-step masterclass covering 450+ fundamental coding problems.";
    } else if (title.includes("NeetCode")) {
      sheetDescription = "NeetCode 150: The definitive guide of 150 problems covering essential interview patterns.";
    } else if (title.includes("Blind")) {
      sheetDescription = "Blind 75: The original, highly-recommended list of 75 essential interview questions.";
    } else if (title.includes("Pratyush")) {
      sheetDescription = "Padho with Pratyush: A curated roadmap to master data structures and algorithms from basics to advanced.";
    }

    const toggleSection = (idx: number) => {
      setExpandedSections(prev => ({
        ...prev,
        [idx]: !prev[idx]
      }));
    };

    return (
      <div 
        className="dsa-sheet-container"
        style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '24px', 
          flex: 1, 
          padding: 'clamp(12px, 3vw, 24px) clamp(16px, 4vw, 36px)', 
          height: '100%', 
          overflowY: 'auto',
          background: 'var(--bg)'
        }}
      >
        {/* Title & Stats */}
        <div className="premium-workspace-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px', position: 'relative', overflow: 'hidden' }}>
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-[80px] pointer-events-none" />
          <div>
            <span className="text-[10px] text-accent font-bold uppercase tracking-wider font-mono">Study Sheet</span>
            <h2 className="text-h2 font-bold text-foreground m-0 tracking-tight" style={{ fontSize: '1.8rem', marginTop: '4px' }}>{title}</h2>
            <p className="text-small text-muted leading-relaxed m-0 mt-2 max-w-[640px]" style={{ color: 'var(--color-muted-foreground)' }}>
              {sheetDescription}
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <div className="dsa-meta-badge" style={{ padding: '6px 12px', height: 'auto', fontSize: '12px' }}>
              Solved: <strong>{solvedProblemsCount} / {totalProblemsCount}</strong>
            </div>
            <div className="dsa-meta-badge" style={{ padding: '6px 12px', height: 'auto', fontSize: '12px' }}>
              Completion: <strong>{progressPct}%</strong>
            </div>
            <div style={{ flex: 1, minWidth: '150px', background: 'rgba(255,255,255,0.04)', height: '6px', borderRadius: '3px', overflow: 'hidden', marginLeft: '8px' }}>
              <div style={{ width: `${progressPct}%`, background: 'var(--color-accent)', height: '100%', transition: 'width 0.3s ease' }} />
            </div>
          </div>
        </div>

        {/* Sections Accordion */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {sections.map((sec, idx) => {
            const isExpanded = expandedSections[idx];
            const secTotal = sec.problems.length;
            const secSolved = sec.problems.filter(p => solvedIds.has(p.id)).length;
            const secPct = secTotal > 0 ? Math.round((secSolved / secTotal) * 100) : 0;

            // Filter problems inside the section based on global search & diff filter if any
            const matchingProblems = sec.problems.filter(p => {
              if (searchQuery && !p.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
              if (filterDiff && p.diff !== filterDiff) return false;
              return true;
            });

            // Skip rendering section if filtering matches nothing in this section
            if (matchingProblems.length === 0 && (searchQuery || filterDiff)) {
              return null;
            }

            return (
              <div key={idx} className="premium-workspace-card" style={{ padding: 0, overflow: 'hidden', border: '1px solid var(--color-border-subtle)' }}>
                {/* Header */}
                <div 
                  onClick={() => toggleSection(idx)}
                  style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'space-between', 
                    padding: '16px 20px', 
                    cursor: 'pointer', 
                    background: isExpanded ? 'rgba(255,255,255,0.02)' : 'transparent',
                    transition: 'background 0.2s ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flex: 1, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '1.05rem', fontWeight: 650, color: '#fff' }}>{sec.title}</span>
                    <span className="dsa-meta-badge">
                      {secSolved}/{secTotal} Solved
                    </span>
                    {/* Small progress bar */}
                    <div style={{ width: '80px', background: 'rgba(255,255,255,0.04)', height: '4px', borderRadius: '2px', overflow: 'hidden' }}>
                      <div style={{ width: `${secPct}%`, background: 'var(--color-success)', height: '100%' }} />
                    </div>
                  </div>
                  <div>
                    {isExpanded ? <ChevronDown size={18} style={{ color: 'var(--color-muted-foreground)' }} /> : <ChevronRight size={18} style={{ color: 'var(--color-muted-foreground)' }} />}
                  </div>
                </div>

                {/* Problems list */}
                {isExpanded && (
                  <div style={{ padding: '12px 20px 20px 20px', display: 'flex', flexDirection: 'column', gap: '10px', borderTop: '1px solid rgba(255,255,255,0.02)' }}>
                    {matchingProblems.map(p => {
                      const isSolved = solvedIds.has(p.id);
                      const isStarred = starredIds.has(p.id);
                      const isActive = p.id === activeProblemId;
                      const hasNotes = (localStorage.getItem(`dsa_notes_${p.id}`) || '').trim().length > 0;
                      const estTime = p.diff === 'Easy' ? '15m' : p.diff === 'Medium' ? '30m' : '45m';

                      return (
                        <motion.div 
                          key={p.id}
                          className={`dsa-problem-card ${isActive ? 'is-active' : ''} ${isSolved ? 'is-solved' : ''}`}
                          style={{
                            margin: 0,
                            flex: 1
                          }}
                          whileHover={{ y: -1 }}
                          onClick={() => setActiveProblemId(p.id)}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1 }}>
                            {/* Custom checkbox */}
                            <button 
                              role="checkbox"
                              aria-checked={isSolved}
                              tabIndex={0}
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleSolved(p.id);
                              }}
                              className={`dsa-checkbox ${isSolved ? 'is-checked' : ''}`}
                              style={{
                                width: '18px',
                                height: '18px',
                                border: `1.5px solid ${isSolved ? '#4ade80' : '#3f3f46'}`,
                                borderRadius: '6px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                background: isSolved ? '#4ade80' : 'transparent',
                                color: '#fff',
                                cursor: 'pointer',
                                outline: 'none',
                                transition: 'all 180ms ease'
                              }}
                            >
                              {isSolved && <Check size={10} strokeWidth={3.5} />}
                            </button>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <span style={{ fontSize: '0.95rem', fontWeight: 600, color: isActive ? '#fff' : 'rgba(255, 255, 255, 0.9)' }}>
                                  {p.name}
                                </span>
                                
                                {p.canonicalSolveUrl ? (
                                  <a 
                                    href={p.canonicalSolveUrl}
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    onClick={(e) => e.stopPropagation()}
                                    className={`dsa-meta-badge dsa-badge-${p.canonicalSolveUrl.includes('geeksforgeeks.org') ? 'gfg' : 'lc'}`}
                                    title={`Open on ${p.canonicalSolveUrl.includes('geeksforgeeks.org') ? 'GeeksforGeeks' : 'LeetCode'}`}
                                  >
                                    {p.canonicalSolveUrl.includes('geeksforgeeks.org') ? 'GFG ↗' : 'LC ↗'}
                                  </a>
                                ) : (
                                  <span className="dsa-meta-badge" style={{ color: 'rgba(255,255,255,0.3)', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', cursor: 'default' }}>
                                    Offline
                                  </span>
                                )}
                              </div>

                              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                                <span className={`dsa-meta-badge ${p.diff}`}>
                                  {p.diff}
                                </span>

                                <span className="dsa-meta-badge">
                                  <Clock size={10} /> {estTime}
                                </span>

                                {hasNotes && (
                                  <span className="dsa-meta-badge easy">
                                    <FileText size={10} /> Notes
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }} onClick={(e) => e.stopPropagation()}>
                            <button
                              onClick={() => toggleStarred(p.id)}
                              style={{
                                background: 'transparent',
                                border: 'none',
                                cursor: 'pointer',
                                color: isStarred ? 'var(--color-accent)' : 'var(--color-muted-foreground)',
                                transition: 'color 180ms ease',
                                outline: 'none',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                padding: '4px'
                              }}
                              title={isStarred ? "Remove Bookmark" : "Bookmark"}
                            >
                              <Star size={14} fill={isStarred ? "var(--color-accent)" : "none"} strokeWidth={2} />
                            </button>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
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

      {!isFocusMode && (
        isTopicView ? renderTopicExplorer() : renderStudySheetExplorer()
      )}

      {/* ─── Resizable Divider handle ─── */}
      {activeProblemId && !panelCollapsed && !isFocusMode && (
        <div 
          className={`resize-gutter ${isResizing ? 'active' : ''}`}
          onMouseDown={() => setIsResizing(true)}
          onDoubleClick={() => {
            setPanelWidth(540);
            localStorage.setItem('dsa_panel_width', '540');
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
              background: '#09090b'
            }}
          >
            {activeProblem ? (
              <div style={{ maxWidth: '750px', marginLeft: 'auto', marginRight: 'auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>
                
                {/* 1. Header Information */}
                <div className="premium-workspace-header" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <span style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: 'var(--font-mono)', color: 'var(--color-muted-foreground)' }}>Active Workspace Details</span>
                  <h3 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#ffffff', margin: 0, letterSpacing: '-0.02em', lineHeight: 1.25 }}>{activeProblem.name}</h3>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center', marginTop: '4px' }}>
                    <span className={`dsa-meta-badge ${activeProblem.diff}`}>{activeProblem.diff}</span>
                    {getBadges(activeProblem.id).map(badge => (
                      <span key={badge} className="dsa-meta-badge dsa-badge-company">{badge}</span>
                    ))}
                    <span className="dsa-meta-badge font-mono">ID: {activeProblem.id}</span>
                    {activeProblem.canonicalSolveUrl && (
                      <span className={`dsa-meta-badge dsa-badge-${activeProblem.canonicalSolveUrl.includes('geeksforgeeks.org') ? 'gfg' : 'lc'}`}>
                        {activeProblem.canonicalSolveUrl.includes('geeksforgeeks.org') ? 'GFG' : 'LeetCode'}
                      </span>
                    )}
                  </div>
                </div>

                {/* 2. Quick Actions Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '10px' }}>
                  {/* Generate Guide Action */}
                  <button
                    onClick={handleGenerateAIDocs}
                    disabled={isGeneratingGuide}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'flex-start',
                      justifyContent: 'center',
                      padding: '12px 14px',
                      borderRadius: '10px',
                      textAlign: 'left',
                      background: 'rgba(255, 255, 255, 0.015)',
                      border: '1px solid rgba(255, 255, 255, 0.04)',
                      cursor: 'pointer',
                      gap: '6px',
                      transition: 'all 180ms ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = 'var(--color-accent)';
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.04)';
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.015)';
                    }}
                  >
                    <Sparkles size={14} style={{ color: 'var(--color-accent)' }} />
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontSize: '11px', fontWeight: 650, color: '#fff' }}>AI Study Guide</span>
                      <span style={{ fontSize: '9px', color: 'var(--color-muted-foreground)' }}>
                        {noteText.trim() ? 'Regenerate guide' : 'Generate FAANG docs'}
                      </span>
                    </div>
                  </button>

                  {/* Open Notes Action */}
                  <button
                    onClick={() => setActiveDetailsTab('notes')}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'flex-start',
                      justifyContent: 'center',
                      padding: '12px 14px',
                      borderRadius: '10px',
                      textAlign: 'left',
                      background: 'rgba(255, 255, 255, 0.015)',
                      border: '1px solid rgba(255, 255, 255, 0.04)',
                      cursor: 'pointer',
                      gap: '6px',
                      transition: 'all 180ms ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = '#4ade80';
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.04)';
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.015)';
                    }}
                  >
                    <FileText size={14} style={{ color: '#4ade80' }} />
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontSize: '11px', fontWeight: 650, color: '#fff' }}>Outline Notes</span>
                      <span style={{ fontSize: '9px', color: 'var(--color-muted-foreground)' }}>Document revision key insights</span>
                    </div>
                  </button>

                  {/* Code Sandbox Action */}
                  <button
                    onClick={() => setActiveDetailsTab('code')}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'flex-start',
                      justifyContent: 'center',
                      padding: '12px 14px',
                      borderRadius: '10px',
                      textAlign: 'left',
                      background: 'rgba(255, 255, 255, 0.015)',
                      border: '1px solid rgba(255, 255, 255, 0.04)',
                      cursor: 'pointer',
                      gap: '6px',
                      transition: 'all 180ms ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = '#60a5fa';
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.04)';
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.015)';
                    }}
                  >
                    <Code size={14} style={{ color: '#60a5fa' }} />
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontSize: '11px', fontWeight: 650, color: '#fff' }}>Sandbox IDE</span>
                      <span style={{ fontSize: '9px', color: 'var(--color-muted-foreground)' }}>Edit code template</span>
                    </div>
                  </button>

                  {/* Toggle Star/Favorite Action */}
                  <button
                    onClick={() => toggleStarred(activeProblem.id)}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'flex-start',
                      justifyContent: 'center',
                      padding: '12px 14px',
                      borderRadius: '10px',
                      textAlign: 'left',
                      background: 'rgba(255, 255, 255, 0.015)',
                      border: '1px solid rgba(255, 255, 255, 0.04)',
                      cursor: 'pointer',
                      gap: '6px',
                      transition: 'all 180ms ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = '#fbbf24';
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.04)';
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.015)';
                    }}
                  >
                    <Star size={14} fill={starredIds.has(activeProblem.id) ? '#fbbf24' : 'none'} style={{ color: '#fbbf24' }} />
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontSize: '11px', fontWeight: 650, color: '#fff' }}>Bookmark</span>
                      <span style={{ fontSize: '9px', color: 'var(--color-muted-foreground)' }}>
                        {starredIds.has(activeProblem.id) ? 'Saved in favorites' : 'Save for quick revision'}
                      </span>
                    </div>
                  </button>
                </div>

                {/* Sub-tab 1: 📖 Docs / Learn */}
                {activeDetailsTab === 'preview' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    
                    {/* 3. Study Guide Preview Section */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <span style={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-muted-foreground)' }}>Study Guide Preview</span>
                      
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
                          className="premium-workspace-card"
                          style={{
                            padding: '36px 24px',
                            textAlign: 'center',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '16px',
                            background: 'rgba(255, 255, 255, 0.008)',
                            border: '1px dashed rgba(255,255,255,0.06)'
                          }}
                        >
                          <div 
                            style={{
                              width: '48px',
                              height: '48px',
                              borderRadius: '50%',
                              background: 'rgba(242, 123, 80, 0.08)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              boxShadow: '0 0 20px rgba(242, 123, 80, 0.1)'
                            }}
                          >
                            <Sparkles size={22} style={{ color: 'var(--color-accent)' }} />
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, margin: 0, color: '#fff' }}>AI Study Guide Outline</h4>
                            <p style={{ fontSize: '0.78rem', color: 'var(--color-muted-foreground)', margin: 0, maxWidth: '340px', lineHeight: 1.5 }}>
                              Generate an interactive FAANG study guide outlining intuitive explanations, optimal solutions, dry runs, and time/space complexity analysis.
                            </p>
                          </div>
                          <button
                            onClick={handleGenerateAIDocs}
                            disabled={isGeneratingGuide}
                            className="btn-dsa-primary"
                            style={{
                              padding: '8px 20px',
                              borderRadius: '8px',
                              fontWeight: '600',
                              fontSize: '0.75rem',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '8px',
                              background: 'var(--color-accent)',
                              color: '#fff',
                              border: 'none',
                              transition: 'all 180ms ease'
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.transform = 'scale(1.03)';
                              e.currentTarget.style.boxShadow = '0 0 15px rgba(242, 123, 80, 0.4)';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.transform = 'scale(1)';
                              e.currentTarget.style.boxShadow = 'none';
                            }}
                          >
                            <Sparkles size={12} /> {isGeneratingGuide ? 'Synthesizing...' : 'Generate Study Guide'}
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

                    {/* 4. Resources Section */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <span style={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-muted-foreground)' }}>Solve References & Resources</span>
                      <div className="premium-workspace-card" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                          <span style={{ fontSize: '12px', fontWeight: 600, color: '#fff' }}>Official Interactive Solve Page</span>
                          <span style={{ fontSize: '10px', color: 'var(--color-muted-foreground)' }}>Submit and run your test cases on the primary coding platform.</span>
                        </div>
                        {activeProblem.canonicalSolveUrl ? (
                          <a
                            href={activeProblem.canonicalSolveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-dsa-primary"
                            style={{
                              padding: '8px 16px',
                              borderRadius: '8px',
                              fontWeight: '600',
                              fontSize: '0.72rem',
                              textDecoration: 'none',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '6px'
                            }}
                          >
                            Solve Problem <ExternalLink size={12} />
                          </a>
                        ) : (
                          <span style={{ fontSize: '11px', color: 'var(--color-muted-foreground)', fontStyle: 'italic' }}>No URL Available</span>
                        )}
                      </div>
                    </div>

                    {/* 5. Progress Section */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <span style={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-muted-foreground)' }}>Revision & Progress Status</span>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px' }}>
                        <div className="premium-workspace-card" style={{ flexDirection: 'row', alignItems: 'center', gap: '12px' }}>
                          <button
                            onClick={() => toggleSolved(activeProblem.id)}
                            style={{
                              width: '20px',
                              height: '20px',
                              borderRadius: '6px',
                              border: solvedIds.has(activeProblem.id) ? 'none' : '2px solid var(--color-border)',
                              background: solvedIds.has(activeProblem.id) ? 'var(--color-success)' : 'transparent',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: '#fff',
                              cursor: 'pointer',
                              outline: 'none'
                            }}
                          >
                            {solvedIds.has(activeProblem.id) && <Check size={12} strokeWidth={3} />}
                          </button>
                          <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <span style={{ fontSize: '12px', fontWeight: 650, color: '#fff' }}>Problem Completed</span>
                            <span style={{ fontSize: '9px', color: 'var(--color-muted-foreground)' }}>
                              {solvedIds.has(activeProblem.id) ? 'Marked as completed' : 'Mark as solved'}
                            </span>
                          </div>
                        </div>
                        <div className="premium-workspace-card" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '12px' }}>
                          <Clock size={16} style={{ color: 'var(--color-accent)' }} />
                          <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <span style={{ fontSize: '12px', fontWeight: 650, color: '#fff' }}>Estimated Practice Time</span>
                            <span style={{ fontSize: '10px', color: 'var(--color-muted-foreground)', fontWeight: 600 }}>
                              Target: {activeProblem.estTime || (activeProblem.diff === 'Easy' ? '15m' : activeProblem.diff === 'Medium' ? '30m' : '45m')}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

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
                      <div style={{ display: 'flex', background: '#09090b', border: '1px solid var(--border)', borderRadius: '12px', minHeight: '350px', overflow: 'hidden' }}>
                        {/* Line Numbers column */}
                        <div style={{
                          padding: '12px 10px',
                          background: 'rgba(0,0,0,0.15)',
                          borderRight: '1px solid rgba(255,255,255,0.03)',
                          color: 'var(--color-muted-foreground)',
                          textAlign: 'right',
                          userSelect: 'none',
                          minWidth: '40px',
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: '0.76rem',
                          lineHeight: 1.6,
                        }}>
                          {(codeText || '').split('\n').map((_, idx) => (
                            <div key={idx} style={{ height: '1.6em' }}>{idx + 1}</div>
                          ))}
                        </div>
                        {/* Textarea */}
                        <textarea
                          className="notepad-textarea"
                          style={{
                            background: 'transparent',
                            fontFamily: "'JetBrains Mono', monospace",
                            flex: 1,
                            minHeight: '350px',
                            fontSize: '0.76rem',
                            border: 'none',
                            outline: 'none',
                            padding: '12px',
                            lineHeight: 1.6,
                            color: '#e4e4e7',
                            resize: 'none'
                          }}
                          placeholder={`// Paste your optimal approach solution code here...
function solve(input) {
  // Let's design optimal complexity...
}`}
                          value={codeText}
                          onKeyDown={(e) => {
                            if (e.key === 'Tab') {
                              e.preventDefault();
                              const target = e.currentTarget;
                              const start = target.selectionStart;
                              const end = target.selectionEnd;
                              const val = target.value;
                              const newVal = val.substring(0, start) + "    " + val.substring(end);
                              setCodeText(newVal);
                              localStorage.setItem(`dsa_code_${activeProblem.id}`, newVal);
                              setTimeout(() => {
                                target.selectionStart = target.selectionEnd = start + 4;
                              }, 0);
                            }
                          }}
                          onChange={(e) => {
                            setCodeText(e.target.value);
                            localStorage.setItem(`dsa_code_${activeProblem.id}`, e.target.value);
                          }}
                        />
                      </div>
                    ) : (
                      <div style={{ display: 'flex', background: '#09090b', border: '1px solid var(--border)', borderRadius: '12px', minHeight: '350px', overflow: 'hidden' }}>
                        {/* Line Numbers column */}
                        <div style={{
                          padding: '12px 10px',
                          background: 'rgba(0,0,0,0.15)',
                          borderRight: '1px solid rgba(255,255,255,0.03)',
                          color: 'var(--color-muted-foreground)',
                          textAlign: 'right',
                          userSelect: 'none',
                          minWidth: '40px',
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: '0.76rem',
                          lineHeight: 1.6,
                        }}>
                          {(codeText || '').split('\n').map((_, idx) => (
                            <div key={idx} style={{ height: '1.6em' }}>{idx + 1}</div>
                          ))}
                        </div>
                        {/* Highlighted code rendering inside pre code */}
                        {(() => {
                          console.log("=== DEBUG: STAGE 5 (Workspace codeText) ===");
                          console.log("Workspace codeText raw:", codeText);
                          console.log("Workspace codeText JSON:", JSON.stringify(codeText));
                          return (
                            <pre
                              style={{
                                flex: 1,
                                padding: '12px',
                                margin: 0,
                                fontFamily: "'JetBrains Mono', monospace",
                                fontSize: '0.76rem',
                                whiteSpace: 'pre',
                                color: '#d4d4d4',
                                overflow: 'auto',
                                lineHeight: 1.6,
                                background: 'transparent'
                              }}
                            ><code style={{ fontFamily: 'inherit' }} dangerouslySetInnerHTML={{ __html: highlightJS(codeText) }} /></pre>
                          );
                        })()}
                      </div>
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

      {contextMenu && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            zIndex: 9999,
            background: 'transparent'
          }}
          onClick={() => setContextMenu(null)}
          onContextMenu={(e) => {
            e.preventDefault();
            setContextMenu(null);
          }}
        >
          <div 
            style={{
              position: 'fixed',
              top: contextMenu.y,
              left: contextMenu.x,
              background: '#121214',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '8px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
              padding: '4px',
              display: 'flex',
              flexDirection: 'column',
              minWidth: '140px',
              zIndex: 10000
            }}
          >
            <button
              onClick={() => {
                toggleSolved(contextMenu.probId);
                setContextMenu(null);
              }}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--foreground)',
                padding: '8px 12px',
                fontSize: '12px',
                textAlign: 'left',
                cursor: 'pointer',
                borderRadius: '4px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
              className="hover-context-item"
            >
              <Check size={12} />
              {solvedIds.has(contextMenu.probId) ? 'Mark Unsolved' : 'Mark Solved'}
            </button>
            <button
              onClick={() => {
                toggleStarred(contextMenu.probId);
                setContextMenu(null);
              }}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--foreground)',
                padding: '8px 12px',
                fontSize: '12px',
                textAlign: 'left',
                cursor: 'pointer',
                borderRadius: '4px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
              className="hover-context-item"
            >
              <Star size={12} fill={starredIds.has(contextMenu.probId) ? 'var(--accent)' : 'none'} />
              {starredIds.has(contextMenu.probId) ? 'Remove Star' : 'Star Problem'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
