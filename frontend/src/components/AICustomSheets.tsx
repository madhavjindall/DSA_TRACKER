import React, { useState, useEffect, useRef, useMemo } from 'react';
import type { ProblemItem } from '../data/dsaData';
import { PROBLEM_LINKS } from '../data/dsaData';
import { parseMarkdown } from '../utils/markdown';
import { supabase } from '../services/supabase';
import { FileText, Eye, Code, Brain, Sparkles, Check, X, Copy, Columns, Trash2, Plus, Star, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

interface AICustomSheetsProps {
  solvedIds: Set<string>;
  toggleSolved: (id: string) => void;
  starredIds: Set<string>;
  toggleStarred: (id: string) => void;
  geminiApiKey: string;
  geminiModel: string;
  showToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
  aiSheets: AISheet[];
  setAiSheets: React.Dispatch<React.SetStateAction<AISheet[]>>;
}

interface AISheet {
  id: string;
  name: string;
  sections: {
    title: string;
    difficulty: string;
    explanation?: string;
    template: string;
    problems: ProblemItem[];
  }[];
}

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

export const AICustomSheets: React.FC<AICustomSheetsProps> = ({
  solvedIds,
  toggleSolved,
  starredIds,
  toggleStarred,
  geminiApiKey,
  geminiModel,
  showToast,
  aiSheets,
  setAiSheets,
}) => {
  
  const [activeAiSheetId, setActiveAiSheetId] = useState<string | null>(() => {
    return localStorage.getItem('dsa_active_ai_sheet_id') || null;
  });
  
  const [activeAiSectionIndex, setActiveAiSectionIndex] = useState<number>(0);
  const [activeProblemId, setActiveProblemId] = useState<string | null>(null);
  
  const [activeDetailsTab, setActiveDetailsTab] = useState<'preview' | 'code' | 'notes' | 'ai'>('preview');
  const [targetCompany, setTargetCompany] = useState<string>('Big Tech');
  const [difficulty, setDifficulty] = useState<string>('Mixed');
  const [timeframe, setTimeframe] = useState<string>('30 Days');
  const [sandboxMode, setSandboxMode] = useState<'edit' | 'preview'>('edit');
  const [promptText, setPromptText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showBuilder, setShowBuilder] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);

  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Click outside listener for switcher dropdown
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  // Textarea prompt placeholder rotator
  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex(prev => (prev + 1) % 5);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!isGenerating) {
      setElapsedTime(0);
      return;
    }
    const interval = setInterval(() => {
      setElapsedTime(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isGenerating]);

  const [tabScrolls, setTabScrolls] = useState<Record<string, number>>({});
  const [readingProgress, setReadingProgress] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Restore scroll position when tab changes
  useEffect(() => {
    if (scrollContainerRef.current) {
      const savedScroll = tabScrolls[activeDetailsTab] || 0;
      scrollContainerRef.current.scrollTop = savedScroll;
    }
  }, [activeDetailsTab]);

  // Reset scroll position ONLY when the active problem ID changes
  useEffect(() => {
    setTabScrolls({});
    setReadingProgress(0);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [activeProblemId]);

  const handleScrollEvent = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    const maxScroll = target.scrollHeight - target.clientHeight;
    const scrollPercent = maxScroll > 0 ? target.scrollTop / maxScroll : 0;
    setReadingProgress(scrollPercent);

    // Save scroll position for activeDetailsTab
    setTabScrolls(prev => ({
      ...prev,
      [activeDetailsTab]: target.scrollTop
    }));
  };
  
  const [noteText, setNoteText] = useState('');
  const [codeText, setCodeText] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);

  // Panel Resizing states
  const [panelWidth, setPanelWidth] = useState<number>(() => {
    const saved = localStorage.getItem('dsa_panel_width');
    return saved ? parseInt(saved, 10) : 480;
  });
  const [isResizing, setIsResizing] = useState(false);
  const [panelCollapsed, setPanelCollapsed] = useState(false);

  // AI Mentor chat states for active custom problem
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; text: string }[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // 1. Proactive Active Sheet ID Resolver (Single Source of Truth)
  useEffect(() => {
    if (aiSheets.length === 0) {
      if (activeAiSheetId !== null) {
        setActiveAiSheetId(null);
        setActiveProblemId(null);
      }
      return;
    }

    // Check if current ID exists and is valid
    const sheetExists = aiSheets.some(s => s.id === activeAiSheetId);
    if (!activeAiSheetId || !sheetExists) {
      // Find the last active, or fallback to first sheet
      const fallbackId = aiSheets[0].id;
      setActiveAiSheetId(fallbackId);
      setActiveAiSectionIndex(0);
      setActiveProblemId(null);
    }
  }, [aiSheets, activeAiSheetId]);

  // 2. Validate section index and problem ID against activeSheet
  useEffect(() => {
    const sheet = aiSheets.find(s => s.id === activeAiSheetId);
    if (!sheet) {
      if (activeProblemId !== null) setActiveProblemId(null);
      return;
    }

    // Ensure active section index is in bounds
    if (activeAiSectionIndex >= sheet.sections.length || activeAiSectionIndex < 0) {
      setActiveAiSectionIndex(0);
      setActiveProblemId(null);
      return;
    }

    // Ensure activeProblemId is valid in the current section if set
    if (activeProblemId) {
      const section = sheet.sections[activeAiSectionIndex];
      const hasProblem = section?.problems.some(p => p.id === activeProblemId);
      if (!hasProblem) {
        // Fall back to first problem of the active section
        if (section?.problems.length > 0) {
          setActiveProblemId(section.problems[0].id);
        } else {
          setActiveProblemId(null);
        }
      }
    }
  }, [aiSheets, activeAiSheetId, activeAiSectionIndex, activeProblemId]);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('dsa_ai_sheets', JSON.stringify(aiSheets));
    if (activeAiSheetId) {
      localStorage.setItem('dsa_active_ai_sheet_id', activeAiSheetId);
    } else {
      localStorage.removeItem('dsa_active_ai_sheet_id');
    }
  }, [aiSheets, activeAiSheetId]);

  // Load problem details / reset chat
  useEffect(() => {
    if (activeProblemId) {
      const savedNote = localStorage.getItem(`dsa_notes_${activeProblemId}`) || '';
      const savedCode = localStorage.getItem(`dsa_code_${activeProblemId}`) || '';
      setNoteText(savedNote);
      setCodeText(savedCode);
      setPanelCollapsed(false); // Expand details panel automatically

      const activeSheet = aiSheets.find(s => s.id === activeAiSheetId);
      const p = activeSheet?.sections.flatMap(sec => sec.problems).find(prob => prob.id === activeProblemId);
      if (p) {
        setMessages([
          {
            role: 'assistant',
            text: `Greetings! I've loaded "${p.name}". Let's trace this step-by-step. Before writing code, how would you approach this problem? Let me know if you need a hint, time complexity analysis, or optimal template.`
          }
        ]);
      }
    }
  }, [activeProblemId, activeAiSheetId, aiSheets]);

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

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const activeSheet = aiSheets.find(s => s.id === activeAiSheetId);
  const activeSec = activeSheet?.sections[activeAiSectionIndex >= activeSheet.sections.length ? 0 : activeAiSectionIndex];

  // Selected active problem details
  const activeProblem = useMemo(() => {
    if (!activeProblemId) return null;
    return aiSheets.find(s => s.id === activeAiSheetId)?.sections.flatMap(sec => sec.problems).find(prob => prob.id === activeProblemId) || null;
  }, [activeProblemId, activeAiSheetId, aiSheets]);

  // Keyboard checklist navigation shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA') {
        return;
      }
      if (!activeSec || !activeSec.problems) return;

      const activeIdx = activeSec.problems.findIndex(p => p.id === activeProblemId);

      if (e.key === 'ArrowDown' || e.key === 'j') {
        e.preventDefault();
        const nextIdx = activeIdx < activeSec.problems.length - 1 ? activeIdx + 1 : 0;
        if (activeSec.problems[nextIdx]) {
          setActiveProblemId(activeSec.problems[nextIdx].id);
        }
      } else if (e.key === 'ArrowUp' || e.key === 'k') {
        e.preventDefault();
        const prevIdx = activeIdx > 0 ? activeIdx - 1 : activeSec.problems.length - 1;
        if (activeSec.problems[prevIdx]) {
          setActiveProblemId(activeSec.problems[prevIdx].id);
        }
      } else if (e.key === 'c' || e.key === 'x') {
        if (activeProblemId) {
          e.preventDefault();
          toggleSolved(activeProblemId);
          const p = activeSec.problems.find(item => item.id === activeProblemId);
          if (p) {
            const isSolved = solvedIds.has(activeProblemId);
            showToast(`${isSolved ? 'Marked unsolved' : 'Solved'} problem: ${p.name}`, 'success');
          }
        }
      } else if (e.key === 's') {
        if (activeProblemId) {
          e.preventDefault();
          toggleStarred(activeProblemId);
          const p = activeSec.problems.find(item => item.id === activeProblemId);
          if (p) {
            const isStarred = starredIds.has(activeProblemId);
            showToast(`${isStarred ? 'Removed bookmark' : 'Bookmarked'} problem: ${p.name}`, 'info');
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSec, activeProblemId, setActiveProblemId, toggleSolved, toggleStarred, solvedIds, starredIds, showToast]);

  // Trigger sheet generation
  const triggerAISheetGeneration = async () => {
    const prompt = promptText.trim();
    if (!prompt) {
      alert("Please enter a custom topic prompt.");
      return;
    }

    setIsGenerating(true);
    showToast("Connecting to server & generating roadmap...");

    // Build the Concept Mastery system request
    const enhancedGoal = `Topic: "${prompt}".
Please organize this topic into a concept mastery structure focusing on patterns instead of simple questions.
For each of the 3 stages, in the "explanation" field, you MUST generate a detailed, structured, socratic, mentor-like markdown tutorial. It must contain these exact headers:
- ## ❓ What is this Pattern?
- ## 💡 Intuition & Real-Life Analogy
- ## 🧠 Mental Model
- ## 🎯 Pattern Recognition Clues
- ## 👁️ Visual Thinking
- ## 🛠️ Canonical Template
- ## 🚶 Step-by-Step Dry Run
- ## 📈 Complexity Analysis
- ## ⚠️ Common Beginner Mistakes
- ## 🔀 Pattern Variations
- ## ⚡ Mini Concept Exercise
- ## 🔄 Reflection Prompts`;

    let json: any = null;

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

      const res = await fetch('http://127.0.0.1:8787/api/generate-sheet', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          goal: enhancedGoal,
          difficulty,
          timeframe,
          targetCompany,
          model: geminiModel
        })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.sheet) {
          json = data.sheet;
        }
      } else {
        throw new Error("Server proxy failed");
      }
    } catch (serverErr) {
      console.warn("Express backend proxy failed. Calling Gemini directly...", serverErr);
      
      if (geminiApiKey) {
        try {
          const directEndpoint = `https://generativelanguage.googleapis.com/v1beta/models/${geminiModel}:generateContent?key=${geminiApiKey}`;
          const directPrompt = `You are a world-class Data Structures and Algorithms (DSA) coach.
The user wants a customized, professional DSA topic sheet / roadmap for: "${prompt}".
Target Company Focus: ${targetCompany}, Preparation Timeframe: ${timeframe}, Difficulty Level Focus: ${difficulty}.
Identify exactly 3 core algorithmic thinking patterns (reusable pattern modules) for this topic and organize them into 3 stages.

For each of the 3 stages, return:
1. Stage Title (representing the Pattern name, e.g. "Pattern 1: Subsets (Take / Skip)")
2. Difficulty (Easy/Medium/Hard)
3. Explanation: You MUST format this field as a detailed, structured, mentor-guided markdown tutorial explaining the core pattern. It must contain the following sections:
   - ## ❓ What is this Pattern?: One concise, jargon-free explanation.
   - ## 💡 Intuition & Real-Life Analogy: Explain why the algorithm exists (not how) and connect it to a memorable analogy.
   - ## 🧠 Mental Model: Explain how an expert visualizes it (decision tree, choose/explore/undo state transitions).
   - ## 🎯 Pattern Recognition Clues: How to identify this pattern in unseen questions, what constraints or wording trigger it, and false positives.
   - ## 👁️ Visual Thinking: Describe what the learner should visualize mentally.
   - ## 🛠️ Canonical Template: Provide a clean language-agnostic template structure (Base case, choices, recursive call, backtrack step, return) and explain it.
   - ## 🚶 Step-by-Step Dry Run: Walk through a tiny example (e.g. nums=[1,2] for subsets) showing call stack, decisions, and returns.
   - ## 📈 Complexity Analysis: Time and Space complexities and why they arise.
   - ## ⚠️ Common Beginner Mistakes: Pitfalls, how to recognize them, and how to avoid.
   - ## 🔀 Pattern Variations: Explain how the pattern evolves (e.g. Subset -> Subset II -> Combination Sum).
   - ## ⚡ Mini Concept Exercise: Predict output or find a bug in a 1-minute conceptual check.
   - ## 🔄 Reflection Prompts: Socratic questions to reinforce long-term transfer learning.
4. Template: JavaScript template code with actual newline characters (\\n) and 4-space indentation.
5. Problems: A progressive ladder of 4 problems where each problem includes a "delta" field explaining the new idea introduced compared to the previous problem.

Format your output as a single JSON object matching this schema:
{
  "name": "Roadmap Title",
  "sections": [
    {
      "title": "Stage Title",
      "difficulty": "Easy/Medium/Hard",
      "explanation": "Detailed Markdown content following the structured concept mastery layout",
      "template": "JavaScript template code with actual newline characters (\\n) and 4-space indentation",
      "problems": [
        { "name": "Problem Name", "diff": "Easy/Medium/Hard", "id": "unique-id", "delta": "What new concept this problem adds to the previous one" }
      ]
    }
  ]
}`;
          const directRes = await fetch(directEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents: [{ parts: [{ text: directPrompt }] }] })
          });

          if (directRes.ok) {
            const data = await directRes.json();
            const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
            const match = text.match(/\{[\s\S]*\}/);
            if (match) {
              json = JSON.parse(match[0]);
            }
          }
        } catch (directErr) {
          console.error("Direct browser call failed:", directErr);
        }
      }
    }

    if (json && json.sections) {
      json.sections.forEach((sec: any) => {
        sec.problems.forEach((p: any) => {
          if (!p.id) p.id = 'custom_' + p.name.toLowerCase().replace(/[^a-z0-9]+/g, '');
          if (!PROBLEM_LINKS[p.name]) {
            PROBLEM_LINKS[p.name] = {
              url: `https://leetcode.com/problems/${p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}/`,
              platform: 'lc'
            };
          }
        });
      });

      const newSheet: AISheet = {
        id: 'ai_' + Date.now(),
        name: json.name || prompt,
        sections: json.sections
      };

      setAiSheets(prev => [newSheet, ...prev]);
      setActiveAiSheetId(newSheet.id);
      setActiveAiSectionIndex(0);
      setActiveProblemId(null);
      setPromptText('');
      setShowBuilder(false);
      showToast("Custom AI sheet generated successfully!");
    } else {
      showToast("Generation failed. Check your Gemini API key or proxy settings.");
    }
    setIsGenerating(false);
  };

  const deleteAiSheet = (id: string) => {
    if (window.confirm("Delete this custom study roadmap?")) {
      const remaining = aiSheets.filter(s => s.id !== id);
      setAiSheets(remaining);
      
      if (activeAiSheetId === id) {
        if (remaining.length > 0) {
          // Activate the next available sheet
          const nextSheet = remaining[0];
          setActiveAiSheetId(nextSheet.id);
          setActiveAiSectionIndex(0);
          setActiveProblemId(null);
          setShowBuilder(false);
          showToast(`Switched to active roadmap: ${nextSheet.name}`, "info");
        } else {
          // If absolutely none remain, reset state and show builder onboarding empty state
          setActiveAiSheetId(null);
          setActiveProblemId(null);
          setShowBuilder(true);
        }
      }
    }
  };

  // Send message in AI Coach drawer
  const handleSendChatMessage = async () => {
    if (!chatInput.trim() || !activeProblemId) return;
    const userText = chatInput;
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setChatInput('');
    setIsTyping(true);

    const activeSheet = aiSheets.find(s => s.id === activeAiSheetId);
    const p = activeSheet?.sections.flatMap(sec => sec.problems).find(prob => prob.id === activeProblemId);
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
          topic: activeSec?.title || 'Custom AI Problems',
          problemName: p.name,
          problemDescription: `Solving custom AI-generated problem: ${p.name}`,
          userMessage: userText,
          history: messages.map(m => ({ role: m.role === 'user' ? 'user' : 'model', text: m.text })),
          isIntroduction: false,
          model: geminiModel
        })
      });

      if (res.ok) {
        const data = await res.json();
        setMessages(prev => [...prev, { role: 'assistant', text: data.reply || "Let's review the code." }]);
      } else {
        throw new Error("Proxy error");
      }
    } catch (err) {
      console.warn("AI Coach offline or error.", err);
      setTimeout(() => {
        setMessages(prev => [
          ...prev,
          {
            role: 'assistant',
            text: `Offline Coach Tip: For "${p.name}", make sure you identify the standard data structures. Can we use a stack, queue, or a tree representation to solve it? Let me know if you would like me to evaluate your code sandbox.`
          }
        ]);
      }, 800);
    } finally {
      setIsTyping(false);
    }
  };

  // Active section checklist problems progress
  const activeSectionSolvedCount = activeSec
    ? activeSec.problems.filter(p => solvedIds.has(p.id)).length
    : 0;
  const activeSectionTotalCount = activeSec ? activeSec.problems.length : 0;
  const activeSectionPercentage = activeSectionTotalCount > 0
    ? Math.round((activeSectionSolvedCount / activeSectionTotalCount) * 100)
    : 0;

  // Next up calculator for custom roadmaps
  const nextProblemToLearn = useMemo(() => {
    if (!activeSheet) return null;
    const unsolvedInActive = activeSec?.problems.find(p => !solvedIds.has(p.id));
    if (unsolvedInActive) {
      return {
        problem: unsolvedInActive,
        sectionTitle: activeSec?.title || '',
        sectionIndex: activeAiSectionIndex
      };
    }
    for (let i = 0; i < activeSheet.sections.length; i++) {
      const sec = activeSheet.sections[i];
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
  }, [activeSheet, activeSec, activeAiSectionIndex, solvedIds]);

  return (
    <div className="workspace-container" style={{ display: 'flex', width: '100%', flex: 1, minHeight: 0, overflow: 'hidden', position: 'relative' }}>
      <style dangerouslySetInnerHTML={{ __html: `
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
      <div 
        className="roadmap-container"
        style={{
          flex: 1,
          minHeight: 0,
          overflowY: 'auto',
          overflowX: 'hidden',
          padding: 'clamp(12px, 3vw, 24px) clamp(16px, 4vw, 36px)',
          display: 'flex',
          flexDirection: 'column',
          gap: '24px',
          background: 'var(--bg)'
        }}
      >
        {/* Shimmering Loader Skeleton during Generation */}
        {isGenerating && (() => {
          const checklist = [
            { text: 'Understanding your learning objective', status: elapsedTime >= 6 ? 'done' : 'loading' },
            { text: 'Selecting prerequisite concepts', status: elapsedTime >= 14 ? 'done' : elapsedTime >= 6 ? 'loading' : 'pending' },
            { text: 'Building progressive roadmap', status: elapsedTime >= 22 ? 'done' : elapsedTime >= 14 ? 'loading' : 'pending' },
            { text: 'Balancing difficulty progression', status: elapsedTime >= 30 ? 'done' : elapsedTime >= 22 ? 'loading' : 'pending' },
            { text: 'Choosing practice problems', status: elapsedTime >= 38 ? 'done' : elapsedTime >= 30 ? 'loading' : 'pending' },
            { text: 'Finalizing study plan', status: elapsedTime >= 45 ? 'done' : elapsedTime >= 38 ? 'loading' : 'pending' },
          ];
          return (
            <div style={{ maxWidth: '480px', margin: 'auto', width: '100%', display: 'flex', flexDirection: 'column', gap: '24px', padding: '48px 32px' }}>
              <div style={{ textAlign: 'center', marginBottom: '8px' }}>
                <div style={{ display: 'inline-flex', padding: '12px', color: 'var(--accent)', marginBottom: '16px' }}>
                  <Sparkles size={28} className="animate-spin" />
                </div>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--text)', margin: 0 }}>
                  Generating your roadmap...
                </h2>
                <p style={{ fontSize: '0.8rem', color: 'var(--muted)', marginTop: '8px', lineHeight: 1.4 }}>
                  This usually takes around 30–40 seconds.
                </p>
              </div>
              
              <div className="flex flex-col gap-2.5 bg-white/[0.02] border border-border p-4 rounded-card">
                {checklist.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between text-[11px] font-mono select-none">
                    <span className={item.status === 'done' ? 'text-accent' : item.status === 'loading' ? 'text-foreground font-semibold' : 'text-muted'}>
                      {item.status === 'done' ? '✓' : item.status === 'loading' ? '○' : '•'} {item.text}
                    </span>
                    <span className={`text-[9px] uppercase tracking-wider ${item.status === 'done' ? 'text-accent font-bold' : item.status === 'loading' ? 'text-foreground animate-pulse' : 'text-muted'}`}>
                      {item.status === 'done' ? 'Complete' : item.status === 'loading' ? 'Processing' : 'Queued'}
                    </span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '12px' }}>
                <div className="skeleton-shimmer" style={{ height: '70px', borderRadius: '12px', background: 'linear-gradient(90deg, rgba(255,255,255,0.01) 25%, rgba(255,255,255,0.03) 50%, rgba(255,255,255,0.01) 75%)', backgroundSize: '200% 100%' }} />
                <div className="skeleton-shimmer" style={{ height: '50px', borderRadius: '12px', background: 'linear-gradient(90deg, rgba(255,255,255,0.01) 25%, rgba(255,255,255,0.03) 50%, rgba(255,255,255,0.01) 75%)', backgroundSize: '200% 100%' }} />
              </div>
            </div>
          );
        })()}

        {/* Onboarding Empty state: render AI Prompt builder form */}
        {!isGenerating && aiSheets.length === 0 && (
          <div style={{ maxWidth: '640px', margin: 'auto', width: '100%', display: 'flex', flexDirection: 'column', gap: '28px', padding: '64px 32px', textAlign: 'center' }}>
            <div style={{ display: 'inline-flex', alignSelf: 'center', background: 'rgba(242, 123, 80, 0.06)', border: '1px solid rgba(242, 123, 80, 0.15)', padding: '16px', borderRadius: '24px', color: 'var(--accent)', marginBottom: '12px' }}>
              <Sparkles size={36} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.85rem', fontWeight: 800, color: 'var(--text)', margin: 0, letterSpacing: '-0.02em' }}>AI Custom Roadmap Studio</h2>
              <p style={{ fontSize: '0.85rem', color: 'var(--muted)', marginTop: '8px', lineHeight: 1.5, maxWidth: '480px', marginLeft: 'auto', marginRight: 'auto' }}>
                Your custom roadmaps live here. Create a pattern-first learning workspace tailored to your target company focus and timeframe.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', textAlign: 'left', background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(255,255,255,0.035)', borderRadius: '16px', padding: '24px' }}>
              <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', fontFamily: "'JetBrains Mono', monospace", color: 'var(--muted)', letterSpacing: '0.08em', marginBottom: '4px', display: 'block' }}>Workspace Features</span>
              {[
                { emoji: "🧠", title: "Pattern-First Mastery", desc: "Break concepts into choose/explore/undo decisions rather than code." },
                { emoji: "📋 Socratic Guides", desc: "Every stage includes analogies, pointer visualization, and pitfalls." },
                { emoji: "💻 Custom Sandbox", desc: "Write template code in an integrated workspace code scratchpad." }
              ].map((feat, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <span style={{ fontSize: '1rem', marginTop: '2px' }}>{feat.emoji}</span>
                  <div>
                    <h4 style={{ fontSize: '0.78rem', fontWeight: 650, color: 'var(--text)', margin: '0 0 2px 0' }}>{feat.title}</h4>
                    <p style={{ fontSize: '0.72rem', color: 'var(--muted)', margin: 0, lineHeight: 1.4 }}>{feat.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => setShowBuilder(true)}
              style={{
                alignSelf: 'center',
                background: 'var(--accent)',
                border: 'none',
                color: '#131211',
                padding: '12px 28px',
                borderRadius: '8px',
                fontSize: '0.82rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 4px 20px rgba(242, 123, 80, 0.25)',
                transition: 'all 0.15s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-1px)';
                e.currentTarget.style.boxShadow = '0 6px 24px rgba(242, 123, 80, 0.35)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(242, 123, 80, 0.25)';
              }}
            >
              ✨ Create Your First AI Roadmap
            </button>
          </div>
        )}

        {/* Floating Builder Modal Overlay */}
        {showBuilder && (
          <div 
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(9, 9, 11, 0.75)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 300,
              padding: '24px'
            }}
            onClick={() => {
              if (activeSheet) setShowBuilder(false);
            }}
          >
            <div 
              style={{
                background: 'rgba(20, 20, 25, 0.98)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: '16px',
                padding: '32px',
                maxWidth: '540px',
                width: '100%',
                boxShadow: '0 24px 64px rgba(0,0,0,0.7)',
                display: 'flex',
                flexDirection: 'column',
                gap: '20px'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text)', margin: 0 }}>✨ New AI Custom Roadmap</h3>
                <p style={{ fontSize: '0.78rem', color: 'var(--muted)', marginTop: '4px', margin: 0 }}>
                  Generate a 3-stage progressive difficulty roadmap complete with socratic concept guides.
                </p>
              </div>

              <div>
                <label style={{ fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.05em', fontFamily: "'JetBrains Mono',monospace", color: 'var(--muted)', marginBottom: '6px', display: 'block' }}>Goal or Preparation Topic</label>
                <textarea
                  value={promptText}
                  onChange={(e) => setPromptText(e.target.value)}
                  placeholder={[
                    "Learn Dynamic Programming in 30 days",
                    "Master Graph Algorithms for placements",
                    "Prepare for Google SWE interviews",
                    "Strengthen Recursion fundamentals",
                    "Revise Arrays and Binary Search"
                  ][placeholderIndex]}
                  style={{ width: '100%', background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: '8px', padding: '10px', color: 'var(--text)', fontSize: '0.82rem', resize: 'none', height: '64px', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.05em', fontFamily: "'JetBrains Mono',monospace", color: 'var(--muted)', marginBottom: '6px', display: 'block' }}>Target Company</label>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    {['FAANG', 'Big Tech', 'Startup'].map(c => {
                      const labels: Record<string, string> = {
                        'FAANG': 'Top Tier Tech (FAANG)',
                        'Big Tech': 'Enterprise Tech',
                        'Startup': 'Rapid-Growth Startups'
                      };
                      return (
                        <button
                          key={c}
                          onClick={() => setTargetCompany(c)}
                          style={{
                            background: targetCompany === c ? 'var(--accent-muted)' : 'rgba(255, 255, 255, 0.02)',
                            border: `1px solid ${targetCompany === c ? 'var(--accent)' : 'var(--border)'}`,
                            color: targetCompany === c ? 'var(--text)' : 'var(--muted)',
                            fontSize: '0.68rem',
                            padding: '6px 8px',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            textAlign: 'left',
                            fontWeight: targetCompany === c ? 600 : 400,
                            transition: 'all 0.15s ease'
                          }}
                        >
                          {labels[c]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label style={{ fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.05em', fontFamily: "'JetBrains Mono',monospace", color: 'var(--muted)', marginBottom: '6px', display: 'block' }}>Difficulty Focus</label>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    {['Mixed', 'Easy', 'Medium', 'Hard'].map(d => {
                      const labels: Record<string, string> = {
                        'Mixed': 'Balanced Mix',
                        'Easy': 'Foundations',
                        'Medium': 'Interview Ready',
                        'Hard': 'Advanced'
                      };
                      return (
                        <button
                          key={d}
                          onClick={() => setDifficulty(d)}
                          style={{
                            background: difficulty === d ? 'var(--accent-muted)' : 'rgba(255, 255, 255, 0.02)',
                            border: `1px solid ${difficulty === d ? 'var(--accent)' : 'var(--border)'}`,
                            color: difficulty === d ? 'var(--text)' : 'var(--muted)',
                            fontSize: '0.68rem',
                            padding: '6px 8px',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            textAlign: 'left',
                            fontWeight: difficulty === d ? 600 : 400,
                            transition: 'all 0.15s ease'
                          }}
                        >
                          {labels[d]}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div>
                <label style={{ fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.05em', fontFamily: "'JetBrains Mono',monospace", color: 'var(--muted)', marginBottom: '6px', display: 'block' }}>Timeframe Target</label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                  {[
                    { value: '15 Days', label: '15 Days', desc: 'Accelerated' },
                    { value: '30 Days', label: '30 Days', desc: 'Balanced' },
                    { value: '60 Days', label: '60 Days', desc: 'Full prep' }
                  ].map(item => {
                    const isSelected = timeframe === item.value;
                    return (
                      <div
                        key={item.value}
                        onClick={() => setTimeframe(item.value)}
                        style={{
                          padding: '10px',
                          background: isSelected ? 'rgba(255,255,255,0.02)' : 'transparent',
                          border: isSelected ? '1px solid var(--accent)' : '1px solid var(--border)',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '2px',
                          transition: 'all 0.15s ease',
                          textAlign: 'center'
                        }}
                      >
                        <span style={{ fontSize: '0.74rem', fontWeight: 600, color: isSelected ? 'var(--text)' : 'var(--muted)' }}>
                          {item.label}
                        </span>
                        <span style={{ fontSize: '0.62rem', color: 'var(--muted)' }}>
                          {item.desc}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px', marginTop: '12px' }}>
                {activeSheet && (
                  <button
                    onClick={() => setShowBuilder(false)}
                    style={{ flex: 1, background: 'transparent', border: '1px solid var(--border)', color: 'var(--text)', padding: '10px', borderRadius: '6px', fontSize: '0.8rem', cursor: 'pointer' }}
                  >
                    Cancel
                  </button>
                )}
                <button
                  onClick={triggerAISheetGeneration}
                  disabled={isGenerating}
                  style={{ flex: 2, background: 'var(--accent)', border: 'none', color: '#131211', fontWeight: 700, padding: '10px', borderRadius: '6px', fontSize: '0.8rem', cursor: 'pointer' }}
                >
                  {isGenerating ? 'Generating...' : '✨ Create Roadmap'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Roadmap content is visible if sheet exists */}
        {activeSheet && !showBuilder && (
          <>
            {/* Header section with switcher and builder triggers */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative', marginBottom: '28px' }}>
              <div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }} ref={dropdownRef}>
                  <span style={{ fontSize: '0.62rem', textTransform: 'uppercase', fontFamily: "'JetBrains Mono', monospace", color: 'var(--muted)', letterSpacing: '0.12em' }}>Current Roadmap</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ position: 'relative' }}>
                      <button
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        style={{
                          background: 'transparent',
                          color: 'var(--foreground)',
                          border: 'none',
                          outline: 'none',
                          cursor: 'pointer',
                          fontSize: '1.45rem',
                          fontWeight: 700,
                          padding: 0,
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          letterSpacing: '-0.02em',
                          textAlign: 'left'
                        }}
                      >
                        {activeSheet.name} <span style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>▼</span>
                      </button>

                      {/* Custom Dropdown list */}
                      {isDropdownOpen && (
                        <div
                          style={{
                            position: 'absolute',
                            top: '100%',
                            left: 0,
                            marginTop: '10px',
                            width: '320px',
                            background: 'rgba(14, 14, 18, 0.96)',
                            backdropFilter: 'blur(20px)',
                            WebkitBackdropFilter: 'blur(20px)',
                            border: '1px solid rgba(255,255,255,0.05)',
                            borderRadius: '12px',
                            boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
                            zIndex: 50,
                            padding: '8px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '6px'
                          }}
                        >
                          {aiSheets.map(s => {
                            const isActive = s.id === activeAiSheetId;
                            
                            // Calculate completion %
                            const totalProblems = s.sections.reduce((sum, sec) => sum + sec.problems.length, 0);
                            const solvedProblems = s.sections.reduce((sum, sec) => sum + sec.problems.filter(p => solvedIds.has(p.id)).length, 0);
                            const pct = totalProblems > 0 ? Math.round((solvedProblems / totalProblems) * 100) : 0;
                            const currentStageTitle = s.sections[activeAiSectionIndex]?.title || s.sections[0]?.title || 'Stage 1';

                            return (
                              <div
                                key={s.id}
                                onClick={() => {
                                  setActiveAiSheetId(s.id);
                                  setActiveAiSectionIndex(0);
                                  setActiveProblemId(null);
                                  setIsDropdownOpen(false);
                                }}
                                style={{
                                  padding: '10px 12px',
                                  borderRadius: '8px',
                                  background: isActive ? 'rgba(255, 255, 255, 0.03)' : 'transparent',
                                  border: isActive ? '1px solid rgba(255, 255, 255, 0.05)' : '1px solid transparent',
                                  cursor: 'pointer',
                                  transition: 'all 0.15s ease',
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '4px'
                                }}
                                onMouseEnter={(e) => {
                                  if (!isActive) e.currentTarget.style.background = 'rgba(255, 255, 255, 0.015)';
                                }}
                                onMouseLeave={(e) => {
                                  if (!isActive) e.currentTarget.style.background = 'transparent';
                                }}
                              >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                    {isActive && <span style={{ color: 'var(--accent)', fontSize: '0.85rem' }}>✓</span>}
                                    <span style={{ fontSize: '0.85rem', fontWeight: 600, color: isActive ? 'var(--text)' : 'var(--muted)' }}>
                                      {s.name}
                                    </span>
                                  </div>
                                  <span style={{ fontSize: '0.72rem', fontFamily: "'JetBrains Mono', monospace", color: 'var(--accent)', fontWeight: 'bold' }}>
                                    {pct}%
                                  </span>
                                </div>
                                <div style={{ fontSize: '0.62rem', color: 'var(--muted)', display: 'flex', justifyContent: 'space-between' }}>
                                  <span style={{ maxWidth: '160px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>Stage: {currentStageTitle}</span>
                                  <span>{solvedProblems}/{totalProblems} solved</span>
                                </div>
                              </div>
                            );
                          })}

                          <div style={{ height: '1px', background: 'rgba(255,255,255,0.04)', margin: '4px 0' }} />

                          <button
                            onClick={() => {
                              setShowBuilder(true);
                              setIsDropdownOpen(false);
                            }}
                            style={{
                              width: '100%',
                              background: 'transparent',
                              border: 'none',
                              color: 'var(--accent)',
                              padding: '8px',
                              fontSize: '0.75rem',
                              fontWeight: 'bold',
                              cursor: 'pointer',
                              textAlign: 'left',
                              borderRadius: '6px'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)'}
                            onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                          >
                            + Create New Roadmap
                          </button>
                        </div>
                      )}
                    </div>
                    
                    {/* Delete Roadmap button separated and styled subtly */}
                    <button 
                      onClick={() => deleteAiSheet(activeSheet.id)}
                      style={{ background: 'rgba(239, 68, 68, 0.05)', border: '1px solid rgba(239, 68, 68, 0.1)', color: 'rgba(239, 68, 68, 0.7)', cursor: 'pointer', display: 'flex', alignItems: 'center', padding: '6px', borderRadius: '8px', transition: 'all 0.15s ease' }}
                      title="Delete this roadmap"
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(239, 68, 68, 0.15)';
                        e.currentTarget.style.color = 'rgba(239, 68, 68, 1)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(239, 68, 68, 0.05)';
                        e.currentTarget.style.color = 'rgba(239, 68, 68, 0.7)';
                      }}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <button
                  onClick={() => setShowBuilder(true)}
                  style={{
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.04)',
                    borderRadius: '8px',
                    color: 'var(--text)',
                    padding: '8px 14px',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    transition: 'all 0.15s ease'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.04)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
                >
                  <Plus size={14} /> ✨ New AI Roadmap
                </button>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '0.65rem', color: 'var(--muted)', fontWeight: 550, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Active Chapter Solved</div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text)', marginTop: '2px' }}>
                    {activeSectionSolvedCount} / {activeSectionTotalCount} <span style={{ color: 'var(--muted)', fontSize: '0.72rem' }}>({activeSectionPercentage}%)</span>
                  </div>
                </div>
                <div style={{ width: '38px', height: '38px', position: 'relative' }}>
                  <svg width="38" height="38" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="16" fill="none" stroke="rgba(255,255,255,0.02)" strokeWidth="3" />
                    <circle cx="18" cy="18" r="16" fill="none" stroke="var(--accent)" strokeWidth="3"
                            strokeDasharray="100 100"
                            strokeDashoffset={100 - activeSectionPercentage}
                            strokeLinecap="round"
                            transform="rotate(-90 18 18)" />
                  </svg>
                </div>
              </div>
            </div>

            {/* 🧠 What Should I Learn Next custom Problem recommendation */}
            {nextProblemToLearn ? (
              <div 
                onClick={() => {
                  setActiveAiSectionIndex(nextProblemToLearn.sectionIndex);
                  setActiveProblemId(nextProblemToLearn.problem.id);
                }}
                style={{
                  background: 'radial-gradient(circle at top right, rgba(242, 123, 80, 0.05), transparent 55%), rgba(18, 18, 22, 0.45)',
                  border: '1px solid rgba(255, 255, 255, 0.035)',
                  borderRadius: '16px',
                  padding: '24px 32px',
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  boxShadow: '0 12px 48px rgba(0, 0, 0, 0.35)',
                  position: 'relative',
                  transition: 'all 0.25s ease',
                  marginBottom: '12px'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.06)';
                  e.currentTarget.style.transform = 'translateY(-1.5px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.035)';
                  e.currentTarget.style.transform = 'none';
                }}
              >
                <div style={{ display: 'flex', gap: '18px', alignItems: 'flex-start' }}>
                  <div style={{ background: 'rgba(242, 123, 80, 0.06)', border: '1px solid rgba(242, 123, 80, 0.15)', boxShadow: '0 0 16px rgba(242, 123, 80, 0.1)', padding: '12px', borderRadius: '12px', color: 'var(--accent)' }}>
                    <Sparkles size={22} className="animate-pulse" />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.62rem', fontFamily: "'JetBrains Mono', monospace", color: 'var(--muted)', textTransform: 'uppercase', fontWeight: 'bold', letterSpacing: '0.08em' }}>Next Problem Recommendation</span>
                    <h3 style={{ fontSize: '1.15rem', fontWeight: 600, color: 'var(--text)', margin: '6px 0 4px 0' }}>
                      {nextProblemToLearn.problem.name}
                    </h3>
                    <p style={{ fontSize: '0.78rem', color: 'var(--muted)', margin: 0, lineHeight: 1.48 }}>
                      <span className="text-accent" style={{ fontWeight: 650 }}>
                        {nextProblemToLearn.problem.diff === 'Easy' ? 'Builds initial algorithmic foundation before introducing optimizations.' : nextProblemToLearn.problem.diff === 'Medium' ? 'Introduces recursion tree construction and complex node traversal logic.' : 'Masters pruning techniques and multi-way branch optimizations.'}
                      </span>
                      <br />
                      <span style={{ opacity: 0.85 }}>Stage: {nextProblemToLearn.sectionTitle} • Est. Time: {nextProblemToLearn.problem.diff === 'Easy' ? '8m' : nextProblemToLearn.problem.diff === 'Medium' ? '15m' : '25m'} • Difficulty: {nextProblemToLearn.problem.diff}</span>
                    </p>
                  </div>
                </div>

                <button 
                  className="details-btn"
                  style={{
                    background: 'var(--accent)',
                    border: 'none',
                    color: '#fff',
                    padding: '10px 20px',
                    borderRadius: '8px',
                    fontSize: '0.8rem',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    transition: 'all 0.2s ease',
                    boxShadow: '0 0 12px rgba(242, 123, 80, 0.25)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 0 20px rgba(242, 123, 80, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = '0 0 12px rgba(242, 123, 80, 0.25)';
                  }}
                >
                  Resume Stage →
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
                <div style={{ fontSize: '0.78rem', fontWeight: 'bold' }}>All custom problems completed in this custom sheet! Outstanding work.</div>
              </div>
            )}

            {/* Stages horizontal track bar */}
            <div>
              <div style={{ fontSize: '0.70rem', textTransform: 'uppercase', fontFamily: "'JetBrains Mono', monospace", color: 'var(--muted)', fontWeight: 700, letterSpacing: '0.08em', marginBottom: '12px' }}>
                Difficulty Stages Progression Path
              </div>
              <div className="stage-track">
                {activeSheet.sections.map((sec, idx) => {
                  const isSecActive = idx === activeAiSectionIndex;
                  const total = sec.problems.length;
                  const solved = sec.problems.filter(p => solvedIds.has(p.id)).length;
                  const pct = total > 0 ? Math.round((solved / total) * 100) : 0;

                  return (
                    <div 
                      key={idx}
                      className={`stage-card ${isSecActive ? 'active' : ''}`}
                      onClick={() => {
                        setActiveAiSectionIndex(idx);
                        setActiveProblemId(null);
                      }}
                      style={{
                        padding: '16px',
                        background: isSecActive ? 'rgba(255, 255, 255, 0.02)' : 'transparent',
                        border: isSecActive ? '1px solid rgba(255, 255, 255, 0.06)' : '1px solid rgba(255, 255, 255, 0.02)',
                        boxShadow: isSecActive ? '0 8px 24px rgba(0,0,0,0.2)' : 'none',
                        transition: 'all 0.2s ease',
                        cursor: 'pointer'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <span style={{ fontSize: '0.62rem', fontFamily: "'JetBrains Mono', monospace", color: 'var(--muted)' }}>STAGE 0{idx + 1}</span>
                        <span style={{ fontSize: '0.65rem', fontWeight: 650, color: 'var(--text)' }}>{solved}/{total} ({pct}%)</span>
                      </div>
                      
                      <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text)', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden', marginBottom: '8px' }} title={sec.title}>
                        {sec.title}
                      </div>

                      <div style={{ display: 'flex', gap: '4px', marginBottom: '8px' }}>
                        <span style={{ fontSize: '0.58rem', padding: '2px 6px', border: '1px solid rgba(255, 255, 255, 0.04)', background: 'rgba(255, 255, 255, 0.01)', color: 'var(--muted)', borderRadius: '3px' }}>
                          {sec.difficulty} Stage
                        </span>
                        <span style={{ fontSize: '0.58rem', padding: '2px 6px', border: '1px solid rgba(255, 255, 255, 0.04)', background: 'rgba(255, 255, 255, 0.01)', color: 'var(--muted)', borderRadius: '3px' }}>
                          {total} Problems
                        </span>
                      </div>

                      <div style={{ height: '2px', background: 'rgba(255,255,255,0.03)', borderRadius: '1px', overflow: 'hidden' }}>
                        <div style={{ width: `${pct}%`, background: isSecActive ? 'var(--accent)' : 'var(--muted)', height: '100%' }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Checklist items timeline */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', fontFamily: "'JetBrains Mono', monospace", color: 'var(--muted)', fontWeight: 700, letterSpacing: '0.08em' }}>
                  Stage Checklist Timeline
                </span>
                <span style={{ fontSize: '0.7rem', color: 'var(--muted)' }}>
                  Active stage checklist
                </span>
              </div>

              <div className="problems-timeline">
                {activeSec && activeSec.problems.map(p => {
                  const isSolved = solvedIds.has(p.id);
                  const isStarred = starredIds.has(p.id);
                  const isActive = p.id === activeProblemId;
                  const hasNotes = (localStorage.getItem(`dsa_notes_${p.id}`) || '').trim().length > 0;
                  const patternName = p.tags || activeSec.title || 'DSA';
                  const estTime = p.diff === 'Easy' ? '15m' : p.diff === 'Medium' ? '30m' : '45m';
                  const learningObjective = p.delta || (() => {
                    const nameLower = p.name.toLowerCase();
                    if (nameLower.includes('subset') || nameLower.includes('combination')) return "Learn recursive subset generation and pruning.";
                    if (nameLower.includes('permutation')) return "Explore decision tree permutations.";
                    if (nameLower.includes('dijkstra') || nameLower.includes('shortest')) return "Master Dijkstra shortest-path calculations.";
                    if (nameLower.includes('binary search') || nameLower.includes('search')) return "Prune search spaces logarithmically.";
                    if (nameLower.includes('sort')) return "Explore divide-and-conquer partition steps.";
                    if (nameLower.includes('memo') || nameLower.includes('fibonacci')) return "Optimize subproblem computations with states.";
                    return `Practice core algorithmic concepts for ${patternName}.`;
                  })();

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

                          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                              <span style={{ fontSize: 'var(--font-body)', fontWeight: 650, color: 'var(--foreground)' }}>
                                {p.name}
                              </span>
                              {p.canonicalSolveUrl ? (
                                <a
                                  href={p.canonicalSolveUrl}
                                  target="_blank"
                                  rel="noreferrer"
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
                            <span style={{ fontSize: '11px', color: 'var(--muted)' }}>
                              {learningObjective}
                            </span>
                            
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
                })}
              </div>
            </div>
          </>
        )}
      </div>

      {/* ── Resizable Divider handle ── */}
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
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
            overflow: 'hidden'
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
              background: '#131211',
              flexShrink: 0
            }}
          >
            <div className="workspace-tabs" style={{ display: 'flex', gap: '2px' }}>
              <button className={`workspace-tab ${activeDetailsTab === 'preview' ? 'active' : ''}`} onClick={() => setActiveDetailsTab('preview')}>
                <Eye className="workspace-tab-icon" size={12} />
                <span>Learn</span>
              </button>
              <button className={`workspace-tab ${activeDetailsTab === 'code' ? 'active' : ''}`} onClick={() => setActiveDetailsTab('code')}>
                <Code className="workspace-tab-icon" size={12} />
                <span>Sandbox</span>
              </button>
              <button className={`workspace-tab ${activeDetailsTab === 'notes' ? 'active' : ''}`} onClick={() => setActiveDetailsTab('notes')}>
                <FileText className="workspace-tab-icon" size={12} />
                <span>Notes</span>
              </button>
              <button className={`workspace-tab ${activeDetailsTab === 'ai' ? 'active' : ''}`} onClick={() => setActiveDetailsTab('ai')}>
                <Brain className="workspace-tab-icon" size={12} />
                <span>Mentor</span>
              </button>
            </div>

            <button
              onClick={() => setPanelCollapsed(true)}
              title="Collapse Panel"
              style={{ background: 'transparent', border: 'none', color: 'var(--muted)', cursor: 'pointer', padding: '4px', display: 'flex', alignItems: 'center' }}
            >
              <X size={14} />
            </button>
          </div>

          {/* Sticky Problem Header */}
          {activeProblem && (
            <div
              style={{
                padding: '16px 20px',
                background: 'rgba(19, 18, 17, 0.98)',
                borderBottom: '1px solid rgba(255, 255, 255, 0.03)',
                flexShrink: 0,
                position: 'relative'
              }}
            >
              <span style={{ fontSize: '0.62rem', fontFamily: "'JetBrains Mono', monospace", color: 'var(--accent)' }}>Active Problem</span>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text)', margin: '4px 0 6px 0' }}>{activeProblem.name}</h3>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }}>
                <span className={`problem-difficulty ${activeProblem.diff}`} style={{ fontSize: '0.65rem' }}>{activeProblem.diff}</span>
                <span className="stat-pill" style={{ fontSize: '0.68rem', padding: '1px 5px' }}>ID: {activeProblem.id}</span>
              </div>

              {/* Progress Indicator */}
              {activeDetailsTab === 'preview' && (
                <div 
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '2px',
                    background: 'rgba(255, 255, 255, 0.05)'
                  }}
                >
                  <div 
                    style={{
                      height: '100%',
                      background: 'var(--accent)',
                      width: `${readingProgress * 100}%`,
                      transition: 'width 0.1s ease'
                    }}
                  />
                </div>
              )}
            </div>
          )}

          {/* Independently scrollable panel content */}
          <div 
            ref={scrollContainerRef}
            className="learning-panel-content"
            onScroll={handleScrollEvent}
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: '24px 20px',
              background: '#181615',
              scrollbarWidth: 'none',
              msOverflowStyle: 'none'
            }}
          >
            {activeProblem ? (
              <div style={{ maxWidth: '65ch', marginLeft: 'auto', marginRight: 'auto', display: 'flex', flexDirection: 'column', gap: '18px', animation: 'fadeInUp 0.3s ease-out forwards' }}>

                {/* Sub-tab 1: 📖 Docs / Learn */}
                {activeDetailsTab === 'preview' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    
                    {/* Render custom AI generated stage explanation if notes are empty */}
                    {!noteText.trim() && activeSec?.explanation && (
                      <div className="doc-section-card">
                        <div className="doc-section-title">
                          <span>📋 Stage Concept Guide</span>
                        </div>
                        <div className="doc-section-body" dangerouslySetInnerHTML={{ __html: parseMarkdown(activeSec.explanation) }} />
                      </div>
                    )}

                    {/* Standard Notes Markdown renderer */}
                    {noteText.trim() && (
                      <div 
                        className="markdown-preview"
                        style={{
                          overflowY: 'auto',
                          padding: '12px',
                          background: 'rgba(30,28,26,0.3)',
                          border: '1px solid var(--border)',
                          borderRadius: '6px',
                          fontFamily: "inherit",
                          lineHeight: 1.6,
                          color: 'var(--text)',
                        }}
                        dangerouslySetInnerHTML={{ __html: parseMarkdown(noteText) }}
                      />
                    )}

                    {!noteText.trim() && !activeSec?.explanation && (
                      <p style={{ color: 'var(--muted)', fontStyle: 'italic', fontSize: '0.78rem' }}>No concept guide explanation generated for this custom problem.</p>
                    )}
                  </div>
                )}

                {/* Sub-tab 2: 💻 Sandbox Editor */}
                {activeDetailsTab === 'code' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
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
                          navigator.clipboard.writeText(codeText || activeSec?.template || '');
                          setCopiedCode(true);
                          showToast("Code template copied!", "success");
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
                        style={{ background: '#09090b', fontFamily: "'JetBrains Mono', monospace", width: '100%', height: 'calc(100vh - 220px)', minHeight: '350px', maxHeight: '600px', fontSize: '0.76rem', border: '1px solid var(--border)', borderRadius: '8px', padding: '12px', overflowY: 'auto', boxSizing: 'border-box' }}
                        placeholder={activeSec?.template || `// Paste your reference solution template...`}
                        value={codeText}
                        onChange={(e) => {
                          setCodeText(e.target.value);
                          localStorage.setItem(`dsa_code_${activeProblem.id}`, e.target.value);
                        }}
                      />
                    ) : (
                      (() => {
                        const rawCode = codeText || activeSec?.template || '';
                        console.log("=== DEBUG: STAGE 5 (Frontend State & Highlighter Input) ===");
                        console.log("rawCode raw:", rawCode);
                        console.log("rawCode JSON:", JSON.stringify(rawCode));
                        return (
                          <div
                            style={{
                              width: '100%',
                              height: 'calc(100vh - 220px)',
                              minHeight: '350px',
                              maxHeight: '600px',
                              background: '#09090b',
                              border: '1px solid var(--border)',
                              borderRadius: '8px',
                              padding: '12px',
                              fontFamily: "'JetBrains Mono', monospace",
                              fontSize: '0.76rem',
                              whiteSpace: 'pre',
                              color: '#d4d4d4',
                              overflow: 'auto',
                              lineHeight: 1.5,
                              boxSizing: 'border-box'
                            }}
                            dangerouslySetInnerHTML={{ __html: highlightJS(rawCode) }}
                          />
                        );
                      })()
                    )}
                  </div>
                )}

                {/* Sub-tab 3: 📝 Notes Editor */}
                {activeDetailsTab === 'notes' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.72rem', textTransform: 'uppercase', fontFamily: "'JetBrains Mono', monospace", color: 'var(--muted)' }}>Approach outline notes</span>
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
                      
                      <div style={{ display: 'flex', gap: '6px', borderTop: '1px solid var(--border)', paddingTop: '10px' }}>
                        <input
                          type="text"
                          value={chatInput}
                          onChange={(e) => setChatInput(e.target.value)}
                          onKeyDown={(e) => { if (e.key === 'Enter') handleSendChatMessage(); }}
                          placeholder="Ask about optimization, helper guides..."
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
              <div style={{ textAlign: 'center', color: 'var(--muted)', fontSize: '0.8rem', padding: '40px 0' }}>Problem details not active.</div>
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
