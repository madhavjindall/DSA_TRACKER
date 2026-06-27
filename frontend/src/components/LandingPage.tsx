import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Brain, Sparkles, Code, Check } from 'lucide-react';

export interface LandingPageProps {
  bootTextLog: string[];
  launchApp: () => void;
  launchButtonDisabled: boolean;
  launchButtonText: string;
  isWarping: boolean;
}

interface Point3D {
  x: number;
  y: number;
  z: number;
  r: number;
  color: string;
  pulse?: number;
  label?: string;
}

interface Connection {
  from: number;
  to: number;
  active?: boolean;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  bootTextLog,
  launchApp,
  launchButtonDisabled,
  launchButtonText,
  isWarping,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeDemo, setActiveDemo] = useState<'window' | 'tree' | 'dp'>('window');
  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);

  // Randomly select one of 3 premium algorithm-themed hero visualizations on mount
  const [heroTheme] = useState<'tree' | 'galaxy' | 'dpgrid'>(() => {
    const themes = ['tree', 'galaxy', 'dpgrid'] as const;
    return themes[Math.floor(Math.random() * themes.length)];
  });

  // Track mouse coordinates for interactive parallax offsets
  useEffect(() => {
    const trackMouse = (e: MouseEvent) => {
      setMouseX((e.clientX - window.innerWidth / 2) * 0.001);
      setMouseY((e.clientY - window.innerHeight / 2) * 0.001);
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

    // Initializing Visual Assets for the chosen theme
    const points: Point3D[] = [];
    const connections: Connection[] = [];

    if (heroTheme === 'tree') {
      // 15-node full Binary Search Tree in 3D space
      // Level 0 (Root)
      points.push({ x: 0, y: -160, z: 0, r: 8, color: '#f27b50', label: 'Root (50)' });
      // Level 1
      points.push({ x: -120, y: -80, z: -30, r: 6, color: '#3b82f6', label: 'L (25)' });
      points.push({ x: 120, y: -80, z: 30, r: 6, color: '#3b82f6', label: 'R (75)' });
      // Level 2
      points.push({ x: -180, y: 0, z: -50, r: 5, color: '#10b981', label: 'LL (12)' });
      points.push({ x: -60, y: 0, z: -10, r: 5, color: '#10b981', label: 'LR (37)' });
      points.push({ x: 60, y: 0, z: 10, r: 5, color: '#10b981', label: 'RL (62)' });
      points.push({ x: 180, y: 0, z: 50, r: 5, color: '#10b981', label: 'RR (87)' });
      // Level 3
      points.push({ x: -210, y: 80, z: -60, r: 4, color: '#a1a1aa', label: 'LLL (6)' });
      points.push({ x: -150, y: 80, z: -40, r: 4, color: '#a1a1aa', label: 'LLR (18)' });
      points.push({ x: -90, y: 80, z: -20, r: 4, color: '#a1a1aa', label: 'LRL (31)' });
      points.push({ x: -30, y: 80, z: 0, r: 4, color: '#a1a1aa', label: 'LRR (43)' });
      points.push({ x: 30, y: 80, z: 0, r: 4, color: '#a1a1aa', label: 'RLL (55)' });
      points.push({ x: 90, y: 80, z: 20, r: 4, color: '#a1a1aa', label: 'RLR (68)' });
      points.push({ x: 150, y: 80, z: 40, r: 4, color: '#a1a1aa', label: 'RRL (81)' });
      points.push({ x: 210, y: 80, z: 60, r: 4, color: '#a1a1aa', label: 'RRR (95)' });

      // Parent-Child tree edges
      const edges = [
        [0, 1], [0, 2],
        [1, 3], [1, 4], [2, 5], [2, 6],
        [3, 7], [3, 8], [4, 9], [4, 10],
        [5, 11], [5, 12], [6, 13], [6, 14]
      ];
      edges.forEach(([from, to]) => connections.push({ from, to }));
    } else if (heroTheme === 'galaxy') {
      // Dijkstra Shortest Path Galaxy Network (40 cluster nodes)
      for (let i = 0; i < 40; i++) {
        const theta = (i / 40) * Math.PI * 2 * 3; // Spiral winding
        const radius = 50 + (i / 40) * 160;
        points.push({
          x: Math.cos(theta) * radius,
          y: (Math.random() - 0.5) * 40,
          z: Math.sin(theta) * radius,
          r: Math.random() * 3 + 3,
          color: i % 8 === 0 ? '#f27b50' : '#3b82f6',
          label: i % 10 === 0 ? `Node ${i}` : undefined
        });
      }
      // Connect near nodes with random edges
      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const dx = points[i].x - points[j].x;
          const dy = points[i].y - points[j].y;
          const dz = points[i].z - points[j].z;
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
          if (dist < 75) {
            connections.push({ from: i, to: j, active: Math.random() > 0.85 });
          }
        }
      }
    } else {
      // 3D Dynamic Programming Grid Mesh (6x6 plane)
      for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 6; c++) {
          points.push({
            x: (c - 2.5) * 60,
            y: 0,
            z: (r - 2.5) * 60,
            r: 4,
            color: '#10b981',
            label: `[${r},${c}]`
          });
        }
      }
      // Connect rows and columns
      for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 6; c++) {
          const idx = r * 6 + c;
          if (c < 5) connections.push({ from: idx, to: idx + 1 });
          if (r < 5) connections.push({ from: idx, to: idx + 6 });
        }
      }
    }

    let baseAngleY = 0;
    let baseAngleX = 0;
    let frame = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      frame++;

      // Slowly increment camera angles
      baseAngleY += 0.0015;
      baseAngleX = Math.sin(frame * 0.002) * 0.15; // Vertical breathing tilt

      // Incorporate mouse coordinate offsets for responsive parallax panning
      const angleY = baseAngleY + mouseX * 0.15;
      const angleX = baseAngleX + mouseY * 0.15;

      // Update vertical coordinates dynamically for DP Grid theme (simulating state transitions)
      if (heroTheme === 'dpgrid') {
        points.forEach((p, idx) => {
          const r = Math.floor(idx / 6);
          const c = idx % 6;
          p.y = Math.sin(frame * 0.03 + r * 0.5 + c * 0.5) * 24;
          // Highlight optimal DP cell routes
          p.color = (r + c === (frame >> 4) % 10) ? '#f27b50' : '#10b981';
        });
      }

      // Rotate and Project 3D coordinate points
      const projected = points.map((p) => {
        // Y-axis rotation
        const cosY = Math.cos(angleY);
        const sinY = Math.sin(angleY);
        let x1 = p.x * cosY - p.z * sinY;
        let z1 = p.z * cosY + p.x * sinY;

        // X-axis rotation
        const cosX = Math.cos(angleX);
        const sinX = Math.sin(angleX);
        let y2 = p.y * cosX - z1 * sinX;
        let z2 = z1 * cosX + p.y * sinX;

        // Perspective scaling formulas
        const fov = 500;
        const scale = fov / (fov + z2);
        const x2d = width / 2 + x1 * scale;
        const y2d = height / 2 + y2 * scale;

        return { x2d, y2d, scale, r: p.r, color: p.color, label: p.label };
      });

      // Highlight active traversals (e.g. DFS pulse animation in BST)
      let activeEdgeIndex = -1;
      if (heroTheme === 'tree') {
        activeEdgeIndex = Math.floor(frame / 20) % connections.length;
      }

      // Draw connection wires
      connections.forEach((conn, index) => {
        const fromNode = projected[conn.from];
        const toNode = projected[conn.to];
        const isActive = index === activeEdgeIndex || conn.active;

        ctx.beginPath();
        ctx.moveTo(fromNode.x2d, fromNode.y2d);
        ctx.lineTo(toNode.x2d, toNode.y2d);

        if (isActive) {
          ctx.strokeStyle = 'rgba(242, 123, 80, 0.4)';
          ctx.lineWidth = 2;
        } else {
          ctx.strokeStyle = 'rgba(99, 102, 241, 0.08)';
          ctx.lineWidth = 0.8;
        }
        ctx.stroke();
      });

      // Draw nodes and glows
      projected.forEach((pNode) => {
        const size = Math.max(1, pNode.r * pNode.scale);

        // Core point
        ctx.fillStyle = pNode.color;
        ctx.beginPath();
        ctx.arc(pNode.x2d, pNode.y2d, size, 0, Math.PI * 2);
        ctx.fill();

        // Shading boundary glow
        ctx.fillStyle = pNode.color === '#f27b50' ? 'rgba(242, 123, 80, 0.06)' : 'rgba(59, 130, 246, 0.04)';
        ctx.beginPath();
        ctx.arc(pNode.x2d, pNode.y2d, size * 3, 0, Math.PI * 2);
        ctx.fill();

        // Print nodes values/names
        if (pNode.label && pNode.scale > 0.8) {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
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
  }, [heroTheme, mouseX, mouseY]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className={`landing-wrapper relative overflow-y-auto h-screen bg-[#09090b] text-[#ded5d0] select-none scroll-smooth ${isWarping ? 'fade-out' : ''}`}>
      {/* Background element textures */}
      <div className="absolute top-0 left-0 w-full h-full bg-grid pointer-events-none opacity-[0.03] z-0" />
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] pointer-events-none z-0" />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-[#6366f1]/5 rounded-full blur-[160px] pointer-events-none z-0" />

      {/* Sticky Header Nav */}
      <header className="sticky top-0 w-full h-14 bg-[#09090b]/80 backdrop-blur-md border-b border-white/[0.04] z-50 px-space-6 flex items-center justify-between">
        <div className="logo text-[1.15rem] font-bold text-foreground font-lora">
          dsa<span className="text-accent">.boss</span>
        </div>
        <nav className="hidden md:flex items-center gap-space-5">
          <button onClick={() => scrollToSection('features')} className="text-caption text-muted hover:text-foreground transition-colors bg-transparent border-none outline-none cursor-pointer">Features</button>
          <button onClick={() => scrollToSection('demos')} className="text-caption text-muted hover:text-foreground transition-colors bg-transparent border-none outline-none cursor-pointer">Interactive Demos</button>
          <button onClick={() => scrollToSection('philosophy')} className="text-caption text-muted hover:text-foreground transition-colors bg-transparent border-none outline-none cursor-pointer">Philosophy</button>
          <button onClick={() => scrollToSection('gateway')} className="text-caption text-muted hover:text-foreground transition-colors bg-transparent border-none outline-none cursor-pointer">Launch Matrix</button>
        </nav>
        <button
          onClick={() => scrollToSection('gateway')}
          className="bg-accent text-accent-foreground border-none font-bold text-caption px-space-4 py-1.5 rounded-button cursor-pointer hover:bg-accent-hover transition-all duration-fast select-none flex items-center gap-2"
        >
          Launch App <ArrowRight size={12} />
        </button>
      </header>

      {/* SECTION 1: HERO (Split 40/60 Layout) */}
      <section id="hero" className="relative min-h-[90vh] flex items-center justify-center px-space-6 z-10 pt-10">
        <div className="max-w-[1200px] w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Detail */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 text-left flex flex-col gap-space-4"
          >
            <span className="inline-flex items-center gap-2 px-space-3 py-1 rounded-badge bg-accent/10 border border-accent/20 text-accent w-fit text-[10px] font-mono font-bold uppercase tracking-wider">
              <Sparkles size={10} /> 3D Algorithm Constellation
            </span>
            <h1 className="text-display font-extrabold text-foreground tracking-tight m-0 leading-tight font-lora">
              Whiteboard <br />
              Algorithmic <br />
              <span className="bg-gradient-to-r from-accent to-[#6366f1] bg-clip-text text-transparent">Mastery</span>
            </h1>
            <p className="text-body text-muted leading-relaxed m-0 max-w-[400px]">
              DSA Boss is a white-glove personal developer workspace engineered to guide you from brute force solutions to optimal patterns Socratic-style.
            </p>

            <div className="flex items-center gap-space-3 mt-4">
              <button
                onClick={() => scrollToSection('gateway')}
                className="bg-accent text-accent-foreground border-none font-bold text-small px-space-6 py-2.5 rounded-button cursor-pointer hover:bg-accent-hover transition-all duration-fast shadow-glow flex items-center gap-2"
              >
                Launch Workspace <ArrowRight size={14} />
              </button>
              <button
                onClick={() => scrollToSection('features')}
                className="bg-white/[0.03] border border-white/10 hover:bg-white/[0.06] text-foreground font-bold text-small px-space-5 py-2.5 rounded-button cursor-pointer transition-colors"
              >
                Explore Features
              </button>
            </div>
          </motion.div>

          {/* Right 3D Visual focal point */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7 relative w-full h-[450px] lg:h-[550px] flex items-center justify-center border border-white/[0.02] bg-[#0c0c0e]/30 rounded-card overflow-hidden"
          >
            {/* Visual overlay tag */}
            <div className="absolute top-4 right-4 text-[9px] font-mono bg-white/[0.03] border border-white/[0.05] text-muted px-2 py-1 rounded">
              Active: {heroTheme === 'tree' ? 'Infinite Binary Tree' : heroTheme === 'galaxy' ? 'Dijkstra Galaxy Network' : 'Dynamic Programming Mesh'} (WebGL)
            </div>
            <canvas ref={canvasRef} className="w-full h-full pointer-events-none" />
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: FEATURES */}
      <section id="features" className="relative py-20 px-space-6 border-t border-white/[0.02] bg-[#0c0c0e]/30 z-10">
        <div className="max-w-[1000px] mx-auto">
          <div className="text-center mb-16">
            <span className="text-[10px] text-accent font-bold uppercase font-mono tracking-widest block mb-2">IDE Capabilities</span>
            <h2 className="text-h2 font-bold text-foreground m-0 font-lora">SaaS Developer Architecture</h2>
            <p className="text-caption text-muted max-w-[420px] mx-auto mt-2 leading-relaxed">
              Every detail is designed to mimic premium desktop workspaces.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-6">
            {[
              {
                icon: <Brain className="text-accent" size={20} />,
                title: 'FAANG DSA Tutor',
                desc: 'A Socratic mentor that asks interactive questions, tracks variable states, and helps review code without spoiling solutions.'
              },
              {
                icon: <Code className="text-accent" size={20} />,
                title: 'Resizable Panel Splitter',
                desc: 'Independently scrollable workspace panels supporting mouse dragging, minimum constraints, and double-click resetting.'
              },
              {
                icon: '⚡',
                title: 'Workspace Presets',
                desc: 'Switch layouts dynamically (Learn, Code, Revise, Focus) to adapt your screen space automatically to the active topic.'
              }
            ].map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="p-space-6 border border-white/[0.03] bg-[#121214]/40 rounded-card flex flex-col gap-space-3 hover:border-accent/15 transition-colors"
              >
                <div className="p-space-3 bg-accent/5 w-fit rounded-button border border-accent/10 text-accent font-bold text-small flex items-center justify-center">{f.icon}</div>
                <h3 className="text-small font-bold text-foreground m-0">{f.title}</h3>
                <p className="text-caption text-muted leading-relaxed m-0">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: VISUAL DEMOS */}
      <section id="demos" className="py-20 px-space-6 border-t border-white/[0.02] z-10 relative">
        <div className="max-w-[900px] mx-auto">
          <div className="text-center mb-12">
            <span className="text-[10px] text-accent font-bold uppercase font-mono tracking-widest block mb-2">Live Previews</span>
            <h2 className="text-h2 font-bold text-foreground m-0 font-lora">Interactive Algorithm Tracing</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex flex-col gap-2">
              <button 
                onClick={() => setActiveDemo('window')} 
                className={`p-4 border text-left rounded-card transition-all cursor-pointer ${activeDemo === 'window' ? 'bg-accent/5 border-accent/30' : 'bg-transparent border-white/[0.03] hover:bg-white/[0.02]'}`}
              >
                <h4 className="text-caption font-bold text-foreground m-0 mb-1">Sliding Window trace</h4>
                <p className="text-[11px] text-muted m-0">Dynamic pointer bounding updates.</p>
              </button>
              <button 
                onClick={() => setActiveDemo('tree')} 
                className={`p-4 border text-left rounded-card transition-all cursor-pointer ${activeDemo === 'tree' ? 'bg-accent/5 border-accent/30' : 'bg-transparent border-white/[0.03] hover:bg-white/[0.02]'}`}
              >
                <h4 className="text-caption font-bold text-foreground m-0 mb-1">BST Inorder traversal</h4>
                <p className="text-[11px] text-muted m-0">Recursive stack trace visualizations.</p>
              </button>
              <button 
                onClick={() => setActiveDemo('dp')} 
                className={`p-4 border text-left rounded-card transition-all cursor-pointer ${activeDemo === 'dp' ? 'bg-accent/5 border-accent/30' : 'bg-transparent border-white/[0.03] hover:bg-white/[0.02]'}`}
              >
                <h4 className="text-caption font-bold text-foreground m-0 mb-1">Knapsack DP table</h4>
                <p className="text-[11px] text-muted m-0">Visual memoization cells grid trace.</p>
              </button>
            </div>

            {/* Interactive Demo Viewport */}
            <div className="md:col-span-2 bg-[#121214] border border-white/[0.03] rounded-card p-6 flex flex-col justify-center min-h-[220px]">
              {activeDemo === 'window' && (
                <div className="flex flex-col gap-4 font-mono text-[11px] text-center select-none">
                  <div className="text-muted mb-2">&gt; Tracking Max Non-Repeating Substring</div>
                  <div className="flex justify-center gap-2 items-center">
                    <span className="p-2 border border-white/[0.05] rounded text-muted">a</span>
                    <span className="p-2 border border-accent text-accent bg-accent/5 rounded font-bold">b</span>
                    <span className="p-2 border border-accent text-accent bg-accent/5 rounded font-bold">c</span>
                    <span className="p-2 border border-accent text-accent bg-accent/5 rounded font-bold">a</span>
                    <span className="p-2 border border-white/[0.05] rounded text-muted">b</span>
                  </div>
                  <div className="text-accent text-[9px] mt-2">Pointers: Left = 1, Right = 3 | Max Length = 3</div>
                </div>
              )}

              {activeDemo === 'tree' && (
                <div className="flex flex-col gap-4 font-mono text-[11px] text-center select-none">
                  <div className="text-muted mb-2">&gt; Visualizing BST Traversal Stack</div>
                  <div className="flex justify-center items-center gap-4">
                    <div className="p-3 bg-white/[0.02] border border-white/[0.05] rounded">
                      <div className="text-accent font-bold text-caption">50</div>
                      <div className="text-[9px] text-muted-foreground mt-1">Root Node</div>
                    </div>
                    <div className="text-muted">→</div>
                    <div className="p-3 bg-accent/5 border border-accent/20 rounded">
                      <div className="text-accent font-bold text-caption">25</div>
                      <div className="text-[9px] text-accent mt-1">Active Left Node</div>
                    </div>
                  </div>
                  <div className="text-caption text-foreground mt-2">Visits: [ 25 ] | Stack depth: 2</div>
                </div>
              )}

              {activeDemo === 'dp' && (
                <div className="flex flex-col gap-2 font-mono text-[10px] select-none">
                  <div className="text-muted mb-1 text-center">&gt; Memoization Grid (0-1 Knapsack)</div>
                  <div className="grid grid-cols-5 gap-1 text-center max-w-[280px] mx-auto">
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
        </div>
      </section>

      {/* SECTION 4: PRODUCT PHILOSOPHY */}
      <section id="philosophy" className="py-24 px-space-6 border-t border-white/[0.02] bg-[#0c0c0e]/30 z-10">
        <div className="max-w-[750px] mx-auto text-center">
          <span className="text-[10px] text-accent font-bold uppercase font-mono tracking-widest block mb-2">Our Philosophy</span>
          <h2 className="text-h2 font-bold text-foreground m-0 mb-space-4 font-lora">Stop Memorizing Code Templates</h2>
          <p className="text-body text-muted leading-relaxed m-0 mb-space-5">
            The standard way to study for FAANG is to copy-paste solutions until your profile has 300 solved problems, which fails during interview whiteboard sessions.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-4 text-left max-w-[580px] mx-auto mt-6">
            <div className="flex gap-3">
              <div className="w-5 h-5 rounded-full bg-success/15 border border-success/30 flex items-center justify-center text-success flex-shrink-0"><Check size={10} /></div>
              <div>
                <h4 className="text-caption font-bold text-foreground m-0">Socratic Nudges</h4>
                <p className="text-[11px] text-muted m-0 mt-1">Develop algorithms incrementally rather than viewing answers.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-5 h-5 rounded-full bg-success/15 border border-success/30 flex items-center justify-center text-success flex-shrink-0"><Check size={10} /></div>
              <div>
                <h4 className="text-caption font-bold text-foreground m-0">Whiteboard Focus</h4>
                <p className="text-[11px] text-muted m-0 mt-1">Concentrate on pointer maps, stack limits, and complexity bounds.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: GATEWAY TERMINAL */}
      <section id="gateway" className="py-24 px-space-6 border-t border-white/[0.02] z-10 relative">
        <div className="max-w-[540px] mx-auto flex flex-col gap-6">
          <div className="text-center">
            <span className="text-[10px] text-accent font-bold uppercase font-mono tracking-widest block mb-2">Access Key</span>
            <h2 className="text-h2 font-bold text-foreground m-0 mb-2">Whiteboard Gateway Matrix</h2>
            <p className="text-caption text-muted leading-relaxed mt-0 mb-6">
              Launch the workspace decryptor terminal.
            </p>
          </div>

          {/* Console matrix box */}
          <div 
            className="terminal-box" 
            style={{ 
              width: '100%',
              transform: isWarping ? 'scale(0.98) translateY(4px)' : 'none', 
              opacity: isWarping ? 0.6 : 1,
              transition: 'all 0.4s ease'
            }}
          >
            <div className="terminal-header">
              <div className="terminal-dots">
                <div className="terminal-dot r" />
                <div className="terminal-dot y" />
                <div className="terminal-dot g" />
              </div>
              <div className="terminal-title">dsa.boss // gateway_matrix.sh</div>
              <div />
            </div>
            <div className="terminal-content font-mono text-[11px] p-4 bg-[#09090b] text-[#a1a1aa] overflow-y-auto h-[180px] flex flex-col gap-1">
              {bootTextLog.filter(Boolean).map((line, idx) => (
                <p key={idx} className="terminal-line printed m-0" style={{ color: line.startsWith('$') ? '#3b82f6' : (line.includes('ONLINE') ? '#10b981' : (line.includes('OFFLINE') ? '#f59e0b' : 'var(--muted)')) }}>
                  {line}
                </p>
              ))}
            </div>
            <div className="p-3 border-t border-white/[0.04] bg-[#0c0c0e]">
              <button
                className="launch-btn w-full cursor-pointer bg-transparent border border-accent/40 rounded-button text-foreground hover:bg-accent/10 py-2.5 font-bold font-mono text-caption transition-colors outline-none"
                onClick={launchApp}
                disabled={launchButtonDisabled}
              >
                {launchButtonText}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.02] py-8 text-center text-[10px] text-muted z-10 relative font-mono">
        <p>© 2026 dsa.boss Inc. Engineered for Socratic algorithm mastery. Caching enabled.</p>
      </footer>
    </div>
  );
};
