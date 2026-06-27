import { useState, useEffect, useMemo, useRef } from 'react';
import type { ProblemItem, Problem } from './data/dsaData';
import {
  PROBLEM_LINKS,
  PATTERNS,
  PRATYUSH_SECTIONS,
  CURATED_SHEET_SOURCES,
} from './data/dsaData';
import { Dashboard } from './components/Dashboard';
import { Workspace } from './components/Workspace';
import { AICustomSheets } from './components/AICustomSheets';
import { Coach } from './components/Coach';
import { supabase } from './supabase';
import { 
  LayoutDashboard, 
  Layers, 
  GraduationCap, 
  ListTodo, 
  Star, 
  HelpCircle, 
  Sparkles, 
  Brain 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function App() {
  // Navigation & Boot States
  const [isDecrypted, setIsDecrypted] = useState<boolean>(true);
  const [currentTab, setCurrentTab] = useState<string>('overview');
  
  // Scramble / Decrypt effect states on boot
  const [bootTextLog, setBootTextLog] = useState<string[]>([]);
  const [isWarping, setIsWarping] = useState(false);
  const [launchButtonText, setLaunchButtonText] = useState('[ Access Core Matrix ]');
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
    return [...PATTERNS.flatMap(p => p.problems), ...PRATYUSH_SECTIONS.flatMap(s => s.problems)];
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
    const raw = String(ref || '').trim();
    if (!raw) return null;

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
      }

      if (e.key === '?' && e.shiftKey && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        e.preventDefault();
        setIsShortcutsOpen(prev => !prev);
      }

      if (e.altKey && !isNaN(Number(e.key))) {
        const num = Number(e.key);
        const tabs = ['overview', 'all', 'a2z', 'neetcode150', 'starred', 'unsolved', 'pratyush', 'ai_custom', 'coach'];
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
    let sections: { title: string; problems: ProblemItem[] }[] = [];
    let title = '';

    if (currentTab === 'all') {
      sections = PATTERNS.map(p => ({ title: p.name, problems: p.problems }));
      title = 'General Patterns';
    } else if (currentTab === 'a2z' || currentTab === 'neetcode150') {
      const sheet = resolvedCuratedSheets.find(s => s.id === currentTab);
      if (sheet) {
        sections = sheet.sections;
        title = sheet.name;
      }
    } else if (currentTab === 'pratyush') {
      sections = PRATYUSH_SECTIONS.map(s => ({ title: s.name, problems: s.problems }));
      title = 'Padho with Pratyush';
    } else if (currentTab === 'starred') {
      const unique: ProblemItem[] = [];
      const seen = new Set<string>();
      allTrackerProblems.forEach(p => {
        if (starredIds.has(p.id) && !seen.has(p.id)) {
          seen.add(p.id);
          unique.push(p);
        }
      });
      sections = [{ title: 'Starred Problems', problems: unique }];
      title = 'Quick Views';
    } else if (currentTab === 'unsolved') {
      const unique: ProblemItem[] = [];
      const seen = new Set<string>();
      allTrackerProblems.forEach(p => {
        if (!solvedIds.has(p.id) && !seen.has(p.id)) {
          seen.add(p.id);
          unique.push(p);
        }
      });
      sections = [{ title: 'Unsolved Problems', problems: unique }];
      title = 'Quick Views';
    }

    return { sections, title };
  }, [currentTab, resolvedCuratedSheets, allTrackerProblems, solvedIds, starredIds]);

  // Overall Statistics for visual progress bar
  const totalProblemsCount = allTrackerProblems.length;
  const solvedCount = useMemo(() => {
    return allTrackerProblems.filter(p => solvedIds.has(p.id)).length;
  }, [allTrackerProblems, solvedIds]);
  const progressPercentage = totalProblemsCount > 0 ? Math.round((solvedCount / totalProblemsCount) * 100) : 0;

  const easySolved = resolvedProblemsList.filter(p => p.diff === 'Easy' && solvedIds.has(p.id)).length;
  const mediumSolved = resolvedProblemsList.filter(p => p.diff === 'Medium' && solvedIds.has(p.id)).length;
  const hardSolved = resolvedProblemsList.filter(p => p.diff === 'Hard' && solvedIds.has(p.id)).length;

  // Toggle solved
  const toggleSolved = (id: string) => {
    setSolvedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        setSolvedDates(dates => {
          const nextDates = { ...dates };
          delete nextDates[id];
          return nextDates;
        });
      } else {
        next.add(id);
        const todayStr = new Date().toISOString().split('T')[0];
        setSolvedDates(dates => ({ ...dates, [id]: todayStr }));
      }
      return next;
    });
  };

  // Toggle starred
  const toggleStarred = (id: string) => {
    setStarredIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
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

  // Terminal logging boot steps typing effect
  useEffect(() => {
    if (isDecrypted) return;
    const stats = {
      solved: solvedCount,
      starred: starredIds.size,
      total: totalProblemsCount
    };
    const sequence = [
      '$ boot dsa.boss --mode=focus',
      '▸ Initializing core diagnostic sequence...',
      `▸ Catalog successfully indexed: ${stats.total} algorithm templates`,
      `▸ Decrypted user profile: ${stats.solved} solved, ${stats.starred} starred items`,
      '▸ Pinging local sync server proxy (http://127.0.0.1:8787)...'
    ];

    const timeouts: number[] = [];
    setBootTextLog([]);

    sequence.forEach((line, index) => {
      const t = window.setTimeout(() => {
        setBootTextLog(prev => [...prev, line]);
      }, 300 + index * 250);
      timeouts.push(t);
    });

    const pingTimeout = window.setTimeout(() => {
      fetch('http://127.0.0.1:8787/sync')
        .then((res) => {
          if (res.ok || res.status === 400 || res.status === 401) {
            setBootTextLog(prev => [...prev, '▸ Local sync proxy: ONLINE (authentication token detected)']);
          } else {
            setBootTextLog(prev => [...prev, '▸ Local sync proxy: OFFLINE (run node sync-server.js to start)']);
          }
        })
        .catch(() => {
          setBootTextLog(prev => [...prev, '▸ Local sync proxy: OFFLINE (run node sync-server.js to start)']);
        });
    }, 300 + sequence.length * 250);
    timeouts.push(pingTimeout);

    return () => {
      timeouts.forEach(clearTimeout);
    };
  }, [isDecrypted, solvedCount, starredIds.size, totalProblemsCount]);

  const launchApp = () => {
    setLaunchButtonDisabled(true);
    setLaunchButtonText('[ DECRYPTING CORE DATAFEED... ]');
    setIsWarping(true);

    setTimeout(() => {
      setIsDecrypted(true);
      localStorage.setItem('dsa_boss_decrypted', 'true');
    }, 900);
  };

  // Render Gatekeeper screen if not decrypted
  if (!isDecrypted) {
    return (
      <div className={`gatekeeper ${isWarping ? 'fade-out' : ''}`}>
        <canvas ref={canvasRef} style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1, pointerEvents: 'none', opacity: 0.15 }} />
        <div className="bg-grid" />
        <div className="terminal-box" id="terminalBox" style={{ transform: isWarping ? 'scale(0.8) rotateX(15deg)' : 'none', opacity: isWarping ? 0 : 1 }}>
          <div className="terminal-header">
            <div className="terminal-dots">
              <div className="terminal-dot r" />
              <div className="terminal-dot y" />
              <div className="terminal-dot g" />
            </div>
            <div className="terminal-title">dsa.boss // boot_loader.sh</div>
            <div />
          </div>
          <div className="terminal-content">
            {bootTextLog.filter(Boolean).map((line, idx) => (
              <p key={idx} className="terminal-line printed" style={{ color: line.startsWith('$') ? '#3b82f6' : (line.includes('ONLINE') ? '#10b981' : (line.includes('OFFLINE') ? '#f59e0b' : 'var(--muted)')) }}>
                {line}
              </p>
            ))}
          </div>
          <button
            className="launch-btn"
            id="launchBtn"
            onClick={launchApp}
            disabled={launchButtonDisabled}
            style={{ cursor: 'pointer', background: 'transparent', border: '1px solid rgba(59, 130, 246, 0.4)', borderRadius: '6px', color: 'var(--text)', padding: '10px', fontFamily: 'inherit', fontWeight: 'bold', fontSize: '0.8rem', transition: 'all 0.2s ease' }}
          >
            {launchButtonText}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`app-layout active ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      <style dangerouslySetInnerHTML={{ __html: `
        .settings-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(0, 0, 0, 0.75);
          backdrop-filter: blur(8px);
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .settings-modal {
          background: var(--card);
          border: 1px solid var(--border-muted);
          border-radius: var(--radius-lg);
          width: 100%;
          max-width: 680px;
          height: 480px;
          display: flex;
          box-shadow: var(--shadow-elevated);
          overflow: hidden;
        }
        .settings-sidebar {
          width: 200px;
          background: #09090b;
          border-right: 1px solid var(--border-muted);
          padding: var(--space-6) var(--space-4);
          display: flex;
          flex-direction: column;
          gap: var(--space-1);
        }
        .settings-tab-btn {
          background: transparent;
          border: none;
          color: var(--muted);
          font-size: var(--font-small);
          padding: var(--space-2) var(--space-3);
          text-align: left;
          border-radius: var(--radius-sm);
          cursor: pointer;
          transition: all 180ms ease;
          display: flex;
          align-items: center;
          gap: var(--space-2);
        }
        .settings-tab-btn:hover {
          color: var(--foreground);
          background: rgba(255, 255, 255, 0.02);
        }
        .settings-tab-btn.active {
          color: var(--foreground) !important;
          background: rgba(99, 102, 241, 0.08) !important;
          border: 1px solid rgba(99, 102, 241, 0.15);
          font-weight: 600;
        }
        .settings-content {
          flex: 1;
          padding: var(--space-7);
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: var(--space-5);
        }

        @media (max-width: 640px) {
          .settings-modal {
            flex-direction: column !important;
            height: 90vh !important;
            max-height: 520px !important;
            width: calc(100% - 32px) !important;
            margin: auto !important;
          }
          .settings-sidebar {
            width: 100% !important;
            height: auto !important;
            border-right: none !important;
            border-bottom: 1px solid var(--border-muted) !important;
            flex-direction: row !important;
            overflow-x: auto !important;
            padding: var(--space-2) var(--space-4) !important;
            gap: var(--space-2) !important;
            white-space: nowrap !important;
          }
          .settings-sidebar div:first-child {
            display: none !important;
          }
          .settings-sidebar div:last-child {
            margin-top: 0 !important;
            border-top: none !important;
            padding: 0 !important;
            display: flex !important;
            align-items: center !important;
          }
          .settings-tab-btn {
            padding: var(--space-2) var(--space-3) !important;
            white-space: nowrap !important;
          }
          .settings-content {
            padding: var(--space-4) !important;
            flex: 1 !important;
          }
        }

        /* Stateful premium toast alerts stack styling */
        .toast-stack {
          position: fixed;
          bottom: 24px;
          right: 24px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          z-index: 9999;
          pointer-events: none;
        }
        .toast-item {
          pointer-events: auto;
          background: rgba(18, 18, 21, 0.85);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-left: 4px solid var(--accent);
          border-radius: 12px;
          padding: 12px 18px;
          min-width: 290px;
          max-width: 400px;
          display: flex;
          align-items: center;
          gap: 12px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
          color: var(--foreground);
          font-size: 13px;
        }
        .toast-item.success {
          border-left-color: #10b981;
        }
        .toast-item.error {
          border-left-color: #ef4444;
        }
        .toast-item.info {
          border-left-color: var(--accent);
        }

        /* Keyboard Shortcuts Modal styling */
        .shortcuts-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(0, 0, 0, 0.8);
          backdrop-filter: blur(6px);
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .shortcuts-modal {
          background: var(--card);
          border: 1px solid var(--border-muted);
          border-radius: var(--radius-lg);
          width: 100%;
          max-width: 480px;
          padding: 24px;
          box-shadow: var(--shadow-elevated);
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .shortcut-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid rgba(255, 255, 255, 0.03);
          padding-bottom: 10px;
        }
        .shortcut-row:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }
        .shortcut-label {
          font-size: 13px;
          color: var(--muted);
        }
        .shortcut-keys {
          display: flex;
          gap: 4px;
        }
        .shortcut-key {
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 4px;
          padding: 2px 6px;
          font-size: 11px;
          font-family: 'JetBrains Mono', monospace;
          color: var(--foreground);
          box-shadow: 0 1px 0 rgba(0, 0, 0, 0.2);
        }

        /* Shimmering pulse skeletons */
        .skeleton-pulse {
          background: linear-gradient(90deg, rgba(255,255,255,0.015) 25%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.015) 75%);
          background-size: 200% 100%;
          animation: skeleton-shimmer 1.5s infinite;
          border-radius: 4px;
        }
        @keyframes skeleton-shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }

        /* Responsive checklist drawer styling */
        @media (max-width: 1023px) {
          .workspace-container {
            flex-direction: column !important;
            overflow-y: auto !important;
          }
          .learning-panel {
            width: 100% !important;
            border-left: none !important;
            border-top: 1px solid var(--border) !important;
            height: auto !important;
            min-height: 480px;
          }
          .resize-gutter {
            display: none !important;
          }
        }
      `}} />
      {/* Mobile Sidebar Backdrop Overlay */}
      <div className="sidebar-overlay" onClick={() => setSidebarCollapsed(true)} />

      {/* ─── Sidebar Navigation ─── */}
      <aside className="sidebar">
        <div className="sidebar-brand-row" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px' }}>
          <div className="logo" style={{ marginBottom: 0 }}>
            dsa<span>.boss</span>
          </div>
          <button className="sidebar-collapse-btn" onClick={toggleSidebar} title="Collapse Sidebar">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>
        </div>

        <nav className="nav-tabs" id="navTabs">
          <style dangerouslySetInnerHTML={{ __html: `
            .sidebar .nav-tab {
              display: flex !important;
              align-items: center !important;
              justify-content: space-between !important;
              font-size: 0.82rem !important;
              padding: 8px 12px !important;
              border-radius: 8px !important;
              margin-bottom: 4px !important;
              transition: all 0.2s ease !important;
              border-left: none !important;
              cursor: pointer !important;
              user-select: none !important;
              color: var(--muted) !important;
            }
            .sidebar .nav-tab:hover {
              color: var(--text) !important;
              background: var(--surface-hover) !important;
            }
            .sidebar .nav-tab.active {
              background: rgba(255, 255, 255, 0.05) !important;
              color: var(--text) !important;
              font-weight: 600 !important;
              border-left: 3px solid var(--accent) !important;
              border-radius: 0 8px 8px 0 !important;
              box-shadow: inset 2px 0 8px rgba(59, 130, 246, 0.05) !important;
            }
            .sidebar .nav-tab-icon {
              opacity: 0.65;
              transition: opacity 0.2s ease;
              flex-shrink: 0;
            }
            .sidebar .nav-tab:hover .nav-tab-icon,
            .sidebar .nav-tab.active .nav-tab-icon {
              opacity: 1;
            }
          `}} />
          <div className={`nav-tab ${currentTab === 'overview' ? 'active' : ''}`} onClick={() => handleTabClick('overview', false)}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <LayoutDashboard className="nav-tab-icon" size={14} />
              <span>Overview</span>
            </div>
          </div>
          <div className={`nav-tab ${currentTab === 'all' ? 'active' : ''}`} onClick={() => handleTabClick('all')}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Layers className="nav-tab-icon" size={14} />
              <span>All Problems</span>
            </div>
            <span className="count-badge">{totalProblemsCount}</span>
          </div>
          <div className={`nav-tab ${currentTab === 'a2z' ? 'active' : ''}`} onClick={() => handleTabClick('a2z')}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <GraduationCap className="nav-tab-icon" size={14} />
              <span>A2Z Sheet</span>
            </div>
          </div>
          <div className={`nav-tab ${currentTab === 'neetcode150' ? 'active' : ''}`} onClick={() => handleTabClick('neetcode150')}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <ListTodo className="nav-tab-icon" size={14} />
              <span>NeetCode 150</span>
            </div>
          </div>
          <div className={`nav-tab ${currentTab === 'starred' ? 'active' : ''}`} onClick={() => handleTabClick('starred')}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Star className="nav-tab-icon" size={14} />
              <span>Starred</span>
            </div>
          </div>
          <div className={`nav-tab ${currentTab === 'unsolved' ? 'active' : ''}`} onClick={() => handleTabClick('unsolved')}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <HelpCircle className="nav-tab-icon" size={14} />
              <span>Unsolved</span>
            </div>
          </div>
          <div className={`nav-tab ${currentTab === 'pratyush' ? 'active' : ''}`} style={{ color: 'var(--accent3)' }} onClick={() => handleTabClick('pratyush')}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <GraduationCap className="nav-tab-icon" size={14} />
              <span>Pratyush Sheet</span>
            </div>
          </div>
          <div className={`nav-tab ${currentTab === 'ai_custom' ? 'active' : ''}`} style={{ color: 'var(--accent)', fontWeight: 600, borderTop: '1px dashed var(--border)', marginTop: '6px', paddingTop: '10px' }} onClick={() => handleTabClick('ai_custom', false)}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Sparkles className="nav-tab-icon" size={14} />
              <span>AI Custom Sheets</span>
            </div>
          </div>
          <div className={`nav-tab ${currentTab === 'coach' ? 'active' : ''}`} style={{ color: '#8b5cf6', fontWeight: 600, borderTop: '1px dashed var(--border)', marginTop: '2px', paddingTop: '6px' }} onClick={() => handleTabClick('coach', false)}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Brain className="nav-tab-icon" size={14} />
              <span>AI DSA Coach</span>
            </div>
          </div>
        </nav>

        <div className="sidebar-footer" style={{ borderTop: '1px solid var(--border)', padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <button 
            onClick={() => setIsSettingsModalOpen(true)}
            style={{
              width: '100%',
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid var(--border)',
              borderRadius: '6px',
              color: 'var(--text)',
              padding: '8px 12px',
              fontSize: '0.8rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              cursor: 'pointer',
              transition: 'background 0.2s ease'
            }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3"/>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
            </svg>
            ⚙️ Settings & Configuration
          </button>
          <button 
            onClick={() => setIsShortcutsOpen(true)}
            style={{
              width: '100%',
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid var(--border)',
              borderRadius: '6px',
              color: 'var(--text)',
              padding: '8px 12px',
              fontSize: '0.8rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              cursor: 'pointer',
              transition: 'background 0.2s ease'
            }}
          >
            ⌨️ Keyboard Shortcuts
          </button>
        </div>
      </aside>

      {/* ─── Right Panel / Wrapper ─── */}
      <div className="content-wrapper">
        <header className="top-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
            <button className="header-sidebar-toggle" id="headerSidebarToggle" onClick={toggleSidebar} title="Toggle Sidebar">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                <line x1="9" y1="3" x2="9" y2="21"/>
              </svg>
            </button>
            <div className="search-wrapper" style={{ width: '100%', maxWidth: '320px' }}>
              <input
                className="search-box"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search problem or tag..."
                type="text"
              />
            </div>
          </div>

          <div className="header-actions">
            <div className="difficulty-filters">
              <button className={`filter-btn easy ${filterDiff === 'Easy' ? 'active' : ''}`} onClick={() => setFilterDiff(filterDiff === 'Easy' ? null : 'Easy')}>Easy</button>
              <button className={`filter-btn medium ${filterDiff === 'Medium' ? 'active' : ''}`} onClick={() => setFilterDiff(filterDiff === 'Medium' ? null : 'Medium')}>Medium</button>
              <button className={`filter-btn hard ${filterDiff === 'Hard' ? 'active' : ''}`} onClick={() => setFilterDiff(filterDiff === 'Hard' ? null : 'Hard')}>Hard</button>
            </div>

            <div className="global-stats">
              <div className="stat-pill">
                <span>Solved</span>
                <span className="num" id="statTotal">{solvedCount}/{totalProblemsCount}</span>
              </div>
              <div className="stat-pill"><span className="num easy">{easySolved}</span><span>Easy</span></div>
              <div className="stat-pill"><span className="num med">{mediumSolved}</span><span>Med</span></div>
              <div className="stat-pill"><span className="num hard">{hardSolved}</span><span>Hard</span></div>
              <div className="stat-pill highlight"><span className="num">{progressPercentage}%</span></div>
            </div>
          </div>
        </header>

        {/* Global Progress Bar */}
        <div className="global-progress-bar">
          <div className="global-progress-fill" style={{ width: `${progressPercentage}%` }} />
        </div>

        {/* Main tabs routing */}
        <main className="main-content">
          {currentTab === 'overview' && (
            <Dashboard
              patterns={PATTERNS}
              curatedSheets={resolvedCuratedSheets}
              solvedIds={solvedIds}
              solvedDates={solvedDates}
              setTab={setCurrentTab}
              setActiveSectionIndex={setActiveSectionIndex}
              setActiveProblemId={setActiveProblemId}
            />
          )}

          {currentTab === 'ai_custom' && (
            <AICustomSheets
              solvedIds={solvedIds}
              toggleSolved={toggleSolved}
              starredIds={starredIds}
              toggleStarred={toggleStarred}
              geminiApiKey={geminiApiKey}
              geminiModel={geminiModel}
              showToast={showToast}
            />
          )}

          {currentTab === 'coach' && (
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
          )}

          {currentTab !== 'overview' && currentTab !== 'ai_custom' && currentTab !== 'coach' && (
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
            />
          )}
        </main>
      </div>

      <AnimatePresence>
        {isSettingsModalOpen && (
          <motion.div 
            className="settings-modal-overlay" 
            onClick={() => setIsSettingsModalOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div 
              className="settings-modal" 
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <div className="settings-sidebar">
                <div style={{ fontSize: '10px', color: 'var(--muted-foreground)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 'var(--space-3)', paddingLeft: 'var(--space-3)' }}>Configuration</div>
                <button className={`settings-tab-btn ${settingsTab === 'sync' ? 'active' : ''}`} onClick={() => setSettingsTab('sync')}>🔄 LeetCode Sync</button>
                <button className={`settings-tab-btn ${settingsTab === 'cloud' ? 'active' : ''}`} onClick={() => setSettingsTab('cloud')}>☁️ Cloud Database</button>
                <button className={`settings-tab-btn ${settingsTab === 'ai' ? 'active' : ''}`} onClick={() => setSettingsTab('ai')}>🤖 Gemini AI Engine</button>
                <button className={`settings-tab-btn ${settingsTab === 'setup' ? 'active' : ''}`} onClick={() => setSettingsTab('setup')}>📖 Setup Guide</button>
                <div style={{ marginTop: 'auto', padding: 'var(--space-3) var(--space-3) 0 var(--space-3)', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                  <button className="reset-btn" onClick={handleResetProgress} style={{ width: '100%', fontSize: '11px', padding: 'var(--space-2)' }}>Reset Progress</button>
                </div>
              </div>

              <div className="settings-content">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: 'var(--space-3)', marginBottom: 'var(--space-3)' }}>
                  <h3 style={{ margin: 0, fontSize: 'var(--font-h3)', color: 'var(--foreground)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                    {settingsTab === 'sync' && '🔄 LeetCode Sync Settings'}
                    {settingsTab === 'cloud' && '☁️ Cloud Database Settings'}
                    {settingsTab === 'ai' && '🤖 Gemini AI Engine Settings'}
                    {settingsTab === 'setup' && '📖 Sync Setup Guide'}
                  </h3>
                  <button onClick={() => setIsSettingsModalOpen(false)} style={{ background: 'transparent', border: 'none', color: 'var(--muted)', cursor: 'pointer', fontSize: 'var(--font-h3)' }}>✕</button>
                </div>

                {settingsTab === 'sync' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                    <div>
                      <label style={{ fontSize: 'var(--font-caption)', color: 'var(--muted)', display: 'block', marginBottom: 'var(--space-2)' }}>LeetCode Local Sync URL</label>
                      <input
                        className="sync-input"
                        value={leetcodeSyncUrl}
                        onChange={(e) => {
                          setLeetcodeSyncUrl(e.target.value);
                          localStorage.setItem('dsa_boss_leetcode_sync_url', e.target.value);
                        }}
                        placeholder="Proxy URL (e.g. http://127.0.0.1:8787)"
                        type="text"
                        style={{ width: '100%', boxSizing: 'border-box' }}
                      />
                    </div>

                    <div style={{ display: 'flex', gap: 'var(--space-4)', alignItems: 'center' }}>
                      <button className="sync-btn" onClick={() => syncLeetCode(false)} type="button" style={{ flex: 1 }}>Sync Solved Problems</button>
                      <label className="sync-toggle" htmlFor="modalAutoSyncToggle" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', cursor: 'pointer' }}>
                        <input
                          id="modalAutoSyncToggle"
                          type="checkbox"
                          checked={autoSyncLeetcode}
                          onChange={(e) => {
                            setAutoSyncLeetcode(e.target.checked);
                            localStorage.setItem('dsa_boss_leetcode_auto', e.target.checked ? '1' : '0');
                          }}
                        />
                        <span className="toggle-track" />
                        <span style={{ fontSize: 'var(--font-small)', color: 'var(--foreground)' }}>Auto Sync solved stats</span>
                      </label>
                    </div>

                    <div style={{ padding: 'var(--space-3)', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-muted)', borderRadius: 'var(--radius-sm)' }}>
                      <div style={{ fontSize: 'var(--font-caption)', color: 'var(--muted)', marginBottom: 'var(--space-1)' }}>Sync Connection Status</div>
                      <span className={`sync-status ${syncStatusClass}`} style={{ fontSize: 'var(--font-small)', fontWeight: 'bold' }}>{syncStatus}</span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 'var(--space-4)' }}>
                      <div style={{ fontSize: 'var(--font-caption)', color: 'var(--muted)' }}>Cookies Credentials (Saved locally to config.json):</div>
                      <input
                        className="sync-input"
                        value={configSession}
                        onChange={(e) => setConfigSession(e.target.value)}
                        placeholder="LEETCODE_SESSION cookie"
                        type="password"
                        style={{ width: '100%', boxSizing: 'border-box' }}
                      />
                      <input
                        className="sync-input"
                        value={configCsrf}
                        onChange={(e) => setConfigCsrf(e.target.value)}
                        placeholder="csrftoken cookie (Optional)"
                        type="text"
                        style={{ width: '100%', boxSizing: 'border-box' }}
                      />
                      <button
                        id="saveCredentialsBtn"
                        className="sync-btn"
                        onClick={saveCredentials}
                        style={{ marginTop: 'var(--space-1)' }}
                      >
                        Save Credentials
                      </button>
                    </div>
                  </div>
                )}

                {settingsTab === 'cloud' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                    <p style={{ fontSize: 'var(--font-small)', color: 'var(--muted)', lineHeight: 1.4, margin: 0 }}>
                      Synchronize your solved progress across multiple browsers and devices using our secure cloud database sync.
                    </p>
                    
                    <div style={{ padding: 'var(--space-5)', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-muted)', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                      <div style={{ fontSize: 'var(--font-caption)', color: 'var(--muted)' }}>Connection Status</div>
                      {authLoading ? (
                        <span style={{ fontSize: 'var(--font-small)', color: 'var(--muted)' }}>Loading authentication state...</span>
                      ) : user ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                            <span style={{ color: '#10b981', fontSize: '1.2rem' }}>●</span>
                            <span style={{ fontSize: 'var(--font-small)', fontWeight: 'bold', color: 'var(--foreground)' }}>Linked Account: {user.email}</span>
                          </div>
                          <button
                            onClick={handleSignOut}
                            className="reset-btn"
                            style={{ padding: 'var(--space-2) var(--space-3)', fontSize: 'var(--font-caption)', border: '1px solid rgba(239, 68, 68, 0.2)', color: 'var(--hard)', width: 'fit-content' }}
                          >
                            Disconnect Cloud Sync
                          </button>
                        </div>
                      ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                            <span style={{ color: '#f59e0b', fontSize: '1.2rem' }}>●</span>
                            <span style={{ fontSize: 'var(--font-small)', color: 'var(--muted)' }}>Cloud Sync is Disconnected</span>
                          </div>
                          <button
                            onClick={handleGoogleLogin}
                            className="sync-btn"
                            style={{ background: 'var(--accent)', border: '1px solid var(--accent)', fontSize: 'var(--font-small)', padding: 'var(--space-2) var(--space-4)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)', width: 'fit-content' }}
                          >
                            Sign In with Google
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {settingsTab === 'ai' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                    <p style={{ fontSize: 'var(--font-small)', color: 'var(--muted)', lineHeight: 1.4, margin: 0 }}>
                      Configure the Gemini AI Engine credentials. These settings enable generating custom study sheets, roadmap paths, code reviews, and mentorship tips.
                    </p>

                    <div>
                      <label style={{ fontSize: 'var(--font-caption)', color: 'var(--muted)', display: 'block', marginBottom: 'var(--space-2)' }}>Gemini API Key</label>
                      <input
                        type="password"
                        value={geminiApiKey}
                        onChange={(e) => setGeminiApiKey(e.target.value)}
                        placeholder="AIzaSy... (Enter API Key)"
                        className="sync-input"
                        style={{ width: '100%', boxSizing: 'border-box' }}
                      />
                    </div>

                    <div>
                      <label style={{ fontSize: 'var(--font-caption)', color: 'var(--muted)', display: 'block', marginBottom: 'var(--space-2)' }}>Preferred AI Model</label>
                      <select
                        value={geminiModel}
                        onChange={(e) => setGeminiModel(e.target.value)}
                        className="sync-input"
                        style={{ background: 'var(--bg)', color: 'var(--foreground)', border: '1px solid var(--border)', padding: 'var(--space-2)', width: '100%', boxSizing: 'border-box', cursor: 'pointer' }}
                      >
                        <option value="gemini-2.5-flash">Gemini 2.5 Flash (Fast & Free)</option>
                        <option value="gemini-2.5-pro">Gemini 2.5 Pro (Smarter & Free)</option>
                      </select>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 'var(--space-4)' }}>
                      <button
                        className="sync-btn"
                        onClick={saveCredentials}
                        style={{ width: 'fit-content' }}
                      >
                        Save Configuration
                      </button>
                    </div>
                  </div>
                )}

                {settingsTab === 'setup' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', overflowY: 'auto', maxHeight: '350px', paddingRight: 'var(--space-2)' }}>
                    <div className="step-card" style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid var(--border-muted)', padding: 'var(--space-3)', borderRadius: 'var(--radius-sm)' }}>
                      <span className="step-num" style={{ fontSize: '10px', color: 'var(--accent)', fontWeight: 'bold' }}>STEP 01</span>
                      <h4 style={{ margin: 'var(--space-1) 0', fontSize: 'var(--font-small)' }}>Start Local Proxy Server</h4>
                      <p style={{ margin: 0, fontSize: 'var(--font-caption)', color: 'var(--muted)', lineHeight: 1.4 }}>Open your terminal inside the project directory and run the sync proxy server:</p>
                      <pre style={{ background: '#0a0909', padding: 'var(--space-2)', borderRadius: '4px', marginTop: 'var(--space-2)', border: '1px solid var(--border)', overflowX: 'auto' }}><code style={{ fontSize: 'var(--font-caption)', fontFamily: 'monospace' }}>cd backend && npm start</code></pre>
                      <p style={{ margin: 'var(--space-1) 0 0 0', fontSize: '11px', color: 'var(--easy)' }}>Keep this server running in the background.</p>
                    </div>
                    
                    <div className="step-card" style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid var(--border-muted)', padding: 'var(--space-3)', borderRadius: 'var(--radius-sm)' }}>
                      <span className="step-num" style={{ fontSize: '10px', color: 'var(--accent)', fontWeight: 'bold' }}>STEP 02</span>
                      <h4 style={{ margin: 'var(--space-1) 0', fontSize: 'var(--font-small)' }}>Obtain LeetCode Cookies</h4>
                      <p style={{ margin: 0, fontSize: 'var(--font-caption)', color: 'var(--muted)', lineHeight: 1.4 }}>Log in to LeetCode, open Developer Console (F12) ➔ Network tab. Reload the page, click any request, and copy the values of <code>LEETCODE_SESSION</code> and <code>csrftoken</code> from request headers.</p>
                    </div>
                    
                    <div className="step-card" style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid var(--border-muted)', padding: 'var(--space-3)', borderRadius: 'var(--radius-sm)' }}>
                      <span className="step-num" style={{ fontSize: '10px', color: 'var(--accent)', fontWeight: 'bold' }}>STEP 03</span>
                      <h4 style={{ margin: 'var(--space-1) 0', fontSize: 'var(--font-small)' }}>Enter credentials in LeetCode Sync Tab</h4>
                      <p style={{ margin: 0, fontSize: 'var(--font-caption)', color: 'var(--muted)', lineHeight: 1.4 }}>Go back to the <b>LeetCode Sync</b> settings tab inside this modal, paste your LEETCODE_SESSION, and click <b>Save Credentials</b>.</p>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── Premium Toasts Rendering ─── */}
      <div className="toast-stack">
        <AnimatePresence>
          {toasts.map(toast => (
            <motion.div
              key={toast.id}
              className={`toast-item ${toast.type}`}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.15 } }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
            >
              {toast.type === 'success' && <span style={{ color: '#10b981', fontWeight: 'bold' }}>✓</span>}
              {toast.type === 'error' && <span style={{ color: '#ef4444', fontWeight: 'bold' }}>✕</span>}
              {toast.type === 'info' && <span style={{ color: 'var(--accent)', fontWeight: 'bold' }}>ℹ</span>}
              <div>{toast.message}</div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* ─── Keyboard Shortcuts Sheet Modal ─── */}
      <AnimatePresence>
        {isShortcutsOpen && (
          <motion.div
            className="shortcuts-modal-overlay"
            onClick={() => setIsShortcutsOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div
              className="shortcuts-modal"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '12px', marginBottom: '8px' }}>
                <h3 style={{ margin: 0, fontSize: '18px', color: 'var(--foreground)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  ⌨️ Keyboard Shortcuts Matrix
                </h3>
                <button onClick={() => setIsShortcutsOpen(false)} style={{ background: 'transparent', border: 'none', color: 'var(--muted)', cursor: 'pointer', fontSize: '18px' }}>✕</button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <div className="shortcut-row">
                  <span className="shortcut-label">Focus search input</span>
                  <div className="shortcut-keys"><span className="shortcut-key">/</span> <span className="shortcut-label">or</span> <span className="shortcut-key">Ctrl</span><span className="shortcut-key">K</span></div>
                </div>
                <div className="shortcut-row">
                  <span className="shortcut-label">Toggle this shortcuts cheat sheet</span>
                  <div className="shortcut-keys"><span className="shortcut-key">Shift</span><span className="shortcut-key">?</span></div>
                </div>
                <div className="shortcut-row">
                  <span className="shortcut-label">Close settings / modal / collapse drawer</span>
                  <div className="shortcut-keys"><span className="shortcut-key">Esc</span></div>
                </div>
                <div className="shortcut-row">
                  <span className="shortcut-label">Select tabs overview to coach</span>
                  <div className="shortcut-keys"><span className="shortcut-key">Alt</span><span className="shortcut-key">1-9</span></div>
                </div>
                <div className="shortcut-row">
                  <span className="shortcut-label">Navigate active problems checklist</span>
                  <div className="shortcut-keys"><span className="shortcut-key">▲</span><span className="shortcut-key">▼</span> <span className="shortcut-label">or</span> <span className="shortcut-key">j</span><span className="shortcut-key">k</span></div>
                </div>
                <div className="shortcut-row">
                  <span className="shortcut-label">Toggle problem solved status</span>
                  <div className="shortcut-keys"><span className="shortcut-key">c</span> <span className="shortcut-label">or</span> <span className="shortcut-key">x</span></div>
                </div>
                <div className="shortcut-row">
                  <span className="shortcut-label">Toggle problem starred status</span>
                  <div className="shortcut-keys"><span className="shortcut-key">s</span></div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
