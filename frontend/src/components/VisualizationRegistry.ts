export interface Point3D {
  x: number;
  y: number;
  z: number;
  r: number;
  color: string;
  pulse?: number;
  label?: string;
}

export interface Connection {
  from: number;
  to: number;
  active?: boolean;
}

export interface SceneData {
  name: string;
  points: Point3D[];
  connections: Connection[];
  update: (points: Point3D[], connections: Connection[], frame: number) => void;
}

export const VISUALIZATION_REGISTRY: Record<string, () => SceneData> = {
  binary_tree: () => {
    const points: Point3D[] = [];
    const connections: Connection[] = [];
    // 15-node BST
    points.push({ x: 0, y: -150, z: 0, r: 7, color: '#f27b50', label: 'Root (50)' });
    points.push({ x: -100, y: -80, z: -20, r: 6, color: '#3b82f6', label: 'L (25)' });
    points.push({ x: 100, y: -80, z: 20, r: 6, color: '#3b82f6', label: 'R (75)' });
    points.push({ x: -150, y: -10, z: -40, r: 5, color: '#10b981', label: 'LL (12)' });
    points.push({ x: -50, y: -10, z: -10, r: 5, color: '#10b981', label: 'LR (37)' });
    points.push({ x: 50, y: -10, z: 10, r: 5, color: '#10b981', label: 'RL (62)' });
    points.push({ x: 150, y: -10, z: 40, r: 5, color: '#10b981', label: 'RR (87)' });
    
    // Leaves
    for (let i = 0; i < 8; i++) {
      points.push({
        x: -200 + i * 57,
        y: 60,
        z: -50 + i * 15,
        r: 4,
        color: '#a1a1aa',
        label: `Leaf ${i}`
      });
    }
    const edges = [
      [0, 1], [0, 2],
      [1, 3], [1, 4], [2, 5], [2, 6],
      [3, 7], [3, 8], [4, 9], [4, 10],
      [5, 11], [5, 12], [6, 13], [6, 14]
    ];
    edges.forEach(([from, to]) => connections.push({ from, to }));

    return {
      name: 'Binary Search Tree',
      points,
      connections,
      update: (_pts, conns, frame) => {
        const activeEdgeIndex = Math.floor(frame / 20) % conns.length;
        conns.forEach((c, idx) => {
          c.active = idx === activeEdgeIndex;
        });
      }
    };
  },

  avl_tree: () => {
    const points: Point3D[] = [];
    const connections: Connection[] = [];
    // AVL tree (animates balancing pivots)
    points.push({ x: 0, y: -130, z: 0, r: 7, color: '#3b82f6', label: 'Root (AVL)' });
    points.push({ x: -90, y: -60, z: -20, r: 6, color: '#3b82f6', label: 'L' });
    points.push({ x: 90, y: -60, z: 20, r: 6, color: '#3b82f6', label: 'R' });
    points.push({ x: -130, y: 10, z: -30, r: 5, color: '#f27b50', label: 'Pivot' });
    points.push({ x: -50, y: 10, z: -10, r: 5, color: '#10b981' });
    
    connections.push({ from: 0, to: 1 }, { from: 0, to: 2 }, { from: 1, to: 3 }, { from: 1, to: 4 });

    return {
      name: 'AVL Balanced Tree',
      points,
      connections,
      update: (pts, _conns, frame) => {
        // Rotate pivot node left-right dynamically to simulate rebalancing
        const offset = Math.sin(frame * 0.04) * 30;
        pts[3].x = -130 + offset;
        pts[3].color = Math.abs(offset) < 5 ? '#f27b50' : '#3b82f6';
      }
    };
  },

  red_black_tree: () => {
    const points: Point3D[] = [];
    const connections: Connection[] = [];
    // Red-Black Tree colors
    points.push({ x: 0, y: -140, z: 0, r: 7, color: '#18181b', label: 'B (30)' });
    points.push({ x: -90, y: -70, z: -20, r: 6, color: '#ef4444', label: 'R (15)' });
    points.push({ x: 90, y: -70, z: 20, r: 6, color: '#18181b', label: 'B (70)' });
    points.push({ x: -140, y: 0, z: -40, r: 5, color: '#18181b', label: 'B (10)' });
    points.push({ x: -50, y: 0, z: -10, r: 5, color: '#18181b', label: 'B (20)' });

    connections.push({ from: 0, to: 1 }, { from: 0, to: 2 }, { from: 1, to: 3 }, { from: 1, to: 4 });

    return {
      name: 'Red-Black Tree',
      points,
      connections,
      update: (pts, _conns, frame) => {
        const pulseIndex = Math.floor(frame / 25) % pts.length;
        pts.forEach((p, idx) => {
          p.pulse = idx === pulseIndex ? 1.4 : 1.0;
        });
      }
    };
  },

  trie: () => {
    const points: Point3D[] = [];
    const connections: Connection[] = [];
    // Trie character search branching
    points.push({ x: 0, y: -160, z: 0, r: 5, color: '#a1a1aa', label: 'Trie root' });
    const chars = ['a', 'b', 'c', 'd', 'e'];
    chars.forEach((char, i) => {
      points.push({ x: -120 + i * 60, y: -80, z: -30 + i * 15, r: 5, color: '#3b82f6', label: char });
      connections.push({ from: 0, to: i + 1 });
      // Add child paths
      points.push({ x: -130 + i * 60, y: 0, z: -40 + i * 15, r: 4, color: '#10b981', label: char + 'n' });
      connections.push({ from: i + 1, to: points.length - 1 });
    });

    return {
      name: 'Trie Prefix Tree',
      points,
      connections,
      update: (_pts, conns, frame) => {
        const step = Math.floor(frame / 15) % conns.length;
        conns.forEach((c, idx) => {
          c.active = idx === step;
        });
      }
    };
  },

  segment_tree: () => {
    const points: Point3D[] = [];
    const connections: Connection[] = [];
    // Segment Tree layout
    points.push({ x: 0, y: -140, z: 0, r: 7, color: '#f27b50', label: 'Sum[0-7]' });
    points.push({ x: -90, y: -70, z: -20, r: 6, color: '#3b82f6', label: 'Sum[0-3]' });
    points.push({ x: 90, y: -70, z: 20, r: 6, color: '#3b82f6', label: 'Sum[4-7]' });
    connections.push({ from: 0, to: 1 }, { from: 0, to: 2 });

    for (let i = 0; i < 4; i++) {
      points.push({ x: -140 + i * 90, y: 10, z: -40 + i * 20, r: 5, color: '#10b981', label: `Leaf ${i}` });
      connections.push({ from: i < 2 ? 1 : 2, to: points.length - 1 });
    }

    return {
      name: 'Segment Range Tree',
      points,
      connections,
      update: () => {}
    };
  },

  dijkstra: () => {
    const points: Point3D[] = [];
    const connections: Connection[] = [];
    // Galaxy node layout
    for (let i = 0; i < 24; i++) {
      const angle = (i / 24) * Math.PI * 2;
      points.push({
        x: Math.cos(angle) * (60 + (i % 3) * 40),
        y: Math.sin(angle) * (60 + (i % 3) * 40),
        z: (i % 4 - 2) * 20,
        r: i === 0 ? 8 : 5,
        color: i === 0 ? '#f27b50' : '#3b82f6',
        label: i === 0 ? 'Src' : `v${i}`
      });
    }
    // Network connections
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const dx = points[i].x - points[j].x;
        const dy = points[i].y - points[j].y;
        if (Math.sqrt(dx*dx + dy*dy) < 80) {
          connections.push({ from: i, to: j });
        }
      }
    }

    return {
      name: 'Dijkstra Constellation',
      points,
      connections,
      update: (pts, conns, frame) => {
        // Animate path travel from node 0 to nearby neighbors
        const neighbor = Math.floor(frame / 20) % pts.length;
        conns.forEach((c) => {
          c.active = (c.from === 0 && c.to === neighbor) || (c.to === 0 && c.from === neighbor);
        });
      }
    };
  },

  astar: () => {
    const points: Point3D[] = [];
    const connections: Connection[] = [];
    // Grid of nodes for pathfinding
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        points.push({
          x: (c - 1.5) * 60,
          y: (r - 1.5) * 60,
          z: 0,
          r: 4,
          color: '#18181b',
          label: `${r},${c}`
        });
      }
    }
    return {
      name: 'A* Pathfinding Mesh',
      points,
      connections,
      update: (pts, _conns, frame) => {
        // Light up A* search path nodes sequentially
        const step = Math.floor(frame / 10) % pts.length;
        pts.forEach((p, idx) => {
          p.color = idx === step ? '#f27b50' : (idx < step ? '#3b82f6' : '#18181b');
        });
      }
    };
  },

  linked_list: () => {
    const points: Point3D[] = [];
    const connections: Connection[] = [];
    // Linear list
    for (let i = 0; i < 6; i++) {
      points.push({
        x: -150 + i * 60,
        y: 0,
        z: 0,
        r: 6,
        color: i === 0 ? '#f27b50' : (i === 5 ? '#ef4444' : '#3b82f6'),
        label: i === 0 ? 'Head' : (i === 5 ? 'Tail' : `N${i}`)
      });
      if (i > 0) connections.push({ from: i - 1, to: i });
    }
    return {
      name: 'Singly Linked List',
      points,
      connections,
      update: (pts, _conns, frame) => {
        // Pulse waves traversing linked list
        const activeIdx = Math.floor(frame / 15) % pts.length;
        pts.forEach((p, idx) => {
          p.r = idx === activeIdx ? 9 : 6;
        });
      }
    };
  },

  doubly_linked: () => {
    const points: Point3D[] = [];
    const connections: Connection[] = [];
    for (let i = 0; i < 5; i++) {
      points.push({
        x: -120 + i * 60,
        y: -10,
        z: 0,
        r: 6,
        color: '#3b82f6',
        label: `Val: ${i * 10}`
      });
      if (i > 0) {
        connections.push({ from: i - 1, to: i });
        connections.push({ from: i, to: i - 1, active: true }); // Dual links
      }
    }
    return {
      name: 'Doubly Linked List',
      points,
      connections,
      update: () => {}
    };
  },

  circular_list: () => {
    const points: Point3D[] = [];
    const connections: Connection[] = [];
    // Loop nodes in circular layout
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      points.push({
        x: Math.cos(angle) * 100,
        y: Math.sin(angle) * 100,
        z: 0,
        r: 6,
        color: '#10b981',
        label: `N${i}`
      });
      connections.push({ from: i, to: (i + 1) % 8 });
    }
    return {
      name: 'Circular Linked List',
      points,
      connections,
      update: (_pts, conns, frame) => {
        const edgeIdx = Math.floor(frame / 10) % conns.length;
        conns.forEach((c, idx) => {
          c.active = idx === edgeIdx;
        });
      }
    };
  },

  stack: () => {
    const points: Point3D[] = [];
    const connections: Connection[] = [];
    // Stack structure (vertical growth)
    for (let i = 0; i < 6; i++) {
      points.push({
        x: 0,
        y: 120 - i * 40,
        z: 0,
        r: 7,
        color: '#3b82f6',
        label: `Stack [${i}]`
      });
      if (i > 0) connections.push({ from: i - 1, to: i });
    }
    return {
      name: 'LIFO Stack',
      points,
      connections,
      update: (pts, _conns, frame) => {
        // Push / Pop simulator (nodes collapse and grow)
        const visibleCount = Math.floor(frame / 20) % 7;
        pts.forEach((p, idx) => {
          p.color = idx < visibleCount ? 'var(--accent)' : 'rgba(255,255,255,0.02)';
        });
      }
    };
  },

  queue: () => {
    const points: Point3D[] = [];
    const connections: Connection[] = [];
    for (let i = 0; i < 6; i++) {
      points.push({
        x: -120 + i * 48,
        y: 0,
        z: 0,
        r: 6,
        color: '#10b981',
        label: i === 0 ? 'Front' : (i === 5 ? 'Rear' : `Q${i}`)
      });
      if (i > 0) connections.push({ from: i - 1, to: i });
    }
    return {
      name: 'FIFO Queue',
      points,
      connections,
      update: (pts, _conns, frame) => {
        const step = Math.floor(frame / 12) % pts.length;
        pts.forEach((p, idx) => {
          p.r = idx === step ? 8 : 6;
        });
      }
    };
  },

  heap: () => {
    const points: Point3D[] = [];
    const connections: Connection[] = [];
    // Binary Min Heap
    points.push({ x: 0, y: -130, z: 0, r: 7, color: '#f27b50', label: 'Min: 4' });
    points.push({ x: -80, y: -65, z: -20, r: 6, color: '#3b82f6', label: '10' });
    points.push({ x: 80, y: -65, z: 20, r: 6, color: '#3b82f6', label: '8' });
    points.push({ x: -120, y: 0, z: -30, r: 5, color: '#10b981', label: '15' });
    points.push({ x: -40, y: 0, z: -10, r: 5, color: '#10b981', label: '20' });
    points.push({ x: 40, y: 0, z: 10, r: 5, color: '#10b981', label: '12' });
    points.push({ x: 120, y: 0, z: 30, r: 5, color: '#10b981', label: '9' });

    const heapEdges = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]];
    heapEdges.forEach(([from, to]) => connections.push({ from, to }));

    return {
      name: 'Binary Heap',
      points,
      connections,
      update: () => {}
    };
  },

  hash_table: () => {
    const points: Point3D[] = [];
    const connections: Connection[] = [];
    // Array buckets
    for (let b = 0; b < 4; b++) {
      points.push({ x: -100, y: -90 + b * 50, z: 0, r: 6, color: '#3b82f6', label: `Bucket ${b}` });
      // Chain nodes
      for (let c = 1; c <= 2; c++) {
        points.push({ x: -100 + c * 70, y: -90 + b * 50, z: 0, r: 5, color: '#10b981', label: `Val${c}` });
        const fromIdx = c === 1 ? points.length - 2 : points.length - 2;
        connections.push({ from: fromIdx, to: points.length - 1 });
      }
    }
    return {
      name: 'Hash Table Bucket List',
      points,
      connections,
      update: () => {}
    };
  },

  sorting_bars: () => {
    const points: Point3D[] = [];
    const connections: Connection[] = [];
    // 10 vertical bars (represented as coordinates)
    for (let i = 0; i < 10; i++) {
      points.push({
        x: -120 + i * 26,
        y: 40, // Base
        z: 0,
        r: 5,
        color: '#f27b50',
        label: `${i}`
      });
    }
    return {
      name: 'Sorting Array Columns',
      points,
      connections,
      update: (pts, _conns, frame) => {
        // Swapping values vertically
        pts.forEach((p, idx) => {
          const ht = 40 + Math.sin(frame * 0.05 + idx * 0.8) * 35;
          p.y = -ht;
        });
      }
    };
  },

  dp_grid: () => {
    const points: Point3D[] = [];
    const connections: Connection[] = [];
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        points.push({ x: (c - 2) * 50, y: 0, z: (r - 2) * 50, r: 4, color: '#10b981' });
      }
    }
    // Mesh links
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        const idx = r * 5 + c;
        if (c < 4) connections.push({ from: idx, to: idx + 1 });
        if (r < 4) connections.push({ from: idx, to: idx + 5 });
      }
    }
    return {
      name: 'DP State Matrix',
      points,
      connections,
      update: (pts, _conns, frame) => {
        pts.forEach((p, idx) => {
          const r = Math.floor(idx / 5);
          const c = idx % 5;
          p.y = Math.sin(frame * 0.03 + r * 0.5 + c * 0.5) * 20;
        });
      }
    };
  },

  pascal_triangle: () => {
    const points: Point3D[] = [];
    const connections: Connection[] = [];
    // Pascal layout
    const treeRows = 5;
    let idx = 0;
    for (let r = 0; r < treeRows; r++) {
      for (let c = 0; c <= r; c++) {
        points.push({
          x: (c - r / 2) * 60,
          y: -120 + r * 50,
          z: 0,
          r: 5,
          color: '#3b82f6',
          label: r === 0 ? '1' : `${r + c}`
        });
        idx++;
      }
    }
    return {
      name: "Pascal's Triangle Grid",
      points,
      connections,
      update: () => {}
    };
  },

  cpu_chip: () => {
    const points: Point3D[] = [];
    const connections: Connection[] = [];
    // Core bounds points
    points.push({ x: -100, y: -100, z: 0, r: 5, color: '#f27b50', label: 'CPU CORE' });
    points.push({ x: 100, y: -100, z: 0, r: 5, color: '#f27b50' });
    points.push({ x: 100, y: 100, z: 0, r: 5, color: '#f27b50' });
    points.push({ x: -100, y: 100, z: 0, r: 5, color: '#f27b50' });
    connections.push({ from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 3 }, { from: 3, to: 0 });

    // Circulating points
    for (let i = 0; i < 8; i++) {
      points.push({
        x: -70 + i * 20,
        y: Math.sin(i) * 30,
        z: 10,
        r: 3,
        color: '#10b981'
      });
    }

    return {
      name: 'CPU System Architecture',
      points,
      connections,
      update: () => {}
    };
  },

  neural_network: () => {
    const points: Point3D[] = [];
    const connections: Connection[] = [];
    // Input nodes
    for (let i = 0; i < 3; i++) points.push({ x: -120, y: -60 + i * 60, z: 0, r: 6, color: '#3b82f6' });
    // Hidden nodes
    for (let h = 0; h < 4; h++) points.push({ x: 0, y: -90 + h * 60, z: 0, r: 6, color: '#f27b50' });
    // Output nodes
    for (let o = 0; o < 2; o++) points.push({ x: 120, y: -30 + o * 60, z: 0, r: 6, color: '#10b981' });

    // Dense connections
    for (let i = 0; i < 3; i++) {
      for (let h = 3; h < 7; h++) {
        connections.push({ from: i, to: h });
      }
    }
    for (let h = 3; h < 7; h++) {
      for (let o = 7; o < 9; o++) {
        connections.push({ from: h, to: o });
      }
    }

    return {
      name: 'Artificial Neural Network',
      points,
      connections,
      update: (_pts, conns, frame) => {
        const step = Math.floor(frame / 8) % conns.length;
        conns.forEach((c, idx) => {
          c.active = idx === step;
        });
      }
    };
  },

  hexagonal_grid: () => {
    const points: Point3D[] = [];
    const connections: Connection[] = [];
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      points.push({ x: Math.cos(angle) * 80, y: Math.sin(angle) * 80, z: 0, r: 5, color: '#10b981' });
      connections.push({ from: i, to: (i + 1) % 6 });
    }
    // Inner center
    points.push({ x: 0, y: 0, z: 0, r: 6, color: '#f27b50', label: 'Hex Cell' });
    for (let i = 0; i < 6; i++) connections.push({ from: 6, to: i });

    return {
      name: 'Hexagonal Honeycomb Grid',
      points,
      connections,
      update: () => {}
    };
  },

  linked_structures: () => {
    const points: Point3D[] = [];
    const connections: Connection[] = [];
    // Graph of 8 items linking together
    for (let i = 0; i < 8; i++) {
      points.push({
        x: Math.sin(i) * 100,
        y: Math.cos(i * 1.5) * 100,
        z: (i % 2 === 0 ? 40 : -40),
        r: 5,
        color: '#3b82f6'
      });
      if (i > 0) connections.push({ from: i - 1, to: i });
    }
    connections.push({ from: 7, to: 0 });

    return {
      name: 'Linked Structures Mesh',
      points,
      connections,
      update: () => {}
    };
  },

  skip_list: () => {
    const points: Point3D[] = [];
    const connections: Connection[] = [];
    // Skip List Layers
    for (let layer = 0; layer < 3; layer++) {
      const nodeStep = layer === 0 ? 1 : (layer === 1 ? 2 : 4);
      for (let i = 0; i < 8; i += nodeStep) {
        points.push({
          x: -140 + i * 40,
          y: -60 + layer * 50,
          z: 0,
          r: 5,
          color: '#10b981',
          label: `${i}`
        });
      }
    }
    return {
      name: 'Express Skip List',
      points,
      connections,
      update: () => {}
    };
  },

  cache_hierarchy: () => {
    const points: Point3D[] = [];
    const connections: Connection[] = [];
    // L1, L2, L3 layout
    points.push({ x: -120, y: -80, z: 0, r: 7, color: '#ef4444', label: 'L1 Cache' });
    points.push({ x: 0, y: 0, z: 0, r: 8, color: '#f27b50', label: 'L2 Cache' });
    points.push({ x: 120, y: 80, z: 0, r: 9, color: '#3b82f6', label: 'L3 Cache' });
    connections.push({ from: 0, to: 1 }, { from: 1, to: 2 });

    return {
      name: 'Cache Hierarchy Pipeline',
      points,
      connections,
      update: () => {}
    };
  },

  strong_components: () => {
    const points: Point3D[] = [];
    const connections: Connection[] = [];
    // 2 strongly connected component cycles
    for (let i = 0; i < 3; i++) {
      const angle = (i / 3) * Math.PI * 2;
      points.push({ x: -90 + Math.cos(angle) * 45, y: Math.sin(angle) * 45, z: 0, r: 5, color: '#ef4444', label: `S1` });
      connections.push({ from: i, to: (i + 1) % 3 });
    }
    for (let i = 0; i < 3; i++) {
      const angle = (i / 3) * Math.PI * 2;
      points.push({ x: 90 + Math.cos(angle) * 45, y: Math.sin(angle) * 45, z: 0, r: 5, color: '#10b981', label: `S2` });
      connections.push({ from: 3 + i, to: 3 + ((i + 1) % 3) });
    }
    connections.push({ from: 1, to: 4 }); // Bridge edge

    return {
      name: 'SCC Component Subgraph',
      points,
      connections,
      update: () => {}
    };
  },

  pascal_mesh: () => {
    const points: Point3D[] = [];
    const connections: Connection[] = [];
    // Pascal rows mesh
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c <= r; c++) {
        points.push({ x: (c - r/2) * 50, y: -80 + r * 45, z: 0, r: 5, color: '#f27b50' });
      }
    }
    return {
      name: 'Pascal Combinatorics Mesh',
      points,
      connections,
      update: () => {}
    };
  },

  kruskal_mst: () => {
    const points: Point3D[] = [];
    const connections: Connection[] = [];
    // Grid of nodes for MST
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      points.push({ x: Math.cos(angle) * 80, y: Math.sin(angle) * 80, z: 0, r: 5, color: '#3b82f6' });
    }
    // Links representation
    connections.push({ from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 3 }, { from: 3, to: 4 }, { from: 4, to: 5 }, { from: 5, to: 0 });

    return {
      name: "Kruskal's Spanning Tree",
      points,
      connections,
      update: (_pts, conns, frame) => {
        // Animate building MST by lighting up edges sequentially
        const step = Math.floor(frame / 20) % conns.length;
        conns.forEach((c, idx) => {
          c.active = idx <= step;
        });
      }
    };
  },

  attention_graph: () => {
    const points: Point3D[] = [];
    const connections: Connection[] = [];
    // Input token nodes mapping to Context nodes
    for (let i = 0; i < 4; i++) points.push({ x: -100, y: -75 + i * 50, z: -20, r: 5, color: '#3b82f6', label: `Tok${i}` });
    for (let j = 0; j < 4; j++) points.push({ x: 100, y: -75 + j * 50, z: 20, r: 6, color: '#f27b50', label: `Ctx${j}` });

    for (let i = 0; i < 4; i++) {
      for (let j = 4; j < 8; j++) {
        connections.push({ from: i, to: j, active: Math.random() > 0.7 });
      }
    }
    return {
      name: 'Transformer Attention Matrix',
      points,
      connections,
      update: () => {}
    };
  },

  processor_pipeline: () => {
    const points: Point3D[] = [];
    const connections: Connection[] = [];
    const stages = ['IF', 'ID', 'EX', 'MEM', 'WB'];
    stages.forEach((st, i) => {
      points.push({ x: -120 + i * 60, y: 0, z: 0, r: 7, color: '#10b981', label: st });
      if (i > 0) connections.push({ from: i - 1, to: i });
    });
    return {
      name: 'Processor pipeline registers',
      points,
      connections,
      update: (pts, _conns, frame) => {
        const pulse = Math.floor(frame / 12) % pts.length;
        pts.forEach((p, idx) => {
          p.color = idx === pulse ? 'var(--accent)' : '#10b981';
        });
      }
    };
  },

  logical_gates: () => {
    const points: Point3D[] = [];
    const connections: Connection[] = [];
    points.push({ x: -100, y: -40, z: 0, r: 5, color: '#3b82f6', label: 'In A' });
    points.push({ x: -100, y: 40, z: 0, r: 5, color: '#3b82f6', label: 'In B' });
    points.push({ x: 0, y: 0, z: 0, r: 8, color: '#f27b50', label: 'AND Gate' });
    points.push({ x: 100, y: 0, z: 0, r: 6, color: '#10b981', label: 'Out' });

    connections.push({ from: 0, to: 2 }, { from: 1, to: 2 }, { from: 2, to: 3 });

    return {
      name: 'Logic Gate Circuits',
      points,
      connections,
      update: () => {}
    };
  },

  strongly_connected_groups: () => {
    const points: Point3D[] = [];
    const connections: Connection[] = [];
    for (let i = 0; i < 4; i++) {
      const angle = (i / 4) * Math.PI * 2;
      points.push({ x: Math.cos(angle) * 70, y: Math.sin(angle) * 70, z: 0, r: 5, color: '#10b981' });
    }
    connections.push({ from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 3 }, { from: 3, to: 0 }, { from: 0, to: 2 });

    return {
      name: 'Strongly Connected Graph Group',
      points,
      connections,
      update: () => {}
    };
  }
};
