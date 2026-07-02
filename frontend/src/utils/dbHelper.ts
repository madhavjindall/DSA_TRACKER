import { PROBLEM_LINKS } from '../data/dsaData';

export interface CanonicalProblem {
  id: string; // canonical unique ID (e.g. `lc-1` or `gfg-largest-element`)
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  leetcodeId: string | null;
  topic: string;
  subtopic: string;
  tags: string;
  canonicalSolveUrl: string;
  platform: 'lc' | 'gfg' | 'custom';
  note: string;
  originalIds: string[];
  acceptance?: string;
  premium?: boolean;
  companies?: string[];
  estimatedTime?: string;
}

export interface CanonicalSheetProblem {
  sheetId: string;
  sectionId: string;
  problemId: string;
  order: number;
}

export const CANONICAL_TOPICS = [
  'Arrays',
  'Two Pointers',
  'Sliding Window',
  'Binary Search',
  'Linked List',
  'Stacks & Queues',
  'Trees',
  'Tries',
  'Backtracking',
  'Graphs',
  'Dynamic Programming',
  'Intervals',
  'Greedy',
  'Heaps',
  'Bit Manipulation',
  'Strings',
  'Math & Geometry'
];

export function normalizeKey(val: string): string {
  return String(val || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
}

function hasWord(str: string, word: string): boolean {
  return new RegExp(`\\b${word}\\b`, 'i').test(str);
}

export function getCanonicalId(name: string, leetcodeId?: string | null): string {
  if (leetcodeId && leetcodeId.trim() !== '') {
    return `lc-${leetcodeId.trim()}`;
  }
  return `name-${normalizeKey(name)}`;
}

export function categorizeTopic(
  sectionTitle: string,
  patternName?: string,
  problemTags?: string,
  problemName?: string
): string {
  const text = `${sectionTitle} ${patternName || ''} ${problemTags || ''} ${problemName || ''}`.toLowerCase();

  if (text.includes('trie')) return 'Tries';
  if (text.includes('sliding window')) return 'Sliding Window';
  if (text.includes('two pointer') || text.includes('3sum') || text.includes('4sum') || text.includes('container with most water') || text.includes('trapping rain water') || text.includes('two-pointers')) return 'Two Pointers';
  if (text.includes('binary search') || text.includes('koko eating') || text.includes('rotated sorted')) return 'Binary Search';
  if (text.includes('linked list') || text.includes('ll ') || text.includes('reorder list') || text.includes('lru cache') || text.includes('reverse node') || text.includes('cycle')) return 'Linked List';
  if (text.includes('stack') || text.includes('queue') || text.includes('parentheses') || text.includes('histogram') || text.includes('temperatures')) return 'Stacks & Queues';
  if (text.includes('tree') || hasWord(text, 'bst') || text.includes('lowest common ancestor') || text.includes('subtree')) return 'Trees';
  if (text.includes('graph') || text.includes('island') || text.includes('clone') || text.includes('course schedule') || text.includes('components')) return 'Graphs';
  if (text.includes('dynamic programming') || text.includes('dp') || text.includes('climbing stairs') || text.includes('coin change') || text.includes('robber') || text.includes('subsequence') || text.includes('partition') || text.includes('knapsack') || text.includes('ways to split') || text.includes('climb')) return 'Dynamic Programming';
  if (text.includes('interval') || text.includes('meeting room') || text.includes('arrows')) return 'Intervals';
  if (text.includes('greedy')) return 'Greedy';
  if (text.includes('heap') || text.includes('priority queue') || text.includes('median from data stream') || text.includes('k frequent')) return 'Heaps';
  if (text.includes('bit') || text.includes('binary') || text.includes('xor') || text.includes('missing number') || text.includes('counting bits')) return 'Bit Manipulation';
  if (text.includes('string') || text.includes('anagram') || text.includes('palindrome') || text.includes('common prefix') || text.includes('decode ways')) return 'Strings';
  if (text.includes('math') || text.includes('geometry') || text.includes('matrix') || text.includes('spiral') || text.includes('rotate image') || text.includes('digits') || text.includes('prime') || text.includes('gcd') || text.includes('divisor') || text.includes('lcm') || text.includes('armstrong')) return 'Math & Geometry';
  if (text.includes('array') || text.includes('sorting') || text.includes('prefix') || text.includes('subarrays') || text.includes('2sum') || text.includes('two sum') || text.includes('colors') || text.includes('majority') || text.includes('duplicate')) return 'Arrays';

  return 'Arrays'; // default fallback
}

export function categorizeSubtopic(
  problemName: string,
  tags: string,
  topicName: string
): string {
  const name = problemName.toLowerCase();
  const t = (tags || '').toLowerCase();
  const combined = `${name} ${t}`;

  switch (topicName) {
    case 'Trees':
      if (combined.includes('traversal') || combined.includes('level order')) return 'Traversals';
      if (combined.includes('mirror') || combined.includes('symmetry') || combined.includes('symmetric') || combined.includes('invert') || combined.includes('same tree') || combined.includes('subtree') || combined.includes('flip equivalent')) return 'Mirror & Symmetry';
      if (hasWord(combined, 'bst') || combined.includes('binary search tree') || combined.includes('validate') || combined.includes('kth smallest')) return 'BST (Binary Search Trees)';
      if (combined.includes('lca') || combined.includes('lowest common ancestor')) return 'LCA (Lowest Common Ancestor)';
      if (combined.includes('diameter') || combined.includes('maximum path sum') || combined.includes('depth') || combined.includes('height') || combined.includes('balanced')) return 'Diameter & Height / Depth';
      if (combined.includes('serialize') || combined.includes('deserialize') || combined.includes('construct')) return 'Serialization & Construction';
      return 'DFS & BFS (Properties)';

    case 'Arrays':
      if (combined.includes('subarrays') || combined.includes('subarray sum') || combined.includes('kadane') || combined.includes('maximum subarray')) return 'Subarrays';
      if (combined.includes('duplicate') || combined.includes('missing') || combined.includes('contains duplicate')) return 'Duplicates & Missing';
      if (combined.includes('stock') || combined.includes('buy and sell')) return 'Stock Trading';
      if (combined.includes('permutation') || combined.includes('next permutation')) return 'Permutations';
      if (combined.includes('merge') || combined.includes('interval')) return 'Merging';
      return 'Basic Array Operations';

    case 'Two Pointers':
      if (combined.includes('palindrome')) return 'Palindromes';
      if (combined.includes('sum') || combined.includes('3sum') || combined.includes('4sum')) return 'N-Sum Problems';
      if (combined.includes('container') || combined.includes('water')) return 'Trapping & Container Water';
      return 'Two Pointers Applications';

    case 'Sliding Window':
      if (combined.includes('repeating') || combined.includes('replacement')) return 'Character Replacement';
      if (combined.includes('substring') || combined.includes('anagram') || combined.includes('minimum window')) return 'Substring Searches';
      return 'Sliding Window Basics';

    case 'Binary Search':
      if (combined.includes('matrix') || combined.includes('2d')) return 'Matrix Search';
      if (combined.includes('rotated')) return 'Rotated Arrays';
      if (combined.includes('koko') || combined.includes('capacity') || combined.includes('ship')) return 'Binary Search on Answer';
      return 'Binary Search Applications';

    case 'Linked List':
      if (combined.includes('reverse') || combined.includes('reorder')) return 'Reversal & Reordering';
      if (combined.includes('cycle') || combined.includes('loop')) return 'Cycles & Loops';
      if (combined.includes('merge') || combined.includes('sorted')) return 'Merging Lists';
      if (combined.includes('cache') || combined.includes('lru')) return 'Cache Design (LRU)';
      return 'Basic Linked List';

    case 'Stacks & Queues':
      if (combined.includes('parentheses') || combined.includes('valid')) return 'Parentheses Problems';
      if (combined.includes('histogram') || combined.includes('rectangle') || combined.includes('temperatures') || combined.includes('span')) return 'Monotonic Stack';
      return 'Stack & Queue Design';

    case 'Graphs':
      if (combined.includes('island') || combined.includes('flood fill') || combined.includes('area') || combined.includes('regions') || combined.includes('atlantic')) return 'Matrix DFS / BFS';
      if (combined.includes('course') || combined.includes('topo') || combined.includes('cycle')) return 'Topological Sort & Cycles';
      if (combined.includes('connected') || combined.includes('union') || combined.includes('dsu')) return 'Connected Components / DSU';
      if (combined.includes('ladder') || combined.includes('shortest') || combined.includes('dijkstra')) return 'Shortest Path / Dijkstra';
      return 'Graph Traversals';

    case 'Dynamic Programming':
      if (combined.includes('climb') || combined.includes('stairs') || combined.includes('robber')) return '1D DP (Linear)';
      if (combined.includes('coin') || combined.includes('knapsack') || combined.includes('subset') || combined.includes('partition')) return 'Knapsack & Subsets';
      if (combined.includes('common') || combined.includes('subsequence') || combined.includes('edit') || combined.includes('distance')) return 'Grid/String DP';
      if (combined.includes('balloon') || combined.includes('cost') || combined.includes('cut') || combined.includes('mcm')) return 'Interval DP (MCM)';
      return 'Basic DP';

    case 'Strings':
      if (combined.includes('anagram') || combined.includes('palindrome')) return 'Anagrams & Palindromes';
      if (combined.includes('prefix') || combined.includes('common')) return 'Common Prefixes';
      return 'String Manipulation';

    case 'Math & Geometry':
      if (combined.includes('matrix') || combined.includes('spiral') || combined.includes('rotate')) return 'Matrix Manipulations';
      if (combined.includes('digits') || combined.includes('gcd') || combined.includes('prime')) return 'Number Theory';
      return 'Math Basics';

    default:
      return 'General Applications';
  }
}

export function buildCanonicalDatabase(
  PATTERNS: any[],
  PRATYUSH_SECTIONS: any[],
  resolvedCuratedSheets: any[],
  aiSheets: any[]
): { problems: CanonicalProblem[]; sheetProblems: CanonicalSheetProblem[] } {
  const problemsMap = new Map<string, CanonicalProblem>();
  const sheetProblems: CanonicalSheetProblem[] = [];

  // Helper to add or merge a problem
  const registerProblem = (
    origProb: any,
    sectionTitle: string,
    patternName?: string
  ): string => {
    const lcId = origProb.lc || origProb.leetcodeId || null;
    const canId = getCanonicalId(origProb.name || origProb.title, lcId);
    const link = PROBLEM_LINKS[origProb.name || origProb.title] || { url: '', platform: 'lc' };

    let finalUrl = '';
    let finalPlatform: 'lc' | 'gfg' | 'custom' = 'custom';

    const candidates = [
      link.url,
      origProb.canonicalSolveUrl,
      origProb.url
    ];

    for (const url of candidates) {
      if (url && typeof url === 'string' && url.trim() !== '') {
        const urlLower = url.toLowerCase();
        if (
          !urlLower.includes('takeuforward') &&
          !urlLower.includes('neetcode.io') &&
          !urlLower.includes('codolio') &&
          !urlLower.includes('docs.google') &&
          !urlLower.includes('/blog/') &&
          !urlLower.includes('tutorial') &&
          !urlLower.includes('/article') &&
          (urlLower.includes('leetcode.com') || urlLower.includes('geeksforgeeks.org') || urlLower.includes('naukri.com') || urlLower.includes('codestudio') || urlLower.includes('gfg'))
        ) {
          finalUrl = url.trim();
          finalPlatform = urlLower.includes('geeksforgeeks.org') || urlLower.includes('gfg') ? 'gfg' : 'lc';
          break;
        }
      }
    }

    const topic = categorizeTopic(sectionTitle, patternName, origProb.tags, origProb.name || origProb.title);
    const subtopic = categorizeSubtopic(origProb.name || origProb.title, origProb.tags || '', topic);

    if (problemsMap.has(canId)) {
      const existing = problemsMap.get(canId)!;
      if (!existing.originalIds.includes(origProb.id)) {
        existing.originalIds.push(origProb.id);
      }
      if (origProb.tags && !existing.tags.includes(origProb.tags)) {
        existing.tags = existing.tags ? `${existing.tags}, ${origProb.tags}` : origProb.tags;
      }
      if (origProb.note && !existing.note.includes(origProb.note)) {
        existing.note = existing.note ? `${existing.note}; ${origProb.note}` : origProb.note;
      }
      if (!existing.acceptance && origProb.acceptance) existing.acceptance = origProb.acceptance;
      if (!existing.premium && origProb.premium !== undefined) existing.premium = origProb.premium;
      if (!existing.companies && origProb.companies) {
        existing.companies = origProb.companies.split(',').map((s: any) => s.trim());
      }
      if (!existing.estimatedTime && origProb.estTime) existing.estimatedTime = origProb.estTime;
      // Merge URLs if existing is custom and we found a valid one
      if (finalUrl && (!existing.canonicalSolveUrl || existing.platform === 'custom')) {
        existing.canonicalSolveUrl = finalUrl;
        existing.platform = finalPlatform as any;
      }
    } else {
      problemsMap.set(canId, {
        id: canId,
        title: origProb.name || origProb.title,
        difficulty: origProb.diff || 'Easy',
        leetcodeId: lcId ? String(lcId) : null,
        topic: topic,
        subtopic: subtopic,
        canonicalSolveUrl: finalUrl,
        platform: finalPlatform as any,
        tags: origProb.tags || '',
        note: origProb.note || '',
        originalIds: [origProb.id],
        acceptance: origProb.acceptance || undefined,
        premium: origProb.premium || false,
        companies: origProb.companies ? origProb.companies.split(',').map((s: any) => s.trim()) : undefined,
        estimatedTime: origProb.estTime || undefined
      });
    }
    return canId;
  };

  // 1. Process PATTERNS
  PATTERNS.forEach(pat => {
    pat.problems.forEach((p: any) => {
      registerProblem(p, pat.name, pat.name);
    });
  });

  // 2. Process PRATYUSH_SECTIONS
  PRATYUSH_SECTIONS.forEach(sec => {
    sec.problems.forEach((p: any) => {
      registerProblem(p, sec.name);
    });
  });

  // 3. Process Resolved Curated Sheets (A2Z, NeetCode 150, Blind 75)
  resolvedCuratedSheets.forEach(sheet => {
    sheet.sections.forEach((sec: any) => {
      sec.problems.forEach((p: any, idx: number) => {
        const canId = registerProblem(p, sec.title, sheet.name);
        sheetProblems.push({
          sheetId: sheet.id,
          sectionId: sec.title,
          problemId: canId,
          order: idx
        });
      });
    });
  });

  // 4. Process Padho with Pratyush (as a sheet mapping too)
  PRATYUSH_SECTIONS.forEach(sec => {
    sec.problems.forEach((p: any, idx: number) => {
      const canId = getCanonicalId(p.name, p.lc);
      sheetProblems.push({
        sheetId: 'pratyush',
        sectionId: sec.name,
        problemId: canId,
        order: idx
      });
    });
  });

  // 5. Process Custom AI Sheets
  aiSheets.forEach(sheet => {
    sheet.sections.forEach((sec: any) => {
      sec.problems.forEach((p: any, idx: number) => {
        const canId = registerProblem(p, sec.title, sheet.name);
        sheetProblems.push({
          sheetId: sheet.id,
          sectionId: sec.title,
          problemId: canId,
          order: idx
        });
      });
    });
  });

  return {
    problems: Array.from(problemsMap.values()),
    sheetProblems
  };
}
