import React, { useState, useEffect, useRef, useMemo } from 'react';
import type { ProblemItem } from '../data/dsaData';
import { PROBLEM_LINKS } from '../data/dsaData';
import { parseMarkdown } from '../utils/markdown';
import { supabase } from '../supabase';
import { FileText, Eye, Code, Brain, ArrowRight, Sparkles, Check, X, Copy, Columns, Star, Clock } from 'lucide-react';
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
}) => {
  const [activeDetailsTab, setActiveDetailsTab] = useState<'preview' | 'code' | 'notes' | 'ai'>('preview');
  const [noteText, setNoteText] = useState('');
  const [codeText, setCodeText] = useState('');
  const [sandboxMode, setSandboxMode] = useState<'edit' | 'preview'>('edit');
  const [copiedCode, setCopiedCode] = useState(false);
  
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

  // Calculate section progress
  const activeSectionSolvedCount = activeSection
    ? activeSection.problems.filter(p => solvedIds.has(p.id)).length
    : 0;
  const activeSectionTotalCount = activeSection ? activeSection.problems.length : 0;
  const activeSectionPercentage = activeSectionTotalCount > 0
    ? Math.round((activeSectionSolvedCount / activeSectionTotalCount) * 100)
    : 0;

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
        setMessages(prev => [...prev, { role: 'assistant', text: data.reply || "Let's optimize this. What complexity are you aiming for?" }]);
      } else {
        throw new Error("Proxy error");
      }
    } catch (err) {
      console.warn("AI Coach offline or error. Replying with standard tip.", err);
      setTimeout(() => {
        setMessages(prev => [
          ...prev,
          {
            role: 'assistant',
            text: `Analyzing "${p.name}". To optimize, make sure to consider:
1. Pointers or window constraints (Two Pointers/Sliding Window).
2. Trading space for time (using a HashMap/HashSet).
3. Base cases and memoization if recursive.
Let me know if you would like me to review your code template.`
          }
        ]);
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
          border: 1px solid var(--border-muted);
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
          border: 1px solid var(--border-muted);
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
          border: 1px solid var(--border-muted);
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
        {/* Header Title & Progress */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', fontFamily: "'JetBrains Mono', monospace", color: 'var(--accent)', fontWeight: 700, letterSpacing: '0.08em' }}>Roadmap Guide</span>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text)', margin: '4px 0 0 0' }}>{title}</h2>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--muted)', fontWeight: 500 }}>Active Chapter Solved</div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text)' }}>
                {activeSectionSolvedCount} / {activeSectionTotalCount} <span style={{ color: 'var(--muted)', fontSize: '0.72rem' }}>({activeSectionPercentage}%)</span>
              </div>
            </div>
            <div style={{ width: '48px', height: '48px', position: 'relative' }}>
              {/* Simple Radial Progress */}
              <svg width="48" height="48" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="16" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="3" />
                <circle cx="18" cy="18" r="16" fill="none" stroke="var(--accent)" strokeWidth="3"
                        strokeDasharray="100 100"
                        strokeDashoffset={100 - activeSectionPercentage}
                        strokeLinecap="round"
                        transform="rotate(-90 18 18)" />
              </svg>
            </div>
          </div>
        </div>

        {/* 🧠 What Should I Learn Next Module Banner */}
        {nextProblemToLearn ? (
          <div 
            onClick={() => {
              setActiveSectionIndex(nextProblemToLearn.sectionIndex);
              setActiveProblemId(nextProblemToLearn.problem.id);
            }}
            style={{
              background: 'radial-gradient(circle at top right, rgba(59, 130, 246, 0.08), transparent 50%), rgba(255, 255, 255, 0.01)',
              border: '1.5px solid var(--accent)',
              borderRadius: '16px',
              padding: '20px 24px',
              cursor: 'pointer',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.03)',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
              <div style={{ background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.2)', padding: '10px', borderRadius: '12px', color: 'var(--accent)' }}>
                <Sparkles size={20} className="animate-pulse" />
              </div>
              <div>
                <span style={{ fontSize: '0.62rem', fontFamily: "'JetBrains Mono', monospace", color: 'var(--accent)', textTransform: 'uppercase', fontWeight: 'bold', letterSpacing: '0.05em' }}>What should I learn next?</span>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text)', margin: '4px 0' }}>
                  Next Up: {nextProblemToLearn.problem.name}
                </h3>
                <p style={{ fontSize: '0.75rem', color: 'var(--muted)', margin: 0 }}>
                  Active Section: <span style={{ color: 'var(--text)' }}>{nextProblemToLearn.sectionTitle}</span> • Focus on solving and documenting code templates.
                </p>
              </div>
            </div>

            <button 
              className="details-btn"
              style={{
                background: 'var(--accent)',
                border: 'none',
                color: '#131211',
                padding: '8px 16px',
                borderRadius: '8px',
                fontSize: '0.78rem',
                fontWeight: 'bold',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(59, 130, 246, 0.15)'
              }}
            >
              Solve & Learn <ArrowRight size={14} />
            </button>
          </div>
        ) : (
          <div 
            style={{
              background: 'rgba(16, 185, 129, 0.04)',
              border: '1px dashed #10b981',
              borderRadius: '16px',
              padding: '16px 20px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              color: '#10b981'
            }}
          >
            <Check size={18} />
            <div style={{ fontSize: '0.78rem', fontWeight: 'bold' }}>All problems completed in this roadmap sheet! Outstanding work.</div>
          </div>
        )}

        {/* Timeline Chapters / Stage Cards Tracker */}
        <div>
          <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', fontFamily: "'JetBrains Mono', monospace", color: 'var(--muted)', fontWeight: 700, letterSpacing: '0.08em', marginBottom: '12px' }}>
            Roadmap Stages Path
          </div>
          <div className="stage-track">
            {sections.map((sec, idx) => {
              const isSecActive = idx === normalizedSectionIndex;
              const total = sec.problems.length;
              const solved = sec.problems.filter(p => solvedIds.has(p.id)).length;
              const pct = total > 0 ? Math.round((solved / total) * 100) : 0;
              
              // Count details
              const sEasy = sec.problems.filter(p => p.diff === 'Easy').length;
              const sMed = sec.problems.filter(p => p.diff === 'Medium').length;
              const sHard = sec.problems.filter(p => p.diff === 'Hard').length;

              return (
                <div 
                  key={idx}
                  className={`stage-card ${isSecActive ? 'active' : ''}`}
                  onClick={() => {
                    setActiveSectionIndex(idx);
                    setActiveProblemId(null);
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ fontSize: '0.62rem', fontFamily: "'JetBrains Mono', monospace", color: 'var(--muted)' }}>STAGE 0{idx + 1}</span>
                    <span style={{ fontSize: '0.65rem', fontWeight: 650, color: 'var(--text)' }}>{solved}/{total} ({pct}%)</span>
                  </div>
                  
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text)', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden', marginBottom: '8px' }} title={sec.title}>
                    {sec.title}
                  </div>

                  <div style={{ display: 'flex', gap: '4px', marginBottom: '8px' }}>
                    {sEasy > 0 && <span style={{ fontSize: '0.58rem', padding: '1px 3px', border: '1px solid rgba(16, 185, 129, 0.2)', background: 'rgba(16, 185, 129, 0.05)', color: '#10b981', borderRadius: '3px' }}>{sEasy}E</span>}
                    {sMed > 0 && <span style={{ fontSize: '0.58rem', padding: '1px 3px', border: '1px solid rgba(245, 158, 11, 0.2)', background: 'rgba(245, 158, 11, 0.05)', color: '#f59e0b', borderRadius: '3px' }}>{sMed}M</span>}
                    {sHard > 0 && <span style={{ fontSize: '0.58rem', padding: '1px 3px', border: '1px solid rgba(239, 68, 68, 0.2)', background: 'rgba(239, 68, 68, 0.05)', color: '#ef4444', borderRadius: '3px' }}>{sHard}H</span>}
                  </div>

                  <div style={{ height: '3px', background: 'rgba(255,255,255,0.03)', borderRadius: '1.5px', overflow: 'hidden' }}>
                    <div style={{ width: `${pct}%`, background: 'var(--accent)', height: '100%' }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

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
                        borderColor: isActive ? 'var(--accent)' : 'var(--border-muted)',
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

      {/* ─── Resizable Divider handle ─── */}
      {activeProblemId && !panelCollapsed && (
        <div 
          className={`resize-gutter ${isResizing ? 'active' : ''}`}
          onMouseDown={() => setIsResizing(true)}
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
            width: `${panelWidth}px`,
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
                onClick={() => setActiveDetailsTab('code')}
                title="Code Reference Sandbox"
              >
                <Code className="workspace-tab-icon" size={12} />
                <span>Sandbox</span>
              </button>
              <button 
                className={`workspace-tab ${activeDetailsTab === 'notes' ? 'active' : ''}`} 
                onClick={() => setActiveDetailsTab('notes')}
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

            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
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
                    <span style={{ fontSize: '0.72rem', textTransform: 'uppercase', fontFamily: "'JetBrains Mono', monospace", color: 'var(--muted)' }}>AI Mentor conversation drawer</span>
                    <div
                      style={{
                        background: '#09090b',
                        border: '1px solid var(--border)',
                        borderRadius: '12px',
                        padding: '14px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '12px',
                        height: '420px',
                        overflow: 'hidden'
                      }}
                    >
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
                                {isUser ? 'User' : 'AI Mentor'}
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
                            <div style={{ fontSize: '0.58rem', fontFamily: "'JetBrains Mono', monospace", fontWeight: 'bold', color: 'var(--easy)', marginBottom: '4px' }}>AI Mentor</div>
                            <div style={{ fontSize: '0.74rem', color: 'var(--muted)', fontFamily: 'monospace' }} className="animate-pulse">&gt; typing...</div>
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
                          placeholder="Ask a question about optimal approach or hints..."
                          style={{ flex: 1, background: '#131211', border: '1px solid var(--border)', color: 'var(--text)', outline: 'none', borderRadius: '6px', padding: '6px 10px', fontSize: '0.75rem' }}
                        />
                        <button
                          onClick={handleSendChatMessage}
                          style={{ background: 'var(--accent)', border: 'none', color: '#131211', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '0.75rem', fontWeight: 'bold' }}
                        >
                          Send
                        </button>
                      </div>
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

      {/* Floating Expand Tab control when learning panel collapsed */}
      {activeProblemId && panelCollapsed && (
        <button
          onClick={() => setPanelCollapsed(false)}
          title="Show Workspace Panel"
          style={{
            position: 'absolute',
            bottom: '24px',
            right: '24px',
            width: '42px',
            height: '42px',
            borderRadius: '50%',
            background: 'var(--accent)',
            color: '#131211',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 8px 24px rgba(59, 130, 246, 0.3)',
            zIndex: 100
          }}
        >
          <Columns size={18} />
        </button>
      )}
    </div>
  );
};
