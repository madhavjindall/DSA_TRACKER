export interface Problem {
  id: string;
  name: string;
  diff: 'Easy' | 'Medium' | 'Hard';
  pattern: string;
  url: string;
  platform: 'lc' | 'gfg';
  description: string;
  whyThis: string;
  teaches: string;
  prereqs: string[];
  unlocks: string[];
}

export interface Pattern {
  id: string;
  name: string;
  keywords: string[];
  description: string;
  template: string;
  mistakes: string[];
  roadmap: string[];
  visualData: any; // Used for interactive recursion tree or visual examples
}

export interface CustomSheet {
  id: string;
  name: string;
  description: string;
  goal: string;
  targetCompany: string;
  difficulty: 'Mixed' | 'Easy' | 'Medium' | 'Hard';
  timeframe: string; // e.g. "30 Days"
  problems: string[]; // Problem IDs
  isAiGenerated: boolean;
  roadmap?: { day: number; topic: string; problems: string[]; action: string }[];
}

export const INITIAL_PROBLEMS: Problem[] = [
  {
    id: "two-sum",
    name: "Two Sum",
    diff: "Easy",
    pattern: "Two Pointers",
    url: "https://leetcode.com/problems/two-sum/",
    platform: "lc",
    description: "Find two numbers in an array that add up to a specific target.",
    whyThis: "Introduces hashing and pointer search spaces.",
    teaches: "How to trade space complexity for time complexity.",
    prereqs: ["Basic Array Traversals"],
    unlocks: ["3Sum", "Container With Most Water"]
  },
  {
    id: "three-sum",
    name: "3Sum",
    diff: "Medium",
    pattern: "Two Pointers",
    url: "https://leetcode.com/problems/3sum/",
    platform: "lc",
    description: "Find all unique triplets in an array that sum to zero.",
    whyThis: "Teaches sorting combined with pointer narrow down to prevent duplicates.",
    teaches: "Managing state and deduping logic in multi-pointer configurations.",
    prereqs: ["Two Sum"],
    unlocks: ["4Sum", "Subarray Sum Equals K"]
  },
  {
    id: "binary-search-std",
    name: "Binary Search",
    diff: "Easy",
    pattern: "Binary Search",
    url: "https://leetcode.com/problems/binary-search/",
    platform: "lc",
    description: "Search for a target value within a sorted array.",
    whyThis: "Fundamental binary search partitioning.",
    teaches: "Dividing search space in O(log N) time complexity.",
    prereqs: ["Sorted Array properties"],
    unlocks: ["Search in Rotated Sorted Array", "Koko Eating Bananas"]
  },
  {
    id: "search-rotated",
    name: "Search in Rotated Sorted Array",
    diff: "Medium",
    pattern: "Binary Search",
    url: "https://leetcode.com/problems/search-in-rotated-sorted-array/",
    platform: "lc",
    description: "Search for a target value in an array that has been rotated.",
    whyThis: "Classic binary search partitioning on non-monotonically sorted inputs.",
    teaches: "Identifying sorted halves of an array dynamically.",
    prereqs: ["Binary Search"],
    unlocks: ["Find Minimum in Rotated Sorted Array"]
  },
  {
    id: "climbing-stairs",
    name: "Climbing Stairs",
    diff: "Easy",
    pattern: "Dynamic Programming",
    url: "https://leetcode.com/problems/climbing-stairs/",
    platform: "lc",
    description: "Calculate how many distinct ways you can climb N stairs.",
    whyThis: "Introduction to recursive relation memoization.",
    teaches: "Identifying overlapping subproblems and optimal substructure.",
    prereqs: ["Recursion basics"],
    unlocks: ["Min Cost Climbing Stairs", "House Robber"]
  },
  {
    id: "house-robber",
    name: "House Robber",
    diff: "Medium",
    pattern: "Dynamic Programming",
    url: "https://leetcode.com/problems/house-robber/",
    platform: "lc",
    description: "Determine the maximum amount of money you can rob without alerting police.",
    whyThis: "Classic select-or-skip decision state relation.",
    teaches: "DP state representation and space optimization.",
    prereqs: ["Climbing Stairs"],
    unlocks: ["House Robber II", "Decode Ways"]
  },
  {
    id: "number-of-islands",
    name: "Number of Islands",
    diff: "Medium",
    pattern: "Graph",
    url: "https://leetcode.com/problems/number-of-islands/",
    platform: "lc",
    description: "Count the number of distinct islands in a 2D binary grid.",
    whyThis: "Standard DFS/BFS grid traversal.",
    teaches: "Navigating 4-directional search cells and marking cell states.",
    prereqs: ["DFS/BFS basics"],
    unlocks: ["Max Area of Island", "Pacific Atlantic Water Flow"]
  },
  {
    id: "clone-graph",
    name: "Clone Graph",
    diff: "Medium",
    pattern: "Graph",
    url: "https://leetcode.com/problems/clone-graph/",
    platform: "lc",
    description: "Create a deep copy of a connected undirected graph.",
    whyThis: "Teaches graph traversal tracking using pointer hashing.",
    teaches: "DFS tree recursion with node lookup tracking.",
    prereqs: ["Number of Islands"],
    unlocks: ["Course Schedule", "Graph Valid Tree"]
  },
  {
    id: "subsets",
    name: "Subsets",
    diff: "Medium",
    pattern: "Backtracking",
    url: "https://leetcode.com/problems/subsets/",
    platform: "lc",
    description: "Generate all possible subsets (power set) of a set of unique integers.",
    whyThis: "Core inclusion/exclusion decision state tree.",
    teaches: "Designing backtrack exploration states and recursive prunings.",
    prereqs: ["Recursion basics"],
    unlocks: ["Subsets II", "Permutations"]
  },
  {
    id: "permutations",
    name: "Permutations",
    diff: "Medium",
    pattern: "Backtracking",
    url: "https://leetcode.com/problems/permutations/",
    platform: "lc",
    description: "Return all possible permutations of an array of distinct integers.",
    whyThis: "Recursive swap state traversal patterns.",
    teaches: "Backtracking permutations with visited lists or swaps.",
    prereqs: ["Subsets"],
    unlocks: ["Permutations II", "N-Queens"]
  },
  {
    id: "min-window-substring",
    name: "Minimum Window Substring",
    diff: "Hard",
    pattern: "Sliding Window",
    url: "https://leetcode.com/problems/minimum-window-substring/",
    platform: "lc",
    description: "Find the minimum window substring containing all characters of another string.",
    whyThis: "Premium sliding window problem with map validation constraints.",
    teaches: "Shrinking pointer search boundaries dynamically under validation criteria.",
    prereqs: ["Longest Substring Without Repeating Characters"],
    unlocks: ["Sliding Window Maximum"]
  },
  {
    id: "longest-substring",
    name: "Longest Substring Without Repeating Characters",
    diff: "Medium",
    pattern: "Sliding Window",
    url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
    platform: "lc",
    description: "Find the length of the longest substring without repeating characters.",
    whyThis: "Classic hash window pointer constraint.",
    teaches: "Variable-size sliding window expansions and contractions.",
    prereqs: ["Two Sum"],
    unlocks: ["Minimum Window Substring", "Longest Repeating Character Replacement"]
  }
];

