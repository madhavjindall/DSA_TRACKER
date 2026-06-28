import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, Brain, Terminal, Layers } from 'lucide-react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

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
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Section States
  const [activeSection, setActiveSection] = useState(0);
  const [activeDimension, setActiveDimension] = useState('Binary Search Tree Grove');
  const [hudStatus, setHudStatus] = useState('ALGORITHM CLASS: RECURSIVE HEURISTICS');
  const [activeDemo, setActiveDemo] = useState<'window' | 'tree' | 'dp'>('window');

  const mouseRef = useRef({ x: 0, y: 0 });
  const isTransitioningRef = useRef(false);
  const lastSectionChangeRef = useRef(0);
  const touchStartY = useRef(0);
  const scrollQueueRef = useRef<'down' | 'up' | null>(null);

  // Sync state to ref for render loop access
  const activeSectionRef = useRef(activeSection);
  useEffect(() => {
    activeSectionRef.current = activeSection;
  }, [activeSection]);

  // Audio synthesis triggers
  const playSound = (type: 'click' | 'hum') => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      if (type === 'click') {
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.setValueAtTime(950, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1, ctx.currentTime + 0.04);
        gain.gain.setValueAtTime(0.015, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.04);
        osc.start();
        osc.stop(ctx.currentTime + 0.04);
      } else if (type === 'hum') {
        const filter = ctx.createBiquadFilter();
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.setValueAtTime(58, ctx.currentTime);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(130, ctx.currentTime);
        gain.gain.setValueAtTime(0.01, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 3.0);
        osc.start();
        osc.stop(ctx.currentTime + 3.1);
      }
    } catch (e) {}
  };

  useEffect(() => {
    playSound('hum');
  }, []);

  // Sync telemetry descriptors
  useEffect(() => {
    const names = [
      'Binary Search Tree Grove',
      'Dijkstra Routing Network',
      'Silicon Processor Bus',
      'Logarithmic Orbit Galaxy',
      'Gateway Command Shell'
    ];
    const classes = [
      'ALGORITHM CLASS: RECURSIVE HEURISTICS',
      'ALGORITHM CLASS: GRAPH SHORT ROUTE AGENTS',
      'ALGORITHM CLASS: HARDWARE INSTRUCTION CACHE',
      'ALGORITHM CLASS: PARTICLE DENSE COSMO',
      'ALGORITHM CLASS: SYSTEM SECURITY KERNEL'
    ];
    setActiveDimension(names[activeSection] || names[0]);
    setHudStatus(classes[activeSection] || classes[0]);
  }, [activeSection]);

  // Unified transition queue state machine trigger
  const triggerTransition = (direction: 'down' | 'up') => {
    const now = Date.now();
    lastSectionChangeRef.current = now;
    isTransitioningRef.current = true;
    
    setActiveSection(prev => {
      if (direction === 'down') {
        return Math.min(4, prev + 1);
      } else {
        return Math.max(0, prev - 1);
      }
    });

    setTimeout(() => {
      isTransitioningRef.current = false;
      // Process queued transition if any
      if (scrollQueueRef.current) {
        const queuedDir = scrollQueueRef.current;
        scrollQueueRef.current = null;
        triggerTransition(queuedDir);
      }
    }, 1200);
  };

  // Touch handlers for mobile gesture stability
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (isWarping) return;
    
    const deltaY = touchStartY.current - e.touches[0].clientY;
    if (Math.abs(deltaY) > 50) {
      if (deltaY > 0) {
        if (isTransitioningRef.current) {
          if (activeSectionRef.current < 4) scrollQueueRef.current = 'down';
        } else {
          triggerTransition('down');
        }
      } else if (deltaY < 0) {
        if (isTransitioningRef.current) {
          if (activeSectionRef.current > 0) scrollQueueRef.current = 'up';
        } else {
          triggerTransition('up');
        }
      }
    }
  };

  // Wheel inputs state machine lock
  const handleWheel = (e: React.WheelEvent) => {
    if (isWarping) return;

    if (e.deltaY > 15) {
      if (isTransitioningRef.current) {
        if (activeSectionRef.current < 4) scrollQueueRef.current = 'down';
      } else {
        triggerTransition('down');
      }
    } else if (e.deltaY < -15) {
      if (isTransitioningRef.current) {
        if (activeSectionRef.current > 0) scrollQueueRef.current = 'up';
      } else {
        triggerTransition('up');
      }
    }
  };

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

  // Keyboard navigation event bindings
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isWarping) return;

      if (e.key === 'ArrowDown' || e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey)) {
        e.preventDefault();
        if (isTransitioningRef.current) {
          if (activeSectionRef.current < 4) scrollQueueRef.current = 'down';
        } else {
          triggerTransition('down');
        }
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp' || (e.key === ' ' && e.shiftKey)) {
        e.preventDefault();
        if (isTransitioningRef.current) {
          if (activeSectionRef.current > 0) scrollQueueRef.current = 'up';
        } else {
          triggerTransition('up');
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isWarping]);

  const handleDotClick = (idx: number) => {
    setActiveSection(idx);
    playSound('click');
  };

  // 3D Engine Setup
  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const canvas = canvasRef.current;
    const parent = containerRef.current;

    // 1. Scene, Fog, and Camera Rig
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2('#09090b', 0.0035);

    const camera = new THREE.PerspectiveCamera(55, parent.clientWidth / parent.clientHeight, 1, 1000);
    camera.position.set(0, 45, 230);

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setSize(parent.clientWidth, parent.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;

    // Orbit Controls unlocked via double-click easter egg
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enabled = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxDistance = 500;

    // Programmatic glowing node texture
    const pCanvas = document.createElement('canvas');
    pCanvas.width = 16;
    pCanvas.height = 16;
    const pCtx = pCanvas.getContext('2d');
    if (pCtx) {
      const grad = pCtx.createRadialGradient(8, 8, 0, 8, 8, 8);
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      grad.addColorStop(0.3, 'rgba(255, 255, 255, 0.8)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      pCtx.fillStyle = grad;
      pCtx.fillRect(0, 0, 16, 16);
    }
    const dotTexture = new THREE.CanvasTexture(pCanvas);

    // 2. Build World 1: Binary Search Tree Grove (Warm Amber Physical Glass)
    const treeGroup = new THREE.Group();
    treeGroup.position.set(25, 30, 95);
    scene.add(treeGroup);

    const maxLevel = 4;
    const treeNodes: { mesh: THREE.Mesh; level: number; val: number }[] = [];
    const treeEdges: { start: THREE.Vector3; end: THREE.Vector3; line: THREE.Line }[] = [];

    for (let level = 0; level < maxLevel; level++) {
      const levelY = 35 - level * 25;
      const count = Math.pow(2, level);
      const spread = 150 * Math.pow(0.5, level);
      for (let i = 0; i < count; i++) {
        const x = (i - (count - 1) / 2) * spread;
        const val = Math.floor(Math.random() * 100);
        
        const nodeGeo = new THREE.SphereGeometry(3.6, 16, 16);
        const nodeMat = new THREE.MeshPhysicalMaterial({
          color: level === 0 ? '#f27b50' : '#d97706',
          roughness: 0.1,
          metalness: 0.1,
          clearcoat: 1.0,
          clearcoatRoughness: 0.1,
          transmission: 0.6,
          thickness: 3.0,
          emissive: level === 0 ? '#ff7849' : '#b45309',
          emissiveIntensity: 0.8
        });
        const mesh = new THREE.Mesh(nodeGeo, nodeMat);
        mesh.position.set(x, levelY, 0);
        mesh.scale.setScalar(0.001);
        treeGroup.add(mesh);
        treeNodes.push({ mesh, level, val });
      }
    }

    treeNodes.forEach((node, idx) => {
      const leftChild = idx * 2 + 1;
      const rightChild = idx * 2 + 2;
      [leftChild, rightChild].forEach(childIdx => {
        if (treeNodes[childIdx]) {
          treeEdges.push({
            start: node.mesh.position,
            end: treeNodes[childIdx].mesh.position,
            line: new THREE.Line()
          });
        }
      });
    });

    treeEdges.forEach(edge => {
      const edgePoints = [edge.start, edge.end];
      const edgeGeo = new THREE.BufferGeometry().setFromPoints(edgePoints);
      const edgeMat = new THREE.LineBasicMaterial({ color: 'rgba(242, 123, 80, 0.01)', linewidth: 1.5 });
      const line = new THREE.Line(edgeGeo, edgeMat);
      treeGroup.add(line);
      edge.line = line;
    });

    const signalCount = 8;
    const signals: { mesh: THREE.Mesh; edgeIdx: number; progress: number; speed: number }[] = [];
    for (let s = 0; s < signalCount; s++) {
      const sigGeo = new THREE.SphereGeometry(1.2, 8, 8);
      const sigMat = new THREE.MeshBasicMaterial({ color: '#f27b50' });
      const mesh = new THREE.Mesh(sigGeo, sigMat);
      treeGroup.add(mesh);
      signals.push({
        mesh,
        edgeIdx: Math.floor(Math.random() * treeEdges.length),
        progress: Math.random(),
        speed: 0.01 + Math.random() * 0.015
      });
    }

    // 3. Build World 2: Dijkstra Routing Network (Electric Blue Glass)
    const graphGroup = new THREE.Group();
    graphGroup.position.set(-20, -35, -5);
    scene.add(graphGroup);

    const graphNodeCount = 14;
    const graphNodes: THREE.Mesh[] = [];
    const graphEdges: { start: THREE.Vector3; end: THREE.Vector3; line: THREE.Line }[] = [];

    for (let g = 0; g < graphNodeCount; g++) {
      const x = (Math.random() - 0.5) * 150;
      const y = (Math.random() - 0.5) * 70;
      const z = (Math.random() - 0.5) * 70;
      
      const nodeGeo = new THREE.SphereGeometry(3.2, 12, 12);
      const nodeMat = new THREE.MeshPhysicalMaterial({
        color: '#3b82f6',
        roughness: 0.1,
        metalness: 0.1,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
        transmission: 0.6,
        thickness: 3.0,
        emissive: '#1d4ed8',
        emissiveIntensity: 0.8
      });
      const mesh = new THREE.Mesh(nodeGeo, nodeMat);
      mesh.position.set(x, y, z);
      graphGroup.add(mesh);
      graphNodes.push(mesh);
    }

    for (let i = 0; i < graphNodeCount; i++) {
      for (let j = i + 1; j < graphNodeCount; j++) {
        if (Math.random() < 0.22) {
          const edgePoints = [graphNodes[i].position, graphNodes[j].position];
          const edgeGeo = new THREE.BufferGeometry().setFromPoints(edgePoints);
          const edgeMat = new THREE.LineBasicMaterial({ color: 'rgba(59, 130, 246, 0.01)' });
          const line = new THREE.Line(edgeGeo, edgeMat);
          graphGroup.add(line);
          graphEdges.push({ start: graphNodes[i].position, end: graphNodes[j].position, line });
        }
      }
    }

    const dijkstraRoute = [0, 2, 5, 8, 11].filter(idx => idx < graphNodes.length);
    const dijkstraPackets: { mesh: THREE.Mesh; progress: number; nodeIndex: number }[] = [
      {
        mesh: new THREE.Mesh(new THREE.SphereGeometry(1.4, 8, 8), new THREE.MeshBasicMaterial({ color: '#60a5fa' })),
        progress: 0,
        nodeIndex: 0
      }
    ];
    dijkstraPackets.forEach(p => graphGroup.add(p.mesh));

    const graphPackets: { mesh: THREE.Mesh; edgeIdx: number; progress: number; speed: number }[] = [];
    const packetCount = 12;
    for (let p = 0; p < packetCount; p++) {
      const pGeo = new THREE.SphereGeometry(0.8, 8, 8);
      const pMat = new THREE.MeshBasicMaterial({ color: '#60a5fa', transparent: true, opacity: 0.8 });
      const mesh = new THREE.Mesh(pGeo, pMat);
      graphGroup.add(mesh);
      graphPackets.push({
        mesh,
        edgeIdx: Math.floor(Math.random() * graphEdges.length),
        progress: Math.random(),
        speed: 0.008 + Math.random() * 0.012
      });
    }

    // 4. Build World 3: Silicon Processor Bus (Gold & White Metallic)
    const cpuGroup = new THREE.Group();
    cpuGroup.position.set(20, -95, -100);
    scene.add(cpuGroup);

    const dieGeo = new THREE.BoxGeometry(36, 2, 36);
    const dieMat = new THREE.MeshPhysicalMaterial({
      color: '#1f1f23',
      roughness: 0.25,
      metalness: 0.85,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      emissive: '#fbbf24',
      emissiveIntensity: 0.1
    });
    const dieMesh = new THREE.Mesh(dieGeo, dieMat);
    cpuGroup.add(dieMesh);

    const cpuLines: THREE.Line[] = [];
    const lineCount = 10;
    for (let c = 0; c < lineCount; c++) {
      const points = [];
      const zOffset = (c - 5) * 14;
      points.push(new THREE.Vector3(-80, 0.5, zOffset));
      points.push(new THREE.Vector3(-20, 0.5, zOffset));
      points.push(new THREE.Vector3(0, 0.5, zOffset + (Math.random() - 0.5) * 8));
      points.push(new THREE.Vector3(20, 0.5, zOffset));
      points.push(new THREE.Vector3(80, 0.5, zOffset));

      const lineGeo = new THREE.BufferGeometry().setFromPoints(points);
      const lineMat = new THREE.LineBasicMaterial({ color: 'rgba(251, 191, 36, 0.01)' });
      const line = new THREE.Line(lineGeo, lineMat);
      cpuGroup.add(line);
      cpuLines.push(line);
    }

    const cpuPackets: { mesh: THREE.Mesh; lineIdx: number; progress: number; speed: number }[] = [];
    const cpuPacketCount = 16;
    for (let p = 0; p < cpuPacketCount; p++) {
      const pGeo = new THREE.BoxGeometry(1.5, 0.5, 1.5);
      const pMat = new THREE.MeshBasicMaterial({ color: '#fbbf24' });
      const mesh = new THREE.Mesh(pGeo, pMat);
      cpuGroup.add(mesh);
      cpuPackets.push({
        mesh,
        lineIdx: Math.floor(Math.random() * cpuLines.length),
        progress: Math.random(),
        speed: 0.01 + Math.random() * 0.015
      });
    }

    // 5. Build World 4: Logarithmic Orbit Galaxy (Purple / Violet)
    const galaxyGroup = new THREE.Group();
    galaxyGroup.position.set(0, -155, -240);
    scene.add(galaxyGroup);

    const galaxyCount = 1400;
    const galGeo = new THREE.BufferGeometry();
    const galPos = new Float32Array(galaxyCount * 3);
    const galCol = new Float32Array(galaxyCount * 3);

    for (let g = 0; g < galaxyCount; g++) {
      const arm = g % 3;
      const angle = (g / galaxyCount) * Math.PI * 12;
      const radius = Math.pow(g / galaxyCount, 1.2) * 125;
      
      const x = Math.cos(angle + arm * (Math.PI * 2 / 3)) * radius + (Math.random() - 0.5) * 6;
      const y = (Math.random() - 0.5) * 8;
      const z = Math.sin(angle + arm * (Math.PI * 2 / 3)) * radius + (Math.random() - 0.5) * 6;

      galPos[g * 3] = x;
      galPos[g * 3 + 1] = y;
      galPos[g * 3 + 2] = z;

      galCol[g * 3] = g % 2 === 0 ? 0.54 : 0.63;
      galCol[g * 3 + 1] = g % 2 === 0 ? 0.17 : 0.40;
      galCol[g * 3 + 2] = g % 2 === 0 ? 0.89 : 0.94;
    }

    galGeo.setAttribute('position', new THREE.BufferAttribute(galPos, 3));
    galGeo.setAttribute('color', new THREE.BufferAttribute(galCol, 3));

    const galMaterial = new THREE.PointsMaterial({
      size: 1.1,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      map: dotTexture,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const galaxyPoints = new THREE.Points(galGeo, galMaterial);
    galaxyGroup.add(galaxyPoints);

    // Ambient space dust particles (Layer 6 Background Depth)
    const dustCount = 350;
    const dustGeo = new THREE.BufferGeometry();
    const dustPos = new Float32Array(dustCount * 3);
    for (let d = 0; d < dustCount; d++) {
      dustPos[d * 3] = (Math.random() - 0.5) * 600;
      dustPos[d * 3 + 1] = (Math.random() - 0.5) * 600;
      dustPos[d * 3 + 2] = (Math.random() - 0.5) * 600;
    }
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({ size: 0.7, color: '#6b7280', transparent: true, opacity: 0.12 });
    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);

    // Grid Floor
    const gridHelper = new THREE.GridHelper(300, 20, 'rgba(255,255,255,0.01)', 'rgba(255,255,255,0.003)');
    gridHelper.position.y = -80;
    scene.add(gridHelper);

    // Lights
    const dirLight1 = new THREE.DirectionalLight('#ffffff', 1.6);
    dirLight1.position.set(50, 100, 50);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight('#8b5cf6', 1.0);
    dirLight2.position.set(-50, -50, -50);
    scene.add(dirLight2);

    const pointLightAmber = new THREE.PointLight('#f59e0b', 3.5, 250);
    pointLightAmber.position.set(25, 40, 100);
    scene.add(pointLightAmber);

    const pointLightBlue = new THREE.PointLight('#3b82f6', 3.0, 250);
    pointLightBlue.position.set(-20, -35, 0);
    scene.add(pointLightBlue);

    // 6. Camera Rig & Animation Progress Loop
    let currentScroll = 0;
    let frame = 0;
    let cameraWarpZ = 230;

    let enterFrameBST = 0;
    let enterFrameGraph = 0;
    let enterFrameCPU = 0;

    const handleDoubleClick = () => {
      controls.enabled = !controls.enabled;
    };
    window.addEventListener('dblclick', handleDoubleClick);

    let animationId: number;

    const tick = () => {
      frame++;
      const time = frame * 0.005;
      
      // Interpolate progress smoothly towards targetSectionRef
      currentScroll += (activeSectionRef.current - currentScroll) * 0.04;

      // Stream world visibilities based on frustum camera culling to maintain 60 FPS
      treeGroup.visible = currentScroll < 1.5;
      graphGroup.visible = currentScroll > 0.5 && currentScroll < 2.5;
      cpuGroup.visible = currentScroll > 1.5 && currentScroll < 3.5;
      galaxyGroup.visible = currentScroll > 2.5;

      // Director's Cut: Bending and collapsing reality when entering Gateway portal (activeSection == 4)
      if (currentScroll > 3.0) {
        const targetPos = galaxyGroup.position;
        
        // Attract BST and Graph groups to swirl inside the Logarithmic accretion core
        treeGroup.position.lerp(targetPos, 0.035);
        graphGroup.position.lerp(targetPos, 0.035);
        cpuGroup.position.lerp(targetPos, 0.035);
        
        // Rapidly shrink individual node meshes as they dissolve into the portal
        treeNodes.forEach(node => node.mesh.scale.multiplyScalar(0.92));
        graphNodes.forEach(node => node.scale.multiplyScalar(0.92));
        
        // Spin the portal galaxy points significantly faster
        galaxyPoints.rotation.y += 0.02;
      } else {
        // Reset and restore group locations when scrolling back up
        treeGroup.position.set(25, 30, 95);
        graphGroup.position.set(-20, -35, -5);
        cpuGroup.position.set(20, -95, -100);
      }

      // Detect active section enters to trigger play-once Hero moments
      const targetSec = activeSectionRef.current;
      if (targetSec === 0 && enterFrameBST === 0) enterFrameBST = frame;
      if (targetSec === 1 && enterFrameGraph === 0) enterFrameGraph = frame;
      if (targetSec === 2 && enterFrameCPU === 0) enterFrameCPU = frame;

      // BST Hero Growth sequence (Play-once scale from root down)
      treeNodes.forEach(node => {
        const timeOffset = frame - enterFrameBST;
        const targetScale = Math.max(0.001, Math.min(1.0, (timeOffset * 0.05) - (node.level * 0.6)));
        const breathe = 1 + Math.sin(frame * 0.05 + node.val) * 0.06;
        node.mesh.scale.setScalar(targetScale * breathe);
      });

      // BST edge line links fade-in propagation
      treeEdges.forEach((edge, idx) => {
        const timeOffset = frame - enterFrameBST;
        const targetOpacity = Math.max(0, Math.min(0.12, (timeOffset * 0.01) - (idx * 0.05)));
        const edgeMat = edge.line.material as THREE.LineBasicMaterial;
        edgeMat.color.set('#f27b50');
        edgeMat.opacity = targetOpacity;
        edgeMat.transparent = true;
      });

      // Tree signals traversals
      signals.forEach(sig => {
        sig.progress += sig.speed;
        if (sig.progress >= 1.0) {
          sig.progress = 0;
          sig.edgeIdx = Math.floor(Math.random() * treeEdges.length);
        }
        const edge = treeEdges[sig.edgeIdx];
        if (edge) {
          sig.mesh.position.lerpVectors(edge.start, edge.end, sig.progress);
        }
      });

      // Graph network node drift animations
      graphNodes.forEach((node, idx) => {
        node.position.y += Math.sin(frame * 0.02 + idx) * 0.03;
      });

      // Graph edge links fade-in propagation when active
      graphEdges.forEach((edge, idx) => {
        const timeOffset = frame - enterFrameGraph;
        const targetOpacity = Math.max(0, Math.min(0.08, (timeOffset * 0.01) - (idx * 0.04)));
        const edgeMat = edge.line.material as THREE.LineBasicMaterial;
        edgeMat.opacity = targetOpacity;
        edgeMat.transparent = true;
      });

      // Dijkstra path packet traversal
      dijkstraPackets.forEach(p => {
        p.progress += 0.015;
        if (p.progress >= 1) {
          p.progress = 0;
          p.nodeIndex = (p.nodeIndex + 1) % (dijkstraRoute.length - 1);
        }
        const startNode = graphNodes[dijkstraRoute[p.nodeIndex]];
        const endNode = graphNodes[dijkstraRoute[p.nodeIndex + 1]];
        if (startNode && endNode) {
          p.mesh.position.lerpVectors(startNode.position, endNode.position, p.progress);
        }
      });

      // Update graph background data packets
      graphPackets.forEach(p => {
        p.progress += p.speed;
        if (p.progress >= 1.0) {
          p.progress = 0;
          p.edgeIdx = Math.floor(Math.random() * graphEdges.length);
        }
        const edge = graphEdges[p.edgeIdx];
        if (edge) {
          p.mesh.position.lerpVectors(edge.start, edge.end, p.progress);
        }
      });

      // CPU Bus lines trace progression when active
      cpuLines.forEach((line, idx) => {
        const timeOffset = frame - enterFrameCPU;
        const drawRange = Math.max(0, Math.min(100, (timeOffset * 1.5) - (idx * 6)));
        line.geometry.setDrawRange(0, drawRange);
      });

      // Update CPU memory bus packets
      cpuPackets.forEach(p => {
        p.progress += p.speed;
        if (p.progress >= 1.0) {
          p.progress = 0;
          p.lineIdx = Math.floor(Math.random() * cpuLines.length);
        }
        const line = cpuLines[p.lineIdx];
        if (line) {
          const positions = line.geometry.attributes.position.array as Float32Array;
          const pointCount = positions.length / 3;
          const segmentCount = pointCount - 1;
          const rawIdx = p.progress * segmentCount;
          const segIdx = Math.floor(rawIdx);
          const segProgress = rawIdx - segIdx;
          
          const x1 = positions[segIdx * 3];
          const y1 = positions[segIdx * 3 + 1];
          const z1 = positions[segIdx * 3 + 2];
          
          const x2 = positions[(segIdx + 1) * 3];
          const y2 = positions[(segIdx + 1) * 3 + 1];
          const z2 = positions[(segIdx + 1) * 3 + 2];
          
          p.mesh.position.set(
            THREE.MathUtils.lerp(x1, x2, segProgress),
            THREE.MathUtils.lerp(y1, y2, segProgress),
            THREE.MathUtils.lerp(z1, z2, segProgress)
          );
        }
      });

      // Orbit CPU/Bus and rotate Galaxy
      galaxyPoints.rotation.y += 0.0025;
      cpuGroup.rotation.y = Math.sin(frame * 0.005) * 0.05;

      // Slow rotating drift for asymmetric composition groups
      treeGroup.rotation.y = time * 0.04;
      graphGroup.rotation.y = time * 0.03;

      // Handle Warp accelerate tunnel triggers on Launch click
      if (isWarping) {
        cameraWarpZ -= 15; // Accelerate forward fast
        camera.position.z = cameraWarpZ;
        scene.fog = new THREE.FogExp2('#09090b', 0.018); // Thick fading fog
        
        // Attract and pull galaxy particles inwards for warp tunnel effect
        const positions = galaxyPoints.geometry.attributes.position.array as Float32Array;
        for (let idx = 0; idx < galaxyCount * 3; idx += 3) {
          positions[idx + 2] -= 10;
        }
        galaxyPoints.geometry.attributes.position.needsUpdate = true;
      } else {
        if (!controls.enabled) {
          let targetX = 0;
          let targetY = 45;
          let targetZ = 230;

          // Asymmetric milestone coordinate paths
          if (currentScroll < 1.0) {
            const sub = currentScroll;
            targetX = THREE.MathUtils.lerp(0, 10, sub);
            targetY = THREE.MathUtils.lerp(45, 50, sub);
            targetZ = THREE.MathUtils.lerp(230, 205, sub);
          } else if (currentScroll < 2.0) {
            const sub = currentScroll - 1.0;
            targetX = THREE.MathUtils.lerp(10, -25, sub);
            targetY = THREE.MathUtils.lerp(50, -25, sub);
            targetZ = THREE.MathUtils.lerp(205, 115, sub);
          } else if (currentScroll < 3.0) {
            const sub = currentScroll - 2.0;
            targetX = THREE.MathUtils.lerp(-25, 25, sub);
            targetY = THREE.MathUtils.lerp(-25, -90, sub);
            targetZ = THREE.MathUtils.lerp(115, 25, sub);
          } else {
            const sub = currentScroll - 3.0;
            targetX = THREE.MathUtils.lerp(25, 0, sub);
            targetY = THREE.MathUtils.lerp(-90, -145, sub);
            targetZ = THREE.MathUtils.lerp(25, -115, sub);
          }

          // Slow handheld camera drift & mouse parallax
          const mouseDriftX = mouseRef.current.x * 25;
          const mouseDriftY = mouseRef.current.y * 25;

          // Slow cinematic camera bank / roll
          camera.rotation.z = Math.sin(time * 0.5) * 0.02;

          camera.position.x += (targetX + mouseDriftX - camera.position.x) * 0.08;
          camera.position.y += (targetY + mouseDriftY - camera.position.y) * 0.08;
          camera.position.z += (targetZ - camera.position.z) * 0.08;
          
          camera.lookAt(0, camera.position.y - 8, camera.position.z - 110);
        } else {
          controls.update();
        }
      }

      renderer.render(scene, camera);
      animationId = requestAnimationFrame(tick);
    };

    tick();

    const handleResize = () => {
      camera.aspect = parent.clientWidth / parent.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(parent.clientWidth, parent.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('dblclick', handleDoubleClick);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
      controls.dispose();
      renderer.dispose();
    };
  }, [isWarping]);

  return (
    <div 
      className="landing-wrapper relative w-screen h-screen bg-[#09090b] text-[#ded5d0] overflow-hidden"
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
    >
      {/* Fixed Fullscreen 3D Canvas WebGL Layer */}
      <div ref={containerRef} className="absolute inset-0 w-full h-full z-0 pointer-events-none">
        <canvas ref={canvasRef} className="w-full h-full" />
      </div>

      {/* Bullet Dot Indicators Sidebar (Right) */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-3">
        {[0, 1, 2, 3, 4].map(idx => (
          <button
            key={idx}
            onClick={() => handleDotClick(idx)}
            className={`w-2.5 h-2.5 rounded-full cursor-pointer transition-all duration-medium ${
              activeSection === idx 
                ? 'bg-accent scale-125 shadow-[0_0_12px_rgba(242,123,80,0.8)]' 
                : 'bg-white/20 hover:bg-white/50'
            }`}
          />
        ))}
      </div>

      {/* Telemetry HUD */}
      <div className="absolute top-20 left-6 z-20 hidden lg:flex flex-col gap-1 font-mono text-[9px] text-[#ded5d0]/30 select-none uppercase tracking-widest">
        <div>COORDINATE VECTOR TRACKING: ACTIVE</div>
        <div>DIMENSION_TARGET: {activeDimension}</div>
        <div>TELEMETRY: {hudStatus}</div>
        <div className="flex items-center gap-1.5 mt-2">
          <div className="w-20 h-1 bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-accent transition-all duration-fast" style={{ width: `${(activeSection / 4) * 100}%` }} />
          </div>
          <span>SECTION {activeSection + 1} OF 5</span>
        </div>
      </div>

      {/* Double click Free Orbit notification */}
      <div className="absolute bottom-6 left-6 z-20 hidden md:flex items-center gap-2 font-mono text-[9px] text-[#ded5d0]/20 select-none uppercase tracking-widest">
        <span>Double-click canvas to unlock orbit controls</span>
      </div>

      {/* Fullscreen Blurred HUD Warp Initializer Overlay */}
      <AnimatePresence>
        {isWarping && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#09090b]/40 backdrop-blur-md z-40 flex flex-col items-center justify-center font-mono select-none"
          >
            <div className="w-[380px] flex flex-col gap-4 border border-white/5 bg-[#121214]/65 p-6 rounded-card shadow-2xl">
              <div className="flex items-center justify-between text-accent text-[10px] font-bold pb-2 border-b border-white/5">
                <span className="flex items-center gap-2"><Terminal size={12} /> INITIALIZING DIAGNOSTICS</span>
                <span className="animate-pulse">LOADING</span>
              </div>
              <div className="flex flex-col gap-1.5 text-[10px] text-muted">
                {bootTextLog.length === 0 ? (
                  <div className="text-[10px] text-center py-4">BOOTING GATEWAY CORE...</div>
                ) : (
                  bootTextLog.filter(Boolean).map((line, idx) => (
                    <div key={idx} className="flex justify-between" style={{ color: line.includes('COMPLETE') ? 'var(--accent)' : 'inherit' }}>
                      <span>{line.split(':')[0]}</span>
                      <span className="text-success font-bold">{line.split(':')[1] || 'OK'}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Presentational overlays layer with Framer Motion slide-fade transitions */}
      <div className="relative w-full h-full z-10 overflow-hidden flex items-center justify-center pointer-events-none">
        <AnimatePresence mode="wait">
          {activeSection === 0 && (
            <motion.section
              key="hero"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -25 }}
              transition={{ duration: 0.55 }}
              className="absolute inset-0 flex items-center justify-start px-space-8 lg:px-24 pointer-events-auto"
            >
              <div className="max-w-[700px] flex flex-col gap-6 text-left">
                <span className="inline-flex items-center gap-2 text-accent text-[10px] font-mono font-bold uppercase tracking-wider">
                  <Sparkles size={10} /> Socratic whiteboard matrix
                </span>
                <h1 className="text-display font-light text-foreground tracking-tight m-0 leading-tight font-lora" style={{ fontSize: '3.8rem' }}>
                  Whiteboard <br />
                  Algorithmic <br />
                  <span className="bg-gradient-to-r from-accent via-indigo-400 to-[#f27b50] bg-clip-text text-transparent font-semibold">Mastery</span>
                </h1>
                <p className="text-body text-muted leading-relaxed m-0 max-w-[480px]" style={{ opacity: 0.7, fontSize: '0.96rem' }}>
                  Whiteboard Socratic tutoring and live interactive algorithm debugging.
                </p>

                <div className="flex items-center gap-space-5 mt-2">
                  <button
                    onClick={() => handleDotClick(4)}
                    className="cursor-pointer font-medium text-small px-space-6 py-3 select-none flex items-center gap-2"
                    style={{
                      background: 'linear-gradient(to right, #f27b50, #ea580c)',
                      border: 'none',
                      color: '#ffffff',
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
                  >
                    Launch Workspace <ArrowRight size={14} />
                  </button>
                  
                  <button
                    onClick={() => handleDotClick(1)}
                    className="cursor-pointer font-medium text-small px-space-5 py-3 select-none"
                    style={{
                      background: 'transparent',
                      border: '1px solid rgba(255, 255, 255, 0.15)',
                      color: '#ffffff',
                      borderRadius: '12px',
                      transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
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
                  >
                    Explore Socratic Coach
                  </button>
                </div>
              </div>
            </motion.section>
          )}

          {activeSection === 1 && (
            <motion.section
              key="mentor"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -25 }}
              transition={{ duration: 0.55 }}
              className="absolute inset-0 flex items-center justify-start px-space-8 lg:px-24 pointer-events-auto"
            >
              <div className="max-w-[500px] flex flex-col gap-4 text-left">
                <span className="text-[10px] text-accent font-bold uppercase font-mono tracking-widest flex items-center gap-1.5"><Brain size={12} /> Socratic AI Coach</span>
                <h2 className="text-h2 font-bold text-foreground m-0 font-lora">Interactive Mentorship</h2>
                <p className="text-caption text-muted leading-relaxed m-0">
                  The tutor asks leading questions, analyzes edge cases, and traces pointer movements dynamically.
                </p>
              </div>
            </motion.section>
          )}

          {activeSection === 2 && (
            <motion.section
              key="demos"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -25 }}
              transition={{ duration: 0.55 }}
              className="absolute inset-0 flex items-center justify-start px-space-8 lg:px-24 pointer-events-auto"
            >
              <div className="max-w-[500px] flex flex-col gap-4 text-left">
                <span className="text-[10px] text-accent font-bold uppercase font-mono tracking-widest flex items-center gap-1.5"><Layers size={12} /> Visual Trace</span>
                <h2 className="text-h2 font-bold text-foreground m-0 font-lora">Interactive Dry Runs</h2>
                <p className="text-caption text-muted leading-relaxed m-0">
                  Select visual layouts to trace sliding windows, stack operations, or Knapsack memoization tables live.
                </p>
                <div className="flex gap-2 mt-2">
                  {(['window', 'tree', 'dp'] as const).map((demo) => (
                    <button
                      key={demo}
                      onClick={() => {
                        setActiveDemo(demo);
                        playSound('click');
                      }}
                      className={`px-3 py-1.5 text-[10px] font-bold border rounded-button cursor-pointer transition-colors ${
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
            </motion.section>
          )}

          {activeSection === 3 && (
            <motion.section
              key="roadmaps"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -25 }}
              transition={{ duration: 0.55 }}
              className="absolute inset-0 flex items-center justify-start px-space-8 lg:px-24 pointer-events-auto"
            >
              <div className="max-w-[500px] flex flex-col gap-4 text-left">
                <span className="text-[10px] text-accent font-bold uppercase font-mono tracking-widest flex items-center gap-1.5">Roadmap System</span>
                <h2 className="text-h2 font-bold text-foreground m-0 font-lora">Structured Pathways</h2>
                <p className="text-caption text-muted leading-relaxed m-0">
                  Problems are structured into progressive stages. Toggle between sections to highlight linear traversals and complex grid algorithms.
                </p>
              </div>
            </motion.section>
          )}

          {activeSection === 4 && (
            <motion.section
              key="gateway"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -25 }}
              transition={{ duration: 0.55 }}
              className="absolute inset-0 flex items-center justify-center px-space-8 pointer-events-auto"
            >
              <div className="max-w-[420px] w-full flex flex-col gap-6 text-center">
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] text-accent font-bold uppercase font-mono tracking-widest flex items-center justify-center gap-1.5"><Terminal size={12} /> Gateway Access</span>
                  <h2 className="text-h2 font-bold text-foreground m-0 font-lora">Launch Workspace Shell</h2>
                  <p className="text-caption text-muted leading-relaxed m-0">
                    Initiate the workspace system kernel compilation.
                  </p>
                </div>
                
                <button
                  onClick={launchApp}
                  disabled={launchButtonDisabled}
                  className="cursor-pointer select-none font-semibold text-[13px] h-[48px] flex items-center justify-center gap-2 w-full"
                  style={{
                    background: 'var(--accent)',
                    border: 'none',
                    color: '#ffffff',
                    borderRadius: '12px',
                    transition: 'all 0.25s cubic-bezier(.22,.61,.36,1)',
                    boxShadow: '0 4px 20px rgba(242, 123, 80, 0.2)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#ff8758';
                    e.currentTarget.style.transform = 'translateY(-2px) scale(1.02)';
                    e.currentTarget.style.boxShadow = '0 6px 24px rgba(242, 123, 80, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'var(--accent)';
                    e.currentTarget.style.transform = 'none';
                    e.currentTarget.style.boxShadow = '0 4px 20px rgba(242, 123, 80, 0.2)';
                  }}
                >
                  Launch Workspace <ArrowRight size={14} />
                </button>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
