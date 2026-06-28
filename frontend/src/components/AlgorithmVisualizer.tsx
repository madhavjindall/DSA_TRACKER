import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack, RotateCcw, Sliders } from 'lucide-react';

interface SimulationStep {
  line: number;
  explanation: string;
  variables: Record<string, any>;
  arrayState?: {
    arr: number[];
    left?: number;
    right?: number;
    mid?: number;
    windowStart?: number;
    windowEnd?: number;
    activeIndices?: number[];
  };
  treeState?: {
    visited: string[];
    active: string;
    stack: string[];
  };
  dpState?: {
    table: number[];
    activeIndex: number;
  };
}

export const AlgorithmVisualizer: React.FC<{ problemName: string; problemTags?: string }> = ({ problemName, problemTags }) => {
  const [arrayInput, setArrayInput] = useState('2, 5, 8, 12, 16, 23, 38, 56, 72');
  const [targetInput, setTargetInput] = useState('23');
  const [algoType, setAlgoType] = useState<'binary_search' | 'sliding_window' | 'sorting' | 'tree_dfs' | 'dp'>(() => {
    const tags = (problemTags || '').toLowerCase();
    if (tags.includes('search') || problemName.toLowerCase().includes('search')) return 'binary_search';
    if (tags.includes('window') || tags.includes('pointer')) return 'sliding_window';
    if (tags.includes('sort')) return 'sorting';
    if (tags.includes('tree')) return 'tree_dfs';
    if (tags.includes('dp') || tags.includes('dynamic')) return 'dp';
    return 'binary_search';
  });

  const [steps, setSteps] = useState<SimulationStep[]>([]);
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1000); // ms per step
  const timerRef = useRef<any>(null);

  // Generate steps based on algorithm and input
  const generateSteps = () => {
    const arr = arrayInput.split(',').map(x => parseInt(x.trim(), 10)).filter(x => !isNaN(x));
    const target = parseInt(targetInput.trim(), 10) || 0;

    const list: SimulationStep[] = [];

    if (algoType === 'binary_search') {
      // Sort for binary search
      const sortedArr = [...arr].sort((a, b) => a - b);
      list.push({
        line: 1,
        explanation: 'Initialize left pointer to index 0, right pointer to end of array.',
        variables: { left: 0, right: sortedArr.length - 1, mid: 'undefined' },
        arrayState: { arr: sortedArr, left: 0, right: sortedArr.length - 1 }
      });

      let left = 0;
      let right = sortedArr.length - 1;
      let found = false;

      while (left <= right) {
        list.push({
          line: 2,
          explanation: `Check loop condition: left (${left}) <= right (${right}) is true.`,
          variables: { left, right, mid: 'undefined' },
          arrayState: { arr: sortedArr, left, right }
        });

        const mid = Math.floor((left + right) / 2);
        list.push({
          line: 3,
          explanation: `Calculate mid index: Math.floor((${left} + ${right}) / 2) = ${mid}. Value at mid is ${sortedArr[mid]}.`,
          variables: { left, right, mid },
          arrayState: { arr: sortedArr, left, right, mid }
        });

        if (sortedArr[mid] === target) {
          list.push({
            line: 4,
            explanation: `Found target! arr[mid] (${sortedArr[mid]}) is equal to target (${target}).`,
            variables: { left, right, mid, found: 'true' },
            arrayState: { arr: sortedArr, left, right, mid, activeIndices: [mid] }
          });
          found = true;
          break;
        } else if (sortedArr[mid] < target) {
          list.push({
            line: 6,
            explanation: `arr[mid] (${sortedArr[mid]}) < target (${target}). Target lies in the right subarray.`,
            variables: { left, right, mid },
            arrayState: { arr: sortedArr, left, right, mid }
          });
          left = mid + 1;
          list.push({
            line: 7,
            explanation: `Update left pointer to mid + 1 = ${left}.`,
            variables: { left, right, mid },
            arrayState: { arr: sortedArr, left, right, mid }
          });
        } else {
          list.push({
            line: 9,
            explanation: `arr[mid] (${sortedArr[mid]}) > target (${target}). Target lies in the left subarray.`,
            variables: { left, right, mid },
            arrayState: { arr: sortedArr, left, right, mid }
          });
          right = mid - 1;
          list.push({
            line: 10,
            explanation: `Update right pointer to mid - 1 = ${right}.`,
            variables: { left, right, mid },
            arrayState: { arr: sortedArr, left, right, mid }
          });
        }
      }

      if (!found) {
        list.push({
          line: 12,
          explanation: 'Loop terminated. Target not found in the array.',
          variables: { left, right, found: 'false' },
          arrayState: { arr: sortedArr }
        });
      }
    } else if (algoType === 'sliding_window') {
      const k = 3; // Fixed window size for preview
      let maxSum = 0;
      let windowSum = 0;

      list.push({
        line: 1,
        explanation: `Initialize maxSum = 0, windowSum = 0, k = ${k}.`,
        variables: { maxSum, windowSum, k, i: 0 },
        arrayState: { arr, windowStart: 0, windowEnd: 0 }
      });

      for (let i = 0; i < arr.length; i++) {
        windowSum += arr[i];
        list.push({
          line: 3,
          explanation: `Add arr[i] (${arr[i]}) to windowSum. New windowSum is ${windowSum}.`,
          variables: { maxSum, windowSum, k, i },
          arrayState: { arr, windowStart: Math.max(0, i - k + 1), windowEnd: i }
        });

        if (i >= k - 1) {
          const oldSum = maxSum;
          maxSum = Math.max(maxSum, windowSum);
          list.push({
            line: 5,
            explanation: `Window size reached k (${k}). Update maxSum = Math.max(${oldSum}, ${windowSum}) = ${maxSum}.`,
            variables: { maxSum, windowSum, k, i },
            arrayState: { arr, windowStart: i - k + 1, windowEnd: i, activeIndices: [i - k + 1, i] }
          });

          const removeVal = arr[i - (k - 1)];
          windowSum -= removeVal;
          list.push({
            line: 6,
            explanation: `Slide window: subtract outgoing value (${removeVal}) from windowSum. New windowSum is ${windowSum}.`,
            variables: { maxSum, windowSum, k, i },
            arrayState: { arr, windowStart: i - k + 2, windowEnd: i + 1 }
          });
        }
      }
    } else if (algoType === 'sorting') {
      // Bubble sort trace simulation
      const sortArr = [...arr].slice(0, 7); // Cap at 7 items for visual clarity
      list.push({
        line: 1,
        explanation: 'Start Bubble Sort trace sequence.',
        variables: { i: 0, j: 0 },
        arrayState: { arr: [...sortArr] }
      });

      for (let i = 0; i < sortArr.length; i++) {
        for (let j = 0; j < sortArr.length - i - 1; j++) {
          list.push({
            line: 3,
            explanation: `Compare indices ${j} (${sortArr[j]}) and ${j+1} (${sortArr[j+1]}).`,
            variables: { i, j },
            arrayState: { arr: [...sortArr], activeIndices: [j, j + 1] }
          });

          if (sortArr[j] > sortArr[j + 1]) {
            const temp = sortArr[j];
            sortArr[j] = sortArr[j + 1];
            sortArr[j + 1] = temp;
            list.push({
              line: 4,
              explanation: `Swap: ${temp} > ${sortArr[j]} is true. Swapping elements.`,
              variables: { i, j, swapped: 'true' },
              arrayState: { arr: [...sortArr], activeIndices: [j, j + 1] }
            });
          }
        }
      }
      list.push({
        line: 6,
        explanation: 'Bubble Sort complete. Elements fully sorted.',
        variables: {},
        arrayState: { arr: sortArr }
      });
    } else if (algoType === 'dp') {
      const n = 6;
      const dp = new Array(n + 1).fill(0);
      dp[0] = 0;
      dp[1] = 1;
      list.push({
        line: 1,
        explanation: 'Initialize DP table array for Fibonacci size n = 6. Set dp[0] = 0, dp[1] = 1.',
        variables: { n, i: 2 },
        dpState: { table: [...dp], activeIndex: 1 }
      });

      for (let i = 2; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2];
        list.push({
          line: 4,
          explanation: `Calculate dp[${i}] = dp[${i-1}] (${dp[i-1]}) + dp[${i-2}] (${dp[i-2]}) = ${dp[i]}.`,
          variables: { n, i, result: dp[i] },
          dpState: { table: [...dp], activeIndex: i }
        });
      }
    } else {
      // Tree DFS
      list.push({
        line: 1,
        explanation: 'DFS Root: start recursive traversal on root node (A).',
        variables: { node: 'A', stack: '[]' },
        treeState: { visited: [], active: 'A', stack: [] }
      });
      list.push({
        line: 2,
        explanation: 'Visit node (A). Push left child (B) onto stack.',
        variables: { node: 'A', stack: '["B"]' },
        treeState: { visited: ['A'], active: 'B', stack: ['B'] }
      });
      list.push({
        line: 3,
        explanation: 'Visit node (B). Traverse left subtree.',
        variables: { node: 'B', stack: '["C"]' },
        treeState: { visited: ['A', 'B'], active: 'C', stack: ['C'] }
      });
    }

    setSteps(list);
    setCurrentStepIdx(0);
  };

  useEffect(() => {
    generateSteps();
  }, [arrayInput, targetInput, algoType]);

  // Handle Play/Pause
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setCurrentStepIdx(prev => {
          if (prev >= steps.length - 1) {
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
  }, [isPlaying, steps, playbackSpeed]);

  const currentStep = steps[currentStepIdx];

  // Helper to render code highlighting
  const renderPseudocode = () => {
    if (algoType === 'binary_search') {
      return [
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
      ];
    } else if (algoType === 'sliding_window') {
      return [
        { num: 1, code: 'let maxSum = 0, windowSum = 0;' },
        { num: 2, code: 'for (let i = 0; i < arr.length; i++) {' },
        { num: 3, code: '  windowSum += arr[i];' },
        { num: 4, code: '  if (i >= k - 1) {' },
        { num: 5, code: '    maxSum = Math.max(maxSum, windowSum);' },
        { num: 6, code: '    windowSum -= arr[i - (k - 1)];' },
        { num: 7, code: '  }' },
        { num: 8, code: '}' }
      ];
    } else if (algoType === 'sorting') {
      return [
        { num: 1, code: 'for (let i = 0; i < arr.length; i++) {' },
        { num: 2, code: '  for (let j = 0; j < arr.length - i - 1; j++) {' },
        { num: 3, code: '    if (arr[j] > arr[j + 1]) {' },
        { num: 4, code: '      swap(arr, j, j + 1);' },
        { num: 5, code: '    }' },
        { num: 6, code: '  }' },
        { num: 7, code: '}' }
      ];
    } else if (algoType === 'dp') {
      return [
        { num: 1, code: 'let dp = new Array(n + 1).fill(0);' },
        { num: 2, code: 'dp[0] = 0; dp[1] = 1;' },
        { num: 3, code: 'for (let i = 2; i <= n; i++) {' },
        { num: 4, code: '  dp[i] = dp[i-1] + dp[i-2];' },
        { num: 5, code: '}' }
      ];
    } else {
      return [
        { num: 1, code: 'function dfs(node) {' },
        { num: 2, code: '  if (!node) return;' },
        { num: 3, code: '  visit(node);' },
        { num: 4, code: '  dfs(node.left);' },
        { num: 5, code: '  dfs(node.right);' },
        { num: 6, code: '}' }
      ];
    }
  };

  return (
    <div className="flex flex-col gap-4 bg-[#09090b] border border-border rounded-card p-4">
      {/* Simulation Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="text-[10px] font-mono text-muted uppercase">Algorithm Category</label>
          <select
            value={algoType}
            onChange={(e) => setAlgoType(e.target.value as any)}
            className="w-full bg-[#121214] text-foreground border border-border rounded px-2.5 py-1.5 text-[11px] font-mono mt-1 cursor-pointer outline-none focus:border-accent"
          >
            <option value="binary_search">🔍 Binary Search</option>
            <option value="sliding_window">↔️ Sliding Window</option>
            <option value="sorting">📊 Bubble Sort</option>
            <option value="tree_dfs">🌲 Tree DFS</option>
            <option value="dp">📈 DP Fibonacci</option>
          </select>
        </div>
        <div>
          <label className="text-[10px] font-mono text-muted uppercase">Array Input</label>
          <input
            type="text"
            value={arrayInput}
            onChange={(e) => setArrayInput(e.target.value)}
            className="w-full bg-[#121214] text-foreground border border-border rounded px-2.5 py-1.5 text-[11px] font-mono mt-1 outline-none focus:border-accent"
            placeholder="e.g. 1, 2, 3"
          />
        </div>
        {algoType === 'binary_search' && (
          <div>
            <label className="text-[10px] font-mono text-muted uppercase">Search Target</label>
            <input
              type="text"
              value={targetInput}
              onChange={(e) => setTargetInput(e.target.value)}
              className="w-full bg-[#121214] text-foreground border border-border rounded px-2.5 py-1.5 text-[11px] font-mono mt-1 outline-none focus:border-accent"
            />
          </div>
        )}
      </div>

      {/* Main Visualizer Area */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Left Side: Drawing State Canvas */}
        <div className="md:col-span-8 bg-[#0c0c0e] border border-border rounded-card p-4 flex flex-col justify-between min-h-[300px]">
          {/* Visual representations */}
          <div className="flex-1 flex items-center justify-center py-4">
            {currentStep?.arrayState && (
              <div className="flex items-end gap-2 justify-center w-full max-w-[500px]">
                {currentStep.arrayState.arr.map((val, idx) => {
                  const isLeft = currentStep.arrayState?.left === idx;
                  const isRight = currentStep.arrayState?.right === idx;
                  const isMid = currentStep.arrayState?.mid === idx;
                  const isActive = currentStep.arrayState?.activeIndices?.includes(idx);
                  const inWindow =
                    currentStep.arrayState?.windowStart !== undefined &&
                    currentStep.arrayState?.windowEnd !== undefined &&
                    idx >= currentStep.arrayState.windowStart &&
                    idx <= currentStep.arrayState.windowEnd;

                  return (
                    <div key={idx} className="flex flex-col items-center gap-1.5">
                      <div className="flex flex-col gap-1 text-[8px] font-mono text-muted uppercase">
                        {isLeft && <span className="text-[#3b82f6]">L</span>}
                        {isRight && <span className="text-[#ef4444]">R</span>}
                        {isMid && <span className="text-accent font-bold">M</span>}
                      </div>
                      <div
                        className="w-10 flex items-center justify-center font-mono rounded text-caption font-bold border transition-all duration-200"
                        style={{
                          height: algoType === 'sorting' ? `${Math.max(30, val * 1.5)}px` : '40px',
                          background: isActive
                            ? 'var(--accent)'
                            : inWindow
                            ? 'rgba(242, 123, 80, 0.15)'
                            : 'rgba(255, 255, 255, 0.02)',
                          borderColor: isActive
                            ? 'var(--accent)'
                            : inWindow
                            ? 'var(--accent)'
                            : isMid
                            ? 'var(--accent)'
                            : 'var(--border)',
                          color: isActive ? '#000000' : '#ffffff'
                        }}
                      >
                        {val}
                      </div>
                      <span className="text-[9px] font-mono text-muted/40">{idx}</span>
                    </div>
                  );
                })}
              </div>
            )}

            {currentStep?.dpState && (
              <div className="flex flex-col gap-3 items-center">
                <span className="text-[10px] font-mono text-muted">DP Memoization Array</span>
                <div className="flex gap-2">
                  {currentStep.dpState.table.map((val, idx) => (
                    <div
                      key={idx}
                      className="w-10 h-10 flex items-center justify-center font-mono rounded border font-bold"
                      style={{
                        background: idx === currentStep.dpState?.activeIndex ? 'var(--accent)' : 'rgba(255,255,255,0.02)',
                        color: idx === currentStep.dpState?.activeIndex ? '#000' : '#fff',
                        borderColor: idx === currentStep.dpState?.activeIndex ? 'var(--accent)' : 'var(--border)'
                      }}
                    >
                      {val}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentStep?.treeState && (
              <div className="flex flex-col items-center gap-4">
                {/* Visual Binary Tree Representation */}
                <div className="flex flex-col items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-full border flex items-center justify-center font-mono font-bold text-caption"
                    style={{
                      background: currentStep.treeState.active === 'A' ? 'var(--accent)' : 'transparent',
                      color: currentStep.treeState.active === 'A' ? '#000' : '#fff',
                      borderColor: 'var(--border)'
                    }}
                  >
                    A
                  </div>
                  <div className="flex gap-8">
                    <div
                      className="w-8 h-8 rounded-full border flex items-center justify-center font-mono font-bold text-caption"
                      style={{
                        background: currentStep.treeState.active === 'B' ? 'var(--accent)' : 'transparent',
                        color: currentStep.treeState.active === 'B' ? '#000' : '#fff',
                        borderColor: 'var(--border)'
                      }}
                    >
                      B
                    </div>
                    <div
                      className="w-8 h-8 rounded-full border flex items-center justify-center font-mono font-bold text-caption"
                      style={{
                        background: currentStep.treeState.active === 'C' ? 'var(--accent)' : 'transparent',
                        color: currentStep.treeState.active === 'C' ? '#000' : '#fff',
                        borderColor: 'var(--border)'
                      }}
                    >
                      C
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Explanation bar */}
          <div className="bg-[#121214] border border-border p-3 rounded font-mono text-[11px] text-muted-foreground leading-relaxed">
            {currentStep?.explanation || 'Loading algorithm player steps...'}
          </div>
        </div>

        {/* Right Side: Code Sync & Variable Inspector */}
        <div className="md:col-span-4 flex flex-col gap-4">
          {/* Pseudocode Highlighter */}
          <div className="bg-[#0c0c0e] border border-border rounded-card p-3 flex flex-col gap-1.5">
            <span className="text-[10px] font-mono text-muted uppercase">Code Trace</span>
            <div className="flex flex-col font-mono text-[10px] gap-1 leading-none select-none">
              {renderPseudocode().map(line => {
                const isActive = currentStep?.line === line.num;
                return (
                  <div
                    key={line.num}
                    className="py-1 px-2 rounded flex gap-3 transition-colors"
                    style={{
                      background: isActive ? 'rgba(242, 123, 80, 0.15)' : 'transparent',
                      color: isActive ? 'var(--accent)' : 'var(--text)'
                    }}
                  >
                    <span className="text-muted/30 w-4 text-right">{line.num}</span>
                    <span className="whitespace-pre">{line.code}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Variable Inspector */}
          <div className="bg-[#0c0c0e] border border-border rounded-card p-3 flex flex-col gap-2">
            <span className="text-[10px] font-mono text-muted uppercase">Variables</span>
            <div className="flex flex-col gap-1.5">
              {currentStep && Object.entries(currentStep.variables).map(([name, val]) => (
                <div key={name} className="flex justify-between border-b border-white/[0.02] pb-1 font-mono text-[11px]">
                  <span className="text-muted-foreground">{name}</span>
                  <span className="text-accent font-bold">{String(val)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Playback Controls & Scrubber */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border pt-3 select-none flex-shrink-0 bg-[#0c0c0e] px-4 py-2 rounded-card">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentStepIdx(prev => Math.max(0, prev - 1))}
            className="p-1.5 rounded hover:bg-white/[0.04] text-muted hover:text-foreground cursor-pointer border-none bg-transparent"
            disabled={currentStepIdx === 0}
          >
            <SkipBack size={14} />
          </button>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1.5 rounded hover:bg-white/[0.04] text-muted hover:text-foreground cursor-pointer border-none bg-transparent"
          >
            {isPlaying ? <Pause size={14} /> : <Play size={14} />}
          </button>
          <button
            onClick={() => setCurrentStepIdx(prev => Math.min(steps.length - 1, prev + 1))}
            className="p-1.5 rounded hover:bg-white/[0.04] text-muted hover:text-foreground cursor-pointer border-none bg-transparent"
            disabled={currentStepIdx === steps.length - 1}
          >
            <SkipForward size={14} />
          </button>
          <button
            onClick={() => setCurrentStepIdx(0)}
            className="p-1.5 rounded hover:bg-white/[0.04] text-muted hover:text-foreground cursor-pointer border-none bg-transparent"
          >
            <RotateCcw size={14} />
          </button>
        </div>

        {/* Timeline Scrubber */}
        <div className="flex-1 flex items-center gap-3 w-full">
          <span className="text-[10px] font-mono text-muted">{currentStepIdx + 1} / {steps.length}</span>
          <input
            type="range"
            min="0"
            max={Math.max(0, steps.length - 1)}
            value={currentStepIdx}
            onChange={(e) => setCurrentStepIdx(parseInt(e.target.value, 10))}
            className="flex-1 accent-accent h-1 rounded cursor-pointer"
          />
        </div>

        {/* Speed Slider */}
        <div className="flex items-center gap-2">
          <Sliders size={12} className="text-muted-foreground" />
          <select
            value={playbackSpeed}
            onChange={(e) => setPlaybackSpeed(parseInt(e.target.value, 10))}
            className="bg-[#121214] text-muted-foreground border border-border rounded px-1.5 py-0.5 text-[9px] font-mono outline-none cursor-pointer"
          >
            <option value={2000}>0.5x Speed</option>
            <option value={1000}>1.0x Speed</option>
            <option value={500}>2.0x Speed</option>
          </select>
        </div>
      </div>
    </div>
  );
};
