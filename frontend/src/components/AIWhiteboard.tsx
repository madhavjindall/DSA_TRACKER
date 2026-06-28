import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  Play, Pause, SkipForward, SkipBack, RotateCcw, Sliders,
  Paintbrush, Eraser, Plus, ArrowRight, Undo2, Redo2, 
  Sparkles, Send, Award, Info,
  ToggleLeft, ToggleRight, FileDown
} from 'lucide-react';

interface WhiteboardNode {
  id: string;
  text: string;
  x: number;
  y: number;
  color: string;
  isAiGenerated?: boolean;
}

interface WhiteboardLine {
  id: string;
  fromId: string;
  toId: string;
  isArrow?: boolean;
}

interface CodeLine {
  num: number;
  code: string;
}

interface SimulationStep {
  line: number;
  explanation: string;
  variables: Record<string, any>;
  drawNodes: WhiteboardNode[];
  drawLines: WhiteboardLine[];
  highlightNodeIds?: string[];
  activeCodeLines?: number[];
  invariant?: string;
  complexity?: string;
}

export const AIWhiteboard: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Mode & Tools
  const [tool, setTool] = useState<'brush' | 'eraser' | 'select' | 'node' | 'link'>('select');
  const [color, setColor] = useState('#f27b50');
  const [brushSize, setBrushSize] = useState(3);
  
  // Custom Whiteboard elements (user & AI drawings)
  const [userNodes, setUserNodes] = useState<WhiteboardNode[]>([]);
  const [userLines, setUserLines] = useState<WhiteboardLine[]>([]);
  const [draggedNodeId, setDraggedNodeId] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [linkStartId, setLinkStartId] = useState<string | null>(null);
  const [editingNodeId, setEditingNodeId] = useState<string | null>(null);

  // Undo/Redo stacks for canvas drawings
  const [drawingHistory, setDrawingHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  // Active Tab: Templates | AI Chat | Variables
  const [activeRightTab, setActiveRightTab] = useState<'templates' | 'ai' | 'variables'>('templates');

  // Algorithm Simulation Playback
  const [selectedAlgo, setSelectedAlgo] = useState<string>('binary_search');
  const [simulationSteps, setSimulationSteps] = useState<SimulationStep[]>([]);
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1000); // ms per step
  const timerRef = useRef<any>(null);

  // Interview Mode
  const [interviewMode, setInterviewMode] = useState(false);
  const [userGuess, setUserGuess] = useState('');
  const [interviewQuestion, setInterviewQuestion] = useState('');
  const [interviewFeedback, setInterviewFeedback] = useState<{ isCorrect: boolean; msg: string } | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [hintsUnlocked, setHintsUnlocked] = useState<string[]>([]);

  // AI Prompt Chat
  const [aiPrompt, setAiPrompt] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string }>>([
    { sender: 'ai', text: 'Hello! I am your AI Visualizer. Ask me to "Draw BFS" or "Explain Kadane table" and I will sketch it dynamically.' }
  ]);

  // Freehand drawing flags
  const isDrawingRef = useRef(false);
  const lastPosRef = useRef({ x: 0, y: 0 });

  // 1. Initialize and clear drawing canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
      }
    }
  }, []);

  // Sync canvas size on mount / resize
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (canvas && container) {
        const rect = container.getBoundingClientRect();
        canvas.width = rect.width;
        canvas.height = rect.height || 500;
        // Restore from history if possible
        if (historyIndex >= 0 && drawingHistory[historyIndex]) {
          const img = new Image();
          img.src = drawingHistory[historyIndex];
          img.onload = () => {
            canvas.getContext('2d')?.drawImage(img, 0, 0);
          };
        }
      }
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, [drawingHistory, historyIndex]);

  // 2. Algorithm Pseudocodes
  const pseudocodes: Record<string, CodeLine[]> = {
    binary_search: [
      { num: 1, code: 'let left = 0, right = arr.length - 1;' },
      { num: 2, code: 'while (left <= right) {' },
      { num: 3, code: '  let mid = Math.floor((left + right) / 2);' },
      { num: 4, code: '  if (arr[mid] === target) return mid;' },
      { num: 5, code: '  else if (arr[mid] < target)' },
      { num: 6, code: '    left = mid + 1;' },
      { num: 7, code: '  else' },
      { num: 8, code: '    right = mid - 1;' },
      { num: 9, code: '}' },
      { num: 10, code: 'return -1;' }
    ],
    sliding_window: [
      { num: 1, code: 'let max_sum = 0, window_sum = 0;' },
      { num: 2, code: 'let left = 0;' },
      { num: 3, code: 'for (let right = 0; right < arr.length; right++) {' },
      { num: 4, code: '  window_sum += arr[right];' },
      { num: 5, code: '  while (window_sum > target) {' },
      { num: 6, code: '    window_sum -= arr[left];' },
      { num: 7, code: '    left++;' },
      { num: 8, code: '  }' },
      { num: 9, code: '  max_sum = Math.max(max_sum, window_sum);' },
      { num: 10, code: '}' }
    ],
    dfs_bfs: [
      { num: 1, code: 'function traverse(root) {' },
      { num: 2, code: '  let queue = [root];' },
      { num: 3, code: '  while (queue.length > 0) {' },
      { num: 4, code: '    let node = queue.shift();' },
      { num: 5, code: '    visit(node);' },
      { num: 6, code: '    if (node.left) queue.push(node.left);' },
      { num: 7, code: '    if (node.right) queue.push(node.right);' },
      { num: 8, code: '  }' },
      { num: 9, code: '}' }
    ],
    dp_fib: [
      { num: 1, code: 'let dp = new Array(n + 1).fill(0);' },
      { num: 2, code: 'dp[0] = 0; dp[1] = 1;' },
      { num: 3, code: 'for (let i = 2; i <= n; i++) {' },
      { num: 4, code: '  dp[i] = dp[i-1] + dp[i-2];' },
      { num: 5, code: '}' },
      { num: 6, code: 'return dp[n];' }
    ]
  };

  // 3. Generate steps for simulations
  const buildSimulation = (algo: string) => {
    const steps: SimulationStep[] = [];

    if (algo === 'binary_search') {
      const arr = [2, 5, 8, 12, 16, 23, 38, 56, 72];
      
      const makeNodes = (l: number, r: number, m: number | null): WhiteboardNode[] => {
        return arr.map((val, idx) => {
          let nodeColor = '#3b82f6'; // default Blue
          let label = `${val}`;
          if (idx === l) {
            nodeColor = '#10b981'; // Green
            label = `${val} (L)`;
          }
          if (idx === r) {
            nodeColor = '#ef4444'; // Red
            label = `${val} (R)`;
          }
          if (idx === m) {
            nodeColor = 'var(--accent)';
            label = `${val} (MID)`;
          }
          return {
            id: `bs-node-${idx}`,
            text: label,
            x: 80 + idx * 60,
            y: 200,
            color: nodeColor,
            isAiGenerated: true
          };
        });
      };

      steps.push({
        line: 1,
        explanation: 'Initialize left pointer at index 0 and right pointer at final index 8.',
        variables: { left: 0, right: 8, mid: 'null', target: 23 },
        drawNodes: makeNodes(0, 8, null),
        drawLines: [],
        invariant: 'Target must lie within arr[left...right]',
        complexity: 'O(log N)'
      });

      steps.push({
        line: 2,
        explanation: 'Check if left (0) <= right (8). The search range is still valid.',
        variables: { left: 0, right: 8, mid: 'null', target: 23 },
        drawNodes: makeNodes(0, 8, null),
        drawLines: [],
        invariant: 'left <= right',
        complexity: 'O(log N)'
      });

      steps.push({
        line: 3,
        explanation: 'Calculate mid: Math.floor((0 + 8) / 2) = index 4. Value at index 4 is 16.',
        variables: { left: 0, right: 8, mid: 4, target: 23 },
        drawNodes: makeNodes(0, 8, 4),
        drawLines: [],
        invariant: 'mid = 4',
        complexity: 'O(log N)'
      });

      steps.push({
        line: 5,
        explanation: 'Check: Is value at mid (16) < target (23)? Yes, 16 < 23. Target is in the right half.',
        variables: { left: 0, right: 8, mid: 4, target: 23 },
        drawNodes: makeNodes(0, 8, 4),
        drawLines: [],
        invariant: 'arr[mid] < target',
        complexity: 'O(log N)'
      });

      steps.push({
        line: 6,
        explanation: 'Update left: shift left pointer to mid + 1 = index 5.',
        variables: { left: 5, right: 8, mid: 4, target: 23 },
        drawNodes: makeNodes(5, 8, null),
        drawLines: [],
        invariant: 'left = 5',
        complexity: 'O(log N)'
      });

      steps.push({
        line: 2,
        explanation: 'Check if left (5) <= right (8). Yes, continuing search.',
        variables: { left: 5, right: 8, mid: 'null', target: 23 },
        drawNodes: makeNodes(5, 8, null),
        drawLines: [],
        invariant: 'left <= right',
        complexity: 'O(log N)'
      });

      steps.push({
        line: 3,
        explanation: 'Calculate mid: Math.floor((5 + 8) / 2) = index 6. Value at index 6 is 38.',
        variables: { left: 5, right: 8, mid: 6, target: 23 },
        drawNodes: makeNodes(5, 8, 6),
        drawLines: [],
        invariant: 'mid = 6',
        complexity: 'O(log N)'
      });

      steps.push({
        line: 7,
        explanation: 'Check: Is value at mid (38) < target (23)? No, 38 > 23. Target lies in the left half.',
        variables: { left: 5, right: 8, mid: 6, target: 23 },
        drawNodes: makeNodes(5, 8, 6),
        drawLines: [],
        invariant: 'arr[mid] > target',
        complexity: 'O(log N)'
      });

      steps.push({
        line: 8,
        explanation: 'Update right: shift right pointer to mid - 1 = index 5.',
        variables: { left: 5, right: 5, mid: 6, target: 23 },
        drawNodes: makeNodes(5, 5, null),
        drawLines: [],
        invariant: 'right = 5',
        complexity: 'O(log N)'
      });

      steps.push({
        line: 2,
        explanation: 'Check if left (5) <= right (5). Yes, exactly one element left in range.',
        variables: { left: 5, right: 5, mid: 'null', target: 23 },
        drawNodes: makeNodes(5, 5, null),
        drawLines: [],
        invariant: 'left <= right',
        complexity: 'O(log N)'
      });

      steps.push({
        line: 3,
        explanation: 'Calculate mid: Math.floor((5 + 5) / 2) = index 5. Value at index 5 is 23.',
        variables: { left: 5, right: 5, mid: 5, target: 23 },
        drawNodes: makeNodes(5, 5, 5),
        drawLines: [],
        invariant: 'mid = 5',
        complexity: 'O(log N)'
      });

      steps.push({
        line: 4,
        explanation: 'Target found! arr[mid] (23) === target (23). Return index 5.',
        variables: { left: 5, right: 5, mid: 5, target: 23, found: true },
        drawNodes: makeNodes(5, 5, 5),
        drawLines: [],
        invariant: 'arr[mid] === target',
        complexity: 'O(log N)'
      });

    } else if (algo === 'sliding_window') {
      const arr = [4, 2, 1, 7, 8, 1, 2, 8];

      const makeNodes = (l: number, r: number): WhiteboardNode[] => {
        return arr.map((val, idx) => {
          let nodeColor = 'rgba(255,255,255,0.05)';
          if (idx >= l && idx <= r) {
            nodeColor = 'rgba(242, 123, 80, 0.2)';
          }
          return {
            id: `sw-node-${idx}`,
            text: `${val}`,
            x: 80 + idx * 60,
            y: 200,
            color: nodeColor,
            isAiGenerated: true
          };
        });
      };

      steps.push({
        line: 1,
        explanation: 'Initialize max_sum = 0, window_sum = 0.',
        variables: { left: 0, right: 0, window_sum: 0, max_sum: 0, target: 10 },
        drawNodes: makeNodes(0, 0),
        drawLines: [],
        invariant: 'window_sum <= target',
        complexity: 'O(N)'
      });

      steps.push({
        line: 3,
        explanation: 'Right pointer starts at index 0. Add value 4 to window_sum.',
        variables: { left: 0, right: 0, window_sum: 4, max_sum: 4, target: 10 },
        drawNodes: makeNodes(0, 0),
        drawLines: [],
        complexity: 'O(N)'
      });

      steps.push({
        line: 3,
        explanation: 'Right pointer slides to index 1. Add value 2. window_sum = 6.',
        variables: { left: 0, right: 1, window_sum: 6, max_sum: 6, target: 10 },
        drawNodes: makeNodes(0, 1),
        drawLines: [],
        complexity: 'O(N)'
      });

      steps.push({
        line: 3,
        explanation: 'Right pointer slides to index 2. Add value 1. window_sum = 7.',
        variables: { left: 0, right: 2, window_sum: 7, max_sum: 7, target: 10 },
        drawNodes: makeNodes(0, 2),
        drawLines: [],
        complexity: 'O(N)'
      });

      steps.push({
        line: 3,
        explanation: 'Right pointer slides to index 3. Add value 7. window_sum = 14.',
        variables: { left: 0, right: 3, window_sum: 14, max_sum: 7, target: 10 },
        drawNodes: makeNodes(0, 3),
        drawLines: [],
        complexity: 'O(N)'
      });

      steps.push({
        line: 5,
        explanation: 'window_sum (14) > target (10). Shrink window from the left.',
        variables: { left: 0, right: 3, window_sum: 14, max_sum: 7, target: 10 },
        drawNodes: makeNodes(0, 3),
        drawLines: [],
        complexity: 'O(N)'
      });

      steps.push({
        line: 6,
        explanation: 'Subtract arr[left] (4) from window_sum. New window_sum = 10.',
        variables: { left: 0, right: 3, window_sum: 10, max_sum: 7, target: 10 },
        drawNodes: makeNodes(1, 3),
        drawLines: [],
        complexity: 'O(N)'
      });

      steps.push({
        line: 7,
        explanation: 'Increment left to index 1.',
        variables: { left: 1, right: 3, window_sum: 10, max_sum: 10, target: 10 },
        drawNodes: makeNodes(1, 3),
        drawLines: [],
        complexity: 'O(N)'
      });

    } else if (algo === 'dfs_bfs') {
      // Tree visual BFS
      const treeNodes: WhiteboardNode[] = [
        { id: 't-root', text: 'Root (A)', x: 300, y: 100, color: 'var(--accent)' },
        { id: 't-l', text: 'Child (B)', x: 200, y: 180, color: '#3b82f6' },
        { id: 't-r', text: 'Child (C)', x: 400, y: 180, color: '#3b82f6' },
        { id: 't-ll', text: 'Leaf (D)', x: 150, y: 260, color: '#10b981' },
        { id: 't-lr', text: 'Leaf (E)', x: 250, y: 260, color: '#10b981' }
      ];

      const treeLines: WhiteboardLine[] = [
        { id: 'l1', fromId: 't-root', toId: 't-l', isArrow: true },
        { id: 'l2', fromId: 't-root', toId: 't-r', isArrow: true },
        { id: 'l3', fromId: 't-l', toId: 't-ll', isArrow: true },
        { id: 'l4', fromId: 't-l', toId: 't-lr', isArrow: true }
      ];

      steps.push({
        line: 2,
        explanation: 'Initialize traversal. Push root node (A) onto the queue.',
        variables: { queue: '["A"]', visited: '[]' },
        drawNodes: treeNodes,
        drawLines: treeLines,
        complexity: 'O(N)'
      });

      steps.push({
        line: 4,
        explanation: 'Pop node A from the queue. Visit node A.',
        variables: { current: 'A', queue: '[]', visited: '["A"]' },
        drawNodes: treeNodes.map(n => n.id === 't-root' ? { ...n, color: '#10b981' } : n),
        drawLines: treeLines,
        complexity: 'O(N)'
      });

      steps.push({
        line: 6,
        explanation: 'Push left child (B) and right child (C) of A to the queue.',
        variables: { queue: '["B", "C"]', visited: '["A"]' },
        drawNodes: treeNodes.map(n => n.id === 't-root' ? { ...n, color: '#10b981' } : n),
        drawLines: treeLines,
        complexity: 'O(N)'
      });

      steps.push({
        line: 4,
        explanation: 'Pop next node B from the queue. Visit node B.',
        variables: { current: 'B', queue: '["C"]', visited: '["A", "B"]' },
        drawNodes: treeNodes.map(n => ['t-root', 't-l'].includes(n.id) ? { ...n, color: '#10b981' } : n),
        drawLines: treeLines,
        complexity: 'O(N)'
      });

      steps.push({
        line: 6,
        explanation: 'Push children D and E of B to the queue.',
        variables: { queue: '["C", "D", "E"]', visited: '["A", "B"]' },
        drawNodes: treeNodes.map(n => ['t-root', 't-l'].includes(n.id) ? { ...n, color: '#10b981' } : n),
        drawLines: treeLines,
        complexity: 'O(N)'
      });

      steps.push({
        line: 4,
        explanation: 'Pop next node C from the queue. Visit node C.',
        variables: { current: 'C', queue: '["D", "E"]', visited: '["A", "B", "C"]' },
        drawNodes: treeNodes.map(n => ['t-root', 't-l', 't-r'].includes(n.id) ? { ...n, color: '#10b981' } : n),
        drawLines: treeLines,
        complexity: 'O(N)'
      });

    } else if (algo === 'dp_fib') {
      const makeTableNodes = (filledIdx: number): WhiteboardNode[] => {
        const arr = [0, 1, 1, 2, 3, 5];
        return arr.map((val, idx) => {
          return {
            id: `dp-node-${idx}`,
            text: idx <= filledIdx ? `${val}` : '0',
            x: 100 + idx * 80,
            y: 200,
            color: idx === filledIdx ? 'var(--accent)' : (idx < filledIdx ? '#10b981' : 'rgba(255,255,255,0.03)'),
            isAiGenerated: true
          };
        });
      };

      steps.push({
        line: 1,
        explanation: 'Initialize DP memoization array table of size n+1 = 6.',
        variables: { dp: '[0, 0, 0, 0, 0, 0]', i: 2 },
        drawNodes: makeTableNodes(-1),
        drawLines: [],
        invariant: 'dp[i] = dp[i-1] + dp[i-2]',
        complexity: 'O(N)'
      });

      steps.push({
        line: 2,
        explanation: 'Seed base cases: Set dp[0] = 0 and dp[1] = 1.',
        variables: { dp: '[0, 1, 0, 0, 0, 0]', i: 2 },
        drawNodes: makeTableNodes(1),
        drawLines: [],
        complexity: 'O(N)'
      });

      steps.push({
        line: 4,
        explanation: 'Loop i = 2. Compute dp[2] = dp[1] (1) + dp[0] (0) = 1.',
        variables: { dp: '[0, 1, 1, 0, 0, 0]', i: 2 },
        drawNodes: makeTableNodes(2),
        drawLines: [],
        complexity: 'O(N)'
      });

      steps.push({
        line: 4,
        explanation: 'Loop i = 3. Compute dp[3] = dp[2] (1) + dp[1] (1) = 2.',
        variables: { dp: '[0, 1, 1, 2, 0, 0]', i: 3 },
        drawNodes: makeTableNodes(3),
        drawLines: [],
        complexity: 'O(N)'
      });

      steps.push({
        line: 4,
        explanation: 'Loop i = 4. Compute dp[4] = dp[3] (2) + dp[2] (1) = 3.',
        variables: { dp: '[0, 1, 1, 2, 3, 0]', i: 4 },
        drawNodes: makeTableNodes(4),
        drawLines: [],
        complexity: 'O(N)'
      });

      steps.push({
        line: 4,
        explanation: 'Loop i = 5. Compute dp[5] = dp[4] (3) + dp[3] (2) = 5.',
        variables: { dp: '[0, 1, 1, 2, 3, 5]', i: 5 },
        drawNodes: makeTableNodes(5),
        drawLines: [],
        complexity: 'O(N)'
      });
    }

    setSimulationSteps(steps);
    setCurrentStepIdx(0);
    setIsPlaying(false);
  };

  // Sync simulation data when algo changes
  useEffect(() => {
    buildSimulation(selectedAlgo);
  }, [selectedAlgo]);

  // Handle auto playback timer
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setCurrentStepIdx(prev => {
          if (prev >= simulationSteps.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, playbackSpeed);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, simulationSteps, playbackSpeed]);

  // Sync current step nodes with whiteboard background layout
  const currentStep = simulationSteps[currentStepIdx];
  const combinedNodes = useMemo(() => {
    const list = [...userNodes];
    if (currentStep) {
      list.push(...currentStep.drawNodes);
    }
    return list;
  }, [userNodes, currentStep]);

  const combinedLines = useMemo(() => {
    const list = [...userLines];
    if (currentStep) {
      list.push(...currentStep.drawLines);
    }
    return list;
  }, [userLines, currentStep]);

  // 4. Freehand canvas drawing handlers
  const handleCanvasMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (tool !== 'brush' && tool !== 'eraser') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    isDrawingRef.current = true;
    lastPosRef.current = { x, y };

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.beginPath();
      ctx.moveTo(x, y);
    }
  };

  const handleCanvasMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || (tool !== 'brush' && tool !== 'eraser')) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.strokeStyle = tool === 'eraser' ? '#09090b' : color;
    ctx.lineWidth = tool === 'eraser' ? 24 : brushSize;
    ctx.lineTo(x, y);
    ctx.stroke();

    lastPosRef.current = { x, y };
  };

  const handleCanvasMouseUp = () => {
    if (isDrawingRef.current) {
      isDrawingRef.current = false;
      saveCanvasHistory();
    }
  };

  const saveCanvasHistory = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const url = canvas.toDataURL();
    const nextHistory = drawingHistory.slice(0, historyIndex + 1);
    nextHistory.push(url);
    setDrawingHistory(nextHistory);
    setHistoryIndex(nextHistory.length - 1);
  };

  const handleUndo = () => {
    const canvas = canvasRef.current;
    if (!canvas || historyIndex <= 0) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prevIndex = historyIndex - 1;
    setHistoryIndex(prevIndex);

    const img = new Image();
    img.src = drawingHistory[prevIndex];
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
    };
  };

  const handleRedo = () => {
    const canvas = canvasRef.current;
    if (!canvas || historyIndex >= drawingHistory.length - 1) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const nextIndex = historyIndex + 1;
    setHistoryIndex(nextIndex);

    const img = new Image();
    img.src = drawingHistory[nextIndex];
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
    };
  };

  // 5. Node manipulation handlers
  const handleNodeMouseDown = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (tool === 'select') {
      setDraggedNodeId(id);
      setSelectedNodeId(id);
      const node = combinedNodes.find((n) => n.id === id);
      if (node) {
        setDragOffset({
          x: e.clientX - node.x,
          y: e.clientY - node.y
        });
      }
    } else if (tool === 'link') {
      if (!linkStartId) {
        setLinkStartId(id);
      } else {
        if (linkStartId !== id) {
          const newLine: WhiteboardLine = {
            id: Math.random().toString(36).substr(2, 9),
            fromId: linkStartId,
            toId: id,
            isArrow: true
          };
          setUserLines([...userLines, newLine]);
        }
        setLinkStartId(null);
      }
    }
  };

  const handleNodeDrag = (e: React.MouseEvent) => {
    if (!draggedNodeId) return;
    setUserNodes(prev => prev.map((n) => {
      if (n.id === draggedNodeId) {
        return {
          ...n,
          x: e.clientX - dragOffset.x,
          y: e.clientY - dragOffset.y
        };
      }
      return n;
    }));
  };

  const handleNodeDragEnd = () => {
    setDraggedNodeId(null);
  };

  const handleAddCustomNode = () => {
    const newNode: WhiteboardNode = {
      id: `custom-node-${Math.random().toString(36).substr(2, 9)}`,
      text: 'New Node',
      x: 150 + Math.random() * 80,
      y: 150 + Math.random() * 80,
      color: '#f27b50'
    };
    setUserNodes([...userNodes, newNode]);
    setSelectedNodeId(newNode.id);
  };

  const handleDeleteSelectedNode = () => {
    if (selectedNodeId) {
      setUserNodes(prev => prev.filter(n => n.id !== selectedNodeId));
      setUserLines(prev => prev.filter(l => l.fromId !== selectedNodeId && l.toId !== selectedNodeId));
      setSelectedNodeId(null);
    }
  };

  const handleClearBoard = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.getContext('2d')?.clearRect(0, 0, canvas.width, canvas.height);
    }
    setUserNodes([]);
    setUserLines([]);
    setDrawingHistory([]);
    setHistoryIndex(-1);
    setSelectedNodeId(null);
  };

  const handleExportPNG = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `dsa-whiteboard-${selectedAlgo}.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  // 6. AI Diagram Generation handler
  const handleAskAiDiagram = () => {
    if (!aiPrompt.trim()) return;
    const query = aiPrompt.toLowerCase();
    
    setChatMessages(prev => [...prev, { sender: 'user', text: aiPrompt }]);
    setAiPrompt('');
    setIsAiLoading(true);

    setTimeout(() => {
      setIsAiLoading(false);
      let replyText = '';
      if (query.includes('binary search')) {
        setSelectedAlgo('binary_search');
        replyText = 'Understood! I have sketched the Binary Search pointers (L, R, MID) and initialized the search timeline. Scrub through the steps below to watch it divide.';
      } else if (query.includes('sliding window')) {
        setSelectedAlgo('sliding_window');
        replyText = 'Done! I plotted the array and sliding bounds on your canvas. I will now animate the window shifting to meet the target sum 10.';
      } else if (query.includes('dfs') || query.includes('bfs') || query.includes('traverse')) {
        setSelectedAlgo('dfs_bfs');
        replyText = 'I have built a binary tree graph layout on the whiteboard. The step timeline is now queued with the queue nodes traversing BFS layers.';
      } else if (query.includes('dp') || query.includes('fibonacci')) {
        setSelectedAlgo('dp_fib');
        replyText = 'Generated! The DP memoization array grid has been loaded. You can watch how subproblem calculations fill the array linearly.';
      } else {
        replyText = 'I am currently pre-seeded with Binary Search, Sliding Window, BFS/DFS Trees, and DP grids. I have loaded the Binary Search visual template onto the canvas for you.';
        setSelectedAlgo('binary_search');
      }

      setChatMessages(prev => [...prev, { sender: 'ai', text: replyText }]);
      setActiveRightTab('variables');
    }, 1200);
  };

  // 7. Interview Mode validation
  useEffect(() => {
    if (interviewMode && currentStep) {
      setInterviewFeedback(null);
      setShowHint(false);
      
      // Seed question based on active line
      if (selectedAlgo === 'binary_search') {
        if (currentStep.line === 3) {
          setInterviewQuestion('What is the calculated index of the mid pointer at this step?');
          setHintsUnlocked(['Mid is computed as Math.floor((left + right) / 2).', 'The current left is ' + currentStep.variables.left + ' and right is ' + currentStep.variables.right]);
        } else if (currentStep.line === 6 || currentStep.line === 8) {
          setInterviewQuestion('Where will the left/right boundary pointer shift next?');
          setHintsUnlocked(['Compare target 23 to current mid value.', 'Since 16 < 23, the target lies in the right segment.']);
        } else {
          setInterviewQuestion('Observe the invariant bounds. Advance to compute mid.');
          setHintsUnlocked([]);
        }
      } else {
        setInterviewQuestion('Observe the array invariants. Click Next Step to proceed.');
        setHintsUnlocked([]);
      }
    }
  }, [interviewMode, currentStepIdx, selectedAlgo]);

  const handleVerifyGuess = () => {
    if (!currentStep) return;
    const guess = userGuess.trim();
    setUserGuess('');

    let correct = false;
    let feedbackMsg = '';

    if (selectedAlgo === 'binary_search') {
      if (currentStep.line === 3) {
        if (guess === String(currentStep.variables.mid)) {
          correct = true;
          feedbackMsg = 'Spot on! Mid index is indeed ' + currentStep.variables.mid;
        } else {
          feedbackMsg = 'Incorrect. Double check left + right indices.';
        }
      } else {
        correct = true;
        feedbackMsg = 'Bounds updated correctly. Move to the next frame!';
      }
    } else {
      correct = true;
      feedbackMsg = 'Keep exploring the trace invariant.';
    }

    setInterviewFeedback({ isCorrect: correct, msg: feedbackMsg });
  };

  return (
    <div 
      className="flex flex-col flex-1 h-full bg-[#09090b] select-none"
      onMouseMove={handleNodeDrag}
      onMouseUp={handleNodeDragEnd}
    >
      {/* Top Header / Mode Switch bar */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-border bg-[#0b0b0d] flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="bg-accent/10 p-1.5 rounded-button text-accent">
            <Sparkles size={16} />
          </div>
          <div>
            <h2 className="text-small font-bold text-foreground m-0">Interactive AI Whiteboard</h2>
            <p className="text-[10px] text-muted m-0">Dynamic vector rendering, algorithm traces, and code synchronization</p>
          </div>
        </div>

        {/* Interview Mode Trigger */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-white/[0.02] border border-white/[0.04] px-3 py-1.5 rounded-button">
            <span className="text-[10px] font-bold text-muted uppercase tracking-wider">Interview Mode</span>
            <button 
              onClick={() => setInterviewMode(!interviewMode)}
              className="text-muted hover:text-foreground cursor-pointer border-none bg-transparent flex items-center"
            >
              {interviewMode ? (
                <ToggleRight className="text-accent" size={24} />
              ) : (
                <ToggleLeft className="text-muted/40" size={24} />
              )}
            </button>
          </div>

          <button
            onClick={handleExportPNG}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-button bg-white/[0.03] border border-white/10 hover:bg-white/[0.06] text-foreground text-[10px] cursor-pointer"
          >
            <FileDown size={12} /> Export Board
          </button>
        </div>
      </div>

      {/* Main Workspace Layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Area: Canvas Board & Playback Controls */}
        <div className="flex-1 flex flex-col overflow-hidden relative">
          
          {/* Canvas Board Toolbar */}
          <div className="flex items-center justify-between px-4 py-2 bg-[#0c0c0e]/80 backdrop-blur-md border-b border-border z-10">
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setTool('select')}
                className={`p-1.5 rounded cursor-pointer transition-colors ${tool === 'select' ? 'bg-accent/15 text-accent' : 'text-muted hover:text-foreground'}`}
                title="Select & Move Node"
              >
                <Sliders size={13} />
              </button>
              <button
                onClick={() => setTool('brush')}
                className={`p-1.5 rounded cursor-pointer transition-colors ${tool === 'brush' ? 'bg-accent/15 text-accent' : 'text-muted hover:text-foreground'}`}
                title="Freehand Brush"
              >
                <Paintbrush size={13} />
              </button>
              <button
                onClick={() => setTool('eraser')}
                className={`p-1.5 rounded cursor-pointer transition-colors ${tool === 'eraser' ? 'bg-accent/15 text-accent' : 'text-muted hover:text-foreground'}`}
                title="Eraser"
              >
                <Eraser size={13} />
              </button>

              <span className="h-4 w-[1px] bg-border mx-1" />

              <button
                onClick={handleAddCustomNode}
                className="flex items-center gap-1 px-2 py-1 rounded bg-white/[0.03] border border-white/5 hover:bg-white/[0.06] text-foreground text-[10px] cursor-pointer"
                title="Add Custom Text Node"
              >
                <Plus size={10} /> Node
              </button>
              <button
                onClick={() => setTool('link')}
                className={`flex items-center gap-1 px-2 py-1 rounded border text-[10px] cursor-pointer ${tool === 'link' ? 'bg-accent/15 border-accent/30 text-accent' : 'bg-white/[0.03] border-white/5 text-foreground hover:bg-white/[0.06]'}`}
                title="Link Nodes together"
              >
                <ArrowRight size={10} /> Link
              </button>

              {selectedNodeId && (
                <button
                  onClick={handleDeleteSelectedNode}
                  className="flex items-center gap-1 px-2 py-1 rounded bg-danger/10 border border-danger/20 hover:bg-danger/20 text-danger text-[10px] cursor-pointer"
                >
                  Delete Node
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              {/* Brush configuration */}
              {(tool === 'brush' || tool === 'eraser') && (
                <div className="flex items-center gap-1.5 bg-white/[0.02] border border-white/5 px-2 py-1 rounded mr-2">
                  <span className="text-[9px] text-muted font-mono">Size</span>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={brushSize}
                    onChange={(e) => setBrushSize(parseInt(e.target.value, 10))}
                    className="w-16 accent-accent h-1"
                  />
                </div>
              )}

              {/* Color Picks */}
              <div className="flex items-center gap-1">
                {['#f27b50', '#3b82f6', '#10b981', '#ffffff'].map((c) => (
                  <button
                    key={c}
                    onClick={() => setColor(c)}
                    className="w-3.5 h-3.5 rounded-full cursor-pointer border border-white/10"
                    style={{ background: c, outline: color === c ? '1.5px solid var(--accent)' : 'none' }}
                  />
                ))}
              </div>

              <span className="h-4 w-[1px] bg-border mx-1" />

              <button
                onClick={handleUndo}
                disabled={historyIndex <= 0}
                className="p-1 rounded text-muted hover:text-foreground disabled:opacity-30 cursor-pointer"
              >
                <Undo2 size={13} />
              </button>
              <button
                onClick={handleRedo}
                disabled={historyIndex >= drawingHistory.length - 1}
                className="p-1 rounded text-muted hover:text-foreground disabled:opacity-30 cursor-pointer"
              >
                <Redo2 size={13} />
              </button>
              <button
                onClick={handleClearBoard}
                className="p-1 rounded text-danger hover:bg-danger/10 cursor-pointer"
                title="Clear Whiteboard"
              >
                <Trash2Icon size={13} />
              </button>
            </div>
          </div>

          {/* Interactive Vector Canvas Board */}
          <div ref={containerRef} className="flex-1 relative bg-[#09090b] overflow-hidden">
            
            {/* Background grids */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

            <canvas
              ref={canvasRef}
              onMouseDown={handleCanvasMouseDown}
              onMouseMove={handleCanvasMouseMove}
              onMouseUp={handleCanvasMouseUp}
              className={`absolute inset-0 ${tool === 'brush' || tool === 'eraser' ? 'cursor-crosshair' : 'cursor-default'}`}
            />

            {/* Draggable Structural Node layer */}
            {combinedNodes.map((node) => {
              const isSelected = selectedNodeId === node.id;
              const isLinked = linkStartId === node.id;

              return (
                <div
                  key={node.id}
                  onMouseDown={(e) => handleNodeMouseDown(e, node.id)}
                  className="absolute px-3 py-2 rounded-card border text-[11px] font-mono cursor-move flex items-center justify-center text-center shadow-lg transition-colors select-none"
                  style={{
                    left: node.x,
                    top: node.y,
                    background: '#121214',
                    borderColor: isSelected ? 'var(--accent)' : (isLinked ? '#10b981' : node.color),
                    color: '#ffffff',
                    minWidth: '70px',
                    height: '36px',
                    zIndex: draggedNodeId === node.id ? 9999 : 10,
                    boxShadow: isSelected ? '0 0 12px rgba(242, 123, 80, 0.25)' : 'none'
                  }}
                >
                  {editingNodeId === node.id ? (
                    <input
                      type="text"
                      autoFocus
                      defaultValue={node.text}
                      className="bg-transparent border-none text-[11px] font-mono text-foreground text-center outline-none w-full"
                      onBlur={(e) => {
                        setUserNodes(prev => prev.map((n) => n.id === node.id ? { ...n, text: e.target.value } : n));
                        setEditingNodeId(null);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.currentTarget.blur();
                        }
                      }}
                    />
                  ) : (
                    <span 
                      onDoubleClick={() => !node.isAiGenerated && setEditingNodeId(node.id)}
                      className="truncate"
                      title={node.isAiGenerated ? undefined : 'Double-click to edit label'}
                    >
                      {node.text}
                    </span>
                  )}
                </div>
              );
            })}

            {/* Vector Connector Lines */}
            <svg className="absolute inset-0 pointer-events-none w-full h-full" style={{ zIndex: 5 }}>
              {combinedLines.map((line) => {
                const from = combinedNodes.find(n => n.id === line.fromId);
                const to = combinedNodes.find(n => n.id === line.toId);
                if (!from || !to) return null;

                // Center coordinates of nodes
                const x1 = from.x + 35;
                const y1 = from.y + 18;
                const x2 = to.x + 35;
                const y2 = to.y + 18;

                return (
                  <g key={line.id}>
                    <line
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke="rgba(242, 123, 80, 0.45)"
                      strokeWidth={2}
                      strokeDasharray="4 4"
                    />
                    {line.isArrow && (
                      <polygon
                        points={`${x2},${y2} ${x2-8},${y2-4} ${x2-8},${y2+4}`}
                        fill="rgba(242, 123, 80, 0.65)"
                        transform={`rotate(${Math.atan2(y2-y1, x2-x1) * 180 / Math.PI}, ${x2}, ${y2})`}
                      />
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Invariant & Complexity overlays */}
            {currentStep && (
              <div className="absolute top-4 left-4 flex flex-col gap-2 pointer-events-none select-none z-10">
                {currentStep.invariant && (
                  <div className="bg-[#0b0b0d]/90 backdrop-blur border border-border px-3 py-1.5 rounded flex items-center gap-2 text-[10px] font-mono text-foreground shadow">
                    <span className="text-accent font-bold">INVARIANT:</span>
                    <span>{currentStep.invariant}</span>
                  </div>
                )}
                {currentStep.complexity && (
                  <div className="bg-[#0b0b0d]/90 backdrop-blur border border-border px-3 py-1.5 rounded flex items-center gap-2 text-[10px] font-mono text-foreground shadow self-start">
                    <span className="text-[#3b82f6] font-bold">COMPLEXITY:</span>
                    <span>{currentStep.complexity}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Timeline Scrubber & Speed playback controls */}
          <div className="px-6 py-3 border-t border-border bg-[#0b0b0d] flex items-center justify-between gap-4 z-10 flex-shrink-0">
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setCurrentStepIdx(prev => Math.max(0, prev - 1))}
                disabled={currentStepIdx === 0}
                className="p-2 rounded hover:bg-white/[0.04] text-muted hover:text-foreground cursor-pointer border-none bg-transparent disabled:opacity-30"
              >
                <SkipBack size={14} />
              </button>
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="p-2 rounded hover:bg-white/[0.04] text-muted hover:text-foreground cursor-pointer border-none bg-transparent"
              >
                {isPlaying ? <Pause size={14} /> : <Play size={14} />}
              </button>
              <button
                onClick={() => setCurrentStepIdx(prev => Math.min(simulationSteps.length - 1, prev + 1))}
                disabled={currentStepIdx === simulationSteps.length - 1}
                className="p-2 rounded hover:bg-white/[0.04] text-muted hover:text-foreground cursor-pointer border-none bg-transparent disabled:opacity-30"
              >
                <SkipForward size={14} />
              </button>
              <button
                onClick={() => setCurrentStepIdx(0)}
                className="p-2 rounded hover:bg-white/[0.04] text-muted hover:text-foreground cursor-pointer border-none bg-transparent"
                title="Restart simulation"
              >
                <RotateCcw size={14} />
              </button>
            </div>

            {/* Progress Scrubber */}
            <div className="flex-1 flex items-center gap-3">
              <span className="text-[10px] font-mono text-muted font-bold">
                Step {currentStepIdx + 1} / {Math.max(1, simulationSteps.length)}
              </span>
              <input
                type="range"
                min="0"
                max={Math.max(0, simulationSteps.length - 1)}
                value={currentStepIdx}
                onChange={(e) => setCurrentStepIdx(parseInt(e.target.value, 10))}
                className="flex-1 accent-accent h-1 rounded cursor-pointer"
              />
            </div>

            {/* Speed Selector */}
            <div className="flex items-center gap-2">
              <Sliders size={12} className="text-muted" />
              <select
                value={playbackSpeed}
                onChange={(e) => setPlaybackSpeed(parseInt(e.target.value, 10))}
                className="bg-[#121214] text-muted-foreground border border-border rounded px-2 py-0.5 text-[10px] font-mono outline-none cursor-pointer"
              >
                <option value={2000}>0.5x Speed</option>
                <option value={1000}>1.0x Speed</option>
                <option value={500}>2.0x Speed</option>
                <option value={250}>4.0x Speed</option>
              </select>
            </div>
          </div>
        </div>

        {/* Right Area: Control Panel (Tabs: Templates, AI prompt, Sync Variables) */}
        <div className="w-[380px] border-l border-border bg-[#0b0b0d] flex flex-col flex-shrink-0">
          
          {/* Tabs header */}
          <div className="flex border-b border-border bg-[#0c0c0e]">
            {(['templates', 'ai', 'variables'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveRightTab(tab)}
                className={`flex-1 py-3 text-[10px] font-bold uppercase tracking-wider cursor-pointer border-none outline-none text-center transition-all ${
                  activeRightTab === tab 
                    ? 'text-accent border-b-2 border-accent bg-[#09090b]' 
                    : 'text-muted hover:text-foreground bg-transparent'
                }`}
              >
                {tab === 'templates' ? 'Templates' : tab === 'ai' ? 'Ask AI' : 'Code Trace'}
              </button>
            ))}
          </div>

          {/* Tab content area */}
          <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-5">
            
            {/* T1: Templates */}
            {activeRightTab === 'templates' && (
              <div className="flex flex-col gap-4">
                <span className="text-[10px] font-bold text-muted uppercase tracking-wider">Pattern Templates</span>
                <p className="text-[11px] text-muted-foreground leading-relaxed m-0">Load pre-animated data structure layouts and algorithm run sequences directly on the board.</p>
                
                <div className="grid grid-cols-1 gap-2.5">
                  {[
                    { id: 'binary_search', label: '🔍 Binary Search' },
                    { id: 'sliding_window', label: '↔️ Sliding Window' },
                    { id: 'dfs_bfs', label: '🌲 BFS / DFS Tree' },
                    { id: 'dp_fib', label: '📈 DP grid (Fibonacci)' }
                  ].map((preset) => (
                    <button
                      key={preset.id}
                      onClick={() => {
                        setSelectedAlgo(preset.id);
                        setActiveRightTab('variables');
                      }}
                      className={`w-full py-2.5 px-3 rounded-button text-left font-mono text-[11px] cursor-pointer transition-colors border ${
                        selectedAlgo === preset.id 
                          ? 'bg-accent/10 border-accent/20 text-accent font-bold' 
                          : 'bg-white/[0.02] border-white/5 text-foreground hover:bg-white/[0.04]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* T2: AI Chat prompt bar */}
            {activeRightTab === 'ai' && (
              <div className="flex flex-col flex-1 gap-4 overflow-hidden h-full">
                <span className="text-[10px] font-bold text-muted uppercase tracking-wider">AI Diagram Generator</span>
                
                {/* Messages list */}
                <div className="flex-1 overflow-y-auto bg-white/[0.01] border border-white/[0.03] rounded-card p-3 flex flex-col gap-3 min-h-[220px]">
                  {chatMessages.map((msg, idx) => (
                    <div key={idx} className={`flex flex-col gap-1 ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                      <span className="text-[8px] font-mono text-muted uppercase">{msg.sender === 'user' ? 'You' : 'AI Assistant'}</span>
                      <div className={`p-2.5 rounded-card text-[11px] leading-relaxed max-w-[85%] ${
                        msg.sender === 'user' ? 'bg-accent text-accent-foreground font-medium' : 'bg-white/[0.03] text-foreground border border-white/5'
                      }`}>
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  {isAiLoading && (
                    <div className="flex items-center gap-2 text-muted font-mono text-[10px]">
                      <Sparkles size={12} className="animate-spin text-accent" />
                      <span>AI is drawing elements...</span>
                    </div>
                  )}
                </div>

                {/* Input box */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder='Ask AI: "Visualize BFS"...'
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAskAiDiagram()}
                    className="flex-1 bg-[#121214] border border-border rounded px-3 py-1.5 text-[11px] outline-none text-foreground focus:border-accent"
                  />
                  <button
                    onClick={handleAskAiDiagram}
                    className="p-1.5 rounded bg-accent text-accent-foreground hover:bg-accent-hover cursor-pointer border-none flex items-center justify-center"
                  >
                    <Send size={14} />
                  </button>
                </div>
              </div>
            )}

            {/* T3: Variables & Code Trace */}
            {activeRightTab === 'variables' && (
              <div className="flex flex-col gap-4">
                {/* Invariant Explanation Panel */}
                {currentStep && (
                  <div className="bg-white/[0.02] border border-white/5 p-3 rounded-card flex flex-col gap-1.5">
                    <span className="text-[10px] font-bold text-muted uppercase tracking-wider flex items-center gap-1.5">
                      <Info size={12} className="text-accent" /> Step Explanation
                    </span>
                    <p className="text-[11px] text-muted-foreground leading-relaxed m-0">
                      {currentStep.explanation}
                    </p>
                  </div>
                )}

                {/* Live Variable Inspector */}
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] font-bold text-muted uppercase tracking-wider">Live Variables</span>
                  <div className="bg-[#0c0c0e] border border-border rounded-card p-3 flex flex-col gap-2">
                    {currentStep && Object.entries(currentStep.variables).map(([name, val]) => (
                      <div key={name} className="flex justify-between items-center border-b border-white/[0.02] pb-1.5 font-mono text-[11px]">
                        <span className="text-muted-foreground">{name}</span>
                        <span className="text-accent font-bold">{String(val)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pseudocode Synchronization */}
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] font-bold text-muted uppercase tracking-wider">Pseudocode Trace</span>
                  <div className="bg-[#0c0c0e] border border-border rounded-card p-2 flex flex-col gap-0.5">
                    {(pseudocodes[selectedAlgo] || []).map((line) => {
                      const isActive = currentStep?.line === line.num;
                      return (
                        <div
                          key={line.num}
                          onClick={() => {
                            // Two-way sync: click code line to find corresponding step index
                            const stepIdx = simulationSteps.findIndex(s => s.line === line.num);
                            if (stepIdx !== -1) setCurrentStepIdx(stepIdx);
                          }}
                          className={`py-1 px-2 rounded flex gap-3 transition-colors cursor-pointer select-none font-mono text-[10px] leading-none ${
                            isActive 
                              ? 'bg-accent/15 text-accent font-semibold shadow-inner' 
                              : 'text-muted-foreground hover:text-foreground hover:bg-white/[0.02]'
                          }`}
                        >
                          <span className="text-muted/30 w-3 text-right">{line.num}</span>
                          <span className="whitespace-pre">{line.code}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Interview Mode overlay card */}
            {interviewMode && (
              <div className="bg-accent/5 border border-accent/20 rounded-card p-4 flex flex-col gap-3.5 mt-auto">
                <div className="flex items-center gap-2">
                  <Award size={16} className="text-accent" />
                  <span className="text-[10px] font-bold text-accent uppercase tracking-wider">Interview Active</span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-[10px] text-muted font-semibold uppercase">AI Question:</span>
                  <p className="text-[11.5px] font-medium leading-relaxed m-0 text-foreground">
                    {interviewQuestion}
                  </p>
                </div>

                {interviewFeedback && (
                  <div className={`p-2.5 rounded text-[11px] leading-relaxed ${
                    interviewFeedback.isCorrect ? 'bg-success/10 text-success border border-success/20' : 'bg-danger/10 text-danger border border-danger/20'
                  }`}>
                    {interviewFeedback.msg}
                  </div>
                )}

                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Type index / value guess..."
                    value={userGuess}
                    onChange={(e) => setUserGuess(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleVerifyGuess()}
                    className="flex-1 bg-[#121214] border border-border rounded px-2.5 py-1 text-[11px] outline-none text-foreground"
                  />
                  <button
                    onClick={handleVerifyGuess}
                    className="px-3 py-1 rounded bg-accent hover:bg-accent-hover text-accent-foreground font-semibold text-[10px] cursor-pointer border-none"
                  >
                    Submit
                  </button>
                </div>

                {hintsUnlocked.length > 0 && (
                  <div className="flex flex-col gap-1.5 border-t border-white/5 pt-2.5">
                    <button
                      onClick={() => setShowHint(!showHint)}
                      className="text-[9px] font-bold text-muted hover:text-foreground cursor-pointer border-none bg-transparent self-start"
                    >
                      {showHint ? 'Hide Hint' : 'Show Hint'}
                    </button>
                    {showHint && (
                      <div className="text-[10px] text-muted-foreground leading-relaxed font-mono bg-white/[0.01] p-2 rounded">
                        {hintsUnlocked[0]}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

// Trash icon definition
const Trash2Icon: React.FC<{ size?: number }> = ({ size = 14 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 6h18"/>
    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/>
    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
    <line x1="10" y1="11" x2="10" y2="17"/>
    <line x1="14" y1="11" x2="14" y2="17"/>
  </svg>
);
