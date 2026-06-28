import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Check, ArrowRight } from 'lucide-react';
import { VISUALIZATION_REGISTRY } from './VisualizationRegistry';

export interface LandingPageProps {
  bootTextLog: string[];
  launchApp: () => void;
  launchButtonDisabled: boolean;
  isWarping: boolean;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  bootTextLog,
  launchApp,
  launchButtonDisabled,
  isWarping,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeDemo, setActiveDemo] = useState<'window' | 'tree' | 'dp'>('window');
  const mouseRef = useRef({ x: 0, y: 0 });
  const isOffscreenRef = useRef(false);

  // Select a random visualization theme from the registry on mount, avoiding repeats
  const [activeScene] = useState(() => {
    const keys = Object.keys(VISUALIZATION_REGISTRY);
    const lastKey = localStorage.getItem('dsa_last_scene');
    let available = keys;
    if (lastKey && keys.length > 1) {
      available = keys.filter(k => k !== lastKey);
    }
    const selected = available[Math.floor(Math.random() * available.length)];
    localStorage.setItem('dsa_last_scene', selected);
    return VISUALIZATION_REGISTRY[selected]();
  });

  // Track offscreen visibility to save performance loop
  useEffect(() => {
    if (!canvasRef.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      isOffscreenRef.current = !entry.isIntersecting;
    }, { threshold: 0.1 });
    observer.observe(canvasRef.current);
    return () => observer.disconnect();
  }, []);

  // Track mouse coordinates for interactive parallax offsets
  useEffect(() => {
    const trackMouse = (e: MouseEvent) => {
      mouseRef.current = {
        x: (e.clientX - window.innerWidth / 2) * 0.001,
        y: (e.clientY - window.innerHeight / 2) * 0.001
      };
    };
    window.addEventListener('mousemove', trackMouse);
    return () => window.removeEventListener('mousemove', trackMouse);
  }, []);

  // 3D Perspective Projection Visualizer Loop
  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 600);

    const handleResize = () => {
      width = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.height = canvas.parentElement?.clientHeight || 600;
    };
    window.addEventListener('resize', handleResize);

    const points = activeScene.points.map(p => ({ ...p }));
    const connections = activeScene.connections.map(c => ({ ...c }));

    let baseAngleY = 0;
    let baseAngleX = 0;
    let frame = 0;

    const draw = () => {
      if (isOffscreenRef.current) {
        animationId = requestAnimationFrame(draw);
        return;
      }
      ctx.clearRect(0, 0, width, height);
      frame++;

      baseAngleY += 0.0012;
      baseAngleX = Math.sin(frame * 0.0015) * 0.12;

      // Volumetric camera zoom breathing
      const zoomBreathing = 1 + Math.sin(frame * 0.005) * 0.04;

      const angleY = baseAngleY + mouseRef.current.x * 0.12;
      const angleX = baseAngleX + mouseRef.current.y * 0.12;

      // Update active modular scene logic
      activeScene.update(points, connections, frame);

      const projected = points.map((p) => {
        const cosY = Math.cos(angleY);
        const sinY = Math.sin(angleY);
        let x1 = p.x * cosY - p.z * sinY;
        let z1 = p.z * cosY + p.x * sinY;

        const cosX = Math.cos(angleX);
        const sinX = Math.sin(angleX);
        let y2 = p.y * cosX - z1 * sinX;
        let z2 = z1 * cosX + p.y * sinX;

        const fov = 500;
        const scale = (fov / (fov + z2)) * zoomBreathing;
        const x2d = width / 2 + x1 * scale;
        const y2d = height / 2 + y2 * scale;

        return { x2d, y2d, scale, r: p.r, color: p.color, label: p.label };
      });

      connections.forEach((conn) => {
        const fromNode = projected[conn.from];
        const toNode = projected[conn.to];
        if (!fromNode || !toNode) return;
        const isActive = conn.active;

        ctx.beginPath();
        ctx.moveTo(fromNode.x2d, fromNode.y2d);
        ctx.lineTo(toNode.x2d, toNode.y2d);

        if (isActive) {
          ctx.strokeStyle = 'rgba(242, 123, 80, 0.45)';
          ctx.lineWidth = 1.6;
        } else {
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
          ctx.lineWidth = 0.8;
        }
        ctx.stroke();
      });

      projected.forEach((pNode) => {
        const size = Math.max(1, pNode.r * pNode.scale);

        ctx.fillStyle = pNode.color;
        ctx.beginPath();
        ctx.arc(pNode.x2d, pNode.y2d, size, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = pNode.color === '#f27b50' ? 'rgba(242, 123, 80, 0.05)' : 'rgba(255, 255, 255, 0.02)';
        ctx.beginPath();
        ctx.arc(pNode.x2d, pNode.y2d, size * 2.5, 0, Math.PI * 2);
        ctx.fill();

        if (pNode.label && pNode.scale > 0.85) {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
          ctx.font = '8px monospace';
          ctx.fillText(pNode.label, pNode.x2d + 10, pNode.y2d + 3);
        }
      });

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, [activeScene]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className={`landing-wrapper relative overflow-y-auto h-screen bg-[#09090b] text-[#ded5d0] select-none scroll-smooth ${isWarping ? 'fade-out' : ''}`}>
      {/* Ambient background textures */}
      <div className="absolute top-0 left-0 w-full h-full bg-grid pointer-events-none opacity-[0.02] z-0" />
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-accent/3 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-[#6366f1]/3 rounded-full blur-[180px] pointer-events-none z-0" />

      {/* Sticky Header Nav */}
      <header className="sticky top-0 w-full h-14 bg-[#09090b]/80 backdrop-blur-md border-b border-white/[0.04] z-50 px-space-6 flex items-center justify-between">
        <div className="logo text-[1.1rem] font-bold text-foreground font-lora">
          dsa<span className="text-accent">.boss</span>
        </div>
        <nav className="hidden md:flex items-center gap-space-6">
          <button onClick={() => scrollToSection('mentor')} className="text-caption text-muted hover:text-foreground transition-colors bg-transparent border-none outline-none cursor-pointer">AI Mentor</button>
          <button onClick={() => scrollToSection('demos')} className="text-caption text-muted hover:text-foreground transition-colors bg-transparent border-none outline-none cursor-pointer">Visualizer</button>
          <button onClick={() => scrollToSection('roadmaps')} className="text-caption text-muted hover:text-foreground transition-colors bg-transparent border-none outline-none cursor-pointer">Roadmaps</button>
          <button onClick={() => scrollToSection('gateway')} className="text-caption text-muted hover:text-foreground transition-colors bg-transparent border-none outline-none cursor-pointer">Gateway</button>
        </nav>
        <button
          onClick={() => scrollToSection('gateway')}
          className="bg-accent text-accent-foreground border-none font-bold text-caption px-space-4 py-1.5 rounded-button cursor-pointer hover:bg-accent-hover transition-all duration-fast select-none"
        >
          Launch Workspace
        </button>
      </header>

      {/* SCREEN 1: HERO */}
      <section id="hero" className="relative min-h-[90vh] flex items-center justify-center px-space-6 z-10">
        <div className="max-w-[1200px] w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left Text */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 text-left flex flex-col"
          >
            <span className="inline-flex items-center gap-2 text-accent text-[10px] font-mono font-bold uppercase tracking-wider mb-space-4">
              <Sparkles size={10} /> Socratic whiteboard matrix
            </span>
            <h1 className="text-display font-extrabold text-foreground tracking-tight m-0 leading-tight font-lora mb-space-4" style={{ fontSize: '3.6rem' }}>
              Whiteboard <br />
              Algorithmic <br />
              <span className="bg-gradient-to-r from-accent via-indigo-400 to-[#f27b50] bg-clip-text text-transparent">Mastery</span>
            </h1>
            <p className="text-body text-muted leading-relaxed m-0 max-w-[480px] mb-space-6" style={{ opacity: 0.85, fontSize: '0.92rem' }}>
              DSA Boss is an immersive, 2-pane developer workspace built for Socratic AI tutoring and live visual debugging.
            </p>

            <div className="flex items-center gap-space-5">
              <button
                onClick={() => scrollToSection('gateway')}
                className="cursor-pointer font-medium text-small px-space-6 py-3 select-none flex items-center gap-2"
                style={{
                  background: 'var(--accent)',
                  border: 'none',
                  color: '#09090b',
                  borderRadius: '12px',
                  transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
                  boxShadow: '0 4px 14px rgba(242, 123, 80, 0.2)',
                  fontSize: '0.82rem'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.03)';
                  e.currentTarget.style.boxShadow = '0 0 20px rgba(242, 123, 80, 0.45)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'none';
                  e.currentTarget.style.boxShadow = '0 4px 14px rgba(242, 123, 80, 0.2)';
                }}
                onMouseDown={(e) => {
                  e.currentTarget.style.transform = 'scale(0.97)';
                }}
                onMouseUp={(e) => {
                  e.currentTarget.style.transform = 'scale(1.03)';
                }}
              >
                Launch App <ArrowRight size={14} />
              </button>
              
              <button
                onClick={() => scrollToSection('mentor')}
                className="cursor-pointer font-medium text-small px-space-5 py-3 select-none"
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  color: '#ffffff',
                  borderRadius: '12px',
                  transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
                  fontSize: '0.82rem'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--accent)';
                  e.currentTarget.style.color = 'var(--accent)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.15)';
                  e.currentTarget.style.color = '#ffffff';
                }}
                onMouseDown={(e) => {
                  e.currentTarget.style.transform = 'scale(0.97)';
                }}
                onMouseUp={(e) => {
                  e.currentTarget.style.transform = 'none';
                }}
              >
                Explore Socratic Coach
              </button>
            </div>
          </motion.div>

          {/* Right 3D Visualizer */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-7 relative w-full h-[480px] lg:h-[580px] flex items-center justify-center bg-[#0c0c0e]/10 rounded-card overflow-hidden"
            style={{ padding: '24px' }}
          >
            <div className="absolute top-4 right-4 text-[9px] font-mono text-muted/30 uppercase select-none">
              active: {activeScene.name}
            </div>
            <canvas ref={canvasRef} className="w-full h-full pointer-events-none" />
          </motion.div>
        </div>
      </section>

      {/* SCREEN 2: MEET YOUR AI MENTOR */}
      <section id="mentor" className="relative min-h-[90vh] flex items-center justify-center px-space-6 border-t border-white/[0.01] bg-[#0c0c0e]/10 z-10">
        <div className="max-w-[1000px] w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-5 flex flex-col gap-4 text-left">
            <span className="text-[10px] text-accent font-bold uppercase font-mono tracking-widest">Socratic AI Coach</span>
            <h2 className="text-h2 font-bold text-foreground m-0 font-lora">Interactive Mentorship</h2>
            <p className="text-caption text-muted leading-relaxed m-0">
              The tutor asks leading questions, analyzes edge cases, and traces pointer movements dynamically.
            </p>
          </div>
          <div className="md:col-span-7 w-full bg-[#121214]/40 border border-white/[0.03] rounded-card p-6 flex flex-col gap-4 font-mono text-[11px] leading-relaxed">
            <div className="flex justify-between items-center text-muted/40 border-b border-white/[0.03] pb-2 text-[9px]">
              <span>Whiteboard Conversation Drawer</span>
              <span>LIVE</span>
            </div>
            <div className="flex flex-col gap-3">
              <div>
                <span className="text-accent font-bold">FAANG Mentor:</span> How would you check for duplicates in the array?
              </div>
              <div className="text-[#a1a1aa] pl-4">
                <span className="font-bold">Student:</span> I can sort first, then traverse linear pairs.
              </div>
              <div>
                <span className="text-accent font-bold">FAANG Mentor:</span> Good. What's the time complexity of sorting? Can we do it in linear time instead?
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SCREEN 3: VISUAL ALGORITHM ENGINE */}
      <section id="demos" className="relative min-h-[90vh] flex items-center justify-center px-space-6 border-t border-white/[0.01] z-10">
        <div className="max-w-[1000px] w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-5 flex flex-col gap-4 text-left">
            <span className="text-[10px] text-accent font-bold uppercase font-mono tracking-widest">Visual Trace</span>
            <h2 className="text-h2 font-bold text-foreground m-0 font-lora">Interactive Dry Runs</h2>
            <p className="text-caption text-muted leading-relaxed m-0">
              Select visual layouts to trace sliding windows, stack operations, or Knapsack memoization tables live.
            </p>
            <div className="flex gap-2 mt-2">
              {(['window', 'tree', 'dp'] as const).map((demo) => (
                <button
                  key={demo}
                  onClick={() => setActiveDemo(demo)}
                  className={`px-3 py-1 text-[10px] font-bold border rounded-button cursor-pointer transition-colors ${
                    activeDemo === demo
                      ? 'bg-accent/10 border-accent/30 text-accent'
                      : 'bg-transparent border-white/[0.04] text-muted hover:text-foreground'
                  }`}
                >
                  {demo === 'window' ? 'Window' : demo === 'tree' ? 'Traversal' : 'DP Table'}
                </button>
              ))}
            </div>
          </div>
          <div className="md:col-span-7 w-full bg-[#121214]/40 border border-white/[0.03] rounded-card p-6 flex flex-col justify-center min-h-[220px]">
            {activeDemo === 'window' && (
              <div className="flex flex-col gap-4 font-mono text-[11px] text-center">
                <div className="text-muted/40 text-[9px]">&gt; Sliding Window (Max Substring)</div>
                <div className="flex justify-center gap-2 items-center">
                  <span className="p-2 border border-white/[0.04] rounded text-muted">a</span>
                  <span className="p-2 border border-accent text-accent bg-accent/5 rounded font-bold">b</span>
                  <span className="p-2 border border-accent text-accent bg-accent/5 rounded font-bold">c</span>
                  <span className="p-2 border border-accent text-accent bg-accent/5 rounded font-bold">a</span>
                  <span className="p-2 border border-white/[0.04] rounded text-muted">b</span>
                </div>
                <div className="text-accent text-[9px]">Pointers: L = 1, R = 3 | Max Window = 3</div>
              </div>
            )}
            {activeDemo === 'tree' && (
              <div className="flex flex-col gap-4 font-mono text-[11px] text-center">
                <div className="text-muted/40 text-[9px]">&gt; Recursive Stack Frame</div>
                <div className="flex justify-center items-center gap-4">
                  <div className="p-3 bg-white/[0.01] border border-white/[0.04] rounded">
                    <div className="text-accent font-bold">50 (Root)</div>
                  </div>
                  <span className="text-muted">→</span>
                  <div className="p-3 bg-accent/5 border border-accent/20 rounded">
                    <div className="text-accent font-bold">25 (Active)</div>
                  </div>
                </div>
                <div className="text-[10px] text-foreground">Stack Frame Depth: 2 | Visits: [25]</div>
              </div>
            )}
            {activeDemo === 'dp' && (
              <div className="flex flex-col gap-2 font-mono text-[10px]">
                <div className="text-muted/40 text-[9px] text-center">&gt; Memoization Cells Grid</div>
                <div className="grid grid-cols-5 gap-1 text-center max-w-[240px] mx-auto">
                  <div className="border border-white/5 p-1 bg-white/2">wt\val</div>
                  <div className="border border-white/5 p-1">1</div>
                  <div className="border border-white/5 p-1">2</div>
                  <div className="border border-white/5 p-1">3</div>
                  <div className="border border-white/5 p-1">4</div>
                  <div className="border border-white/5 p-1">1 (v=5)</div>
                  <div className="border border-accent text-accent p-1 bg-accent/5 font-bold">5</div>
                  <div className="border border-white/5 p-1">5</div>
                  <div className="border border-white/5 p-1">5</div>
                  <div className="border border-white/5 p-1">5</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SCREEN 4: MASTER STRUCTURED ROADMAPS */}
      <section id="roadmaps" className="relative min-h-[90vh] flex items-center justify-center px-space-6 border-t border-white/[0.01] bg-[#0c0c0e]/10 z-10">
        <div className="max-w-[1000px] w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-5 flex flex-col gap-4 text-left">
            <span className="text-[10px] text-accent font-bold uppercase font-mono tracking-widest">Roadmap System</span>
            <h2 className="text-h2 font-bold text-foreground m-0 font-lora">Structured Pathways</h2>
            <p className="text-caption text-muted leading-relaxed m-0">
              Problems are structured into progressive stages. Toggle between sections to highlight linear traversals and complex grid algorithms.
            </p>
          </div>
          <div className="md:col-span-7 w-full bg-[#121214]/40 border border-white/[0.03] rounded-card p-6 flex flex-col gap-4">
            <div className="flex gap-2 border-b border-white/[0.03] pb-3 select-none">
              <span className="px-2 py-0.5 bg-accent/15 text-accent text-[9px] font-bold rounded">Stage 01</span>
              <span className="px-2 py-0.5 bg-white/[0.02] text-muted text-[9px] font-bold rounded">Stage 02</span>
              <span className="px-2 py-0.5 bg-white/[0.02] text-muted text-[9px] font-bold rounded">Stage 03</span>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between p-2 bg-[#09090b]/40 rounded text-[11px] font-mono">
                <div className="flex items-center gap-2 text-foreground font-bold">
                  <div className="text-success"><Check size={12} /></div>
                  <span>Two Sum</span>
                </div>
                <span className="text-success font-bold text-[9px]">Easy</span>
              </div>
              <div className="flex items-center justify-between p-2 bg-[#09090b]/40 rounded text-[11px] font-mono">
                <div className="flex items-center gap-2 text-foreground font-bold">
                  <div className="text-success"><Check size={12} /></div>
                  <span>Valid Anagram</span>
                </div>
                <span className="text-success font-bold text-[9px]">Easy</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SCREEN 5: GATEWAY TERMINAL */}
      <section id="gateway" className="relative min-h-[90vh] flex items-center justify-center px-space-6 border-t border-white/[0.01] z-10">
        <div className="max-w-[540px] w-full flex flex-col gap-6">
          <div className="text-center">
            <span className="text-[10px] text-accent font-bold uppercase font-mono tracking-widest">Gateway Access</span>
            <h2 className="text-h2 font-bold text-foreground m-0 mb-1 font-lora">Launch Workspace Shell</h2>
            <p className="text-caption text-muted leading-relaxed m-0">
              Run the decrypter sequence to enter the Algorithmic workspace.
            </p>
          </div>

          <div 
            className="terminal-box" 
            style={{ 
              width: '100%',
              transform: isWarping ? 'scale(0.98) translateY(4px)' : 'none', 
              opacity: isWarping ? 0.6 : 1,
              transition: 'all 0.4s ease',
              border: 'none',
              background: '#121214'
            }}
          >
            <div className="terminal-header">
              <div className="terminal-dots">
                <div className="terminal-dot r" />
                <div className="terminal-dot y" />
                <div className="terminal-dot g" />
              </div>
              <div className="terminal-title">dsa.boss // matrix_gateway.sh</div>
              <div />
            </div>
            
            {bootTextLog.length <= 1 ? (
              <div className="terminal-content font-mono p-6 bg-[#09090b] text-[#a1a1aa] h-[180px] flex flex-col items-center justify-center text-center gap-3">
                <span className="text-[11px] text-[#a1a1aa]">Ready to initialize workspace.</span>
                <button
                  onClick={launchApp}
                  disabled={launchButtonDisabled}
                  className="cursor-pointer select-none font-semibold text-[12px] h-[44px] flex items-center justify-center gap-2"
                  style={{
                    width: '220px',
                    background: 'var(--accent)',
                    border: 'none',
                    color: '#ffffff',
                    borderRadius: '12px',
                    transition: 'all 0.25s cubic-bezier(.22,.61,.36,1)',
                    boxShadow: '0 4px 14px rgba(242, 123, 80, 0.2)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#ff8758';
                    e.currentTarget.style.transform = 'translateY(-2px) scale(1.02)';
                    e.currentTarget.style.boxShadow = '0 6px 20px rgba(242, 123, 80, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'var(--accent)';
                    e.currentTarget.style.transform = 'none';
                    e.currentTarget.style.boxShadow = '0 4px 14px rgba(242, 123, 80, 0.2)';
                  }}
                  onMouseDown={(e) => {
                    e.currentTarget.style.transform = 'scale(0.98)';
                  }}
                  onMouseUp={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px) scale(1.02)';
                  }}
                >
                  Launch Workspace <ArrowRight size={12} />
                </button>
                <span className="text-[9px] text-[#52525b]">Press to enter DSA Boss.</span>
              </div>
            ) : (
              <div className="terminal-content font-mono text-[10px] p-4 bg-[#09090b] text-[#a1a1aa] overflow-y-auto h-[180px] flex flex-col gap-1">
                {bootTextLog.filter(Boolean).map((line, idx) => (
                  <p key={idx} className="terminal-line printed m-0" style={{ color: line.startsWith('$') ? '#3b82f6' : (line.includes('ONLINE') ? '#10b981' : (line.includes('COMPLETE') ? 'var(--accent)' : 'var(--muted)')) }}>
                    {line}
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.01] py-8 text-center text-[9px] text-muted z-10 relative font-mono">
        <p>© 2026 dsa.boss. Socratic whiteboard diagnostics. Offline cached.</p>
      </footer>
    </div>
  );
};
