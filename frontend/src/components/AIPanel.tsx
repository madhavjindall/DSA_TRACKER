import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Send, Brain, Terminal, HelpCircle, Code } from 'lucide-react';

export interface AIPanelProps {
  currentTab: string;
  activeProblemId: string | null;
  activeProblemName?: string;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
  isStreaming?: boolean;
}

export const AIPanel: React.FC<AIPanelProps> = ({
  currentTab,
  activeProblemId,
  activeProblemName,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Hello! I am your AI DSA Coach. I am aware of your current workspace context. Ask me anything about algorithm optimizations, code tracing, or problem edge cases!'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [thinkingText, setThinkingText] = useState('Analyzing algorithm space...');
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll messages list
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isThinking]);

  // Thinking state cycling text
  useEffect(() => {
    if (!isThinking) return;
    const phrases = [
      'Analyzing algorithm space...',
      'Comparing time & space complexity...',
      'Tracing dry-run pointer states...',
      'Scanning for optimal subproblems...',
      'Synthesizing explanation...'
    ];
    let idx = 0;
    const interval = setInterval(() => {
      idx = (idx + 1) % phrases.length;
      setThinkingText(phrases[idx]);
    }, 1800);
    return () => clearInterval(interval);
  }, [isThinking]);

  // Trigger typewriter word-by-word streaming simulation
  const typewrite = (fullText: string, messageIdx: number) => {
    const words = fullText.split(' ');
    let currentIdx = 0;
    let typed = '';
    
    const interval = setInterval(() => {
      if (currentIdx < words.length) {
        typed += (currentIdx === 0 ? '' : ' ') + words[currentIdx];
        setMessages(prev => {
          const updated = [...prev];
          if (updated[messageIdx]) {
            updated[messageIdx] = { ...updated[messageIdx], content: typed };
          }
          return updated;
        });
        currentIdx++;
      } else {
        clearInterval(interval);
        setMessages(prev => {
          const updated = [...prev];
          if (updated[messageIdx]) {
            updated[messageIdx].isStreaming = false;
          }
          return updated;
        });
      }
    }, 25);
  };

  const handleSend = async (text: string) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg = text.trim();
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInputValue('');
    setIsThinking(true);

    const apiKey = localStorage.getItem('dsa_gemini_api_key') || '';
    const model = localStorage.getItem('dsa_gemini_model') || 'gemini-2.5-flash';

    // Inject contextual background
    const contextPrompt = `You are a premium, expert senior software engineer and DSA algorithms coach.
Current Context details:
- Current Workspace Tab: ${currentTab}
- Selected Problem ID: ${activeProblemId || 'None'}
- Selected Problem Name: ${activeProblemName || 'None'}

User asks: "${userMsg}"

Constraints for reliability:
1. If the user's input/code is empty, incomplete, contains syntax errors, random characters, or is pseudocode, do NOT pretend it is correct. Socratically point out the bugs, invalid tokens, or errors and guide them step-by-step.
2. Only analyze the user's actual provided code or target problem space. Do not praise incorrect code.
3. Be socratic: explain mistakes visually when possible, offer hints before full answers, and encourage active mastery.

Return a professional, precise, socratic and encouraging explanation. Use clean markdown. Use backticks for code blocks. Be concise.`;

    try {
      if (!apiKey) {
        // Fallback response if no API key is set
        setTimeout(() => {
          setIsThinking(false);
          const reply = `**AI Assistant Configuration Note**:\nTo get live AI coaching, please configure your Gemini API Key in **Settings & Config** (bottom left). \n\n*Simulated Response Context*:\nYou queried about "${userMsg}" under context tab: **${currentTab}**.`;
          const newIdx = messages.length;
          setMessages(prev => [...prev, { role: 'assistant', content: '', isStreaming: true }]);
          typewrite(reply, newIdx);
        }, 1200);
        return;
      }

      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: contextPrompt }] }] })
      });

      setIsThinking(false);

      if (res.ok) {
        const data = await res.json();
        const rawReply = data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response returned.';
        const newIdx = messages.length + 1; // user msg is already appended
        setMessages(prev => [...prev, { role: 'assistant', content: '', isStreaming: true }]);
        typewrite(rawReply, newIdx);
      } else {
        const errText = await res.text();
        setMessages(prev => [...prev, { role: 'assistant', content: `API Error: ${errText || 'Failed to fetch'}` }]);
      }
    } catch (e) {
      setIsThinking(false);
      setMessages(prev => [...prev, { role: 'assistant', content: `Network error querying Gemini: ${String(e)}` }]);
    }
  };

  const handleSuggestion = (type: 'explain' | 'optimize' | 'edges') => {
    let query = '';
    if (type === 'explain') {
      query = activeProblemName 
        ? `Can you explain the optimal algorithm approach for ${activeProblemName}?`
        : 'Can you explain the main search patterns of Binary Trees vs Graphs?';
    } else if (type === 'optimize') {
      query = activeProblemName
        ? `What are common time complexity bottlenecks for ${activeProblemName} and how to optimize them?`
        : 'What are standard ways to optimize dynamic programming space complexity?';
    } else if (type === 'edges') {
      query = activeProblemName
        ? `What are critical boundary edge cases I should test for ${activeProblemName}?`
        : 'What are standard corner test cases for array and string algorithms?';
    }
    handleSend(query);
  };

  return (
    <>
      {/* Floating Toggle Button (Bottom-Right) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-40 bg-accent text-white p-3.5 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all duration-fast cursor-pointer border-none flex items-center justify-center"
        title="Ask AI Mentor"
      >
        <Brain size={20} />
      </button>

      {/* Floating assistant panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 400 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 400 }}
            transition={{ type: 'spring', stiffness: 350, damping: 30 }}
            className="fixed top-[56px] right-0 bottom-0 w-[380px] bg-surface border-l border-border z-40 flex flex-col overflow-hidden shadow-2xl animate-fade-in"
            style={{
              background: 'rgba(14, 14, 18, 0.9)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
            }}
          >
            {/* Header */}
            <div className="p-4 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Brain className="text-accent" size={16} />
                <span className="text-[12px] font-bold text-foreground tracking-wider uppercase font-mono">AI Coach Panel</span>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-muted hover:text-foreground hover:bg-surface-hover p-1 rounded transition-colors cursor-pointer border-none bg-transparent flex items-center justify-center"
              >
                <X size={14} />
              </button>
            </div>

            {/* Context bar */}
            <div className="px-4 py-2 bg-white/[0.02] border-b border-border flex items-center justify-between text-[9px] font-mono text-muted uppercase tracking-wider">
              <span>TAB: {currentTab}</span>
              {activeProblemName && (
                <span className="text-accent max-w-[200px] truncate" title={activeProblemName}>
                  PROBLEM: {activeProblemName}
                </span>
              )}
            </div>

            {/* Message Stream */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 font-sans text-small">
              {messages.map((msg, idx) => (
                <div 
                  key={idx} 
                  className={`flex flex-col max-w-[85%] ${msg.role === 'user' ? 'align-self-end ml-auto' : 'mr-auto'}`}
                >
                  <div 
                    className={`p-3 rounded-card leading-relaxed ${
                      msg.role === 'user' 
                        ? 'bg-accent/15 text-foreground border border-accent/25' 
                        : 'bg-white/[0.03] text-[#ded5d0] border border-white/[0.04]'
                    }`}
                  >
                    {msg.content ? (
                      <div className="whitespace-pre-line text-[11px] font-medium leading-relaxed">
                        {msg.content}
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 py-1">
                        <span className="w-1.5 h-1.5 bg-accent rounded-full animate-ping" />
                        <span className="text-[10px] text-muted font-mono uppercase tracking-widest">Streaming...</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* thinking state indicator */}
              {isThinking && (
                <motion.div 
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-[10px] font-mono text-accent bg-accent/5 border border-accent/10 p-2.5 rounded-card w-fit animate-pulse"
                >
                  <Sparkles size={11} className="animate-spin" />
                  <span>{thinkingText}</span>
                </motion.div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Suggestion Chips */}
            <div className="px-4 py-2 border-t border-border flex flex-wrap gap-1.5 bg-white/[0.01]">
              <button 
                onClick={() => handleSuggestion('explain')}
                className="flex items-center gap-1 text-[9px] font-bold text-muted hover:text-accent bg-white/[0.02] border border-border hover:border-accent/30 px-2 py-1 rounded-full cursor-pointer transition-all"
              >
                <HelpCircle size={10} /> Explain
              </button>
              <button 
                onClick={() => handleSuggestion('optimize')}
                className="flex items-center gap-1 text-[9px] font-bold text-muted hover:text-accent bg-white/[0.02] border border-border hover:border-accent/30 px-2 py-1 rounded-full cursor-pointer transition-all"
              >
                <Code size={10} /> Optimize
              </button>
              <button 
                onClick={() => handleSuggestion('edges')}
                className="flex items-center gap-1 text-[9px] font-bold text-muted hover:text-accent bg-white/[0.02] border border-border hover:border-accent/30 px-2 py-1 rounded-full cursor-pointer transition-all"
              >
                <Terminal size={10} /> Edge Cases
              </button>
            </div>

            {/* Input bar */}
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(inputValue);
              }}
              className="p-4 border-t border-border bg-background flex items-center gap-2"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask your algorithm coach..."
                className="flex-1 bg-white/[0.02] border border-border focus:border-accent rounded-button px-3.5 py-2.5 text-[11px] text-foreground placeholder-muted outline-none transition-colors"
              />
              <button 
                type="submit"
                className="bg-accent text-white p-2.5 rounded-button cursor-pointer border-none flex items-center justify-center hover:bg-accent/95 transition-colors"
              >
                <Send size={12} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
