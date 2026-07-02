import { useState, useEffect, useMemo, useRef } from 'react';
import type { ProblemItem, Problem } from './data/dsaData';
import {
  PROBLEM_LINKS,
  PATTERNS,
  PRATYUSH_SECTIONS,
  CURATED_SHEET_SOURCES,
  EXTRA_PROBLEMS,
} from './data/dsaData';
import { buildCanonicalDatabase, CANONICAL_TOPICS } from './utils/dbHelper';
import { Dashboard } from './components/Dashboard';
import { Workspace } from './components/Workspace';
import { AICustomSheets } from './components/AICustomSheets';
import { Coach } from './components/Coach';
import { AIWhiteboard } from './components/AIWhiteboard';
import { supabase } from './services/supabase';
import { AnimatePresence, motion } from 'framer-motion';
import { AppShell } from './layout/AppShell';
import { Modal } from './components/ui/Overlay';
import { Toast } from './components/ui/Feedback';
import { Input } from './components/ui/Input';
import { CommandPalette } from './components/ui/CommandPalette';
import { LandingPage } from './components/LandingPage';

const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 10, scale: 0.995 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, y: -10, scale: 0.995 }}
    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
    className="w-full flex-1 min-h-0 flex flex-col overflow-hidden"
  >
    {children}
  </motion.div>
);

