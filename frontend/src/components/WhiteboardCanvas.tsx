import React, { useRef, useState, useEffect } from 'react';
import { Download, Trash2, Plus, ArrowRight, Paintbrush, Eraser } from 'lucide-react';

interface WhiteboardNode {
  id: string;
  text: string;
  x: number;
  y: number;
  color: string;
}

interface WhiteboardLine {
  fromId: string;
  toId: string;
}

export const WhiteboardCanvas: React.FC<{ problemId: string }> = ({ problemId }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [tool, setTool] = useState<'brush' | 'eraser'>('brush');
  const [color, setColor] = useState('#f27b50');
  const [nodes, setNodes] = useState<WhiteboardNode[]>([]);
  const [lines, setLines] = useState<WhiteboardLine[]>([]);
  const [draggedNodeId, setDraggedNodeId] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [editingNodeId, setEditingNodeId] = useState<string | null>(null);

  const isDrawingRef = useRef(false);
  const lastPosRef = useRef({ x: 0, y: 0 });

  // Load state from local storage on mount/change
  useEffect(() => {
    const savedNodes = localStorage.getItem(`dsa_whiteboard_nodes_${problemId}`);
    const savedLines = localStorage.getItem(`dsa_whiteboard_lines_${problemId}`);
    if (savedNodes) setNodes(JSON.parse(savedNodes));
    else setNodes([]);
    if (savedLines) setLines(JSON.parse(savedLines));
    else setLines([]);

    // Clear canvas
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
  }, [problemId]);

  // Persist to local storage
  const saveState = (newNodes: WhiteboardNode[], newLines: WhiteboardLine[]) => {
    localStorage.setItem(`dsa_whiteboard_nodes_${problemId}`, JSON.stringify(newNodes));
    localStorage.setItem(`dsa_whiteboard_lines_${problemId}`, JSON.stringify(newLines));
  };

  // Adjust canvas size
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (canvas && container) {
        const rect = container.getBoundingClientRect();
        canvas.width = rect.width;
        canvas.height = rect.height || 500;
        drawConnections();
      }
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, [nodes, lines]);

  // Draw flowchart connection vectors
  const drawConnections = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // We don't want to clear user drawings, but we need to redraw vectors.
    // Instead of clearing the whole canvas (which deletes freehand paths),
    // we overlay a second canvas or draw connections dynamically.
    // To keep it simple and high-performance, we can draw lines between nodes:
    lines.forEach((line) => {
      const from = nodes.find((n) => n.id === line.fromId);
      const to = nodes.find((n) => n.id === line.toId);
      if (from && to) {
        ctx.beginPath();
        ctx.moveTo(from.x + 60, from.y + 20); // Connect centers of node boxes
        ctx.lineTo(to.x + 60, to.y + 20);
        ctx.strokeStyle = 'rgba(242, 123, 80, 0.4)';
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    });
  };

  useEffect(() => {
    drawConnections();
  }, [nodes, lines]);

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    isDrawingRef.current = true;
    lastPosRef.current = { x, y };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.beginPath();
    ctx.moveTo(lastPosRef.current.x, lastPosRef.current.y);
    ctx.lineTo(x, y);
    ctx.strokeStyle = tool === 'eraser' ? '#09090b' : color;
    ctx.lineWidth = tool === 'eraser' ? 24 : 3;
    ctx.lineCap = 'round';
    ctx.stroke();

    lastPosRef.current = { x, y };
  };

  const handleMouseUp = () => {
    isDrawingRef.current = false;
  };

  const addNode = () => {
    const newNode: WhiteboardNode = {
      id: Math.random().toString(36).substr(2, 9),
      text: 'New Node',
      x: 100 + Math.random() * 100,
      y: 100 + Math.random() * 100,
      color: '#f27b50'
    };
    const updated = [...nodes, newNode];
    setNodes(updated);
    saveState(updated, lines);
  };

  const deleteNode = (id: string) => {
    const updatedNodes = nodes.filter((n) => n.id !== id);
    const updatedLines = lines.filter((l) => l.fromId !== id && l.toId !== id);
    setNodes(updatedNodes);
    setLines(updatedLines);
    saveState(updatedNodes, updatedLines);
  };

  const connectNodes = () => {
    if (nodes.length < 2) return;
    const fromId = nodes[nodes.length - 2].id;
    const toId = nodes[nodes.length - 1].id;
    const exists = lines.some((l) => l.fromId === fromId && l.toId === toId);
    if (!exists) {
      const updatedLines = [...lines, { fromId, toId }];
      setLines(updatedLines);
      saveState(nodes, updatedLines);
    }
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    setNodes([]);
    setLines([]);
    saveState([], []);
  };

  const handleNodeDragStart = (e: React.MouseEvent, id: string) => {
    setDraggedNodeId(id);
    const node = nodes.find((n) => n.id === id);
    if (node) {
      setDragOffset({
        x: e.clientX - node.x,
        y: e.clientY - node.y
      });
    }
  };

  const handleNodeDrag = (e: React.MouseEvent) => {
    if (!draggedNodeId) return;
    const updated = nodes.map((n) => {
      if (n.id === draggedNodeId) {
        return {
          ...n,
          x: e.clientX - dragOffset.x,
          y: e.clientY - dragOffset.y
        };
      }
      return n;
    });
    setNodes(updated);
  };

  const handleNodeDragEnd = () => {
    if (draggedNodeId) {
      saveState(nodes, lines);
      setDraggedNodeId(null);
    }
  };

  const exportImage = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // We download the drawn canvas directly
    const link = document.createElement('a');
    link.download = `whiteboard-${problemId}.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  return (
    <div 
      className="flex flex-col h-[480px] bg-[#09090b] border border-border rounded-card overflow-hidden select-none"
      onMouseMove={handleNodeDrag}
      onMouseUp={handleNodeDragEnd}
    >
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-[#0c0c0e] flex-shrink-0">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setTool('brush')}
            className={`p-1.5 rounded cursor-pointer transition-colors ${tool === 'brush' ? 'bg-accent/15 text-accent' : 'text-muted hover:text-foreground'}`}
            title="Brush Tool"
          >
            <Paintbrush size={14} />
          </button>
          <button
            onClick={() => setTool('eraser')}
            className={`p-1.5 rounded cursor-pointer transition-colors ${tool === 'eraser' ? 'bg-accent/15 text-accent' : 'text-muted hover:text-foreground'}`}
            title="Eraser Tool"
          >
            <Eraser size={14} />
          </button>
          
          <span className="h-4 w-[1px] bg-border mx-1" />

          {/* Color picks */}
          <div className="flex items-center gap-1.5">
            {['#f27b50', '#3b82f6', '#10b981', '#ffffff'].map((c) => (
              <button
                key={c}
                onClick={() => setColor(c)}
                className="w-4 h-4 rounded-full cursor-pointer border border-white/10 transition-transform hover:scale-110"
                style={{ background: c, outline: color === c ? '1.5px solid var(--accent)' : 'none' }}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={addNode}
            className="flex items-center gap-1 px-2.5 py-1 rounded bg-white/[0.04] border border-white/10 hover:bg-white/[0.08] text-foreground text-[10px] cursor-pointer"
          >
            <Plus size={10} /> Add Node
          </button>
          <button
            onClick={connectNodes}
            className="flex items-center gap-1 px-2.5 py-1 rounded bg-white/[0.04] border border-white/10 hover:bg-white/[0.08] text-foreground text-[10px] cursor-pointer"
            disabled={nodes.length < 2}
          >
            <ArrowRight size={10} /> Link Nodes
          </button>
          <button
            onClick={exportImage}
            className="p-1.5 rounded text-muted hover:text-foreground cursor-pointer"
            title="Export Image"
          >
            <Download size={14} />
          </button>
          <button
            onClick={clearCanvas}
            className="p-1.5 rounded text-danger hover:bg-danger/10 cursor-pointer"
            title="Clear Board"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* Drawing Canvas Area */}
      <div ref={containerRef} className="flex-1 relative bg-[#09090b]">
        <canvas
          ref={canvasRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          className="absolute inset-0 cursor-crosshair"
        />

        {/* Drag/Drop Nodes Layer */}
        {nodes.map((node) => (
          <div
            key={node.id}
            onMouseDown={(e) => handleNodeDragStart(e, node.id)}
            className="absolute px-3 py-1.5 rounded border text-[11px] font-mono cursor-move shadow-lg flex items-center justify-between gap-3 select-none"
            style={{
              left: node.x,
              top: node.y,
              background: '#121214',
              borderColor: node.color,
              color: '#ffffff',
              width: '120px',
              zIndex: draggedNodeId === node.id ? 9999 : 10
            }}
          >
            {editingNodeId === node.id ? (
              <input
                type="text"
                autoFocus
                defaultValue={node.text}
                className="bg-transparent border-none text-[11px] font-mono text-foreground outline-none w-full"
                onBlur={(e) => {
                  const updated = nodes.map((n) => n.id === node.id ? { ...n, text: e.target.value } : n);
                  setNodes(updated);
                  saveState(updated, lines);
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
                className="truncate flex-1"
                onDoubleClick={() => setEditingNodeId(node.id)}
                title="Double click to edit"
              >
                {node.text}
              </span>
            )}
            <button
              onClick={() => deleteNode(node.id)}
              className="text-muted hover:text-danger border-none bg-transparent cursor-pointer"
            >
              <Trash2 size={10} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