export const INITIAL_PATTERNS: Pattern[] = [
  {
    id: "backtracking",
    name: "Backtracking",
    keywords: ["Generate all", "All combinations", "All subsets", "All permutations", "Choose or skip", "Prune search space"],
    description: "An algorithmic technique that considers all possible candidate paths and systematically discards paths that violate criteria.",
    template: `function backtrack(state, index, path, results) {
  // 1. Base case: check if we found a solution
  if (isSolution(state, path)) {
    results.push([...path]);
    return;
  }
  
  // 2. Loop through all possible decisions/branches
  for (let choice of getChoices(state, index)) {
    if (isValid(choice, state)) {
      
      // 3. Make choice (Choose)
      makeChoice(choice, state, path);
      
      // 4. Recurse (Explore)
      backtrack(state, index + 1, path, results);
      
      // 5. Revert choice (Undo)
      undoChoice(choice, state, path);
    }
  }
}`,
    mistakes: [
      "Forgetting to create a copy of the path/list before pushing it to the final output list.",
      "Not reverting/backtracking state modifications after recursive returns, causing state leakages.",
      "Vague or missing base cases leading to stack overflows.",
      "Suboptimal pruning checks that search redundant decision subtrees."
    ],
    roadmap: [
      "Subsets (Easy/Medium)",
      "Combinations Sum (Medium)",
      "Permutations (Medium)",
      "Word Search (Medium)",
      "N-Queens (Hard)"
    ],
    visualData: {
      nodes: [
        { id: "root", label: "backtrack([], 0)", state: "Empty path" },
        { id: "left", label: "include 1", parent: "root", path: "[1]" },
        { id: "right", label: "exclude 1", parent: "root", path: "[]" },
        { id: "left_left", label: "include 2", parent: "left", path: "[1, 2]" },
        { id: "left_right", label: "exclude 2", parent: "left", path: "[1]" },
        { id: "right_left", label: "include 2", parent: "right", path: "[2]" },
        { id: "right_right", label: "exclude 2", parent: "right", path: "[]" }
      ]
    }
  },
  {
    id: "binary-search",
    name: "Binary Search",
    keywords: ["Sorted list", "O(log N)", "Find boundary", "Minimize maximum", "Maximize minimum", "Search space"],
    description: "A method to locate items by repeatedly halving the search space of sorted arrays or structured answers.",
    template: `function binarySearch(array, target) {
  let left = 0;
  let right = array.length - 1;
  
  while (left <= right) {
    // Prevent integer overflow
    let mid = Math.floor(left + (right - left) / 2);
    
    if (array[mid] === target) {
      return mid; // Target found
    }
    
    if (array[mid] < target) {
      left = mid + 1; // Discard left half
    } else {
      right = mid - 1; // Discard right half
    }
  }
  return -1; // Target not found
}`,
    mistakes: [
      "Infinite loop caused by not updating pointers correctly (e.g. left = mid instead of left = mid + 1).",
      "Using (left + right) / 2 directly, which can cause stack overflows in languages with size constraints.",
      "Off-by-one errors in boundaries condition (left < right vs left <= right)."
    ],
    roadmap: [
      "Standard Binary Search (Easy)",
      "Search Insert Position (Easy)",
      "Find Minimum in Rotated Sorted Array (Medium)",
      "Koko Eating Bananas (Medium)",
      "Median of Two Sorted Arrays (Hard)"
    ],
    visualData: {}
  },
  {
    id: "sliding-window",
    name: "Sliding Window",
    keywords: ["Subarray", "Substring", "Contiguous elements", "Longest subarray", "Shortest subarray", "K consecutive elements"],
    description: "A method to convert nested loops into a single scan loop over sequences by tracking window boundary margins.",
    template: `function slidingWindow(arr, condition) {
  let left = 0;
  let windowState = initializeState();
  let maxLen = 0;
  
  for (let right = 0; right < arr.length; right++) {
    // 1. Expand the window
    addRightCharToState(arr[right], windowState);
    
    // 2. Shrink the window if conditions are violated
    while (isViolated(windowState)) {
      removeLeftCharFromState(arr[left], windowState);
      left++;
    }
    
    // 3. Record valid state data
    maxLen = Math.max(maxLen, right - left + 1);
  }
  return maxLen;
}`,
    mistakes: [
      "Shrinking the window using an 'if' block instead of a 'while' block when multiple elements need to be discarded.",
      "Updating pointers out of order, causing window indices to overlap in reverse.",
      "Failing to update tracking variables (like maps or counts) when pointer boundaries move."
    ],
    roadmap: [
      "Maximum Sum Subarray of Size K (Easy)",
      "Longest Substring Without Repeating Characters (Medium)",
      "Longest Repeating Character Replacement (Medium)",
      "Minimum Window Substring (Hard)",
      "Sliding Window Maximum (Hard)"
    ],
    visualData: {}
  },
  {
    id: "dynamic-programming",
    name: "Dynamic Programming",
    keywords: ["Overlapping subproblems", "Optimal substructure", "Memoization", "Tabulation", "Max profit", "Min cost", "Fibonacci relationship"],
    description: "A method for solving complex optimization problems by breaking them down into simpler overlapping subproblems.",
    template: `// Memoized Recursive Template (Top-Down)
function solveDP(state, memo = {}) {
  // 1. Base Cases
  if (isBaseCase(state)) return baseVal;
  
  const key = serializeState(state);
  if (key in memo) return memo[key];
  
  // 2. State transition relationships
  let answer = Infinity;
  for (let decision of getChoices(state)) {
    let nextState = applyDecision(state, decision);
    let cost = getCost(decision) + solveDP(nextState, memo);
    answer = Math.min(answer, cost);
  }
  
  memo[key] = answer;
  return answer;
}`,
    mistakes: [
      "Not checking base cases before calling the recursive function, resulting in stack overflows.",
      "Using mutable structures like arrays/objects as keys in the memo dictionary without serialization.",
      "Misidentifying state variables, leading to state space explosions."
    ],
    roadmap: [
      "Fibonacci / Climbing Stairs (Easy)",
      "House Robber (Medium)",
      "Coin Change (Medium)",
      "Longest Common Subsequence (Medium)",
      "0/1 Knapsack (Medium/Hard)",
      "Edit Distance (Hard)"
    ],
    visualData: {}
  }
];