export default function App() {
  // Navigation & Boot States
  const [isDecrypted, setIsDecrypted] = useState<boolean>(() => {
    return localStorage.getItem('dsa_boss_decrypted') === 'true';
  });
  const [currentTab, setCurrentTab] = useState<string>('overview');
  const [viewState, setViewState] = useState<'landing' | 'app'>('landing');

  // AI Custom Sheets State (lifted from AICustomSheets)
  const [aiSheets, setAiSheets] = useState<any[]>(() => {
    const saved = localStorage.getItem('dsa_ai_sheets');
    if (!saved) return [];
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    } catch (e) {
      console.warn("Failed to parse dsa_ai_sheets from localStorage", e);
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem('dsa_ai_sheets', JSON.stringify(aiSheets));
  }, [aiSheets]);
  
  // Scramble / Decrypt effect states on boot
  const [bootTextLog, setBootTextLog] = useState<string[]>([
    '$ status: idle. click button below to initialize decryption sequence...'
  ]);
  const [isWarping, setIsWarping] = useState(false);
  const [launchButtonDisabled, setLaunchButtonDisabled] = useState(false);

  // Sidebar collapse state
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(() => {
    return localStorage.getItem('dsa_sidebar_collapsed') === '1';
  });

  // Setup Guide Drawer & Settings Modal States
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState<boolean>(false);
  const [settingsTab, setSettingsTab] = useState<'sync' | 'cloud' | 'ai' | 'setup'>('sync');
  const [configSession, setConfigSession] = useState<string>('');
  const [configCsrf, setConfigCsrf] = useState<string>('');
  const [isShortcutsOpen, setIsShortcutsOpen] = useState<boolean>(false);
  const [toasts, setToasts] = useState<{ id: string; message: string; type: 'success' | 'info' | 'error' }[]>([]);

  // Outline indexes
  const [activeSectionIndex, setActiveSectionIndex] = useState<number>(0);
  const [activeProblemId, setActiveProblemId] = useState<string | null>(null);

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDiff, setFilterDiff] = useState<string | null>(null);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [layoutPreset, setLayoutPreset] = useState<'learning' | 'coding' | 'revision' | 'interview' | 'focus' | 'contest' | 'coach' | 'whiteboard'>(() => {
    return (localStorage.getItem('dsa_layout_preset') as any) || 'learning';
  });

  // Auth & Database Sync States
  const [user, setUser] = useState<any>(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Settings & Gemini Config
  const [geminiApiKey, setGeminiApiKey] = useState<string>(() => {
    return localStorage.getItem('dsa_gemini_api_key') || '';
  });
  const [geminiModel, setGeminiModel] = useState<string>(() => {
    const saved = localStorage.getItem('dsa_gemini_model');
    if (saved === 'gemini-1.5-flash') return 'gemini-2.5-flash';
    if (saved === 'gemini-1.5-pro') return 'gemini-2.5-pro';
    return saved || 'gemini-2.5-flash';
  });

  const [solvedIds, setSolvedIds] = useState<Set<string>>(() => {
    const saved = localStorage.getItem('dsa_boss_solved');
    if (!saved) return new Set<string>();
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        return new Set(parsed);
      } else if (typeof parsed === 'object' && parsed !== null) {
        return new Set(Object.keys(parsed).filter(k => parsed[k]));
      }
    } catch (e) {
      console.warn("Failed to parse solvedIds from localStorage", e);
    }
    return new Set<string>();
  });

  const [starredIds, setStarredIds] = useState<Set<string>>(() => {
    const saved = localStorage.getItem('dsa_boss_starred');
    if (!saved) return new Set<string>();
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        return new Set(parsed);
      } else if (typeof parsed === 'object' && parsed !== null) {
        return new Set(Object.keys(parsed).filter(k => parsed[k]));
      }
    } catch (e) {
      console.warn("Failed to parse starredIds from localStorage", e);
    }
    return new Set<string>();
  });

  const [solvedDates, setSolvedDates] = useState<Record<string, string>>(() => {
    const saved = localStorage.getItem('dsa_solved_dates');
    if (!saved) return {};
    try {
      return JSON.parse(saved);
    } catch (e) {
      console.warn("Failed to parse solvedDates from localStorage", e);
    }
    return {};
  });

  // Local Proxy Sync state
  const [leetcodeSyncUrl, setLeetcodeSyncUrl] = useState<string>(() => {
    return localStorage.getItem('dsa_boss_leetcode_sync_url') || 'http://127.0.0.1:8787/sync';
  });
  const [autoSyncLeetcode, setAutoSyncLeetcode] = useState<boolean>(() => {
    return localStorage.getItem('dsa_boss_leetcode_auto') === '1';
  });
  const [syncStatus, setSyncStatus] = useState('Not synced yet');
  const [syncStatusClass, setSyncStatusClass] = useState('');

  // Refs for Matrix Boot Canvas
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Sidebar toggle handler
  const toggleSidebar = () => {
    setSidebarCollapsed(prev => {
      const next = !prev;
      localStorage.setItem('dsa_sidebar_collapsed', next ? '1' : '0');
      return next;
    });
  };

  // Helper to change current tab and auto-collapse sidebar on mobile
  const handleTabClick = (tab: string, resetSectionAndProblem: boolean = true) => {
    setCurrentTab(tab);
    if (resetSectionAndProblem) {
      setActiveSectionIndex(0);
      setActiveProblemId(null);
    }
    if (window.innerWidth <= 768) {
      setSidebarCollapsed(true);
    }
  };

  // Flat problem list of all problem items in the tracker
  const allTrackerProblems = useMemo<ProblemItem[]>(() => {
    return [
      ...PATTERNS.flatMap(p => p.problems), 
      ...PRATYUSH_SECTIONS.flatMap(s => s.problems),
      ...EXTRA_PROBLEMS
    ];
  }, []);

  // Map indexes exactly like the legacy index.html
  const trackerIndex = useMemo(() => {
    const byLc = new Map<string, Set<string>>();
    const byTitle = new Map<string, Set<string>>();
    const bySlug = new Map<string, Set<string>>();

    const normalizeKey = (val: string) => String(val || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
    const extractLeetCodeSlug = (url: string) => {
      const match = String(url || '').match(/leetcode\.com\/problems\/([^/]+)/i);
      return match ? match[1] : '';
    };
    const addToIndex = (map: Map<string, Set<string>>, key: string, id: string) => {
      if (!key) return;
      if (!map.has(key)) map.set(key, new Set());
      map.get(key)!.add(id);
    };

    allTrackerProblems.forEach(p => {
      addToIndex(byLc, p.lc ? String(p.lc) : '', p.id);
      addToIndex(byTitle, normalizeKey(p.name), p.id);
      const linkInfo = PROBLEM_LINKS[p.name];
      if (linkInfo && linkInfo.platform === 'lc') {
        addToIndex(bySlug, extractLeetCodeSlug(linkInfo.url), p.id);
      }
    });

    return { byLc, byTitle, bySlug };
  }, [allTrackerProblems]);

  // Resolve problem references using numerical ID, slug or normalized title
  const resolveProblemReference = (ref: string): ProblemItem | null => {
    let raw = String(ref || '').trim();
    if (!raw) return null;

    const ALIASES: Record<string, string> = {
      "Fibonacci Number (using Recursion)": "Fibonacci Number",
      "2Sum": "Two Sum",
      "Sort Array of 0s 1s 2s": "Sort Colors (Dutch National Flag)",
      "Find Duplicate in Array": "Find the Duplicate Number",
      "Grid Unique Paths": "Unique Paths",
      "Lowest Common Ancestor of a BST": "Lowest Common Ancestor of BST",
      "Course Schedule": "Course Schedule (Cycle in directed)",
      "House Robber II": "House Robber II (Circular)",
      "Coin Change II": "Coin Change II (Count ways)",
      "Construct Binary Tree from Preorder and Inorder Traversal": "Construct Binary Tree from Preorder and Inorder",
      "Convert Sorted Array to Binary Search Tree": "Convert Sorted Array to BST",
      "Add and Search Word Data Structure Design": "Design Add and Search Words",
      "Reconstruct Itinerary": "Reconstruct Itinerary (Euler Path)",
      "Minimum Path Sum in Grid": "Minimum Path Sum",
      "Minimum Path Sum in Triangle": "Triangle",
      "Merge Sort": "Sort an Array (Merge Sort / Quick Sort)",
      "Quick Sort": "Sort an Array (Merge Sort / Quick Sort)",
      "Rotate Matrix 90 degrees": "Rotate Matrix 90 degrees",
      "Spiral Matrix": "Spiral Matrix",
      "Set Matrix Zeroes": "Set Matrix Zeroes"
    };

    if (ALIASES[raw]) {
      raw = ALIASES[raw];
    }

    const normalizeKey = (val: string) => String(val || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
    const extractLeetCodeSlug = (url: string) => {
      const match = String(url || '').match(/leetcode\.com\/problems\/([^/]+)/i);
      return match ? match[1] : '';
    };

    if (/^\d+$/.test(raw)) {
      const ids = trackerIndex.byLc.get(raw);
      if (ids && ids.size) {
        return allTrackerProblems.find(p => ids.has(p.id)) || null;
      }
    }
    const slug = extractLeetCodeSlug(raw);
    if (slug) {
      const ids = trackerIndex.bySlug.get(slug);
      if (ids && ids.size) {
        return allTrackerProblems.find(p => ids.has(p.id)) || null;
      }
    }

    // Try looking up the name in PROBLEM_LINKS to get its LeetCode URL slug
    const linkInfo = PROBLEM_LINKS[raw];
    if (linkInfo && linkInfo.platform === 'lc') {
      const lSlug = extractLeetCodeSlug(linkInfo.url);
      if (lSlug) {
        const ids = trackerIndex.bySlug.get(lSlug);
        if (ids && ids.size) {
          return allTrackerProblems.find(p => ids.has(p.id)) || null;
        }
      }
    }

    const ids = trackerIndex.byTitle.get(normalizeKey(raw));
    if (ids && ids.size) {
      return allTrackerProblems.find(p => ids.has(p.id)) || null;
    }
    return null;
  };

  // Resolve problem IDs from LeetCode entry
  const resolveTrackerIdsFromLeetCode = (entry: any): Set<string> => {
    const ids = new Set<string>();
    const frontendId = entry.frontendId || entry.frontend_question_id || entry.questionId || entry.question_id || '';
    const slug = entry.slug || entry.question__title_slug || entry.titleSlug || '';
    const title = entry.title || entry.question__title || entry.name || '';
    
    const normalizeKey = (val: string) => String(val || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
    const collectMappedIds = (map: Map<string, Set<string>>, key: string, out: Set<string>) => {
      const val = map.get(key);
      if (!val) return;
      val.forEach(id => out.add(id));
    };

    collectMappedIds(trackerIndex.byLc, String(frontendId), ids);
    collectMappedIds(trackerIndex.bySlug, String(slug), ids);
    collectMappedIds(trackerIndex.byTitle, normalizeKey(title), ids);
    return ids;
  };

  // Pre-resolve curated sheet problem metadata
  const resolvedCuratedSheets = useMemo(() => {
    return CURATED_SHEET_SOURCES.map(sheetSource => {
      const sections = sheetSource.sections.map(sec => {
        const problems: ProblemItem[] = [];
        sec.items.forEach(item => {
          const p = resolveProblemReference(item);
          if (p) {
            problems.push(p);
          }
        });
        return { title: sec.title, problems };
      }).filter(sec => sec.problems.length > 0);

      const uniqueProblems = sections.flatMap(sec => sec.problems);

      return {
        id: sheetSource.id,
        name: sheetSource.name,
        description: sheetSource.description,
        color: sheetSource.color,
        sections,
        problems: uniqueProblems
      };
    });
  }, [allTrackerProblems, trackerIndex]);

  // Unified canonical problems & sheet problems mapping database
  const canonicalDb = useMemo(() => {
    return buildCanonicalDatabase(
      PATTERNS,
      PRATYUSH_SECTIONS,
      resolvedCuratedSheets,
      aiSheets
    );
  }, [resolvedCuratedSheets, aiSheets]);

  // Sync state values to local storage
  useEffect(() => {
    localStorage.setItem('dsa_boss_solved', JSON.stringify(Array.from(solvedIds)));
  }, [solvedIds]);

  useEffect(() => {
    localStorage.setItem('dsa_boss_starred', JSON.stringify(Array.from(starredIds)));
  }, [starredIds]);

  useEffect(() => {
    localStorage.setItem('dsa_solved_dates', JSON.stringify(solvedDates));
  }, [solvedDates]);

  useEffect(() => {
    localStorage.setItem('dsa_gemini_api_key', geminiApiKey);

    const delayDebounce = setTimeout(() => {
      if (geminiApiKey) {
        fetch('http://127.0.0.1:8787/api/configure', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ GEMINI_API_KEY: geminiApiKey })
        }).catch(() => {});
      }
    }, 1000);

    return () => clearTimeout(delayDebounce);
  }, [geminiApiKey]);

  useEffect(() => {
    localStorage.setItem('dsa_gemini_model', geminiModel);
  }, [geminiModel]);

  // Global Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') ||
        (e.key === 'k' && (e.ctrlKey || e.metaKey))
      ) {
        e.preventDefault();
        const searchInput = document.querySelector('.search-box') as HTMLInputElement | null;
        if (searchInput) {
          searchInput.focus();
          searchInput.select();
        }
      }

      if (e.key === 'Escape') {
        setIsSettingsModalOpen(false);
        setIsShortcutsOpen(false);
        setIsCommandPaletteOpen(false);
      }

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(prev => !prev);
      }

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'p') {
        e.preventDefault();
        setIsCommandPaletteOpen(prev => !prev);
      }

      if (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        e.preventDefault();
        setIsCommandPaletteOpen(true);
      }

      if (e.key === '?' && e.shiftKey && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        e.preventDefault();
        setIsShortcutsOpen(prev => !prev);
      }

      if (e.altKey && !isNaN(Number(e.key))) {
        const num = Number(e.key);
        const tabs = ['overview', 'all', 'a2z', 'neetcode150', 'blind75', 'starred', 'unsolved', 'pratyush', 'ai_custom', 'coach'];
        if (num >= 1 && num <= tabs.length) {
          e.preventDefault();
          setCurrentTab(tabs[num - 1]);
          setActiveSectionIndex(0);
          setActiveProblemId(null);
          showToast(`Switched to ${tabs[num - 1].replace('_', ' ').toUpperCase()}`, 'info');
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Auth changes listener
  useEffect(() => {
    if (!supabase) {
      setAuthLoading(false);
      return;
    }
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setAuthLoading(false);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  // Load progress & sheets from Supabase on Login
  useEffect(() => {
    const loadDbData = async () => {
      if (!user || !supabase) return;
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session?.access_token) return;

        const progRes = await fetch('http://127.0.0.1:8787/api/db/load-progress', {
          headers: { 'Authorization': `Bearer ${session.access_token}` }
        });
        if (progRes.ok) {
          const progData = await progRes.json();
          if (progData && progData.progress) {
            const dbProg = progData.progress;
            if (dbProg.solved_ids) setSolvedIds(new Set(dbProg.solved_ids));
            if (dbProg.starred_ids) setStarredIds(new Set(dbProg.starred_ids));
          }
        }
      } catch (err) {
        console.warn("Failed to retrieve Supabase database state:", err);
      }
    };
    loadDbData();
  }, [user]);

  // Save progress to DB when local state updates
  useEffect(() => {
    const saveProgress = async () => {
      if (!user || !supabase) return;
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session?.access_token) return;

        await fetch('http://127.0.0.1:8787/api/db/save-progress', {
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
        });
      } catch (err) {
        console.warn("Failed to sync progress state to database:", err);
      }
    };
    saveProgress();
  }, [solvedIds, starredIds, user]);

  // Flat problems mapping for the AI coach compatibility
  const resolvedProblemsList = useMemo<Problem[]>(() => {
    const all: Problem[] = [];
    const seen = new Set<string>();

    PATTERNS.forEach(pat => {
      pat.problems.forEach(p => {
        if (!seen.has(p.id)) {
          seen.add(p.id);
          const link = PROBLEM_LINKS[p.name];
          all.push({
            id: p.id,
            name: p.name,
            diff: p.diff,
            pattern: pat.name,
            url: link ? link.url : '',
            platform: link ? (link.platform as 'lc' | 'gfg') : 'lc',
            description: p.note || `A standard DSA problem on ${pat.name}.`,
          });
        }
      });
    });

    PRATYUSH_SECTIONS.forEach(sec => {
      sec.problems.forEach(p => {
        if (!seen.has(p.id)) {
          seen.add(p.id);
          const link = PROBLEM_LINKS[p.name];
          all.push({
            id: p.id,
            name: p.name,
            diff: p.diff,
            pattern: sec.name,
            url: link ? link.url : '',
            platform: link ? (link.platform as 'lc' | 'gfg') : 'lc',
            description: p.note || `A standard DSA problem on ${sec.name}.`,
          });
        }
      });
    });

    return all;
  }, []);

  // Compute 3-pane outline structures based on the current view tab
  const workspaceData = useMemo(() => {
    let sections: { title: string; problems: any[] }[] = [];
    let title = '';

    if (currentTab === 'all') {
      sections = CANONICAL_TOPICS.map(topicName => {
        const probs = canonicalDb.problems.filter(p => p.topic === topicName);
        return {
          title: topicName,
          problems: probs.map(p => ({
            id: p.id,
            name: p.title,
            diff: p.difficulty,
            lc: p.leetcodeId || undefined,
            tags: p.tags,
            note: p.note,
            canonicalSolveUrl: p.canonicalSolveUrl,
            platform: p.platform
          }))
        };
      }).filter(s => s.problems.length > 0);
      title = 'Topic View';
    } else if (currentTab === 'a2z' || currentTab === 'neetcode150' || currentTab === 'blind75') {
      const sheet = resolvedCuratedSheets.find(s => s.id === currentTab);
      if (sheet) {
        sections = sheet.sections.map(sec => ({
          title: sec.title,
          problems: sec.problems.map(p => {
            const cp = canonicalDb.problems.find(c => c.originalIds.includes(p.id));
            return {
              ...p,
              canonicalSolveUrl: cp ? cp.canonicalSolveUrl : '',
              platform: cp ? cp.platform : 'lc'
            };
          })
        }));
        title = sheet.name;
      }
    } else if (currentTab === 'pratyush') {
      sections = PRATYUSH_SECTIONS.map(s => ({
        title: s.name,
        problems: s.problems.map(p => {
          const cp = canonicalDb.problems.find(c => c.originalIds.includes(p.id));
          return {
            ...p,
            canonicalSolveUrl: cp ? cp.canonicalSolveUrl : '',
            platform: cp ? cp.platform : 'lc'
          };
        })
      }));
      title = 'Padho with Pratyush';
    } else if (currentTab === 'starred') {
      const unique: any[] = [];
      const seen = new Set<string>();
      allTrackerProblems.forEach(p => {
        if (starredIds.has(p.id) && !seen.has(p.id)) {
          seen.add(p.id);
          const cp = canonicalDb.problems.find(c => c.originalIds.includes(p.id));
          unique.push({
            ...p,
            canonicalSolveUrl: cp ? cp.canonicalSolveUrl : '',
            platform: cp ? cp.platform : 'lc'
          });
        }
      });
      sections = [{ title: 'Starred Problems', problems: unique }];
      title = 'Quick Views';
    } else if (currentTab === 'unsolved') {
      const unique: any[] = [];
      const seen = new Set<string>();
      allTrackerProblems.forEach(p => {
        if (!solvedIds.has(p.id) && !seen.has(p.id)) {
          seen.add(p.id);
          const cp = canonicalDb.problems.find(c => c.originalIds.includes(p.id));
          unique.push({
            ...p,
            canonicalSolveUrl: cp ? cp.canonicalSolveUrl : '',
            platform: cp ? cp.platform : 'lc'
          });
        }
      });
      sections = [{ title: 'Unsolved Problems', problems: unique }];
      title = 'Quick Views';
    }

    return { sections, title };
  }, [currentTab, resolvedCuratedSheets, allTrackerProblems, solvedIds, starredIds, canonicalDb]);

  // Overall Statistics for visual progress bar
  const totalProblemsCount = allTrackerProblems.length;
  const solvedCount = useMemo(() => {
    return allTrackerProblems.filter(p => solvedIds.has(p.id)).length;
  }, [allTrackerProblems, solvedIds]);
  const progressPercentage = totalProblemsCount > 0 ? Math.round((solvedCount / totalProblemsCount) * 100) : 0;

  const easySolved = resolvedProblemsList.filter(p => p.diff === 'Easy' && solvedIds.has(p.id)).length;
  const mediumSolved = resolvedProblemsList.filter(p => p.diff === 'Medium' && solvedIds.has(p.id)).length;
  const hardSolved = resolvedProblemsList.filter(p => p.diff === 'Hard' && solvedIds.has(p.id)).length;

  const activeProblemName = useMemo(() => {
    if (!activeProblemId) return undefined;
    const p = resolvedProblemsList.find(x => x.id === activeProblemId);
    return p ? p.name : undefined;
  }, [activeProblemId, resolvedProblemsList]);

  // Toggle solved
  const toggleSolved = (id: string) => {
    const isCanonical = id.startsWith('lc-') || id.startsWith('name-');
    let idsToToggle = [id];
    if (isCanonical) {
      const canonicalProb = canonicalDb.problems.find(p => p.id === id);
      if (canonicalProb) {
        idsToToggle = canonicalProb.originalIds;
      }
    }

    setSolvedIds(prev => {
      const next = new Set(prev);
      const isCurrentlySolved = idsToToggle.some(x => next.has(x));

      idsToToggle.forEach(x => {
        if (isCurrentlySolved) {
          next.delete(x);
          setSolvedDates(dates => {
            const nextDates = { ...dates };
            delete nextDates[x];
            return nextDates;
          });
        } else {
          next.add(x);
          const todayStr = new Date().toISOString().split('T')[0];
          setSolvedDates(dates => ({ ...dates, [x]: todayStr }));
          
          // Celebrate milestone or general solve
          const currentCount = next.size;
          if (currentCount % 10 === 0 && currentCount > 0) {
            showToast(`Milestone Achieved: Solved ${currentCount} problems! 🏆`, 'success');
          } else {
            showToast('Problem completed! Skill level increased. 🎉', 'success');
          }
        }
      });
      return next;
    });
  };

  // Toggle starred
  const toggleStarred = (id: string) => {
    const isCanonical = id.startsWith('lc-') || id.startsWith('name-');
    let idsToToggle = [id];
    if (isCanonical) {
      const canonicalProb = canonicalDb.problems.find(p => p.id === id);
      if (canonicalProb) {
        idsToToggle = canonicalProb.originalIds;
      }
    }

    setStarredIds(prev => {
      const next = new Set(prev);
      const isCurrentlyStarred = idsToToggle.some(x => next.has(x));

      idsToToggle.forEach(x => {
        if (isCurrentlyStarred) {
          next.delete(x);
        } else {
          next.add(x);
        }
      });
      return next;
    });
  };

  // Reset Progress Handler
  const handleResetProgress = () => {
    if (window.confirm("Are you sure you want to reset all solved logs, starred tags, and custom AI sheets?")) {
      setSolvedIds(new Set());
      setStarredIds(new Set());
      setSolvedDates({});
      showToast("Progress database reset successfully.");
    }
  };

  const showToast = (msg: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = Date.now().toString() + Math.random().toString();
    setToasts(prev => [...prev, { id, message: msg, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 2800);
  };


  // LeetCode sync handler (offline/online server proxy)
  const syncLeetCode = async (silent: boolean = false) => {
    setSyncStatus('Synchronizing solved problems...');
    setSyncStatusClass('');
    
    try {
      const cleanUrl = leetcodeSyncUrl.endsWith('/sync') ? leetcodeSyncUrl : leetcodeSyncUrl + '/sync';
      const res = await fetch(cleanUrl, {
        headers: { Accept: 'application/json' }
      });
      if (res.ok) {
        const data = await res.json();
        const entries = Array.isArray(data.solved)
          ? data.solved
          : Array.isArray(data.stat_status_pairs)
            ? data.stat_status_pairs
                .filter((pair: any) => pair && pair.status === 'ac')
                .map((pair: any) => ({
                  frontendId: pair.stat && pair.stat.frontend_question_id,
                  slug: pair.stat && pair.stat.question__title_slug,
                  title: pair.stat && pair.stat.question__title
                }))
            : [];

        const incomingSolvedIds = new Set<string>();
        entries.forEach((entry: any) => {
          const ids = resolveTrackerIdsFromLeetCode(entry);
          ids.forEach(id => incomingSolvedIds.add(id));
        });

        if (incomingSolvedIds.size > 0) {
          setSolvedIds(prev => {
            const next = new Set(prev);
            incomingSolvedIds.forEach(id => next.add(id));
            return next;
          });
          const status = `Synced ${incomingSolvedIds.size} tracker problems from LeetCode.`;
          setSyncStatus(status);
          setSyncStatusClass('ok');
          if (!silent) showToast(status);
        } else {
          const status = 'Sync Successful (0 new matches found).';
          setSyncStatus(status);
          setSyncStatusClass('ok');
          if (!silent) showToast(status);
        }
      } else {
        throw new Error(`HTTP ${res.status}`);
      }
    } catch (e: any) {
      const message = /Failed to fetch/i.test(e.message)
        ? 'Proxy offline. Start the LeetCode Sync launcher, then try again.'
        : `Sync failed: ${e.message}`;
      setSyncStatus(message);
      setSyncStatusClass('error');
      if (!silent) showToast(message);
    }
  };

  // Save credentials by sending POST request to local sync server
  const saveCredentials = async () => {
    if (!configSession && !geminiApiKey) {
      showToast('Please enter LeetCode session cookie or Gemini API Key.');
      return;
    }

    const saveBtn = document.getElementById('saveCredentialsBtn') as HTMLButtonElement | null;
    if (saveBtn) {
      saveBtn.disabled = true;
      saveBtn.textContent = 'Saving Credentials...';
    }

    const url = leetcodeSyncUrl || 'http://127.0.0.1:8787/sync';
    const baseUrl = url.replace(/\/sync$/, '');
    const configureUrl = baseUrl.endsWith('/configure') ? baseUrl : baseUrl + '/configure';

    const payload: Record<string, string> = {};
    if (configSession) payload.LEETCODE_SESSION = configSession;
    if (configCsrf) payload.LEETCODE_CSRFTOKEN = configCsrf;
    if (geminiApiKey) payload.GEMINI_API_KEY = geminiApiKey;

    try {
      const res = await fetch(configureUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (res.ok && data.success) {
        showToast('Credentials saved successfully!');
        if (saveBtn) saveBtn.textContent = 'Credentials Saved!';
        
        if (geminiApiKey) {
          localStorage.setItem('dsa_gemini_api_key', geminiApiKey);
        }
        localStorage.setItem('dsa_gemini_model', geminiModel);

        setTimeout(() => {
          setIsSettingsModalOpen(false);
          if (saveBtn) {
            saveBtn.disabled = false;
            saveBtn.textContent = 'Save Credentials & Link';
          }
        }, 1000);
      } else {
        throw new Error(data.error || 'Failed to configure');
      }
    } catch (err: any) {
      showToast('Failed to save credentials. Server is offline.');
      if (saveBtn) {
        saveBtn.disabled = false;
        saveBtn.textContent = 'Save Credentials & Link';
      }
    }
  };

  // Google Login
  const handleGoogleLogin = async () => {
    if (!supabase) {
      showToast("Supabase configuration is not active.");
      return;
    }
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin }
    });
    if (error) showToast("Login failed: " + error.message);
  };

  // Google Sign-out
  const handleSignOut = async () => {
    if (!supabase) return;
    const { error } = await supabase.auth.signOut();
    if (error) showToast("Sign out failed: " + error.message);
    else {
      setUser(null);
      showToast("Signed out successfully.");
    }
  };

  // Matrix canvas background for gatekeeper
  useEffect(() => {
    if (isDecrypted || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const dsaKeywords = ['DFS', 'BFS', 'DP', 'XOR', 'DSU', 'BST', 'KMP', 'SegmentTree', 'Dijkstra', 'Heap', 'Trie', 'PrefixSum'];
    const columns = Math.floor(width / 22);
    const streams: any[] = [];

    class Stream {
      x: number;
      y: number;
      speed: number;
      chars: any[];
      len: number;
      opacity: number;

      constructor(x: number) {
        this.x = x;
        this.y = Math.random() * -height;
        this.speed = Math.random() * 2 + 1.2;
        this.chars = [];
        this.len = Math.floor(Math.random() * 12) + 5;
        this.opacity = Math.random() * 0.35 + 0.08;

        for (let i = 0; i < this.len; i++) {
          this.chars.push({
            val: dsaKeywords[Math.floor(Math.random() * dsaKeywords.length)],
            offsetY: i * 20,
            opacityMultiplier: i / this.len,
            vx: 0,
            vy: 0
          });
        }
      }

      update() {
        this.y += this.speed;
        if (this.y > height + 300) {
          this.y = -300;
          this.speed = Math.random() * 2 + 1.2;
        }
      }

      draw() {
        ctx!.font = '12px "JetBrains Mono", monospace';
        this.chars.forEach((c) => {
          const absoluteY = this.y + c.offsetY;
          if (absoluteY < -20 || absoluteY > height + 20) return;
          const alpha = c.opacityMultiplier * this.opacity;
          if (alpha <= 0) return;
          ctx!.fillStyle = `rgba(154, 145, 138, ${alpha})`;
          ctx!.fillText(c.val, this.x, absoluteY);
        });
      }
    }

    for (let i = 0; i < columns; i++) {
      streams.push(new Stream(i * 22));
    }

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    let frameId: number;
    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      streams.forEach((s) => {
        s.update();
        s.draw();
      });
      frameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isDecrypted]);

  const launchApp = () => {
    if (isDecrypted) {
      setViewState('app');
      return;
    }
    setLaunchButtonDisabled(true);
    setBootTextLog(['$ boot dsa.boss --mode=focus']);

    const sequence = [
      '▸ Initializing core diagnostic sequence...',
      `▸ Catalog successfully indexed: ${totalProblemsCount} algorithm templates`,
      `▸ Decrypted user profile: ${solvedCount} solved items`,
      '▸ Pinging local sync server proxy (http://127.0.0.1:8787)...',
      '▸ Decrypting user keys & configurations...',
      '▸ STATUS: [■■■■■■■■■■■■■■■■■■■■] 100% COMPLETE'
    ];

    sequence.forEach((line, index) => {
      setTimeout(() => {
        setBootTextLog(prev => [...prev, line]);
      }, 300 + index * 180);
    });

    setTimeout(() => {
      setIsWarping(true);
      setTimeout(() => {
        setIsDecrypted(true);
        localStorage.setItem('dsa_boss_decrypted', 'true');
        setViewState('app');
      }, 800);
    }, 300 + sequence.length * 180 + 300);
  };

  // Render Landing Page if active view is landing
  if (viewState === 'landing') {
    return (
      <LandingPage
        bootTextLog={bootTextLog}
        launchApp={launchApp}
        launchButtonDisabled={launchButtonDisabled}
        isWarping={isWarping}
      />
    );
  }

  return (
    <AppShell
      currentTab={currentTab}
      onTabClick={(tab) => handleTabClick(tab)}
      totalProblemsCount={totalProblemsCount}
      solvedCount={solvedCount}
      easySolved={easySolved}
      mediumSolved={mediumSolved}
      hardSolved={hardSolved}
      progressPercentage={progressPercentage}
      sidebarCollapsed={sidebarCollapsed}
      toggleSidebar={toggleSidebar}
      onOpenSettings={() => setIsSettingsModalOpen(true)}
      onOpenShortcuts={() => setIsShortcutsOpen(true)}
      searchQuery={searchQuery}
      setSearchQuery={setSearchQuery}
      filterDiff={filterDiff}
      setFilterDiff={setFilterDiff}
      activeProblemId={activeProblemId}
      activeProblemName={activeProblemName}
    >
      <AnimatePresence mode="wait">
        {currentTab === 'overview' && (
          <PageWrapper key="overview">
            <Dashboard
              patterns={PATTERNS}
              curatedSheets={resolvedCuratedSheets}
              solvedIds={solvedIds}
              solvedDates={solvedDates}
              setTab={setCurrentTab}
              setActiveSectionIndex={setActiveSectionIndex}
              setActiveProblemId={setActiveProblemId}
            />
          </PageWrapper>
        )}

        {currentTab === 'ai_custom' && (
          <PageWrapper key="ai_custom">
            <AICustomSheets
              solvedIds={solvedIds}
              toggleSolved={toggleSolved}
              starredIds={starredIds}
              toggleStarred={toggleStarred}
              geminiApiKey={geminiApiKey}
              geminiModel={geminiModel}
              showToast={showToast}
              aiSheets={aiSheets}
              setAiSheets={setAiSheets}
            />
          </PageWrapper>
        )}

        {currentTab === 'coach' && (
          <PageWrapper key="coach">
            <Coach
              problems={resolvedProblemsList}
              selectedProblemId={activeProblemId}
              setSelectedProblemId={setActiveProblemId}
              solvedIds={solvedIds}
              toggleSolved={toggleSolved}
              starredIds={starredIds}
              toggleStarred={toggleStarred}
              needRevisionIds={new Set<string>()}
              toggleNeedRevision={() => {}}
              hardProblems={new Set<string>()}
              toggleHard={() => {}}
              geminiApiKey={geminiApiKey}
              geminiModel={geminiModel}
              showToast={showToast}
            />
          </PageWrapper>
        )}

        {currentTab === 'whiteboard' && (
          <PageWrapper key="whiteboard">
            <AIWhiteboard />
          </PageWrapper>
        )}

        {currentTab !== 'overview' && currentTab !== 'ai_custom' && currentTab !== 'coach' && currentTab !== 'whiteboard' && (
          <PageWrapper key={currentTab}>
            <Workspace
              title={workspaceData.title}
              sections={workspaceData.sections}
              activeSectionIndex={activeSectionIndex}
              setActiveSectionIndex={setActiveSectionIndex}
              activeProblemId={activeProblemId}
              setActiveProblemId={setActiveProblemId}
              solvedIds={solvedIds}
              toggleSolved={toggleSolved}
              starredIds={starredIds}
              toggleStarred={toggleStarred}
              searchQuery={searchQuery}
              filterDiff={filterDiff}
              geminiApiKey={geminiApiKey}
              geminiModel={geminiModel}
              showToast={showToast}
              solvedDates={solvedDates}
              layoutPreset={layoutPreset}
              setLayoutPreset={setLayoutPreset}
              isTopicView={currentTab === 'all'}
              canonicalDb={canonicalDb}
            />
          </PageWrapper>
        )}
      </AnimatePresence>

      {/* settings Modal */}
      <Modal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
        title={
          settingsTab === 'sync' ? '🔄 LeetCode Sync Settings' :
          settingsTab === 'cloud' ? '☁️ Cloud Database Settings' :
          settingsTab === 'ai' ? '🤖 Gemini AI Engine Settings' :
          '📖 Sync Setup Guide'
        }
        size="lg"
      >
        <div className="flex h-[400px] -mx-space-6 -my-space-5 overflow-hidden">
          {/* Settings Sidebar */}
          <div className="w-[200px] bg-[#09090b] border-r border-border p-space-4 flex flex-col gap-1 select-none">
            <button 
              className={`flex items-center gap-space-2 text-small text-left w-full px-space-3 py-space-2 rounded-button transition-colors outline-none cursor-pointer ${
                settingsTab === 'sync' ? 'bg-accent/10 text-accent font-bold border border-accent/20' : 'text-muted hover:text-foreground hover:bg-surface-hover'
              }`}
              onClick={() => setSettingsTab('sync')}
            >
              🔄 LeetCode Sync
            </button>
            <button 
              className={`flex items-center gap-space-2 text-small text-left w-full px-space-3 py-space-2 rounded-button transition-colors outline-none cursor-pointer ${
                settingsTab === 'cloud' ? 'bg-accent/10 text-accent font-bold border border-accent/20' : 'text-muted hover:text-foreground hover:bg-surface-hover'
              }`}
              onClick={() => setSettingsTab('cloud')}
            >
              ☁️ Cloud Sync
            </button>
            <button 
              className={`flex items-center gap-space-2 text-small text-left w-full px-space-3 py-space-2 rounded-button transition-colors outline-none cursor-pointer ${
                settingsTab === 'ai' ? 'bg-accent/10 text-accent font-bold border border-accent/20' : 'text-muted hover:text-foreground hover:bg-surface-hover'
              }`}
              onClick={() => setSettingsTab('ai')}
            >
              🤖 Gemini AI
            </button>
            <button 
              className={`flex items-center gap-space-2 text-small text-left w-full px-space-3 py-space-2 rounded-button transition-colors outline-none cursor-pointer ${
                settingsTab === 'setup' ? 'bg-accent/10 text-accent font-bold border border-accent/20' : 'text-muted hover:text-foreground hover:bg-surface-hover'
              }`}
              onClick={() => setSettingsTab('setup')}
            >
              📖 Setup Guide
            </button>
            
            <div className="mt-auto pt-space-3 border-t border-border">
              <button 
                className="w-full text-caption py-space-2 border border-border rounded-button bg-transparent text-muted hover:bg-danger/10 hover:text-danger hover:border-danger transition-colors cursor-pointer outline-none"
                onClick={handleResetProgress}
              >
                Reset Progress
              </button>
            </div>
          </div>

          {/* Settings Content */}
          <div className="flex-1 p-space-6 overflow-y-auto flex flex-col gap-space-4 bg-surface text-foreground">
            {settingsTab === 'sync' && (
              <div className="flex flex-col gap-space-4">
                <div>
                  <Input
                    label="LeetCode Local Sync URL"
                    value={leetcodeSyncUrl}
                    onChange={(e) => {
                      setLeetcodeSyncUrl(e.target.value);
                      localStorage.setItem('dsa_boss_leetcode_sync_url', e.target.value);
                    }}
                    placeholder="Proxy URL (e.g. http://127.0.0.1:8787)"
                  />
                </div>

                <div className="flex gap-space-4 items-center mt-space-2">
                  <button 
                    className="flex-1 bg-secondary text-foreground border border-border rounded-button hover:bg-surface-hover py-space-2 font-semibold text-small cursor-pointer transition-colors outline-none"
                    onClick={() => syncLeetCode(false)} 
                    type="button"
                  >
                    Sync Solved Problems
                  </button>
                  <label className="flex items-center gap-space-2 cursor-pointer select-none" htmlFor="modalAutoSyncToggle">
                    <input
                      id="modalAutoSyncToggle"
                      type="checkbox"
                      className="cursor-pointer"
                      checked={autoSyncLeetcode}
                      onChange={(e) => {
                        setAutoSyncLeetcode(e.target.checked);
                        localStorage.setItem('dsa_boss_leetcode_auto', e.target.checked ? '1' : '0');
                      }}
                    />
                    <span className="text-small text-foreground">Auto Sync stats</span>
                  </label>
                </div>

                <div className="p-space-3 bg-white/[0.01] border border-border rounded-card">
                  <div className="text-caption text-muted mb-1">Sync Connection Status</div>
                  <span className={`sync-status ${syncStatusClass} text-small font-bold`}>{syncStatus}</span>
                </div>

                <div className="flex flex-col gap-space-2 border-t border-border pt-space-4 mt-space-2">
                  <div className="text-caption text-muted font-semibold">Cookies Credentials (Saved locally to config.json):</div>
                  <Input
                    value={configSession}
                    onChange={(e) => setConfigSession(e.target.value)}
                    placeholder="LEETCODE_SESSION cookie"
                    type="password"
                  />
                  <Input
                    value={configCsrf}
                    onChange={(e) => setConfigCsrf(e.target.value)}
                    placeholder="csrftoken cookie (Optional)"
                    type="text"
                  />
                  <button
                    id="saveCredentialsBtn"
                    className="bg-accent text-accent-foreground hover:bg-accent-hover rounded-button font-bold text-small py-space-2 cursor-pointer transition-colors outline-none mt-space-2"
                    onClick={saveCredentials}
                  >
                    Save Credentials & Link
                  </button>
                </div>
              </div>
            )}

            {settingsTab === 'cloud' && (
              <div className="flex flex-col gap-space-4">
                <p className="text-small text-muted leading-relaxed m-0">
                  Synchronize your solved progress across multiple browsers and devices using our secure cloud database sync.
                </p>
                
                <div className="p-space-5 bg-white/[0.01] border border-border rounded-card flex flex-col gap-space-3">
                  <div className="text-caption text-muted font-semibold uppercase tracking-wider">Connection Status</div>
                  {authLoading ? (
                    <span className="text-small text-muted">Loading authentication state...</span>
                  ) : user ? (
                    <div className="flex flex-col gap-space-3">
                      <div className="flex items-center gap-space-2">
                        <span className="text-success text-[1.2rem]">●</span>
                        <span className="text-small font-bold text-foreground">Linked Account: {user.email}</span>
                      </div>
                      <button
                        onClick={handleSignOut}
                        className="text-caption border border-border rounded-button bg-transparent text-muted hover:bg-danger/10 hover:text-danger hover:border-danger transition-colors py-space-2 px-space-3 cursor-pointer outline-none w-fit"
                      >
                        Disconnect Cloud Sync
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-space-3">
                      <div className="flex items-center gap-space-2">
                        <span className="text-warning text-[1.2rem]">●</span>
                        <span className="text-small text-muted font-medium">Cloud Sync is Disconnected</span>
                      </div>
                      <button
                        onClick={handleGoogleLogin}
                        className="btn-premium w-fit"
                      >
                        Sign In with Google
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {settingsTab === 'ai' && (
              <div className="flex flex-col gap-space-4">
                <p className="text-small text-muted leading-relaxed m-0">
                  Configure the Gemini AI Engine credentials. These settings enable generating custom study sheets, roadmap paths, code reviews, and mentorship tips.
                </p>

                <div>
                  <Input
                    label="Gemini API Key"
                    type="password"
                    value={geminiApiKey}
                    onChange={(e) => setGeminiApiKey(e.target.value)}
                    placeholder="AIzaSy... (Enter API Key)"
                  />
                </div>

                <div className="flex flex-col gap-space-2">
                  <label className="text-caption font-semibold text-muted tracking-wide">Preferred AI Model</label>
                  <select
                    value={geminiModel}
                    onChange={(e) => setGeminiModel(e.target.value)}
                    className="input-premium bg-background text-foreground border border-border rounded-input px-space-3 py-space-2 text-small w-full outline-none focus:border-accent focus:ring-1 focus:ring-accent-border cursor-pointer"
                  >
                    <option value="gemini-2.5-flash">Gemini 2.5 Flash (Fast & Free)</option>
                    <option value="gemini-2.5-pro">Gemini 2.5 Pro (Smarter & Free)</option>
                  </select>
                </div>

                <div className="flex justify-end border-t border-border pt-space-4 mt-space-2">
                  <button
                    className="btn-premium"
                    onClick={saveCredentials}
                  >
                    Save Configuration
                  </button>
                </div>
              </div>
            )}

            {settingsTab === 'setup' && (
              <div className="flex flex-col gap-space-4 overflow-y-auto max-h-[340px] pr-space-1">
                <div className="step-card bg-white/[0.01] border border-border p-space-3 rounded-card">
                  <span className="step-num text-[10px] text-accent font-bold bg-accent-muted border border-accent-border px-1.5 py-0.5 rounded">STEP 01</span>
                  <h4 className="m-0 mt-2 text-small font-bold text-foreground">Start Local Proxy Server</h4>
                  <p className="m-0 mt-1 text-caption text-muted leading-relaxed">Open your terminal inside the project directory and run the sync proxy server:</p>
                  <pre className="bg-[#0a0909] p-space-2 rounded border border-border mt-2 overflow-x-auto"><code className="text-caption font-mono">cd backend && npm start</code></pre>
                  <p className="m-0 mt-2 text-caption text-success">Keep this server running in the background.</p>
                </div>
                
                <div className="step-card bg-white/[0.01] border border-border p-space-3 rounded-card">
                  <span className="step-num text-[10px] text-accent font-bold bg-accent-muted border border-accent-border px-1.5 py-0.5 rounded">STEP 02</span>
                  <h4 className="m-0 mt-2 text-small font-bold text-foreground">Obtain LeetCode Cookies</h4>
                  <p className="m-0 mt-1 text-caption text-muted leading-relaxed">Log in to LeetCode, open Developer Console (F12) ➔ Network tab. Reload the page, click any request, and copy the values of <code>LEETCODE_SESSION</code> and <code>csrftoken</code> from request headers.</p>
                </div>
                
                <div className="step-card bg-white/[0.01] border border-border p-space-3 rounded-card">
                  <span className="step-num text-[10px] text-accent font-bold bg-accent-muted border border-accent-border px-1.5 py-0.5 rounded">STEP 03</span>
                  <h4 className="m-0 mt-2 text-small font-bold text-foreground">Enter credentials in LeetCode Sync Tab</h4>
                  <p className="m-0 mt-1 text-caption text-muted leading-relaxed">Go back to the <b>LeetCode Sync</b> settings tab inside this modal, paste your LEETCODE_SESSION, and click <b>Save Credentials</b>.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </Modal>

      {/* Keyboard Shortcuts Modal */}
      <Modal
        isOpen={isShortcutsOpen}
        onClose={() => setIsShortcutsOpen(false)}
        title="⌨️ Keyboard Shortcuts Matrix"
        size="sm"
      >
        <div className="flex flex-col gap-space-2">
          <div className="flex justify-between items-center border-b border-white/[0.03] pb-2">
            <span className="text-caption text-muted">Focus search input</span>
            <div className="flex gap-1">
              <kbd className="bg-white/[0.06] border border-white/10 rounded px-1.5 py-0.5 text-[11px] font-mono text-foreground">/</kbd>
              <span className="text-caption text-muted">or</span>
              <kbd className="bg-white/[0.06] border border-white/10 rounded px-1.5 py-0.5 text-[11px] font-mono text-foreground">Ctrl</kbd>
              <kbd className="bg-white/[0.06] border border-white/10 rounded px-1.5 py-0.5 text-[11px] font-mono text-foreground">K</kbd>
            </div>
          </div>
          <div className="flex justify-between items-center border-b border-white/[0.03] pb-2">
            <span className="text-caption text-muted">Toggle this shortcuts cheat sheet</span>
            <div className="flex gap-1">
              <kbd className="bg-white/[0.06] border border-white/10 rounded px-1.5 py-0.5 text-[11px] font-mono text-foreground">Shift</kbd>
              <kbd className="bg-white/[0.06] border border-white/10 rounded px-1.5 py-0.5 text-[11px] font-mono text-foreground">?</kbd>
            </div>
          </div>
          <div className="flex justify-between items-center border-b border-white/[0.03] pb-2">
            <span className="text-caption text-muted">Close settings / modal / collapse drawer</span>
            <div className="flex gap-1">
              <kbd className="bg-white/[0.06] border border-white/10 rounded px-1.5 py-0.5 text-[11px] font-mono text-foreground">Esc</kbd>
            </div>
          </div>
          <div className="flex justify-between items-center border-b border-white/[0.03] pb-2">
            <span className="text-caption text-muted">Select tabs overview to coach</span>
            <div className="flex gap-1">
              <kbd className="bg-white/[0.06] border border-white/10 rounded px-1.5 py-0.5 text-[11px] font-mono text-foreground">Alt</kbd>
              <kbd className="bg-white/[0.06] border border-white/10 rounded px-1.5 py-0.5 text-[11px] font-mono text-foreground">1-9</kbd>
            </div>
          </div>
          <div className="flex justify-between items-center border-b border-white/[0.03] pb-2">
            <span className="text-caption text-muted">Navigate active problems checklist</span>
            <div className="flex gap-1">
              <kbd className="bg-white/[0.06] border border-white/10 rounded px-1.5 py-0.5 text-[11px] font-mono text-foreground">▲</kbd>
              <kbd className="bg-white/[0.06] border border-white/10 rounded px-1.5 py-0.5 text-[11px] font-mono text-foreground">▼</kbd>
              <span className="text-caption text-muted">or</span>
              <kbd className="bg-white/[0.06] border border-white/10 rounded px-1.5 py-0.5 text-[11px] font-mono text-foreground">j</kbd>
              <kbd className="bg-white/[0.06] border border-white/10 rounded px-1.5 py-0.5 text-[11px] font-mono text-foreground">k</kbd>
            </div>
          </div>
          <div className="flex justify-between items-center border-b border-white/[0.03] pb-2">
            <span className="text-caption text-muted">Toggle problem solved status</span>
            <div className="flex gap-1">
              <kbd className="bg-white/[0.06] border border-white/10 rounded px-1.5 py-0.5 text-[11px] font-mono text-foreground">c</kbd>
              <span className="text-caption text-muted">or</span>
              <kbd className="bg-white/[0.06] border border-white/10 rounded px-1.5 py-0.5 text-[11px] font-mono text-foreground">x</kbd>
            </div>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-caption text-muted">Toggle problem starred status</span>
            <div className="flex gap-1">
              <kbd className="bg-white/[0.06] border border-white/10 rounded px-1.5 py-0.5 text-[11px] font-mono text-foreground">s</kbd>
            </div>
          </div>
        </div>
      </Modal>

      {/* Premium Toasts Rendering */}
      <div className="toast-stack fixed bottom-space-6 right-space-6 flex flex-col gap-space-2 z-[9999] pointer-events-none">
        <AnimatePresence>
          {toasts.map(toast => (
            <Toast
              key={toast.id}
              message={toast.message}
              type={toast.type}
              onClose={() => setToasts(prev => prev.filter(t => t.id !== toast.id))}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Command Palette */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onSelectTab={(tab) => handleTabClick(tab)}
        onSelectProblem={(sectIdx, probId) => {
          setActiveSectionIndex(sectIdx);
          setActiveProblemId(probId);
        }}
        onSelectPreset={(preset) => {
          setLayoutPreset(preset);
          localStorage.setItem('dsa_layout_preset', preset);
        }}
        onOpenSettings={() => setIsSettingsModalOpen(true)}
      />
    </AppShell>
  );
}
