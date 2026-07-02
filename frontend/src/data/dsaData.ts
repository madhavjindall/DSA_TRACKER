// Auto-generated from legacy index.html and official JSON sheets.
// Contains 600+ problems, prebuilt sheets, and pattern metadata

export interface ProblemItem {
  id: string;
  name: string;
  diff: 'Easy' | 'Medium' | 'Hard';
  lc?: string;
  tags?: string;
  note?: string;
  delta?: string;
  url?: string;
  canonicalSolveUrl?: string;
  platform?: 'lc' | 'gfg';
  acceptance?: string;
  premium?: boolean;
  companies?: string;
  estTime?: string;
}

export interface Problem {
  id: string;
  name: string;
  diff: 'Easy' | 'Medium' | 'Hard';
  pattern: string;
  url: string;
  platform: 'lc' | 'gfg';
  description: string;
  whyThis?: string;
  teaches?: string;
  unlocks?: string[];
  prereqs?: string[];
}

export interface Pattern {
  id: string;
  name: string;
  shortName: string;
  color: string;
  problems: ProblemItem[];
}

export interface PratyushSection {
  name: string;
  problems: ProblemItem[];
}

export interface CuratedSheetSection {
  title: string;
  items: string[];
}

export interface CuratedSheetSource {
  id: string;
  name: string;
  color: string;
  description: string;
  sections: CuratedSheetSection[];
}

// Combined lookup mapping problem title to LeetCode/GFG link details
// Combined lookup mapping problem title to LeetCode/GFG link details
// Combined lookup mapping problem title to LeetCode/GFG link details
// Combined lookup mapping problem title to LeetCode/GFG link details
// Combined lookup mapping problem title to LeetCode/GFG link details
export const PROBLEM_LINKS: Record<string, { url: string; platform: string }> = {
  "0/1 Knapsack (GFG)": { url: "https://www.geeksforgeeks.org/0-1-knapsack-problem-dp-10/", platform: "gfg" },
  "0/1 Matrix (Bfs Problem)": { url: "https://leetcode.com/problems/01-matrix/", platform: "lc" },
  "01 Matrix (Distance)": { url: "https://leetcode.com/problems/01-matrix/", platform: "lc" },
  "132 Pattern": { url: "https://leetcode.com/problems/132-pattern/", platform: "lc" },
  "2Sum Problem": { url: "https://leetcode.com/problems/two-sum/", platform: "lc" },
  "3-Sum Problem": { url: "https://leetcode.com/problems/3sum/", platform: "lc" },
  "3-d DP : Ninja and his friends (DP-13)": { url: "", platform: "lc" },
  "3Sum": { url: "https://leetcode.com/problems/3sum/", platform: "lc" },
  "3Sum Closest": { url: "https://leetcode.com/problems/3sum-closest/", platform: "lc" },
  "3Sum With Multiplicity": { url: "https://leetcode.com/problems/3sum-with-multiplicity/", platform: "lc" },
  "4-Sum Problem": { url: "https://leetcode.com/problems/4sum/", platform: "lc" },
  "4Sum": { url: "https://leetcode.com/problems/4sum/", platform: "lc" },
  "4Sum II": { url: "https://leetcode.com/problems/4sum-ii/", platform: "lc" },
  "Accounts Merge": { url: "https://leetcode.com/problems/accounts-merge/", platform: "lc" },
  "Accounts merge": { url: "https://leetcode.com/problems/accounts-merge/", platform: "lc" },
  "Activity Selection (GFG)": { url: "https://www.geeksforgeeks.org/activity-selection-problem-greedy-algo-1/", platform: "gfg" },
  "Add 1 to a number represented by LL": { url: "", platform: "lc" },
  "Add 2 numbers in LL": { url: "https://leetcode.com/problems/add-two-numbers/", platform: "lc" },
  "Add Two Numbers": { url: "https://leetcode.com/problems/add-two-numbers/", platform: "lc" },
  "Add and Search Word Data Structure Design": { url: "https://leetcode.com/problems/design-add-and-search-words-data-structure/", platform: "lc" },
  "Aggresive cows": { url: "https://www.geeksforgeeks.org/problems/aggressive-cows/1", platform: "gfg" },
  "Aggressive Cows": { url: "", platform: "lc" },
  "Aggressive Cows (GFG)": { url: "https://www.geeksforgeeks.org/problems/aggressive-cows/0", platform: "gfg" },
  "Alien Dictionary": { url: "https://leetcode.com/problems/alien-dictionary/", platform: "lc" },
  "Alien dictionary": { url: "https://leetcode.com/problems/alien-dictionary/", platform: "lc" },
  "All Divisors of a Number": { url: "", platform: "lc" },
  "Allocate Minimum Number of Pages (GFG)": { url: "https://www.geeksforgeeks.org/problems/allocate-minimum-number-of-pages0937/1", platform: "gfg" },
  "Arithmetic Slices II - Subsequence": { url: "https://leetcode.com/problems/arithmetic-slices-ii-subsequence/", platform: "lc" },
  "Armstrong Numbers": { url: "https://leetcode.com/problems/armstrong-number/", platform: "lc" },
  "Articulation Point": { url: "", platform: "lc" },
  "As Far from Land as Possible": { url: "https://leetcode.com/problems/as-far-from-land-as-possible/", platform: "lc" },
  "Assign Cookies": { url: "https://leetcode.com/problems/assign-cookies/", platform: "lc" },
  "Asteroid Collision": { url: "https://leetcode.com/problems/asteroid-collision/", platform: "lc" },
  "BFS": { url: "", platform: "lc" },
  "Balanced Binary Tree": { url: "https://leetcode.com/problems/balanced-binary-tree/", platform: "lc" },
  "Basic Calculator": { url: "https://leetcode.com/problems/basic-calculator/", platform: "lc" },
  "Basic Calculator II": { url: "https://leetcode.com/problems/basic-calculator-ii/", platform: "lc" },
  "Beautiful Arrangement": { url: "https://leetcode.com/problems/beautiful-arrangement/", platform: "lc" },
  "Bellman Ford Algorithm": { url: "https://www.geeksforgeeks.org/problems/distance-from-the-source-bellman-ford-algorithm/1", platform: "gfg" },
  "Bellman ford": { url: "https://www.geeksforgeeks.org/problems/distance-from-the-source-bellman-ford-algorithm/1", platform: "gfg" },
  "Best Time to Buy and Sell Stock": { url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/", platform: "lc" },
  "Best Time to Buy and Sell Stock II": { url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/", platform: "lc" },
  "Best Time to Buy and Sell Stock III (2 txns)": { url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/", platform: "lc" },
  "Best Time to Buy and Sell Stock IV (K txns)": { url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/", platform: "lc" },
  "Best Time to Buy and Sell with Cooldown": { url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/", platform: "lc" },
  "Best Time to Buy and Sell with Fee": { url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/", platform: "lc" },
  "Binary Search": { url: "https://leetcode.com/problems/binary-search/", platform: "lc" },
  "Binary Search Tree": { url: "https://leetcode.com/problems/search-in-a-binary-search-tree/", platform: "lc" },
  "Binary Search to find X in sorted array": { url: "https://leetcode.com/problems/binary-search/", platform: "lc" },
  "Binary Subarrays With Sum": { url: "https://leetcode.com/problems/binary-subarrays-with-sum/", platform: "lc" },
  "Binary Tree Level Order Traversal": { url: "https://leetcode.com/problems/binary-tree-level-order-traversal/", platform: "lc" },
  "Binary Tree Maximum Path Sum": { url: "https://leetcode.com/problems/binary-tree-maximum-path-sum/", platform: "lc" },
  "Binary Tree Representation in C++": { url: "", platform: "lc" },
  "Binary Tree Representation in Java": { url: "", platform: "lc" },
  "Binary Tree Right Side View": { url: "https://leetcode.com/problems/binary-tree-right-side-view/", platform: "lc" },
  "Binary Tree Traversals in Binary Tree": { url: "", platform: "lc" },
  "Binary Tree Zigzag Level Order Traversal": { url: "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/", platform: "lc" },
  "Binary subarray with sum": { url: "https://leetcode.com/problems/binary-subarrays-with-sum/", platform: "lc" },
  "Bipartite Graph (DFS)": { url: "https://leetcode.com/problems/is-graph-bipartite/", platform: "lc" },
  "Bit PreRequisites for TRIE Problems": { url: "", platform: "lc" },
  "Bitwise AND of Numbers Range": { url: "https://leetcode.com/problems/bitwise-and-of-numbers-range/", platform: "lc" },
  "Boats to Save People": { url: "https://leetcode.com/problems/boats-to-save-people/", platform: "lc" },
  "Book Allocation Problem": { url: "", platform: "lc" },
  "Bottom View of Binary Tree": { url: "https://www.geeksforgeeks.org/problems/bottom-view-of-binary-tree/1", platform: "gfg" },
  "Boundary Traversal of Binary Tree": { url: "https://leetcode.com/problems/boundary-of-binary-tree/", platform: "lc" },
  "Bridges in Graph": { url: "https://leetcode.com/problems/critical-connections-in-a-network/", platform: "lc" },
  "Broken Calculator": { url: "https://leetcode.com/problems/broken-calculator/", platform: "lc" },
  "Bubble Sort": { url: "", platform: "lc" },
  "Buildings With an Ocean View": { url: "https://leetcode.com/problems/buildings-with-an-ocean-view/", platform: "lc" },
  "Burn Binary Tree from Leaf (GFG)": { url: "https://www.geeksforgeeks.org/problems/burning-tree/1", platform: "gfg" },
  "Burst Balloons": { url: "https://leetcode.com/problems/burst-balloons/", platform: "lc" },
  "Burst Balloons|(DP-51)": { url: "https://leetcode.com/problems/burst-balloons/", platform: "lc" },
  "Bus Routes": { url: "https://leetcode.com/problems/bus-routes/", platform: "lc" },
  "Buy and Sell Stock - II|(DP-36)": { url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/", platform: "lc" },
  "Buy and Sell Stocks III|(DP-37)": { url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/description/", platform: "lc" },
  "Buy and Sell Stocks With Cooldown|(DP-39)": { url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/", platform: "lc" },
  "Buy and Sell Stocks With Transaction Fee|(DP-40)": { url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/", platform: "lc" },
  "Buy and Stock Sell IV |(DP-38)": { url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/", platform: "lc" },
  "C++ STL": { url: "", platform: "lc" },
  "Candy": { url: "https://leetcode.com/problems/candy/", platform: "lc" },
  "Capacity to Ship Packages": { url: "https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/", platform: "lc" },
  "Capacity to Ship Packages within D Days": { url: "https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/", platform: "lc" },
  "Car Fleet": { url: "https://leetcode.com/problems/car-fleet/", platform: "lc" },
  "Car Pooling": { url: "https://leetcode.com/problems/car-pooling/", platform: "lc" },
  "Ceil in a Binary Search Tree": { url: "", platform: "lc" },
  "Cheapest Flights Within K Stops": { url: "https://leetcode.com/problems/cheapest-flights-within-k-stops/", platform: "lc" },
  "Cheapest flights within k stops": { url: "https://leetcode.com/problems/cheapest-flights-within-k-stops/", platform: "lc" },
  "Check Completeness of a Binary Tree": { url: "https://leetcode.com/problems/check-completeness-of-a-binary-tree/", platform: "lc" },
  "Check Palindrome": { url: "https://leetcode.com/problems/palindrome-number/", platform: "lc" },
  "Check for Children Sum Property": { url: "", platform: "lc" },
  "Check for Prime": { url: "", platform: "lc" },
  "Check for balanced paranthesis": { url: "https://leetcode.com/problems/valid-parentheses/", platform: "lc" },
  "Check if Array is Sorted and Rotated": { url: "https://leetcode.com/problems/check-if-array-is-sorted-and-rotated/", platform: "lc" },
  "Check if LL is palindrome or not": { url: "https://leetcode.com/problems/palindrome-linked-list/", platform: "lc" },
  "Check if a number is odd or not": { url: "", platform: "lc" },
  "Check if a number is power of 2 or not": { url: "https://leetcode.com/problems/power-of-two/", platform: "lc" },
  "Check if a string is palindrome or not": { url: "https://leetcode.com/problems/valid-palindrome/", platform: "lc" },
  "Check if a tree is a BST or BT": { url: "https://leetcode.com/problems/validate-binary-search-tree/", platform: "lc" },
  "Check if an array represents a min-heap or not": { url: "", platform: "lc" },
  "Check if string is Pallindrome": { url: "https://leetcode.com/problems/valid-palindrome/", platform: "lc" },
  "Check if the Binary tree is height-balanced or not": { url: "https://leetcode.com/problems/balanced-binary-tree/", platform: "lc" },
  "Check if the array is sorted": { url: "https://leetcode.com/problems/check-if-array-is-sorted-and-rotated/#:~:text=Input%3A%20nums%20%3D%20%5B2%2C,no%20rotation)%20to%20make%20nums.", platform: "lc" },
  "Check if the i-th bit is set or not": { url: "", platform: "lc" },
  "Check if there exists a subsequence with sum K": { url: "", platform: "lc" },
  "Check if two strings are anagram of each other": { url: "https://leetcode.com/problems/valid-anagram/#:~:text=Given%20two%20strings%20s%20and,the%20original%20letters%20exactly%20once.&text=Constraints%3A,.length%20%3C%3D%205%20*%2010", platform: "lc" },
  "Check if two trees are identical or not": { url: "https://leetcode.com/problems/same-tree/", platform: "lc" },
  "Checking Existence of Edge Length Limited Paths": { url: "https://leetcode.com/problems/checking-existence-of-edge-length-limited-paths/", platform: "lc" },
  "Circular Queue Design": { url: "https://leetcode.com/problems/design-circular-queue/", platform: "lc" },
  "Climbing Stairs": { url: "https://leetcode.com/problems/climbing-stairs/", platform: "lc" },
  "Climbing Stars": { url: "https://leetcode.com/problems/climbing-stairs/", platform: "lc" },
  "Clone Graph": { url: "https://leetcode.com/problems/clone-graph/", platform: "lc" },
  "Clone a Linked List with random and next pointer": { url: "https://leetcode.com/problems/copy-list-with-random-pointer/", platform: "lc" },
  "Coin Change": { url: "https://leetcode.com/problems/coin-change/", platform: "lc" },
  "Coin Change 2 (DP - 22)": { url: "https://leetcode.com/problems/coin-change-2/", platform: "lc" },
  "Coin Change II (Count ways)": { url: "https://leetcode.com/problems/coin-change-ii/", platform: "lc" },
  "Combination Sum": { url: "https://leetcode.com/problems/combination-sum/", platform: "lc" },
  "Combination Sum - III": { url: "https://leetcode.com/problems/combination-sum-iii/", platform: "lc" },
  "Combination Sum II": { url: "https://leetcode.com/problems/combination-sum-ii/", platform: "lc" },
  "Combination Sum III": { url: "https://leetcode.com/problems/combination-sum-iii/", platform: "lc" },
  "Combination Sum-II": { url: "https://leetcode.com/problems/combination-sum-ii/", platform: "lc" },
  "Connect `n` ropes with minimal cost": { url: "", platform: "lc" },
  "Connected Components Problem in Matrix": { url: "", platform: "lc" },
  "Connected Components | Logic Explanation": { url: "https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/", platform: "lc" },
  "Construct Adjancency List from EDGES+Nodes": { url: "https://www.geeksforgeeks.org/problems/print-adjacency-list-1587115620/1", platform: "gfg" },
  "Construct Binary Tree from Postorder and Inorder": { url: "https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/", platform: "lc" },
  "Construct Binary Tree from Preorder and Inorder": { url: "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/", platform: "lc" },
  "Construct Binary Tree from inorder and preorder": { url: "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/", platform: "lc" },
  "Construct a BST from a preorder traversal": { url: "https://leetcode.com/problems/construct-binary-search-tree-from-preorder-traversal/", platform: "lc" },
  "Construct the Binary Tree from Postorder and Inorder Traversal": { url: "https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/", platform: "lc" },
  "Container With Most Water": { url: "https://leetcode.com/problems/container-with-most-water/", platform: "lc" },
  "Contains Duplicate": { url: "https://leetcode.com/problems/contains-duplicate/", platform: "lc" },
  "Contains Duplicate II": { url: "https://leetcode.com/problems/contains-duplicate-ii/", platform: "lc" },
  "Contiguous Array": { url: "https://leetcode.com/problems/contiguous-array/", platform: "lc" },
  "Convert Infix To Prefix Notation": { url: "", platform: "lc" },
  "Convert Sorted Array to BST": { url: "https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/", platform: "lc" },
  "Convert min Heap to max Heap": { url: "", platform: "lc" },
  "Copy List with Random Pointer": { url: "https://leetcode.com/problems/copy-list-with-random-pointer/", platform: "lc" },
  "Corporate Flight Bookings": { url: "https://leetcode.com/problems/corporate-flight-bookings/", platform: "lc" },
  "Count All Subsequences with Sum K (GFG)": { url: "https://www.geeksforgeeks.org/count-subsequences-with-sum-equal-to-k/", platform: "gfg" },
  "Count Complete Tree Nodes": { url: "https://leetcode.com/problems/count-complete-tree-nodes/", platform: "lc" },
  "Count Digits": { url: "", platform: "lc" },
  "Count Good Nodes In Binary Tree": { url: "https://leetcode.com/problems/count-good-nodes-in-binary-tree/", platform: "lc" },
  "Count Good numbers": { url: "https://leetcode.com/problems/count-good-numbers/", platform: "lc" },
  "Count Inversions": { url: "https://www.geeksforgeeks.org/problems/inversion-of-array-1587115620/1", platform: "gfg" },
  "Count Negative Numbers in a Sorted Matrix": { url: "https://leetcode.com/problems/count-negative-numbers-in-a-sorted-matrix/", platform: "lc" },
  "Count Number of Nice Subarrays": { url: "https://leetcode.com/problems/count-number-of-nice-subarrays/", platform: "lc" },
  "Count Number of Substrings": { url: "https://www.geeksforgeeks.org/problems/count-number-of-substrings4522/1", platform: "gfg" },
  "Count Numbers with Unique Digits": { url: "https://leetcode.com/problems/count-numbers-with-unique-digits/", platform: "lc" },
  "Count Pairs With Given Sum (GFG)": { url: "https://www.geeksforgeeks.org/count-pairs-with-given-sum/", platform: "gfg" },
  "Count Pairs With XOR in Range": { url: "https://leetcode.com/problems/count-pairs-with-xor-in-a-range/", platform: "lc" },
  "Count Palindromic Substrings": { url: "https://leetcode.com/problems/palindromic-substrings/", platform: "lc" },
  "Count Partitions with Given Difference (DP - 18)": { url: "", platform: "lc" },
  "Count Square Submatrices with All Ones|(DP-56)": { url: "https://leetcode.com/problems/count-square-submatrices-with-all-ones/", platform: "lc" },
  "Count Subsets with Sum K (DP - 17)": { url: "https://www.geeksforgeeks.org/count-of-subsets-with-sum-equal-to-x/", platform: "gfg" },
  "Count Subsets with Sum K (GFG)": { url: "https://www.geeksforgeeks.org/count-of-subsets-with-sum-equal-to-x/", platform: "gfg" },
  "Count all subsequences with sum K": { url: "https://www.geeksforgeeks.org/count-subsequences-with-sum-equal-to-k/", platform: "gfg" },
  "Count all subsets with given sum (GFG)": { url: "https://www.geeksforgeeks.org/count-of-subsets-with-sum-equal-to-x/", platform: "gfg" },
  "Count and say": { url: "https://leetcode.com/problems/count-and-say/", platform: "lc" },
  "Count number of bits to be flipped to convert A to B": { url: "https://leetcode.com/problems/minimum-bit-flips-to-convert-number/", platform: "lc" },
  "Count number of nice subarrays": { url: "https://leetcode.com/problems/count-number-of-nice-subarrays/", platform: "lc" },
  "Count number of occurences": { url: "https://www.geeksforgeeks.org/problems/number-of-occurrence2259/1", platform: "gfg" },
  "Count number of subarrays with given xor K": { url: "", platform: "lc" },
  "Count occurrences of a number in a sorted array with duplicates": { url: "", platform: "lc" },
  "Count of Range Sum": { url: "https://leetcode.com/problems/count-of-range-sum/", platform: "lc" },
  "Count of Smaller Numbers After Self": { url: "https://leetcode.com/problems/count-of-smaller-numbers-after-self/", platform: "lc" },
  "Count palindromic subsequence in given string": { url: "", platform: "lc" },
  "Count subarrays with given sum": { url: "https://leetcode.com/problems/subarray-sum-equals-k/", platform: "lc" },
  "Count the number of set bits": { url: "", platform: "lc" },
  "Count total Nodes in a COMPLETE Binary Tree": { url: "https://leetcode.com/problems/count-complete-tree-nodes/", platform: "lc" },
  "Counting Bits": { url: "https://leetcode.com/problems/counting-bits/", platform: "lc" },
  "Counting frequencies of array elements": { url: "", platform: "lc" },
  "Course Schedule (Cycle in directed)": { url: "https://leetcode.com/problems/course-schedule/", platform: "lc" },
  "Course Schedule - I": { url: "https://leetcode.com/problems/course-schedule/", platform: "lc" },
  "Course Schedule II": { url: "https://leetcode.com/problems/course-schedule-ii/", platform: "lc" },
  "Course Scheduler 3": { url: "https://leetcode.com/problems/course-schedule-iii/", platform: "lc" },
  "Critical Connections in a Network": { url: "https://leetcode.com/problems/critical-connections-in-a-network/", platform: "lc" },
  "Cycle Detection in Directed Graph (BFS)": { url: "", platform: "lc" },
  "Cycle Detection in Directed Graph (DFS)": { url: "https://leetcode.com/problems/course-schedule-ii/discuss/293048/detecting-cycle-in-directed-graph-problem", platform: "lc" },
  "Cycle Detection in undirected Graph (dfs)": { url: "", platform: "lc" },
  "Cycle Detection in unirected Graph (bfs)": { url: "", platform: "lc" },
  "Cycle detection in directed graph": { url: "https://www.geeksforgeeks.org/problems/detect-cycle-in-a-directed-graph/1", platform: "gfg" },
  "Cycle detection in undirected graph": { url: "https://www.geeksforgeeks.org/problems/detect-cycle-in-an-undirected-graph/1", platform: "gfg" },
  "DFS": { url: "", platform: "lc" },
  "Daily Temperatures": { url: "https://leetcode.com/problems/daily-temperatures/", platform: "lc" },
  "Data Stream as Disjoint Intervals": { url: "https://leetcode.com/problems/data-stream-as-disjoint-intervals/", platform: "lc" },
  "Data Types": { url: "", platform: "lc" },
  "Decode String": { url: "https://leetcode.com/problems/decode-string/", platform: "lc" },
  "Decode Ways": { url: "https://leetcode.com/problems/decode-ways/", platform: "lc" },
  "Decode Ways II": { url: "https://leetcode.com/problems/decode-ways-ii/", platform: "lc" },
  "Delete Node in a BST": { url: "https://leetcode.com/problems/delete-node-in-a-bst/", platform: "lc" },
  "Delete a Node in Binary Search Tree": { url: "https://leetcode.com/problems/delete-node-in-a-bst/", platform: "lc" },
  "Delete a node in DLL": { url: "", platform: "lc" },
  "Delete all occurrences of a key in DLL": { url: "", platform: "lc" },
  "Delete the middle node of LL": { url: "https://leetcode.com/problems/delete-the-middle-node-of-a-linked-list/#:~:text=You%20are%20given%20the%20head,than%20or%20equal%20to%20x%20.", platform: "lc" },
  "Deleting a node in LinkedList": { url: "https://leetcode.com/problems/delete-node-in-a-linked-list/", platform: "lc" },
  "Design Add And Search Words Data Structure": { url: "https://leetcode.com/problems/design-add-and-search-words-data-structure/", platform: "lc" },
  "Design Add and Search Words": { url: "https://leetcode.com/problems/design-add-and-search-words-data-structure/", platform: "lc" },
  "Design Hit Counter": { url: "https://leetcode.com/problems/design-hit-counter/", platform: "lc" },
  "Design Linked List": { url: "https://leetcode.com/problems/design-linked-list/", platform: "lc" },
  "Design twitter": { url: "https://leetcode.com/problems/design-twitter/", platform: "lc" },
  "Detect Cycle in Directed Graph (GFG)": { url: "https://www.geeksforgeeks.org/problems/detect-cycle-in-a-directed-graph/1", platform: "gfg" },
  "Detect Cycle in Undirected Graph (GFG)": { url: "https://www.geeksforgeeks.org/problems/detect-cycle-in-an-undirected-graph/1", platform: "gfg" },
  "Detect Squares": { url: "https://leetcode.com/problems/detect-squares/", platform: "lc" },
  "Detect a loop in LL": { url: "https://leetcode.com/problems/linked-list-cycle/", platform: "lc" },
  "Diameter of Binary Tree": { url: "https://leetcode.com/problems/diameter-of-binary-tree/", platform: "lc" },
  "Difference Array - Range Addition": { url: "https://leetcode.com/problems/range-addition/", platform: "lc" },
  "Dijkstra's Algorithm": { url: "https://www.geeksforgeeks.org/problems/implementing-dijkstra-set-1-adjacency-matrix/1", platform: "gfg" },
  "Disjoint Set [Union by Rank]": { url: "", platform: "lc" },
  "Disjoint Set [Union by Size]": { url: "", platform: "lc" },
  "Distinct Subsequences": { url: "https://leetcode.com/problems/distinct-subsequences/", platform: "lc" },
  "Distinct Subsequences| (DP-32)": { url: "https://leetcode.com/problems/distinct-subsequences/", platform: "lc" },
  "Distinct Substrings Count (Rolling Hash / Trie)": { url: "https://www.geeksforgeeks.org/count-distinct-substrings-of-a-string-using-suffix-trie/", platform: "gfg" },
  "Divide two integers without using multiplication, division and mod operator": { url: "https://leetcode.com/problems/divide-two-integers/", platform: "lc" },
  "Djisktra's Algorithm": { url: "", platform: "lc" },
  "Dungeon Game": { url: "https://leetcode.com/problems/dungeon-game/", platform: "lc" },
  "Dynamic Programming Introduction": { url: "", platform: "lc" },
  "Edit Distance": { url: "https://leetcode.com/problems/edit-distance/", platform: "lc" },
  "Edit Distance | (DP-33)": { url: "https://leetcode.com/problems/edit-distance/", platform: "lc" },
  "Employee Free Time": { url: "https://leetcode.com/problems/employee-free-time/", platform: "lc" },
  "Encode and Decode Strings": { url: "https://leetcode.com/problems/encode-and-decode-strings/", platform: "lc" },
  "Encode and Decode Strings (Leetcode Premium)": { url: "https://leetcode.com/problems/encode-and-decode-strings/", platform: "lc" },
  "Episode 05: 0/1 Knapsack": { url: "https://www.geeksforgeeks.org/problems/0-1-knapsack-problem0927/1", platform: "gfg" },
  "Episode 06: tabulation Intro": { url: "", platform: "lc" },
  "Episode 07: 0/1 Knapsack Tabulation": { url: "", platform: "lc" },
  "Episode 08: Subset sum": { url: "https://www.geeksforgeeks.org/problems/subset-sum-problem-1611555638/1", platform: "gfg" },
  "Episode 11 : LIS Tabulation": { url: "https://leetcode.com/problems/longest-increasing-subsequence/", platform: "lc" },
  "Equal Row and Column Pairs": { url: "https://leetcode.com/problems/equal-row-and-column-pairs/", platform: "lc" },
  "Evaluate Boolean Expression to True|(DP-52)": { url: "https://leetcode.com/problems/parsing-a-boolean-expression/", platform: "lc" },
  "Evaluate Reverse Polish Notation": { url: "https://leetcode.com/problems/evaluate-reverse-polish-notation/", platform: "lc" },
  "Excel Sheet Column Number": { url: "https://leetcode.com/problems/excel-sheet-column-number/", platform: "lc" },
  "Exclusive Time of Functions": { url: "https://leetcode.com/problems/exclusive-time-of-functions/", platform: "lc" },
  "Expression Add Operators": { url: "https://leetcode.com/problems/expression-add-operators/", platform: "lc" },
  "Factorial Trailing Zeroes": { url: "https://leetcode.com/problems/factorial-trailing-zeroes/", platform: "lc" },
  "Factorial of N numbers": { url: "", platform: "lc" },
  "Falling Squares": { url: "https://leetcode.com/problems/falling-squares/", platform: "lc" },
  "Fibonacci Number": { url: "https://leetcode.com/problems/fibonacci-number/", platform: "lc" },
  "Find All Anagrams in a String": { url: "https://leetcode.com/problems/find-all-anagrams-in-a-string/", platform: "lc" },
  "Find All Nodes at Distance K in Binary Tree": { url: "https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree/", platform: "lc" },
  "Find All Occurrences of Pattern in String (Z-algo)": { url: "https://leetcode.com/problems/find-all-occurrences-of-a-pattern-in-a-string/", platform: "lc" },
  "Find Critical and Pseudo-Critical Edges in MST": { url: "https://leetcode.com/problems/find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree/", platform: "lc" },
  "Find Eventual Safe States": { url: "https://leetcode.com/problems/find-eventual-safe-states/", platform: "lc" },
  "Find First and Last Position of Element": { url: "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/", platform: "lc" },
  "Find K Pairs with Smallest Sums": { url: "https://leetcode.com/problems/find-k-pairs-with-smallest-sums/", platform: "lc" },
  "Find K closest elements": { url: "https://leetcode.com/problems/find-k-closest-elements/", platform: "lc" },
  "Find K-th smallest/largest element in BST": { url: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/", platform: "lc" },
  "Find Median From Data Stream": { url: "https://leetcode.com/problems/find-median-from-data-stream/", platform: "lc" },
  "Find Median from Data Stream": { url: "https://leetcode.com/problems/find-median-from-data-stream/", platform: "lc" },
  "Find Min/Max in BST": { url: "https://www.geeksforgeeks.org/problems/minimum-element-in-bst/1", platform: "gfg" },
  "Find Minimum in Rotated Sorted Array": { url: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/", platform: "lc" },
  "Find Peak Element": { url: "https://leetcode.com/problems/find-peak-element/", platform: "lc" },
  "Find Peak Element (2D Matrix)": { url: "https://leetcode.com/problems/find-peak-element/", platform: "lc" },
  "Find Pivot Index": { url: "https://leetcode.com/problems/find-pivot-index/", platform: "lc" },
  "Find Prime Factorisation of a Number using Sieve": { url: "", platform: "lc" },
  "Find The Duplicate Number": { url: "https://leetcode.com/problems/find-the-duplicate-number/", platform: "lc" },
  "Find eventual safe states": { url: "https://leetcode.com/problems/find-eventual-safe-states/", platform: "lc" },
  "Find if Path Exists in Graph": { url: "https://leetcode.com/problems/find-if-path-exists-in-graph/", platform: "lc" },
  "Find in Mountain Array": { url: "https://leetcode.com/problems/find-in-mountain-array/", platform: "lc" },
  "Find minimum in Rotated Sorted Array": { url: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/", platform: "lc" },
  "Find missing number in an array": { url: "https://leetcode.com/problems/missing-number/", platform: "lc" },
  "Find number of rotations to sorted array": { url: "https://www.geeksforgeeks.org/problems/find-k-rotation5512/1", platform: "gfg" },
  "Find out how many times has an array been rotated": { url: "", platform: "lc" },
  "Find pairs with given sum in DLL": { url: "", platform: "lc" },
  "Find peak element": { url: "https://leetcode.com/problems/find-peak-element/", platform: "lc" },
  "Find square root of a number in log n": { url: "", platform: "lc" },
  "Find the Duplicate Number": { url: "https://leetcode.com/problems/find-the-duplicate-number/", platform: "lc" },
  "Find the Middle of Linked List": { url: "https://leetcode.com/problems/middle-of-the-linked-list/", platform: "lc" },
  "Find the Nth root of a number using binary search": { url: "", platform: "lc" },
  "Find the Union": { url: "", platform: "lc" },
  "Find the city with the smallest number of neighbors in a threshold distance": { url: "https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/", platform: "lc" },
  "Find the first or last occurrence of a given number in a sorted array": { url: "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/", platform: "lc" },
  "Find the highest/lowest frequency element": { url: "https://leetcode.com/problems/frequency-of-the-most-frequent-element/", platform: "lc" },
  "Find the intersection point of Y LL": { url: "https://leetcode.com/problems/intersection-of-two-linked-lists/", platform: "lc" },
  "Find the length of the linkedlist [learn traversal]": { url: "", platform: "lc" },
  "Find the number that appears once, and other numbers twice.": { url: "https://leetcode.com/problems/single-number/", platform: "lc" },
  "Find the repeating and missing number": { url: "", platform: "lc" },
  "Find the row with maximum number of 1's": { url: "", platform: "lc" },
  "Find the smallest Divisor": { url: "https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold/", platform: "lc" },
  "Find the starting point in LL": { url: "https://leetcode.com/problems/linked-list-cycle-ii/", platform: "lc" },
  "Find the two numbers appearing odd number of times": { url: "", platform: "lc" },
  "Find xor of numbers from L to R": { url: "", platform: "lc" },
  "First Bad Version": { url: "https://leetcode.com/problems/first-bad-version/", platform: "lc" },
  "First Non-repeating Character": { url: "https://leetcode.com/problems/first-unique-character-in-a-string/", platform: "lc" },
  "Flatten Binary Tree to Linked List": { url: "https://leetcode.com/problems/flatten-binary-tree-to-linked-list/", platform: "lc" },
  "Flatten Binary Tree to LinkedList": { url: "https://leetcode.com/problems/flatten-binary-tree-to-linked-list/", platform: "lc" },
  "Flatten Nested List Iterator": { url: "https://leetcode.com/problems/flatten-nested-list-iterator/", platform: "lc" },
  "Flatten a Multilevel Doubly Linked List": { url: "https://leetcode.com/problems/flatten-a-multilevel-doubly-linked-list/", platform: "lc" },
  "Flattening of LL": { url: "", platform: "lc" },
  "Flip Equivalent Tree": { url: "https://leetcode.com/problems/flip-equivalent-binary-trees/", platform: "lc" },
  "Flood Fill": { url: "https://leetcode.com/problems/flood-fill/", platform: "lc" },
  "Flood fill": { url: "https://leetcode.com/problems/flood-fill/", platform: "lc" },
  "Floor in a Binary Search Tree": { url: "", platform: "lc" },
  "Floor/Ceil in Sorted Array": { url: "", platform: "lc" },
  "Floyd Warshal Algorithm": { url: "", platform: "lc" },
  "For loops": { url: "", platform: "lc" },
  "Fraction to Recurring Decimal": { url: "https://leetcode.com/problems/fraction-to-recurring-decimal/", platform: "lc" },
  "Fractional Knapsack Problem": { url: "", platform: "lc" },
  "Frog Jump with k distances(DP-4)": { url: "", platform: "lc" },
  "Frog Jump(DP-3)": { url: "https://www.geeksforgeeks.org/problems/minimal-cost/1", platform: "gfg" },
  "Fruit Into Baskets": { url: "https://leetcode.com/problems/fruit-into-baskets/", platform: "lc" },
  "Functions (Pass by Reference and Value)": { url: "", platform: "lc" },
  "Furthest Building You Can Reach": { url: "https://leetcode.com/problems/furthest-building-you-can-reach/", platform: "lc" },
  "GCD / LCM (GFG)": { url: "https://www.geeksforgeeks.org/c-program-find-gcd-hcf-two-numbers/", platform: "gfg" },
  "GCD Or HCF": { url: "", platform: "lc" },
  "GRAPH BFS": { url: "https://www.geeksforgeeks.org/problems/bfs-traversal-of-graph/1", platform: "gfg" },
  "Gas Station": { url: "https://leetcode.com/problems/gas-station/", platform: "lc" },
  "Generate Paranthesis": { url: "https://leetcode.com/problems/generate-parentheses/", platform: "lc" },
  "Generate Parentheses": { url: "https://leetcode.com/problems/generate-parentheses/", platform: "lc" },
  "Generate all binary strings": { url: "", platform: "lc" },
  "Graph DFS": { url: "https://www.geeksforgeeks.org/problems/depth-first-traversal-for-a-graph/1", platform: "gfg" },
  "Graph Representation | C++": { url: "", platform: "lc" },
  "Graph Representation | Java": { url: "", platform: "lc" },
  "Graph Valid Tree": { url: "https://leetcode.com/problems/graph-valid-tree/", platform: "lc" },
  "Graph and Types": { url: "", platform: "lc" },
  "Greedy algorithm to find minimum number of coins": { url: "", platform: "lc" },
  "Grid Unique Paths 2 (DP 9)": { url: "https://leetcode.com/problems/unique-paths-ii/", platform: "lc" },
  "Grid Unique Paths : DP on Grids (DP8)": { url: "https://leetcode.com/problems/unique-paths/", platform: "lc" },
  "Group Anagrams": { url: "https://leetcode.com/problems/group-anagrams/", platform: "lc" },
  "Grumpy Bookstore Owner": { url: "https://leetcode.com/problems/grumpy-bookstore-owner/", platform: "lc" },
  "H index 2": { url: "https://leetcode.com/problems/h-index-ii/", platform: "lc" },
  "Hand of Straights": { url: "https://leetcode.com/problems/hand-of-straights/", platform: "lc" },
  "Hands of Straights": { url: "https://leetcode.com/problems/hand-of-straights/", platform: "lc" },
  "Happy Number": { url: "https://leetcode.com/problems/happy-number/", platform: "lc" },
  "Hashing In Strings | Theory": { url: "", platform: "lc" },
  "Hashing Theory": { url: "", platform: "lc" },
  "Height of a Binary Tree": { url: "https://leetcode.com/problems/maximum-depth-of-binary-tree/", platform: "lc" },
  "House Robber": { url: "https://leetcode.com/problems/house-robber/", platform: "lc" },
  "House Robber (DP 6)": { url: "https://leetcode.com/problems/house-robber/", platform: "lc" },
  "House Robber II (Circular)": { url: "https://leetcode.com/problems/house-robber-ii/", platform: "lc" },
  "House Robber III (Tree)": { url: "https://leetcode.com/problems/house-robber-iii/", platform: "lc" },
  "IPO (Maximize Capital)": { url: "https://leetcode.com/problems/ipo/", platform: "lc" },
  "If Else statements": { url: "", platform: "lc" },
  "Implement Atoi": { url: "https://leetcode.com/problems/string-to-integer-atoi/", platform: "lc" },
  "Implement Lower Bound": { url: "", platform: "lc" },
  "Implement Min Stack": { url: "https://leetcode.com/problems/min-stack/", platform: "lc" },
  "Implement Queue using Arrays": { url: "", platform: "lc" },
  "Implement Queue using Stack": { url: "https://leetcode.com/problems/implement-queue-using-stacks/", platform: "lc" },
  "Implement Stack using Arrays": { url: "", platform: "lc" },
  "Implement Stack using Queue": { url: "https://leetcode.com/problems/implement-stack-using-queues/", platform: "lc" },
  "Implement TRIE | INSERT | SEARCH | STARTSWITH": { url: "https://leetcode.com/problems/implement-trie-prefix-tree/", platform: "lc" },
  "Implement Trie (Prefix Tree)": { url: "https://leetcode.com/problems/implement-trie-prefix-tree/", platform: "lc" },
  "Implement Trie - 2 (Prefix Tree)": { url: "", platform: "lc" },
  "Implement Upper Bound": { url: "", platform: "lc" },
  "Implement queue using Linkedlist": { url: "", platform: "lc" },
  "Implement stack using Linkedlist": { url: "", platform: "lc" },
  "Infix to Postfix Conversion using Stack": { url: "", platform: "lc" },
  "Inorder": { url: "https://leetcode.com/problems/binary-tree-inorder-traversal/", platform: "lc" },
  "Inorder Successor/Predecessor in BST": { url: "https://leetcode.com/problems/inorder-successor-in-bst/", platform: "lc" },
  "Inorder Traversal of Binary Tree": { url: "https://leetcode.com/problems/binary-tree-inorder-traversal/", platform: "lc" },
  "Insert Interval": { url: "https://leetcode.com/problems/insert-interval/", platform: "lc" },
  "Insert a given Node in Binary Search Tree": { url: "https://leetcode.com/problems/insert-into-a-binary-search-tree/", platform: "lc" },
  "Insert a node in DLL": { url: "", platform: "lc" },
  "Inserting a node in LinkedList": { url: "", platform: "lc" },
  "Insertion Sort": { url: "", platform: "lc" },
  "Integer to English Words": { url: "https://leetcode.com/problems/integer-to-english-words/", platform: "lc" },
  "Integer to Roman": { url: "https://leetcode.com/problems/integer-to-roman/", platform: "lc" },
  "Interleaving String": { url: "https://leetcode.com/problems/interleaving-string/", platform: "lc" },
  "Intersection of Two Linked Lists": { url: "https://leetcode.com/problems/intersection-of-two-linked-lists/", platform: "lc" },
  "Intervals Intersection": { url: "https://leetcode.com/problems/interval-list-intersections/", platform: "lc" },
  "Introduction to Binary Search Tree": { url: "", platform: "lc" },
  "Introduction to Bit Manipulation [Theory]": { url: "", platform: "lc" },
  "Introduction to DLL, learn about struct, and how is node represented": { url: "", platform: "lc" },
  "Introduction to LinkedList, learn about struct, and how is node represented": { url: "", platform: "lc" },
  "Introduction to Priority Queues using Binary Heaps": { url: "", platform: "lc" },
  "Introduction to Trees": { url: "", platform: "lc" },
  "Invert Binary Tree": { url: "https://leetcode.com/problems/invert-binary-tree/", platform: "lc" },
  "Is Graph Bipartite?": { url: "https://leetcode.com/problems/is-graph-bipartite/", platform: "lc" },
  "Isomorphic String": { url: "https://leetcode.com/problems/isomorphic-strings/", platform: "lc" },
  "Isomorphic Strings": { url: "https://leetcode.com/problems/isomorphic-strings/", platform: "lc" },
  "Java Collections": { url: "", platform: "lc" },
  "Job sequencing Problem": { url: "", platform: "lc" },
  "Jump Game": { url: "https://leetcode.com/problems/jump-game/", platform: "lc" },
  "Jump Game 2": { url: "https://leetcode.com/problems/jump-game-ii/", platform: "lc" },
  "Jump Game II": { url: "https://leetcode.com/problems/jump-game-ii/", platform: "lc" },
  "Jump Game III": { url: "https://leetcode.com/problems/jump-game-iii/", platform: "lc" },
  "Jump Game VI": { url: "https://leetcode.com/problems/jump-game-vi/", platform: "lc" },
  "K Closest Points to Origin": { url: "https://leetcode.com/problems/k-closest-points-to-origin/", platform: "lc" },
  "K Radius Subarray Averages": { url: "https://leetcode.com/problems/k-radius-subarray-averages/", platform: "lc" },
  "K Shortest Paths (Yen's)": { url: "https://leetcode.com/problems/k-highest-ranked-items-within-a-price-range/", platform: "lc" },
  "K most frequent elements": { url: "https://leetcode.com/problems/top-k-frequent-elements/", platform: "lc" },
  "K-th Symbol in Grammar": { url: "https://leetcode.com/problems/k-th-symbol-in-grammar/", platform: "lc" },
  "KMP - Implement strStr()": { url: "https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/", platform: "lc" },
  "Kadane's Algorithm, maximum subarray sum": { url: "https://leetcode.com/problems/maximum-subarray/", platform: "lc" },
  "Kahn's Algorithm": { url: "", platform: "lc" },
  "Koko Eating Bananas": { url: "https://leetcode.com/problems/koko-eating-bananas/", platform: "lc" },
  "Kosaraju's Algorithm": { url: "", platform: "lc" },
  "Kruskal's Algorithm": { url: "", platform: "lc" },
  "Kth Largest Element in an Array": { url: "https://leetcode.com/problems/kth-largest-element-in-an-array/", platform: "lc" },
  "Kth Missing Positive Number": { url: "https://leetcode.com/problems/kth-missing-positive-number/#:~:text=Given%20an%20array%20arr%20of,13%2C...%5D.", platform: "lc" },
  "Kth Smallest Element in a BST": { url: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/", platform: "lc" },
  "Kth Smallest Element in a Sorted Matrix": { url: "https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/", platform: "lc" },
  "Kth element of 2 sorted arrays": { url: "", platform: "lc" },
  "Kth largest element in a stream of running integers": { url: "https://leetcode.com/problems/kth-largest-element-in-a-stream/#:~:text=Implement%20KthLargest%20class%3A,largest%20element%20in%20the%20stream.", platform: "lc" },
  "Kth largest element in an array [use priority queue]": { url: "https://leetcode.com/problems/kth-largest-element-in-an-array/", platform: "lc" },
  "Kth smallest element in an array [use priority queue]": { url: "", platform: "lc" },
  "Kth weakest row in Matrix": { url: "https://leetcode.com/problems/the-k-weakest-rows-in-a-matrix/", platform: "lc" },
  "LAST STONE WEIGHT": { url: "https://leetcode.com/problems/last-stone-weight/", platform: "lc" },
  "LCA in Binary Search Tree": { url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/", platform: "lc" },
  "LCA in Binary Tree": { url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/", platform: "lc" },
  "LCA of Deepest Leaves": { url: "https://leetcode.com/problems/lowest-common-ancestor-of-deepest-leaves/", platform: "lc" },
  "LFU cache": { url: "https://leetcode.com/problems/lfu-cache/", platform: "lc" },
  "LRU Cache": { url: "https://leetcode.com/problems/lru-cache/", platform: "lc" },
  "LRU cache (IMPORTANT)": { url: "https://leetcode.com/problems/lru-cache/", platform: "lc" },
  "Largest BST in Binary Tree": { url: "", platform: "lc" },
  "Largest Component Size by Common Factor": { url: "https://leetcode.com/problems/largest-component-size-by-common-factor/", platform: "lc" },
  "Largest Divisible Subset": { url: "https://leetcode.com/problems/largest-divisible-subset/", platform: "lc" },
  "Largest Divisible Subset|(DP-44)": { url: "https://leetcode.com/problems/largest-divisible-subset/", platform: "lc" },
  "Largest Element in an Array": { url: "", platform: "lc" },
  "Largest Number": { url: "https://leetcode.com/problems/largest-number/", platform: "lc" },
  "Largest Number After Digit Swaps by Parity": { url: "https://leetcode.com/problems/largest-number-after-digit-swaps-by-parity/", platform: "lc" },
  "Largest Rectangle in Histogram": { url: "https://leetcode.com/problems/largest-rectangle-in-histogram/", platform: "lc" },
  "Largest Subarray with 0 Sum": { url: "", platform: "lc" },
  "Largest odd number in a string": { url: "https://leetcode.com/problems/largest-odd-number-in-string/", platform: "lc" },
  "Largest rectangle in a histogram": { url: "https://leetcode.com/problems/largest-rectangle-in-histogram/", platform: "lc" },
  "Last Stone Weight": { url: "https://leetcode.com/problems/last-stone-weight/", platform: "lc" },
  "Last Stone Weight II": { url: "https://leetcode.com/problems/last-stone-weight-ii/", platform: "lc" },
  "Leaders in an Array problem": { url: "https://www.geeksforgeeks.org/problems/leaders-in-an-array-1587115620/1", platform: "gfg" },
  "Learn All Patterns of Subsequences (Theory)": { url: "", platform: "lc" },
  "Least Number of Unique Integers after K Removals": { url: "https://leetcode.com/problems/least-number-of-unique-integers-after-k-removals/", platform: "lc" },
  "Left Rotate an array by one place": { url: "https://leetcode.com/problems/rotate-array/", platform: "lc" },
  "Lemonade Change": { url: "https://leetcode.com/problems/lemonade-change/", platform: "lc" },
  "Length of Loop in LL": { url: "", platform: "lc" },
  "Letter Combinations of a Phone Number": { url: "https://leetcode.com/problems/letter-combinations-of-a-phone-number/", platform: "lc" },
  "Letter Combinations of a Phone number": { url: "https://leetcode.com/problems/letter-combinations-of-a-phone-number/", platform: "lc" },
  "Letter Tile Possibilities": { url: "https://leetcode.com/problems/letter-tile-possibilities/", platform: "lc" },
  "Level Order II": { url: "https://leetcode.com/problems/binary-tree-level-order-traversal-ii/", platform: "lc" },
  "Level order Traversal / Level order traversal in spiral form": { url: "https://leetcode.com/problems/binary-tree-level-order-traversal/", platform: "lc" },
  "Linear Search": { url: "https://www.geeksforgeeks.org/linear-search/", platform: "gfg" },
  "Linked List Cycle (Fast-Slow)": { url: "https://leetcode.com/problems/linked-list-cycle/", platform: "lc" },
  "Linked List Cycle II (Find Start)": { url: "https://leetcode.com/problems/linked-list-cycle-ii/", platform: "lc" },
  "Longest Bitonic Subsequence |(DP-46)": { url: "https://www.geeksforgeeks.org/problems/longest-bitonic-subsequence0824/1", platform: "gfg" },
  "Longest Common Prefix": { url: "https://leetcode.com/problems/longest-common-prefix/", platform: "lc" },
  "Longest Common Subsequence": { url: "https://leetcode.com/problems/longest-common-subsequence/", platform: "lc" },
  "Longest Common Subsequence | (DP - 25)": { url: "https://leetcode.com/problems/longest-common-subsequence/", platform: "lc" },
  "Longest Common Substring | (DP - 27)": { url: "https://www.geeksforgeeks.org/problems/longest-common-substring1452/1", platform: "gfg" },
  "Longest Consecutive Sequence": { url: "https://leetcode.com/problems/longest-consecutive-sequence/", platform: "lc" },
  "Longest Consecutive Sequence in an Array": { url: "https://leetcode.com/problems/longest-consecutive-sequence/solution/", platform: "lc" },
  "Longest Duplicate Substring": { url: "https://leetcode.com/problems/longest-duplicate-substring/", platform: "lc" },
  "Longest Happy Prefix (KMP)": { url: "https://leetcode.com/problems/longest-happy-prefix/", platform: "lc" },
  "Longest Increasing Path In a Matrix": { url: "https://leetcode.com/problems/longest-increasing-path-in-a-matrix/", platform: "lc" },
  "Longest Increasing Subsequence": { url: "https://leetcode.com/problems/longest-increasing-subsequence/", platform: "lc" },
  "Longest Increasing Subsequence |(DP-41)": { url: "https://leetcode.com/problems/longest-increasing-subsequence/", platform: "lc" },
  "Longest Increasing Subsequence |(DP-43)": { url: "https://leetcode.com/problems/longest-increasing-subsequence/", platform: "lc" },
  "Longest Nice Subarray": { url: "https://leetcode.com/problems/longest-nice-subarray/", platform: "lc" },
  "Longest Palindrome": { url: "https://leetcode.com/problems/longest-palindrome/", platform: "lc" },
  "Longest Palindromic Subsequence": { url: "https://leetcode.com/problems/longest-palindromic-subsequence/", platform: "lc" },
  "Longest Palindromic Subsequence | (DP-28)": { url: "https://leetcode.com/problems/longest-palindromic-subsequence/", platform: "lc" },
  "Longest Palindromic Substring (Manacher's / expand)": { url: "https://leetcode.com/problems/longest-palindromic-substring/", platform: "lc" },
  "Longest Palindromic Substring[Do it without DP]": { url: "https://leetcode.com/problems/longest-palindromic-substring/", platform: "lc" },
  "Longest Repeating Character Replacement": { url: "https://leetcode.com/problems/longest-repeating-character-replacement/", platform: "lc" },
  "Longest String Chain|(DP-45)": { url: "https://leetcode.com/problems/longest-string-chain/", platform: "lc" },
  "Longest String with All Prefixes": { url: "", platform: "lc" },
  "Longest Subarray of 1's After Deleting One Element": { url: "https://leetcode.com/problems/longest-subarray-of-1s-after-deleting-one-element/", platform: "lc" },
  "Longest Substring Without Repeating Characters": { url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/", platform: "lc" },
  "Longest Substring with At Most K Distinct Characters": { url: "https://leetcode.com/problems/longest-substring-with-at-most-k-distinct-characters/", platform: "lc" },
  "Longest Substring with K Distinct Characters": { url: "https://leetcode.com/problems/longest-substring-with-at-most-k-distinct-characters/", platform: "lc" },
  "Longest Turbulent Subarray": { url: "https://leetcode.com/problems/longest-turbulent-subarray/", platform: "lc" },
  "Longest Valid Parentheses": { url: "https://leetcode.com/problems/longest-valid-parentheses/", platform: "lc" },
  "Longest happy prefix": { url: "https://leetcode.com/problems/longest-happy-prefix/", platform: "lc" },
  "Longest subarray with given sum K(positives)": { url: "https://www.geeksforgeeks.org/problems/longest-sub-array-with-sum-k0809/1", platform: "gfg" },
  "Longest subarray with sum K (Positives + Negatives)": { url: "", platform: "lc" },
  "Lowest Common Ancestor of BST": { url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/", platform: "lc" },
  "Lowest Common Ancestor of Binary Tree": { url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/", platform: "lc" },
  "M Coloring Problem": { url: "https://www.geeksforgeeks.org/problems/m-coloring-problem-1587115620/1", platform: "gfg" },
  "M Coloring Problem (GFG)": { url: "https://www.geeksforgeeks.org/problems/m-coloring-problem-1587115620/1", platform: "gfg" },
  "MInimum Size Substring": { url: "https://leetcode.com/problems/minimum-window-substring/", platform: "lc" },
  "Majority Element (>n/2 times)": { url: "https://leetcode.com/problems/majority-element/", platform: "lc" },
  "Majority Element (n/3 times)": { url: "https://leetcode.com/problems/majority-element/", platform: "lc" },
  "Making a Large Island": { url: "https://leetcode.com/problems/making-a-large-island/", platform: "lc" },
  "Matrix Chain Multiplication (GFG)": { url: "https://www.geeksforgeeks.org/matrix-chain-multiplication-dp-8/", platform: "gfg" },
  "Matrix Chain Multiplication | Bottom-Up|(DP-49)": { url: "", platform: "lc" },
  "Matrix Chain Multiplication|(DP-48)": { url: "https://www.geeksforgeeks.org/matrix-chain-multiplication-dp-8/", platform: "gfg" },
  "Matrix Median": { url: "", platform: "lc" },
  "Max Area of Island": { url: "https://leetcode.com/problems/max-area-of-island/", platform: "lc" },
  "Max Consecutive Ones III": { url: "https://leetcode.com/problems/max-consecutive-ones-iii/", platform: "lc" },
  "Max candies to k children": { url: "https://leetcode.com/problems/fair-distribution-of-cookies/", platform: "lc" },
  "Maximal Rectangle": { url: "https://leetcode.com/problems/maximal-rectangle/", platform: "lc" },
  "Maximal Rectangles": { url: "https://leetcode.com/problems/maximal-rectangle/", platform: "lc" },
  "Maximal Square": { url: "https://leetcode.com/problems/maximal-square/", platform: "lc" },
  "Maximize Number of Subsequences": { url: "https://leetcode.com/problems/maximize-number-of-subsequences-in-a-string/", platform: "lc" },
  "Maximum Absolute Sum of Any Subarray": { url: "https://leetcode.com/problems/maximum-absolute-sum-of-any-subarray/", platform: "lc" },
  "Maximum Consecutive Ones": { url: "https://leetcode.com/problems/max-consecutive-ones/", platform: "lc" },
  "Maximum Depth of Binary Tree": { url: "https://leetcode.com/problems/maximum-depth-of-binary-tree/", platform: "lc" },
  "Maximum Frequency Stack": { url: "https://leetcode.com/problems/maximum-frequency-stack/", platform: "lc" },
  "Maximum Nesting Depth of Paranthesis": { url: "https://leetcode.com/problems/maximum-nesting-depth-of-the-parentheses/", platform: "lc" },
  "Maximum Number of Balloons": { url: "https://leetcode.com/problems/maximum-number-of-balloons/", platform: "lc" },
  "Maximum Performance of a Team": { url: "https://leetcode.com/problems/maximum-performance-of-a-team/", platform: "lc" },
  "Maximum Points You Can Obtain from Cards": { url: "https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/", platform: "lc" },
  "Maximum Product Subarray": { url: "https://leetcode.com/problems/maximum-product-subarray/", platform: "lc" },
  "Maximum Subarray (Kadane's)": { url: "https://leetcode.com/problems/maximum-subarray/", platform: "lc" },
  "Maximum Subarray Min-Product": { url: "https://leetcode.com/problems/maximum-subarray-min-product/", platform: "lc" },
  "Maximum Sum Circular Subarray": { url: "https://leetcode.com/problems/maximum-sum-circular-subarray/", platform: "lc" },
  "Maximum Sum Combination": { url: "", platform: "lc" },
  "Maximum Sum Rectangle (2D Kadane)": { url: "https://leetcode.com/problems/max-sum-of-rectangle-no-larger-than-k/", platform: "lc" },
  "Maximum Sum Subarray of Size K": { url: "https://www.geeksforgeeks.org/find-maximum-average-subarray-of-k-length/", platform: "gfg" },
  "Maximum Sum Subarray of Size K (GFG)": { url: "https://www.geeksforgeeks.org/find-maximum-average-subarray-of-k-length/", platform: "gfg" },
  "Maximum Sum of Two Non-Overlapping Subarrays": { url: "https://leetcode.com/problems/maximum-sum-of-two-non-overlapping-subarrays/", platform: "lc" },
  "Maximum Units on a Truck": { url: "https://leetcode.com/problems/maximum-units-on-a-truck/", platform: "lc" },
  "Maximum Width of Binary Tree": { url: "https://leetcode.com/problems/maximum-width-of-binary-tree/", platform: "lc" },
  "Maximum XOR With an Element From Array": { url: "https://leetcode.com/problems/maximum-xor-with-an-element-from-array/", platform: "lc" },
  "Maximum XOR of Two Numbers in Array": { url: "https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/", platform: "lc" },
  "Maximum XOR of two numbers in an array": { url: "https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/", platform: "lc" },
  "Maximum path sum": { url: "https://leetcode.com/problems/binary-tree-maximum-path-sum/", platform: "lc" },
  "Maximum point you can obtain from cards": { url: "https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/", platform: "lc" },
  "Maximum subarray sum with one deletion": { url: "https://leetcode.com/problems/maximum-subarray-sum-with-one-deletion/", platform: "lc" },
  "Maximum sum of non-adjacent elements (DP 5)": { url: "https://leetcode.com/problems/house-robber/", platform: "lc" },
  "Maximum width of a Binary Tree": { url: "https://leetcode.com/problems/maximum-width-of-binary-tree/", platform: "lc" },
  "Median of 2 sorted arrays": { url: "https://leetcode.com/problems/median-of-two-sorted-arrays/", platform: "lc" },
  "Median of Two Sorted Arrays": { url: "https://leetcode.com/problems/median-of-two-sorted-arrays/", platform: "lc" },
  "Meeting Rooms": { url: "https://www.geeksforgeeks.org/check-if-any-two-intervals-overlap-among-a-given-set-of-intervals/", platform: "gfg" },
  "Meeting Rooms (GFG / LC Premium)": { url: "https://www.geeksforgeeks.org/check-if-any-two-intervals-overlap-among-a-given-set-of-intervals/", platform: "gfg" },
  "Meeting Rooms II": { url: "https://leetcode.com/problems/meeting-rooms-ii/", platform: "lc" },
  "Meeting Rooms II (Leetcode Premium)": { url: "https://leetcode.com/problems/meeting-rooms-ii/", platform: "lc" },
  "Merge 2 BST's": { url: "https://leetcode.com/problems/binary-search-tree-iterator/", platform: "lc" },
  "Merge Intervals": { url: "https://leetcode.com/problems/merge-intervals/", platform: "lc" },
  "Merge K Sorted Arrays": { url: "https://www.geeksforgeeks.org/problems/merge-k-sorted-arrays/1", platform: "gfg" },
  "Merge K Sorted Lists": { url: "https://leetcode.com/problems/merge-k-sorted-lists/", platform: "lc" },
  "Merge M sorted Lists": { url: "https://leetcode.com/problems/merge-k-sorted-lists/", platform: "lc" },
  "Merge Overlapping Subintervals": { url: "https://leetcode.com/problems/merge-intervals/", platform: "lc" },
  "Merge Triplets to Form Target Triplet": { url: "https://leetcode.com/problems/merge-triplets-to-form-target-triplet/", platform: "lc" },
  "Merge Two Sorted Lists": { url: "https://leetcode.com/problems/merge-two-sorted-lists/", platform: "lc" },
  "Merge two sorted arrays without extra space": { url: "https://leetcode.com/problems/merge-sorted-array/", platform: "lc" },
  "Middle of a LinkedList [TortoiseHare Method]": { url: "https://leetcode.com/problems/middle-of-the-linked-list/", platform: "lc" },
  "Min Cost Climbing Stairs": { url: "https://leetcode.com/problems/min-cost-climbing-stairs/", platform: "lc" },
  "Min Cost to Connect All Points": { url: "https://leetcode.com/problems/min-cost-to-connect-all-points/", platform: "lc" },
  "Min Heap and Max Heap Implementation": { url: "", platform: "lc" },
  "Min Stack": { url: "https://leetcode.com/problems/min-stack/", platform: "lc" },
  "Min num of days to make m bouquets": { url: "https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/", platform: "lc" },
  "Min number of refueling stops": { url: "https://leetcode.com/problems/minimum-number-of-refueling-stops/", platform: "lc" },
  "Minimize Max Distance to Gas Station": { url: "https://leetcode.com/problems/minimize-max-distance-to-gas-station/", platform: "lc" },
  "Minimize Maximum Pair Sum in Array": { url: "https://leetcode.com/problems/minimize-maximum-pair-sum-in-array/", platform: "lc" },
  "Minimum Coins (DP - 20)": { url: "https://leetcode.com/problems/coin-change/", platform: "lc" },
  "Minimum Cost to Connect All Points (TSP)": { url: "https://leetcode.com/problems/min-cost-to-connect-all-points/", platform: "lc" },
  "Minimum Cost to Cut a Stick": { url: "https://leetcode.com/problems/minimum-cost-to-cut-a-stick/", platform: "lc" },
  "Minimum Cost to Cut the Stick|(DP-50)": { url: "https://leetcode.com/problems/minimum-cost-to-cut-a-stick/", platform: "lc" },
  "Minimum Deletions to Make Character Frequencies Unique": { url: "https://leetcode.com/problems/minimum-deletions-to-make-character-frequencies-unique/", platform: "lc" },
  "Minimum Depth of Binary Tree": { url: "https://leetcode.com/problems/minimum-depth-of-binary-tree/", platform: "lc" },
  "Minimum Difference Between Highest and Lowest of K Scores": { url: "https://leetcode.com/problems/minimum-difference-between-highest-and-lowest-of-k-scores/", platform: "lc" },
  "Minimum Genetic Mutation": { url: "https://leetcode.com/problems/minimum-genetic-mutation/", platform: "lc" },
  "Minimum Insertions to Make String Palindrome": { url: "https://leetcode.com/problems/minimum-insertion-steps-to-make-a-string-palindrome/", platform: "lc" },
  "Minimum Insertions/Deletions to Convert String | (DP- 30)": { url: "https://www.geeksforgeeks.org/problems/minimum-number-of-deletions-and-insertions0209/1", platform: "gfg" },
  "Minimum Interval to Include Each Query": { url: "https://leetcode.com/problems/minimum-interval-to-include-each-query/", platform: "lc" },
  "Minimum Number of Arrows to Burst Balloons": { url: "https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/", platform: "lc" },
  "Minimum Number of Taps to Open to Water a Garden": { url: "https://leetcode.com/problems/minimum-number-of-taps-to-open-to-water-a-garden/", platform: "lc" },
  "Minimum Path Sum": { url: "https://leetcode.com/problems/minimum-path-sum/", platform: "lc" },
  "Minimum Score Triangulation of Polygon": { url: "https://leetcode.com/problems/minimum-score-triangulation-of-polygon/", platform: "lc" },
  "Minimum Size Subarray Sum": { url: "https://leetcode.com/problems/minimum-size-subarray-sum/", platform: "lc" },
  "Minimum Spanning Tree": { url: "https://www.geeksforgeeks.org/problems/minimum-spanning-tree/1", platform: "gfg" },
  "Minimum Spanning Tree (Kruskal GFG)": { url: "https://www.geeksforgeeks.org/problems/minimum-spanning-tree/1", platform: "gfg" },
  "Minimum Steps to Reach Target (GFG)": { url: "https://www.geeksforgeeks.org/problems/minimum-steps-to-reach-target-by-a-knight5927/1", platform: "gfg" },
  "Minimum Subarray (GFG)": { url: "https://www.geeksforgeeks.org/smallest-sum-contiguous-subarray/", platform: "gfg" },
  "Minimum Subarray Sum": { url: "https://www.geeksforgeeks.org/problems/smallest-sum-contiguous-subarray/1", platform: "gfg" },
  "Minimum Time to Complete Trips": { url: "https://leetcode.com/problems/minimum-time-to-complete-trips/", platform: "lc" },
  "Minimum Value to Get Positive Step by Step Sum": { url: "https://leetcode.com/problems/minimum-value-to-get-positive-step-by-step-sum/", platform: "lc" },
  "Minimum Window Subsequence": { url: "https://leetcode.com/problems/minimum-window-subsequence/", platform: "lc" },
  "Minimum Window Substring": { url: "https://leetcode.com/problems/minimum-window-substring/", platform: "lc" },
  "Minimum days to make M bouquets": { url: "https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/", platform: "lc" },
  "Minimum insertions to make string palindrome | DP-29": { url: "https://leetcode.com/problems/minimum-insertion-steps-to-make-a-string-palindrome/", platform: "lc" },
  "Minimum number of bracket reversals needed to make an expression balanced": { url: "https://leetcode.com/problems/minimum-add-to-make-parentheses-valid/", platform: "lc" },
  "Minimum number of platforms required for a railway": { url: "", platform: "lc" },
  "Minimum path sum in Grid (DP 10)": { url: "https://leetcode.com/problems/minimum-path-sum/", platform: "lc" },
  "Minimum path sum in Triangular Grid (DP 11)": { url: "https://leetcode.com/problems/triangle/", platform: "lc" },
  "Minimum steps to reach end from start by performing multiplication and mod operations with array elements": { url: "", platform: "lc" },
  "Minimum time taken to BURN the Binary Tree from a Node": { url: "", platform: "lc" },
  "Minimum/Maximum Falling Path Sum (DP-12)": { url: "https://leetcode.com/problems/minimum-falling-path-sum/", platform: "lc" },
  "Missing Number": { url: "https://leetcode.com/problems/missing-number/", platform: "lc" },
  "Most stones removed with same rows or columns": { url: "https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/", platform: "lc" },
  "Move Zeroes": { url: "https://leetcode.com/problems/move-zeroes/", platform: "lc" },
  "Move Zeros to end": { url: "https://leetcode.com/problems/move-zeroes/", platform: "lc" },
  "Multiply Strings": { url: "https://leetcode.com/problems/multiply-strings/", platform: "lc" },
  "My Calendar I": { url: "https://leetcode.com/problems/my-calendar-i/", platform: "lc" },
  "N Queen": { url: "https://leetcode.com/problems/n-queens/", platform: "lc" },
  "N meetings in one room": { url: "", platform: "lc" },
  "N-Queens": { url: "https://leetcode.com/problems/n-queens/", platform: "lc" },
  "Network Delay Time (Dijkstra)": { url: "https://leetcode.com/problems/network-delay-time/", platform: "lc" },
  "Network Delay time": { url: "https://leetcode.com/problems/network-delay-time/", platform: "lc" },
  "Next Greater Element": { url: "", platform: "lc" },
  "Next Greater Element 2": { url: "https://leetcode.com/problems/next-greater-element-ii/", platform: "lc" },
  "Next Greater Element I": { url: "https://leetcode.com/problems/next-greater-element-i/", platform: "lc" },
  "Next Greater Element II (Circular)": { url: "https://leetcode.com/problems/next-greater-element-ii/", platform: "lc" },
  "Next Permutation": { url: "https://leetcode.com/problems/next-permutation/", platform: "lc" },
  "Next Smaller Element": { url: "https://www.geeksforgeeks.org/problems/next-smaller-element-1587115620/1", platform: "gfg" },
  "Ninja's Training (DP 7)": { url: "", platform: "lc" },
  "Non Overlapping Intervals": { url: "https://leetcode.com/problems/non-overlapping-intervals/", platform: "lc" },
  "Non-negative Integers without Consecutive Ones": { url: "https://leetcode.com/problems/non-negative-integers-without-consecutive-ones/", platform: "lc" },
  "Non-overlapping Intervals": { url: "https://leetcode.com/problems/non-overlapping-intervals/", platform: "lc" },
  "Number of 1 Bits": { url: "https://leetcode.com/problems/number-of-1-bits/", platform: "lc" },
  "Number of Connected Components (GFG)": { url: "https://www.geeksforgeeks.org/connected-components-in-an-undirected-graph/", platform: "gfg" },
  "Number of Distinct Islands [dfs multisource]": { url: "https://leetcode.com/problems/number-of-distinct-islands-ii/", platform: "lc" },
  "Number of Distinct Substrings (GFG/Rolling Hash)": { url: "https://www.geeksforgeeks.org/count-distinct-substrings-of-a-string-using-suffix-trie/", platform: "gfg" },
  "Number of Distinct Substrings in a String": { url: "", platform: "lc" },
  "Number of Enclaves [flood fill implementation - multisource]": { url: "https://leetcode.com/problems/number-of-enclaves/", platform: "lc" },
  "Number of Islands": { url: "https://leetcode.com/problems/number-of-islands/", platform: "lc" },
  "Number of Islands II (Online)": { url: "https://leetcode.com/problems/number-of-islands-ii/", platform: "lc" },
  "Number of LIS": { url: "https://leetcode.com/problems/number-of-longest-increasing-subsequence/", platform: "lc" },
  "Number of Longest Increasing Subsequences|(DP-47)": { url: "https://leetcode.com/problems/number-of-longest-increasing-subsequence/", platform: "lc" },
  "Number of Matching Subsequences": { url: "https://leetcode.com/problems/number-of-matching-subsequences/", platform: "lc" },
  "Number of NGEs to the right": { url: "", platform: "lc" },
  "Number of Operations to Make Network Connected": { url: "https://leetcode.com/problems/number-of-operations-to-make-network-connected/", platform: "lc" },
  "Number of Pairs of Interchangeable Rectangles": { url: "https://leetcode.com/problems/number-of-pairs-of-interchangeable-rectangles/", platform: "lc" },
  "Number of Provinces (DSU)": { url: "https://leetcode.com/problems/number-of-provinces/", platform: "lc" },
  "Number of Substrings Containing All Three Characters": { url: "https://leetcode.com/problems/number-of-substrings-containing-all-three-characters/", platform: "lc" },
  "Number of Visible People in a Queue": { url: "https://leetcode.com/problems/number-of-visible-people-in-a-queue/", platform: "lc" },
  "Number of Ways to Arrive at Destination": { url: "https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/", platform: "lc" },
  "Number of Ways to Split Array": { url: "https://leetcode.com/problems/number-of-ways-to-split-array/", platform: "lc" },
  "Number of island II": { url: "https://leetcode.com/problems/number-of-islands-ii/", platform: "lc" },
  "Number of operations to make network connected": { url: "https://leetcode.com/problems/number-of-operations-to-make-network-connected/", platform: "lc" },
  "Number of provinces (leetcode)": { url: "https://leetcode.com/problems/number-of-provinces/", platform: "lc" },
  "Number of substring containing all three characters": { url: "https://leetcode.com/problems/number-of-substrings-containing-all-three-characters/", platform: "lc" },
  "Number of ways to arrive at destination": { url: "https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/", platform: "lc" },
  "Odd Even Linked List": { url: "https://leetcode.com/problems/odd-even-linked-list/", platform: "lc" },
  "Online Stock Span": { url: "https://leetcode.com/problems/online-stock-span/", platform: "lc" },
  "Open the Lock": { url: "https://leetcode.com/problems/open-the-lock/", platform: "lc" },
  "Overlapping Intervals": { url: "https://www.geeksforgeeks.org/problems/overlapping-intervals--170633/1", platform: "gfg" },
  "Pacific Atlantic Water Flow": { url: "https://leetcode.com/problems/pacific-atlantic-water-flow/", platform: "lc" },
  "Painter's partition": { url: "https://www.geeksforgeeks.org/problems/the-painters-partition-problem1535/1", platform: "gfg" },
  "Palindrome Linked List": { url: "https://leetcode.com/problems/palindrome-linked-list/", platform: "lc" },
  "Palindrome Number": { url: "https://leetcode.com/problems/palindrome-number/", platform: "lc" },
  "Palindrome Partitioning": { url: "https://leetcode.com/problems/palindrome-partitioning/", platform: "lc" },
  "Palindrome Partitioning - II|(DP-53)": { url: "https://leetcode.com/problems/palindrome-partitioning-ii/", platform: "lc" },
  "Palindrome Partitioning II": { url: "https://leetcode.com/problems/palindrome-partitioning-ii/", platform: "lc" },
  "Palindromic Substrings": { url: "https://leetcode.com/problems/palindromic-substrings/", platform: "lc" },
  "Partition Array for Maximum Sum|(DP-54)": { url: "https://leetcode.com/problems/partition-array-for-maximum-sum/", platform: "lc" },
  "Partition Array into Two Arrays to Minimize Sum Difference": { url: "https://leetcode.com/problems/partition-array-into-two-arrays-to-minimize-sum-difference/", platform: "lc" },
  "Partition Equal Subset Sum": { url: "https://leetcode.com/problems/partition-equal-subset-sum/", platform: "lc" },
  "Partition Equal Subset Sum (DP- 15)": { url: "https://leetcode.com/problems/partition-equal-subset-sum/", platform: "lc" },
  "Partition Labels": { url: "https://leetcode.com/problems/partition-labels/", platform: "lc" },
  "Partition List": { url: "https://leetcode.com/problems/partition-list/", platform: "lc" },
  "Partition Set Into 2 Subsets With Min Absolute Sum Diff (DP- 16)": { url: "https://leetcode.com/problems/partition-array-into-two-arrays-to-minimize-sum-difference/", platform: "lc" },
  "Partition to K Equal Sum Subsets": { url: "https://leetcode.com/problems/partition-to-k-equal-sum-subsets/", platform: "lc" },
  "Pascal's Triangle": { url: "https://leetcode.com/problems/pascals-triangle/", platform: "lc" },
  "Path Sum": { url: "https://leetcode.com/problems/path-sum/", platform: "lc" },
  "Path Sum II (All Paths)": { url: "https://leetcode.com/problems/path-sum-ii/", platform: "lc" },
  "Path with Minimum Effort": { url: "https://leetcode.com/problems/path-with-minimum-effort/", platform: "lc" },
  "Path with minimum effort": { url: "https://leetcode.com/problems/path-with-minimum-effort/", platform: "lc" },
  "Patterns": { url: "", platform: "lc" },
  "Peak Index in a Mountain Array": { url: "https://leetcode.com/problems/peak-index-in-a-mountain-array/", platform: "lc" },
  "Perfect Squares (DP + math)": { url: "https://leetcode.com/problems/perfect-squares/", platform: "lc" },
  "Permutation In String": { url: "https://leetcode.com/problems/permutation-in-string/", platform: "lc" },
  "Permutation in String": { url: "https://leetcode.com/problems/permutation-in-string/", platform: "lc" },
  "Permutations": { url: "https://leetcode.com/problems/permutations/", platform: "lc" },
  "Permutations II (duplicates)": { url: "https://leetcode.com/problems/permutations-ii/", platform: "lc" },
  "Plus One": { url: "https://leetcode.com/problems/plus-one/", platform: "lc" },
  "Possible Bipartition": { url: "https://leetcode.com/problems/possible-bipartition/", platform: "lc" },
  "Post-order Traversal of Binary Tree": { url: "https://leetcode.com/problems/binary-tree-postorder-traversal/", platform: "lc" },
  "Postfix to Infix": { url: "https://www.geeksforgeeks.org/problems/postfix-to-infix-conversion/1", platform: "gfg" },
  "Postfix to Prefix Conversion": { url: "", platform: "lc" },
  "Postorder": { url: "https://leetcode.com/problems/binary-tree-postorder-traversal/", platform: "lc" },
  "Pow(x, n)": { url: "https://leetcode.com/problems/powx-n/", platform: "lc" },
  "Power of Two": { url: "https://leetcode.com/problems/power-of-two/", platform: "lc" },
  "Power(x,n)": { url: "https://leetcode.com/problems/powx-n/", platform: "lc" },
  "Prefix and Suffix Search": { url: "https://leetcode.com/problems/prefix-and-suffix-search/", platform: "lc" },
  "Prefix to Infix Conversion": { url: "", platform: "lc" },
  "Prefix to Postfix Conversion": { url: "", platform: "lc" },
  "Preorder": { url: "https://leetcode.com/problems/binary-tree-preorder-traversal/", platform: "lc" },
  "Preorder Traversal of Binary Tree": { url: "https://leetcode.com/problems/binary-tree-preorder-traversal/", platform: "lc" },
  "Preorder, Inorder, and Postorder Traversal in one Traversal": { url: "", platform: "lc" },
  "Previous Smaller Element (GFG)": { url: "https://www.geeksforgeeks.org/previous-smaller-element/", platform: "gfg" },
  "Prim MST": { url: "https://www.geeksforgeeks.org/problems/minimum-spanning-tree/1", platform: "gfg" },
  "Prim's Algorithm": { url: "", platform: "lc" },
  "Print 1 to N using recursion": { url: "", platform: "lc" },
  "Print Longest Common Subsequence | (DP - 26)": { url: "", platform: "lc" },
  "Print N to 1 using recursion": { url: "", platform: "lc" },
  "Print Prime Factors of a Number": { url: "", platform: "lc" },
  "Print Subsequences of String (GFG)": { url: "https://www.geeksforgeeks.org/print-subsequences-string/", platform: "gfg" },
  "Print all Divisors": { url: "", platform: "lc" },
  "Print all subsequences/Power Set": { url: "https://leetcode.com/problems/subsets/", platform: "lc" },
  "Print all the Nodes at a distance of K in a Binary Tree": { url: "https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree/", platform: "lc" },
  "Print name N times using recursion": { url: "", platform: "lc" },
  "Print subarray with maximum subarray sum (extended version of above problem)": { url: "", platform: "lc" },
  "Print the matrix in spiral manner": { url: "https://leetcode.com/problems/spiral-matrix/", platform: "lc" },
  "Printing Longest Increasing Subsequence|(DP-42)": { url: "", platform: "lc" },
  "Problem Challenge 1: Minimum Meeting Rooms": { url: "https://leetcode.com/problems/meeting-rooms-ii/", platform: "lc" },
  "Problem Challenge 1: Reverse nodes in EVEN Length Groups": { url: "https://leetcode.com/problems/reverse-nodes-in-even-length-groups/", platform: "lc" },
  "Problem Challenge 2: Comparing Strings containing Backspaces": { url: "https://leetcode.com/problems/backspace-string-compare/", platform: "lc" },
  "Problem Challenge 2: Maximum CPU Load": { url: "https://www.geeksforgeeks.org/maximum-cpu-load-medium/", platform: "gfg" },
  "Problem Challenge 3: Cycle in a Circular Array": { url: "https://leetcode.com/problems/circular-array-loop/", platform: "lc" },
  "Problem Challenge 3: Employee Free Time": { url: "https://leetcode.com/problems/employee-free-time/", platform: "lc" },
  "Problem Challenge 3: Minimum Window Sort": { url: "https://leetcode.com/problems/shortest-unsorted-continuous-subarray/", platform: "lc" },
  "Problem Challenge 4: Words Concatenation": { url: "https://leetcode.com/problems/substring-with-concatenation-of-all-words/", platform: "lc" },
  "Problem challenge: Shortest Subarray With Sum at Least K": { url: "https://leetcode.com/problems/shortest-subarray-with-sum-at-least-k/", platform: "lc" },
  "Product of Array Except Self": { url: "https://leetcode.com/problems/product-of-array-except-self/", platform: "lc" },
  "Program for Least Recently Used (LRU) Page Replacement Algorithm": { url: "", platform: "lc" },
  "Program for Shortest Job First (or SJF) CPU Scheduling": { url: "", platform: "lc" },
  "Rabin Karp": { url: "https://leetcode.com/problems/repeated-string-match/discuss/416144/Rabin-Karp-algorithm-C%2B%2B-implementation", platform: "lc" },
  "Range Min Query (Segment Tree GFG)": { url: "https://www.geeksforgeeks.org/segment-tree-set-1-range-minimum-query/", platform: "gfg" },
  "Range Sum Query - Immutable": { url: "https://leetcode.com/problems/range-sum-query-immutable/", platform: "lc" },
  "Range Sum Query - Mutable (Segment Tree)": { url: "https://leetcode.com/problems/range-sum-query-mutable/", platform: "lc" },
  "Range Sum Query 2D - Mutable": { url: "https://leetcode.com/problems/range-sum-query-2d-mutable/", platform: "lc" },
  "Ransom Note": { url: "https://leetcode.com/problems/ransom-note/", platform: "lc" },
  "Rat in a Maze": { url: "https://www.geeksforgeeks.org/problems/rat-in-a-maze-problem/1", platform: "gfg" },
  "Rat in a Maze (GFG)": { url: "https://www.geeksforgeeks.org/problems/rat-in-a-maze-problem/1", platform: "gfg" },
  "Rearrange 0 and 1": { url: "https://www.geeksforgeeks.org/problems/segregate-0s-and-1s-in-an-array0747/1", platform: "gfg" },
  "Rearrange the array in alternating positive and negative items": { url: "https://leetcode.com/problems/rearrange-array-elements-by-sign/", platform: "lc" },
  "Reconstruct Itinerary (Euler Path)": { url: "https://leetcode.com/problems/reconstruct-itinerary/", platform: "lc" },
  "Recover BST | Correct BST with two nodes swapped": { url: "https://leetcode.com/problems/recover-binary-search-tree/", platform: "lc" },
  "Recover Binary Search Tree": { url: "https://leetcode.com/problems/recover-binary-search-tree/", platform: "lc" },
  "Recursive Bubble Sort": { url: "", platform: "lc" },
  "Recursive Insertion Sort": { url: "", platform: "lc" },
  "Redundant Connection": { url: "https://leetcode.com/problems/redundant-connection/", platform: "lc" },
  "Redundant Connection (DSU)": { url: "https://leetcode.com/problems/redundant-connection/", platform: "lc" },
  "Redundant Connection II (Directed)": { url: "https://leetcode.com/problems/redundant-connection-ii/", platform: "lc" },
  "Regular Expression Matching": { url: "https://leetcode.com/problems/regular-expression-matching/", platform: "lc" },
  "Remove All Adjacent Duplicates in String II": { url: "https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string-ii/", platform: "lc" },
  "Remove Duplicate Letters (Lex Smallest)": { url: "https://leetcode.com/problems/remove-duplicate-letters/", platform: "lc" },
  "Remove Duplicates": { url: "https://leetcode.com/problems/remove-duplicates-from-sorted-list/", platform: "lc" },
  "Remove Duplicates from Sorted Array": { url: "https://leetcode.com/problems/remove-duplicates-from-sorted-array/", platform: "lc" },
  "Remove Invalid Parentheses": { url: "https://leetcode.com/problems/remove-invalid-parentheses/", platform: "lc" },
  "Remove K Digits": { url: "https://leetcode.com/problems/remove-k-digits/", platform: "lc" },
  "Remove Nodes From Linked List": { url: "https://leetcode.com/problems/remove-nodes-from-linked-list/", platform: "lc" },
  "Remove Nth Node From End of List": { url: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/", platform: "lc" },
  "Remove Nth node from the back of the LL": { url: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/", platform: "lc" },
  "Remove duplicates from Sorted array": { url: "https://leetcode.com/problems/remove-duplicates-from-sorted-array/", platform: "lc" },
  "Remove duplicates from sorted DLL": { url: "", platform: "lc" },
  "Remove k Digits": { url: "https://leetcode.com/problems/remove-k-digits/", platform: "lc" },
  "Remove occurences of a character in string": { url: "https://www.geeksforgeeks.org/problems/remove-character-gfg/1", platform: "gfg" },
  "Remove outermost Paranthesis": { url: "https://leetcode.com/problems/remove-outermost-parentheses/", platform: "lc" },
  "Reorder List": { url: "https://leetcode.com/problems/reorder-list/", platform: "lc" },
  "Reorganize String": { url: "https://leetcode.com/problems/reorganize-string/", platform: "lc" },
  "Repeated String Match (Rabin-Karp)": { url: "https://leetcode.com/problems/repeated-string-match/", platform: "lc" },
  "Replace Elements with Greatest Element on Right Side": { url: "https://leetcode.com/problems/replace-elements-with-greatest-element-on-right-side/", platform: "lc" },
  "Replace Words": { url: "https://leetcode.com/problems/replace-words/", platform: "lc" },
  "Replace each array element by its corresponding rank": { url: "", platform: "lc" },
  "Requirements needed to construct a Unique Binary Tree | Theory": { url: "", platform: "lc" },
  "Restore IP Addresses": { url: "https://leetcode.com/problems/restore-ip-addresses/", platform: "lc" },
  "Reverse Bits": { url: "https://leetcode.com/problems/reverse-bits/", platform: "lc" },
  "Reverse Integer": { url: "https://leetcode.com/problems/reverse-integer/", platform: "lc" },
  "Reverse LL in group of given size K": { url: "https://leetcode.com/problems/reverse-nodes-in-k-group/", platform: "lc" },
  "Reverse Linked List": { url: "https://leetcode.com/problems/reverse-linked-list/", platform: "lc" },
  "Reverse Linked List II (Partial)": { url: "https://leetcode.com/problems/reverse-linked-list-ii/", platform: "lc" },
  "Reverse List in Pairs": { url: "https://leetcode.com/problems/swap-nodes-in-pairs/", platform: "lc" },
  "Reverse Nodes in k-Group": { url: "https://leetcode.com/problems/reverse-nodes-in-k-group/", platform: "lc" },
  "Reverse Pairs": { url: "https://leetcode.com/problems/reverse-pairs/", platform: "lc" },
  "Reverse String": { url: "https://leetcode.com/problems/reverse-string/", platform: "lc" },
  "Reverse a DLL": { url: "", platform: "lc" },
  "Reverse a LinkedList [Iterative]": { url: "https://leetcode.com/problems/reverse-linked-list/", platform: "lc" },
  "Reverse a Number": { url: "https://leetcode.com/problems/reverse-integer/", platform: "lc" },
  "Reverse a String": { url: "https://leetcode.com/problems/reverse-string/", platform: "lc" },
  "Reverse a String using Recursion (GFG)": { url: "https://www.geeksforgeeks.org/reverse-a-string-using-recursion/", platform: "gfg" },
  "Reverse a stack using recursion": { url: "", platform: "lc" },
  "Reverse an array": { url: "https://leetcode.com/problems/reverse-string/", platform: "lc" },
  "Reverse words in a given string / Palindrome Check": { url: "https://leetcode.com/problems/reverse-words-in-a-string/", platform: "lc" },
  "Right/Left View of Binary Tree": { url: "https://leetcode.com/problems/binary-tree-right-side-view/", platform: "lc" },
  "Rod Cutting Problem | (DP - 24)": { url: "https://www.geeksforgeeks.org/problems/rod-cutting0840/1", platform: "gfg" },
  "Roman Number to Integer and vice versa": { url: "https://leetcode.com/problems/roman-to-integer/", platform: "lc" },
  "Roman to Integer": { url: "https://leetcode.com/problems/roman-to-integer/", platform: "lc" },
  "Root to Node Path in Binary Tree": { url: "", platform: "lc" },
  "Rotate List": { url: "https://leetcode.com/problems/rotate-list/", platform: "lc" },
  "Rotate Matrix by 90 degrees": { url: "https://leetcode.com/problems/rotate-image/", platform: "lc" },
  "Rotate a LL": { url: "https://leetcode.com/problems/rotate-list/description/", platform: "lc" },
  "Rotten Oranges": { url: "https://leetcode.com/problems/rotting-oranges/", platform: "lc" },
  "Rotting Oranges": { url: "https://leetcode.com/problems/rotting-oranges/", platform: "lc" },
  "Running Sum of 1D Array": { url: "https://leetcode.com/problems/running-sum-of-1d-array/", platform: "lc" },
  "Russian Doll Envelopes": { url: "https://leetcode.com/problems/russian-doll-envelopes/", platform: "lc" },
  "Same Tree": { url: "https://leetcode.com/problems/same-tree/", platform: "lc" },
  "Satisfiability of Equality Equations": { url: "https://leetcode.com/problems/satisfiability-of-equality-equations/", platform: "lc" },
  "Score of Parentheses": { url: "https://leetcode.com/problems/score-of-parentheses/", platform: "lc" },
  "Search Insert Position": { url: "https://leetcode.com/problems/search-insert-position/#:~:text=Search%20Insert%20Position%20%2D%20LeetCode&text=Given%20a%20sorted%20array%20of,(log%20n)%20runtime%20complexity.", platform: "lc" },
  "Search Suggestions System": { url: "https://leetcode.com/problems/search-suggestions-system/", platform: "lc" },
  "Search a 2D Matrix": { url: "https://leetcode.com/problems/search-a-2d-matrix/", platform: "lc" },
  "Search a 2D Matrix II": { url: "https://leetcode.com/problems/search-a-2d-matrix-ii/", platform: "lc" },
  "Search an element in the LL": { url: "", platform: "lc" },
  "Search in Rotated Sorted Array": { url: "https://leetcode.com/problems/search-in-rotated-sorted-array/", platform: "lc" },
  "Search in Rotated Sorted Array I": { url: "https://leetcode.com/problems/search-in-rotated-sorted-array/", platform: "lc" },
  "Search in Rotated Sorted Array II": { url: "https://leetcode.com/problems/search-in-rotated-sorted-array-ii/", platform: "lc" },
  "Search in a 2 D matrix": { url: "", platform: "lc" },
  "Search in a Binary Search Tree": { url: "https://leetcode.com/problems/search-in-a-binary-search-tree/", platform: "lc" },
  "Search in a row and column wise sorted matrix": { url: "https://leetcode.com/problems/search-a-2d-matrix-ii/", platform: "lc" },
  "Search in infinite Sorted array": { url: "https://leetcode.com/problems/search-in-a-sorted-array-of-unknown-size/", platform: "lc" },
  "Second Largest Element in an Array without sorting": { url: "", platform: "lc" },
  "Segrregate odd and even nodes in LL": { url: "https://leetcode.com/problems/odd-even-linked-list/", platform: "lc" },
  "Selection Sort": { url: "", platform: "lc" },
  "Serialize and Deserialize Binary Tree": { url: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/", platform: "lc" },
  "Serialize and deserialize Binary Tree": { url: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/", platform: "lc" },
  "Set Matrix Zeros": { url: "https://leetcode.com/problems/set-matrix-zeroes/", platform: "lc" },
  "Set/Unset the rightmost unset bit": { url: "https://www.geeksforgeeks.org/problems/set-the-rightmost-unset-bit4436/1", platform: "gfg" },
  "Shortest Common Supersequence": { url: "https://leetcode.com/problems/shortest-common-supersequence/", platform: "lc" },
  "Shortest Common Supersequence | (DP - 31)": { url: "https://leetcode.com/problems/shortest-common-supersequence/", platform: "lc" },
  "Shortest Palindrome": { url: "https://leetcode.com/problems/shortest-palindrome/", platform: "lc" },
  "Shortest Palindrome (KMP)": { url: "https://leetcode.com/problems/shortest-palindrome/", platform: "lc" },
  "Shortest Path Visiting All Nodes": { url: "https://leetcode.com/problems/shortest-path-visiting-all-nodes/", platform: "lc" },
  "Shortest Path in Binary Matrix": { url: "https://leetcode.com/problems/shortest-path-in-binary-matrix/", platform: "lc" },
  "Shortest Path in DAG": { url: "https://www.geeksforgeeks.org/problems/shortest-path-in-undirected-graph-having-unit-distance/1", platform: "gfg" },
  "Shortest Path in Non-Weighted Graph": { url: "https://www.geeksforgeeks.org/problems/shortest-path-in-undirected-graph-having-unit-distance/1", platform: "gfg" },
  "Shortest Path in UG with unit weights": { url: "", platform: "lc" },
  "Shortest path in a binary maze": { url: "https://leetcode.com/problems/shortest-path-in-binary-matrix/", platform: "lc" },
  "Shuffle the Array": { url: "https://leetcode.com/problems/shuffle-the-array/", platform: "lc" },
  "Sieve of Eratosthenes": { url: "https://leetcode.com/problems/count-primes/", platform: "lc" },
  "Sieve of Eratosthenes - Count Primes": { url: "https://leetcode.com/problems/count-primes/", platform: "lc" },
  "Simplify Path": { url: "https://leetcode.com/problems/simplify-path/", platform: "lc" },
  "Single Number": { url: "https://leetcode.com/problems/single-number/", platform: "lc" },
  "Single Number II": { url: "https://leetcode.com/problems/single-number-ii/", platform: "lc" },
  "Single Number III (Two unique)": { url: "https://leetcode.com/problems/single-number-iii/", platform: "lc" },
  "Single element in a Sorted Array": { url: "https://leetcode.com/problems/single-element-in-a-sorted-array/", platform: "lc" },
  "Single-Threaded CPU": { url: "https://leetcode.com/problems/single-threaded-cpu/", platform: "lc" },
  "Sliding Window Maximum": { url: "https://leetcode.com/problems/sliding-window-maximum/", platform: "lc" },
  "Sliding Window Median": { url: "https://leetcode.com/problems/sliding-window-median/", platform: "lc" },
  "Sliding Window maximum": { url: "https://leetcode.com/problems/sliding-window-maximum/", platform: "lc" },
  "Smallest String With Swaps": { url: "https://leetcode.com/problems/smallest-string-with-swaps/", platform: "lc" },
  "Snakes and Ladders": { url: "https://leetcode.com/problems/snakes-and-ladders/", platform: "lc" },
  "Sort Characters by frequency": { url: "https://leetcode.com/problems/sort-characters-by-frequency/", platform: "lc" },
  "Sort Colors (Dutch National Flag)": { url: "https://leetcode.com/problems/sort-colors/", platform: "lc" },
  "Sort K sorted array": { url: "https://www.geeksforgeeks.org/problems/nearly-sorted-1587115620/1", platform: "gfg" },
  "Sort LL": { url: "https://leetcode.com/problems/sort-list/", platform: "lc" },
  "Sort List (Merge Sort on LL)": { url: "https://leetcode.com/problems/sort-list/", platform: "lc" },
  "Sort a LL of 0's 1's and 2's by changing links": { url: "", platform: "lc" },
  "Sort a Stack using Recursion (GFG)": { url: "https://www.geeksforgeeks.org/sort-a-stack-using-recursion/", platform: "gfg" },
  "Sort a stack using recursion": { url: "https://www.geeksforgeeks.org/sort-a-stack-using-recursion/", platform: "gfg" },
  "Sort an Array (Merge Sort / Quick Sort)": { url: "https://leetcode.com/problems/sort-an-array/", platform: "lc" },
  "Sort an array of 0's 1's and 2's": { url: "https://leetcode.com/problems/sort-colors/", platform: "lc" },
  "Split Array Largest Sum": { url: "https://leetcode.com/problems/split-array-largest-sum/", platform: "lc" },
  "Split array - Largest Sum": { url: "https://leetcode.com/problems/split-array-largest-sum/", platform: "lc" },
  "Splitting a String Into Descending Consecutive Values": { url: "https://leetcode.com/problems/splitting-a-string-into-descending-consecutive-values/", platform: "lc" },
  "Sqrt(x)": { url: "https://leetcode.com/problems/sqrtx/", platform: "lc" },
  "Squares of a Sorted Array": { url: "https://leetcode.com/problems/squares-of-a-sorted-array/", platform: "lc" },
  "Stock Buy and Sell": { url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/", platform: "lc" },
  "Stock span problem": { url: "https://leetcode.com/problems/online-stock-span/", platform: "lc" },
  "Strange Printer": { url: "https://leetcode.com/problems/strange-printer/", platform: "lc" },
  "Subarray Sum Equals K": { url: "https://leetcode.com/problems/subarray-sum-equals-k/", platform: "lc" },
  "Subarray Sums Divisible By K": { url: "https://leetcode.com/problems/subarray-sums-divisible-by-k/", platform: "lc" },
  "Subarray with k different integers": { url: "https://leetcode.com/problems/subarrays-with-k-different-integers/", platform: "lc" },
  "Subarrays with Product Less than a Target": { url: "https://leetcode.com/problems/subarray-product-less-than-k/", platform: "lc" },
  "Subset Sum-I": { url: "https://www.geeksforgeeks.org/problems/subset-sums2234/1", platform: "gfg" },
  "Subset Sum-II": { url: "https://leetcode.com/problems/subsets-ii/", platform: "lc" },
  "Subset sum equal to target (DP- 14)": { url: "", platform: "lc" },
  "Subsets": { url: "https://leetcode.com/problems/subsets/", platform: "lc" },
  "Subsets II": { url: "https://leetcode.com/problems/subsets-ii/", platform: "lc" },
  "Substrings of Size Three with Distinct Characters": { url: "https://leetcode.com/problems/substrings-of-size-three-with-distinct-characters/", platform: "lc" },
  "Subtree of Another Tree": { url: "https://leetcode.com/problems/subtree-of-another-tree/", platform: "lc" },
  "Subtree of another TREE": { url: "https://leetcode.com/problems/subtree-of-another-tree/", platform: "lc" },
  "Sudoko Solver": { url: "https://leetcode.com/problems/sudoku-solver/", platform: "lc" },
  "Sudoku Solver": { url: "https://leetcode.com/problems/sudoku-solver/", platform: "lc" },
  "Sum Root to Leaf Numbers": { url: "https://leetcode.com/problems/sum-root-to-leaf-numbers/", platform: "lc" },
  "Sum of All Odd Length Subarrays": { url: "https://leetcode.com/problems/sum-of-all-odd-length-subarrays/", platform: "lc" },
  "Sum of Beauty of all substring": { url: "https://leetcode.com/problems/sum-of-beauty-of-all-substrings/", platform: "lc" },
  "Sum of Digits (GFG)": { url: "https://www.geeksforgeeks.org/sum-digit-number-using-recursion/", platform: "gfg" },
  "Sum of Subarray Minimums": { url: "https://leetcode.com/problems/sum-of-subarray-minimums/", platform: "lc" },
  "Sum of Subarray Ranges": { url: "https://leetcode.com/problems/sum-of-subarray-ranges/", platform: "lc" },
  "Sum of Two Integers (No + or -)": { url: "https://leetcode.com/problems/sum-of-two-integers/", platform: "lc" },
  "Sum of digits of a number": { url: "https://www.geeksforgeeks.org/problems/sum-of-digits1723/1", platform: "gfg" },
  "Sum of first N numbers": { url: "", platform: "lc" },
  "Sum of subarray minimum": { url: "https://leetcode.com/problems/sum-of-subarray-minimums/", platform: "lc" },
  "Sum of subarray ranges": { url: "https://leetcode.com/problems/sum-of-subarray-ranges/", platform: "lc" },
  "Surrounded Regions": { url: "https://leetcode.com/problems/surrounded-regions/", platform: "lc" },
  "Surrounded Regions (dfs)": { url: "https://leetcode.com/problems/surrounded-regions/", platform: "lc" },
  "Swap two numbers": { url: "", platform: "lc" },
  "Swim in Rising Water": { url: "https://leetcode.com/problems/swim-in-rising-water/", platform: "lc" },
  "Swim in rising water": { url: "https://leetcode.com/problems/swim-in-rising-water/", platform: "lc" },
  "Switch Statement": { url: "", platform: "lc" },
  "Symmetric Binary Tree": { url: "https://leetcode.com/problems/symmetric-tree/", platform: "lc" },
  "Symmetric Tree": { url: "https://leetcode.com/problems/symmetric-tree/", platform: "lc" },
  "Target Sum": { url: "https://leetcode.com/problems/target-sum/", platform: "lc" },
  "Target Sum (DP - 21)": { url: "https://leetcode.com/problems/target-sum/", platform: "lc" },
  "Task Scheduler": { url: "https://leetcode.com/problems/task-scheduler/", platform: "lc" },
  "The Celebrity Problem": { url: "https://www.geeksforgeeks.org/problems/the-celebrity-problem/1", platform: "gfg" },
  "The Skyline Problem": { url: "https://leetcode.com/problems/the-skyline-problem/", platform: "lc" },
  "Time Based Key Value Store": { url: "https://leetcode.com/problems/time-based-key-value-store/", platform: "lc" },
  "Time Complexity [Learn Basics, and then analyse in next Steps]": { url: "", platform: "lc" },
  "Time Needed to Inform All Employees": { url: "https://leetcode.com/problems/time-needed-to-inform-all-employees/", platform: "lc" },
  "Top K Frequent Elements": { url: "https://leetcode.com/problems/top-k-frequent-elements/", platform: "lc" },
  "Top K frequent Words": { url: "https://leetcode.com/problems/top-k-frequent-words/", platform: "lc" },
  "Top View of Binary Tree": { url: "https://www.geeksforgeeks.org/problems/top-view-of-binary-tree/1", platform: "gfg" },
  "Topo Sort": { url: "", platform: "lc" },
  "Topological sort": { url: "https://www.geeksforgeeks.org/problems/topological-sort/1", platform: "gfg" },
  "Total Hamming Distance": { url: "https://leetcode.com/problems/total-hamming-distance/", platform: "lc" },
  "Tower of Hanoi (GFG)": { url: "https://www.geeksforgeeks.org/c-program-for-tower-of-hanoi/", platform: "gfg" },
  "Trapping Rain Water": { url: "https://leetcode.com/problems/trapping-rain-water/", platform: "lc" },
  "Trapping Rainwater": { url: "", platform: "lc" },
  "Triangle": { url: "https://leetcode.com/problems/triangle/", platform: "lc" },
  "Triplets with Smaller Sum": { url: "https://leetcode.com/problems/3sum-smaller/", platform: "lc" },
  "Two City Scheduling": { url: "https://leetcode.com/problems/two-city-scheduling/", platform: "lc" },
  "Two Sum": { url: "https://leetcode.com/problems/two-sum/", platform: "lc" },
  "Two Sum II - Input Array Is Sorted": { url: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/", platform: "lc" },
  "Two Sum II Input Array Is Sorted": { url: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/", platform: "lc" },
  "Two Sum IV": { url: "https://leetcode.com/problems/two-sum-iv-input-is-a-bst/", platform: "lc" },
  "Two Sum In BST | Check if there exists a pair with Sum K": { url: "https://leetcode.com/problems/two-sum-iv-input-is-a-bst/", platform: "lc" },
  "Ugly Number": { url: "https://leetcode.com/problems/ugly-number/", platform: "lc" },
  "Ugly Number II": { url: "https://leetcode.com/problems/ugly-number-ii/", platform: "lc" },
  "Unbounded Knapsack (DP - 23)": { url: "https://www.geeksforgeeks.org/problems/knapsack-with-duplicate-items4201/1", platform: "gfg" },
  "Understand recursion by print something N times": { url: "", platform: "lc" },
  "Unique Paths": { url: "https://leetcode.com/problems/unique-paths/", platform: "lc" },
  "Unique Paths II (Obstacles)": { url: "https://leetcode.com/problems/unique-paths-ii/", platform: "lc" },
  "Upper Bound/ Ceiling": { url: "https://www.geeksforgeeks.org/ceiling-in-a-sorted-array/", platform: "gfg" },
  "User Input / Output": { url: "", platform: "lc" },
  "Valid Anagram": { url: "https://leetcode.com/problems/valid-anagram/", platform: "lc" },
  "Valid Palindrome": { url: "https://leetcode.com/problems/valid-palindrome/", platform: "lc" },
  "Valid Palindrome II": { url: "https://leetcode.com/problems/valid-palindrome-ii/", platform: "lc" },
  "Valid Paranthesis Checker": { url: "https://leetcode.com/problems/valid-parenthesis-string/", platform: "lc" },
  "Valid Parentheses": { url: "https://leetcode.com/problems/valid-parentheses/", platform: "lc" },
  "Valid Parenthesis String": { url: "https://leetcode.com/problems/valid-parenthesis-string/", platform: "lc" },
  "Valid Sudoku": { url: "https://leetcode.com/problems/valid-sudoku/", platform: "lc" },
  "Validate Binary Search Tree": { url: "https://leetcode.com/problems/validate-binary-search-tree/", platform: "lc" },
  "Vertical Order Traversal": { url: "https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/", platform: "lc" },
  "Vertical Order Traversal of Binary Tree": { url: "https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/", platform: "lc" },
  "Walls And Gates": { url: "https://leetcode.com/problems/walls-and-gates/", platform: "lc" },
  "Walls and Gates": { url: "https://leetcode.com/problems/walls-and-gates/", platform: "lc" },
  "What are arrays, strings?": { url: "", platform: "lc" },
  "While loops": { url: "", platform: "lc" },
  "Why priority Queue is used in Djisktra's Algorithm": { url: "", platform: "lc" },
  "Wiggle Sort II": { url: "https://leetcode.com/problems/wiggle-sort-ii/", platform: "lc" },
  "Wildcard Matching": { url: "https://leetcode.com/problems/wildcard-matching/", platform: "lc" },
  "Wildcard Matching | (DP-34)": { url: "https://leetcode.com/problems/wildcard-matching/", platform: "lc" },
  "Word Break": { url: "https://leetcode.com/problems/word-break/", platform: "lc" },
  "Word Break II": { url: "https://leetcode.com/problems/word-break-ii/", platform: "lc" },
  "Word Ladder": { url: "https://leetcode.com/problems/word-ladder/", platform: "lc" },
  "Word Ladder II": { url: "https://leetcode.com/problems/word-ladder-ii/", platform: "lc" },
  "Word Pattern": { url: "https://leetcode.com/problems/word-pattern/", platform: "lc" },
  "Word Search": { url: "https://leetcode.com/problems/word-search/", platform: "lc" },
  "Word Search II": { url: "https://leetcode.com/problems/word-search-ii/", platform: "lc" },
  "Word ladder - 1": { url: "https://leetcode.com/problems/word-ladder/", platform: "lc" },
  "Word ladder - 2": { url: "https://leetcode.com/problems/word-ladder-ii/", platform: "lc" },
  "XOR Queries of a Subarray": { url: "https://leetcode.com/problems/xor-queries-of-a-subarray/", platform: "lc" },
  "Z-Function": { url: "https://leetcode.com/problems/implement-strstr/", platform: "lc" },
  "Zig Zag Traversal of Binary Tree": { url: "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/", platform: "lc" },
  "check whether one string is a rotation of another": { url: "https://leetcode.com/problems/rotate-string/", platform: "lc" },
  "kth smallest": { url: "https://www.geeksforgeeks.org/problems/kth-smallest-element5635/1", platform: "gfg" },
  "kth smallest in multiplication matrix": { url: "https://leetcode.com/problems/kth-smallest-number-in-multiplication-table/", platform: "lc" },
  "longest repeating character replacement": { url: "https://leetcode.com/problems/longest-repeating-character-replacement/", platform: "lc" },
  "remove adjacent duplicates": { url: "https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string/", platform: "lc" },
};

export const PATTERNS: Pattern[] = [
  {
    "id": "arrays-basic",
    "name": "Arrays — Traversal & Prefix",
    "shortName": "Arrays: Prefix/Basic",
    "color": "#5e8c6a",
    "problems": [
      {
        "id": "a1",
        "name": "Two Sum",
        "diff": "Easy",
        "lc": "1",
        "tags": "hashing"
      },
      {
        "id": "a2",
        "name": "Best Time to Buy and Sell Stock",
        "diff": "Easy",
        "lc": "121",
        "tags": "prefix"
      },
      {
        "id": "a3",
        "name": "Running Sum of 1D Array",
        "diff": "Easy",
        "lc": "1480",
        "tags": "prefix sum"
      },
      {
        "id": "a4",
        "name": "Product of Array Except Self",
        "diff": "Medium",
        "lc": "238",
        "tags": "prefix product"
      },
      {
        "id": "a5",
        "name": "Range Sum Query - Immutable",
        "diff": "Easy",
        "lc": "303",
        "tags": "prefix sum"
      },
      {
        "id": "a6",
        "name": "Subarray Sum Equals K",
        "diff": "Medium",
        "lc": "560",
        "tags": "prefix hashmap"
      },
      {
        "id": "a7",
        "name": "Contiguous Array",
        "diff": "Medium",
        "lc": "525",
        "tags": "prefix hashmap"
      },
      {
        "id": "a8",
        "name": "Find Pivot Index",
        "diff": "Easy",
        "lc": "724",
        "tags": "prefix sum"
      },
      {
        "id": "a9",
        "name": "XOR Queries of a Subarray",
        "diff": "Medium",
        "lc": "1310",
        "tags": "prefix XOR"
      },
      {
        "id": "a10",
        "name": "Count of Range Sum",
        "diff": "Hard",
        "lc": "327",
        "tags": "prefix"
      },
      {
        "id": "a11",
        "name": "Minimum Value to Get Positive Step by Step Sum",
        "diff": "Easy",
        "lc": "1413",
        "tags": "prefix"
      },
      {
        "id": "a12",
        "name": "Maximum Sum of Two Non-Overlapping Subarrays",
        "diff": "Medium",
        "lc": "1031",
        "tags": "prefix sum"
      },
      {
        "id": "a13",
        "name": "Shuffle the Array",
        "diff": "Easy",
        "lc": "1470",
        "tags": "traversal"
      },
      {
        "id": "a14",
        "name": "Replace Elements with Greatest Element on Right Side",
        "diff": "Easy",
        "lc": "1299",
        "tags": "suffix"
      },
      {
        "id": "a15",
        "name": "Sum of All Odd Length Subarrays",
        "diff": "Easy",
        "lc": "1588",
        "tags": "prefix"
      },
      {
        "id": "a16",
        "name": "Difference Array - Range Addition",
        "diff": "Medium",
        "lc": "370",
        "tags": "difference array"
      },
      {
        "id": "a17",
        "name": "Corporate Flight Bookings",
        "diff": "Medium",
        "lc": "1109",
        "tags": "difference array"
      },
      {
        "id": "a18",
        "name": "Car Pooling",
        "diff": "Medium",
        "lc": "1094",
        "tags": "difference array"
      },
      {
        "id": "a19",
        "name": "Number of Ways to Split Array",
        "diff": "Medium",
        "lc": "2270",
        "tags": "prefix sum"
      },
      {
        "id": "a20",
        "name": "Maximum Product Subarray",
        "diff": "Medium",
        "lc": "152",
        "tags": "prefix product"
      }
    ]
  },
  {
    "id": "two-pointers",
    "name": "Two Pointers",
    "shortName": "Two Pointers",
    "color": "#c9a66b",
    "problems": [
      {
        "id": "tp1",
        "name": "Valid Palindrome",
        "diff": "Easy",
        "lc": "125",
        "tags": "two pointers"
      },
      {
        "id": "tp2",
        "name": "Two Sum II - Input Array Is Sorted",
        "diff": "Medium",
        "lc": "167",
        "tags": "two pointers"
      },
      {
        "id": "tp3",
        "name": "3Sum",
        "diff": "Medium",
        "lc": "15",
        "tags": "two pointers"
      },
      {
        "id": "tp4",
        "name": "4Sum",
        "diff": "Medium",
        "lc": "18",
        "tags": "two pointers"
      },
      {
        "id": "tp5",
        "name": "Container With Most Water",
        "diff": "Medium",
        "lc": "11",
        "tags": "two pointers"
      },
      {
        "id": "tp6",
        "name": "Trapping Rain Water",
        "diff": "Hard",
        "lc": "42",
        "tags": "two pointers"
      },
      {
        "id": "tp7",
        "name": "Remove Duplicates from Sorted Array",
        "diff": "Easy",
        "lc": "26",
        "tags": "two pointers"
      },
      {
        "id": "tp8",
        "name": "Move Zeroes",
        "diff": "Easy",
        "lc": "283",
        "tags": "two pointers"
      },
      {
        "id": "tp9",
        "name": "Sort Colors (Dutch National Flag)",
        "diff": "Medium",
        "lc": "75",
        "tags": "partitioning"
      },
      {
        "id": "tp10",
        "name": "Partition Array into Two Arrays to Minimize Sum Difference",
        "diff": "Hard",
        "lc": "2035",
        "tags": "two pointers"
      },
      {
        "id": "tp11",
        "name": "3Sum Closest",
        "diff": "Medium",
        "lc": "16",
        "tags": "two pointers"
      },
      {
        "id": "tp12",
        "name": "Valid Palindrome II",
        "diff": "Easy",
        "lc": "680",
        "tags": "two pointers"
      },
      {
        "id": "tp13",
        "name": "Reverse String",
        "diff": "Easy",
        "lc": "344",
        "tags": "two pointers"
      },
      {
        "id": "tp14",
        "name": "Squares of a Sorted Array",
        "diff": "Easy",
        "lc": "977",
        "tags": "two pointers"
      },
      {
        "id": "tp15",
        "name": "Minimum Size Subarray Sum",
        "diff": "Medium",
        "lc": "209",
        "tags": "two pointers"
      },
      {
        "id": "tp16",
        "name": "Boats to Save People",
        "diff": "Medium",
        "lc": "881",
        "tags": "two pointers"
      },
      {
        "id": "tp17",
        "name": "Count Pairs With Given Sum (GFG)",
        "diff": "Easy",
        "lc": "",
        "tags": "two pointers"
      },
      {
        "id": "tp18",
        "name": "3Sum With Multiplicity",
        "diff": "Medium",
        "lc": "923",
        "tags": "two pointers"
      },
      {
        "id": "tp19",
        "name": "Linked List Cycle (Fast-Slow)",
        "diff": "Easy",
        "lc": "141",
        "tags": "fast slow"
      },
      {
        "id": "tp20",
        "name": "Find the Duplicate Number",
        "diff": "Medium",
        "lc": "287",
        "tags": "fast slow"
      }
    ]
  },
  {
    "id": "sliding-window",
    "name": "Sliding Window",
    "shortName": "Sliding Window",
    "color": "#7dbfa3",
    "problems": [
      {
        "id": "sw1",
        "name": "Longest Substring Without Repeating Characters",
        "diff": "Medium",
        "lc": "3",
        "tags": "variable window"
      },
      {
        "id": "sw2",
        "name": "Minimum Window Substring",
        "diff": "Hard",
        "lc": "76",
        "tags": "min window"
      },
      {
        "id": "sw3",
        "name": "Sliding Window Maximum",
        "diff": "Hard",
        "lc": "239",
        "tags": "monotonic deque"
      },
      {
        "id": "sw4",
        "name": "Permutation in String",
        "diff": "Medium",
        "lc": "567",
        "tags": "frequency map"
      },
      {
        "id": "sw5",
        "name": "Find All Anagrams in a String",
        "diff": "Medium",
        "lc": "438",
        "tags": "frequency map"
      },
      {
        "id": "sw6",
        "name": "Longest Repeating Character Replacement",
        "diff": "Medium",
        "lc": "424",
        "tags": "variable window"
      },
      {
        "id": "sw7",
        "name": "Max Consecutive Ones III",
        "diff": "Medium",
        "lc": "1004",
        "tags": "at most K"
      },
      {
        "id": "sw8",
        "name": "Fruit Into Baskets",
        "diff": "Medium",
        "lc": "904",
        "tags": "at most 2 distinct"
      },
      {
        "id": "sw9",
        "name": "Substrings of Size Three with Distinct Characters",
        "diff": "Easy",
        "lc": "1876",
        "tags": "fixed window"
      },
      {
        "id": "sw10",
        "name": "Number of Substrings Containing All Three Characters",
        "diff": "Medium",
        "lc": "1358",
        "tags": "exactly K"
      },
      {
        "id": "sw11",
        "name": "Maximum Sum Subarray of Size K (GFG)",
        "diff": "Easy",
        "lc": "",
        "tags": "fixed window"
      },
      {
        "id": "sw12",
        "name": "Grumpy Bookstore Owner",
        "diff": "Medium",
        "lc": "1052",
        "tags": "fixed window"
      },
      {
        "id": "sw13",
        "name": "Maximum Points You Can Obtain from Cards",
        "diff": "Medium",
        "lc": "1423",
        "tags": "sliding window"
      },
      {
        "id": "sw14",
        "name": "Minimum Difference Between Highest and Lowest of K Scores",
        "diff": "Easy",
        "lc": "1984",
        "tags": "fixed window"
      },
      {
        "id": "sw15",
        "name": "Longest Subarray of 1's After Deleting One Element",
        "diff": "Medium",
        "lc": "1493",
        "tags": "at most K"
      },
      {
        "id": "sw16",
        "name": "Count Number of Nice Subarrays",
        "diff": "Medium",
        "lc": "1248",
        "tags": "exactly K"
      },
      {
        "id": "sw17",
        "name": "Binary Subarrays With Sum",
        "diff": "Medium",
        "lc": "930",
        "tags": "exactly K"
      },
      {
        "id": "sw18",
        "name": "K Radius Subarray Averages",
        "diff": "Medium",
        "lc": "2090",
        "tags": "fixed window"
      },
      {
        "id": "sw19",
        "name": "Longest Nice Subarray",
        "diff": "Medium",
        "lc": "2401",
        "tags": "bitmask window"
      },
      {
        "id": "sw20",
        "name": "Minimum Window Subsequence",
        "diff": "Hard",
        "lc": "727",
        "tags": "min window"
      }
    ]
  },
  {
    "id": "binary-search",
    "name": "Binary Search",
    "shortName": "Binary Search",
    "color": "#6b8fa3",
    "problems": [
      {
        "id": "bs1",
        "name": "Binary Search",
        "diff": "Easy",
        "lc": "704",
        "tags": "standard"
      },
      {
        "id": "bs2",
        "name": "First Bad Version",
        "diff": "Easy",
        "lc": "278",
        "tags": "lower bound"
      },
      {
        "id": "bs3",
        "name": "Search a 2D Matrix",
        "diff": "Medium",
        "lc": "74",
        "tags": "2D binary search"
      },
      {
        "id": "bs4",
        "name": "Find Minimum in Rotated Sorted Array",
        "diff": "Medium",
        "lc": "153",
        "tags": "rotated"
      },
      {
        "id": "bs5",
        "name": "Search in Rotated Sorted Array",
        "diff": "Medium",
        "lc": "33",
        "tags": "rotated"
      },
      {
        "id": "bs6",
        "name": "Koko Eating Bananas",
        "diff": "Medium",
        "lc": "875",
        "tags": "answer space"
      },
      {
        "id": "bs7",
        "name": "Capacity to Ship Packages",
        "diff": "Medium",
        "lc": "1011",
        "tags": "answer space"
      },
      {
        "id": "bs8",
        "name": "Median of Two Sorted Arrays",
        "diff": "Hard",
        "lc": "4",
        "tags": "partition"
      },
      {
        "id": "bs9",
        "name": "Split Array Largest Sum",
        "diff": "Hard",
        "lc": "410",
        "tags": "answer space"
      },
      {
        "id": "bs10",
        "name": "Peak Index in a Mountain Array",
        "diff": "Medium",
        "lc": "852",
        "tags": "peak"
      },
      {
        "id": "bs11",
        "name": "Find Peak Element",
        "diff": "Medium",
        "lc": "162",
        "tags": "peak"
      },
      {
        "id": "bs12",
        "name": "Aggressive Cows (GFG)",
        "diff": "Hard",
        "lc": "",
        "tags": "answer space"
      },
      {
        "id": "bs13",
        "name": "Allocate Minimum Number of Pages (GFG)",
        "diff": "Hard",
        "lc": "",
        "tags": "answer space"
      },
      {
        "id": "bs14",
        "name": "Find in Mountain Array",
        "diff": "Hard",
        "lc": "1095",
        "tags": "mountain"
      },
      {
        "id": "bs15",
        "name": "Count Negative Numbers in a Sorted Matrix",
        "diff": "Easy",
        "lc": "1351",
        "tags": "2D"
      },
      {
        "id": "bs16",
        "name": "Sqrt(x)",
        "diff": "Easy",
        "lc": "69",
        "tags": "answer space"
      },
      {
        "id": "bs17",
        "name": "Search a 2D Matrix II",
        "diff": "Medium",
        "lc": "240",
        "tags": "2D"
      },
      {
        "id": "bs18",
        "name": "Find First and Last Position of Element",
        "diff": "Medium",
        "lc": "34",
        "tags": "bounds"
      },
      {
        "id": "bs19",
        "name": "Minimize Max Distance to Gas Station",
        "diff": "Hard",
        "lc": "774",
        "tags": "answer space"
      },
      {
        "id": "bs20",
        "name": "Minimum Time to Complete Trips",
        "diff": "Medium",
        "lc": "2187",
        "tags": "answer space"
      }
    ]
  },
  {
    "id": "recursion",
    "name": "Recursion",
    "shortName": "Recursion",
    "color": "#b87a8a",
    "problems": [
      {
        "id": "r1",
        "name": "Fibonacci Number",
        "diff": "Easy",
        "lc": "509",
        "tags": "single recursion"
      },
      {
        "id": "r2",
        "name": "Climbing Stairs",
        "diff": "Easy",
        "lc": "70",
        "tags": "tree recursion"
      },
      {
        "id": "r3",
        "name": "Power(x,n)",
        "diff": "Medium",
        "lc": "50",
        "tags": "single branch"
      },
      {
        "id": "r4",
        "name": "Reverse a String using Recursion (GFG)",
        "diff": "Easy",
        "lc": "",
        "tags": "recursion basics"
      },
      {
        "id": "r5",
        "name": "Sum of Digits (GFG)",
        "diff": "Easy",
        "lc": "",
        "tags": "recursion basics"
      },
      {
        "id": "r6",
        "name": "Print Subsequences of String (GFG)",
        "diff": "Medium",
        "lc": "",
        "tags": "pick/not pick"
      },
      {
        "id": "r7",
        "name": "Subsets",
        "diff": "Medium",
        "lc": "78",
        "tags": "pick/not pick"
      },
      {
        "id": "r8",
        "name": "Subsets II",
        "diff": "Medium",
        "lc": "90",
        "tags": "pick/not pick"
      },
      {
        "id": "r9",
        "name": "Generate Parentheses",
        "diff": "Medium",
        "lc": "22",
        "tags": "multi-branch"
      },
      {
        "id": "r10",
        "name": "Letter Combinations of a Phone Number",
        "diff": "Medium",
        "lc": "17",
        "tags": "multi-branch"
      },
      {
        "id": "r11",
        "name": "Count All Subsequences with Sum K (GFG)",
        "diff": "Medium",
        "lc": "",
        "tags": "pick/not pick"
      },
      {
        "id": "r12",
        "name": "Flatten Nested List Iterator",
        "diff": "Medium",
        "lc": "341",
        "tags": "recursion"
      },
      {
        "id": "r13",
        "name": "K-th Symbol in Grammar",
        "diff": "Medium",
        "lc": "779",
        "tags": "tree recursion"
      },
      {
        "id": "r14",
        "name": "Tower of Hanoi (GFG)",
        "diff": "Medium",
        "lc": "",
        "tags": "recursion"
      },
      {
        "id": "r15",
        "name": "Sort a Stack using Recursion (GFG)",
        "diff": "Medium",
        "lc": "",
        "tags": "recursion on DS"
      }
    ]
  },
  {
    "id": "backtracking",
    "name": "Backtracking",
    "shortName": "Backtracking",
    "color": "#c97b7b",
    "problems": [
      {
        "id": "bt1",
        "name": "Subsets",
        "diff": "Medium",
        "lc": "78",
        "tags": "subset pattern"
      },
      {
        "id": "bt2",
        "name": "Subsets II (with duplicates)",
        "diff": "Medium",
        "lc": "90",
        "tags": "subset pattern"
      },
      {
        "id": "bt3",
        "name": "Combination Sum",
        "diff": "Medium",
        "lc": "39",
        "tags": "combination"
      },
      {
        "id": "bt4",
        "name": "Combination Sum II",
        "diff": "Medium",
        "lc": "40",
        "tags": "combination"
      },
      {
        "id": "bt5",
        "name": "Combination Sum III",
        "diff": "Medium",
        "lc": "216",
        "tags": "combination"
      },
      {
        "id": "bt6",
        "name": "Permutations",
        "diff": "Medium",
        "lc": "46",
        "tags": "permutation"
      },
      {
        "id": "bt7",
        "name": "Permutations II (duplicates)",
        "diff": "Medium",
        "lc": "47",
        "tags": "permutation"
      },
      {
        "id": "bt8",
        "name": "N-Queens",
        "diff": "Hard",
        "lc": "51",
        "tags": "constraint satisfaction"
      },
      {
        "id": "bt9",
        "name": "Sudoku Solver",
        "diff": "Hard",
        "lc": "37",
        "tags": "constraint satisfaction"
      },
      {
        "id": "bt10",
        "name": "Word Search",
        "diff": "Medium",
        "lc": "79",
        "tags": "grid backtracking"
      },
      {
        "id": "bt11",
        "name": "Word Search II",
        "diff": "Hard",
        "lc": "212",
        "tags": "grid + trie"
      },
      {
        "id": "bt12",
        "name": "Palindrome Partitioning",
        "diff": "Medium",
        "lc": "131",
        "tags": "partition"
      },
      {
        "id": "bt13",
        "name": "Restore IP Addresses",
        "diff": "Medium",
        "lc": "93",
        "tags": "string construction"
      },
      {
        "id": "bt14",
        "name": "Path Sum II (All Paths)",
        "diff": "Medium",
        "lc": "113",
        "tags": "tree backtracking"
      },
      {
        "id": "bt15",
        "name": "Rat in a Maze (GFG)",
        "diff": "Medium",
        "lc": "",
        "tags": "grid backtracking"
      },
      {
        "id": "bt16",
        "name": "M Coloring Problem (GFG)",
        "diff": "Hard",
        "lc": "",
        "tags": "constraint satisfaction"
      },
      {
        "id": "bt17",
        "name": "Beautiful Arrangement",
        "diff": "Medium",
        "lc": "526",
        "tags": "constraint satisfaction"
      },
      {
        "id": "bt18",
        "name": "Letter Tile Possibilities",
        "diff": "Medium",
        "lc": "1079",
        "tags": "permutation"
      },
      {
        "id": "bt19",
        "name": "Expression Add Operators",
        "diff": "Hard",
        "lc": "282",
        "tags": "string construction"
      },
      {
        "id": "bt20",
        "name": "Remove Invalid Parentheses",
        "diff": "Hard",
        "lc": "301",
        "tags": "backtracking"
      },
      {
        "id": "bt21",
        "name": "Splitting a String Into Descending Consecutive Values",
        "diff": "Medium",
        "lc": "1849",
        "tags": "backtracking"
      },
      {
        "id": "bt22",
        "name": "Count all subsets with given sum (GFG)",
        "diff": "Medium",
        "lc": "",
        "tags": "subset pattern"
      }
    ]
  },
  {
    "id": "kadane",
    "name": "Kadane's Family",
    "shortName": "Kadane",
    "color": "#8fb996",
    "problems": [
      {
        "id": "k1",
        "name": "Maximum Subarray (Kadane's)",
        "diff": "Medium",
        "lc": "53",
        "tags": "kadane"
      },
      {
        "id": "k2",
        "name": "Maximum Sum Circular Subarray",
        "diff": "Medium",
        "lc": "918",
        "tags": "circular kadane"
      },
      {
        "id": "k3",
        "name": "Maximum Product Subarray",
        "diff": "Medium",
        "lc": "152",
        "tags": "kadane variant"
      },
      {
        "id": "k4",
        "name": "Longest Turbulent Subarray",
        "diff": "Medium",
        "lc": "978",
        "tags": "kadane variant"
      },
      {
        "id": "k5",
        "name": "Maximum Absolute Sum of Any Subarray",
        "diff": "Medium",
        "lc": "1749",
        "tags": "kadane"
      },
      {
        "id": "k6",
        "name": "Maximum Subarray Min-Product",
        "diff": "Medium",
        "lc": "1856",
        "tags": "kadane + stack"
      },
      {
        "id": "k7",
        "name": "Minimum Subarray (GFG)",
        "diff": "Easy",
        "lc": "",
        "tags": "kadane"
      },
      {
        "id": "k8",
        "name": "Maximum Sum Rectangle (2D Kadane)",
        "diff": "Hard",
        "lc": "363",
        "tags": "2D kadane"
      }
    ]
  },
  {
    "id": "sorting",
    "name": "Sorting & Interval Merging",
    "shortName": "Sorting/Intervals",
    "color": "#7aafa0",
    "problems": [
      {
        "id": "so1",
        "name": "Merge Intervals",
        "diff": "Medium",
        "lc": "56",
        "tags": "merge intervals"
      },
      {
        "id": "so2",
        "name": "Insert Interval",
        "diff": "Medium",
        "lc": "57",
        "tags": "merge intervals"
      },
      {
        "id": "so3",
        "name": "Non-overlapping Intervals",
        "diff": "Medium",
        "lc": "435",
        "tags": "intervals greedy"
      },
      {
        "id": "so4",
        "name": "Meeting Rooms (GFG / LC Premium)",
        "diff": "Easy",
        "lc": "",
        "tags": "intervals"
      },
      {
        "id": "so5",
        "name": "Meeting Rooms II",
        "diff": "Medium",
        "lc": "253",
        "tags": "sweep line"
      },
      {
        "id": "so6",
        "name": "Minimum Number of Arrows to Burst Balloons",
        "diff": "Medium",
        "lc": "452",
        "tags": "intervals"
      },
      {
        "id": "so7",
        "name": "Sort an Array (Merge Sort / Quick Sort)",
        "diff": "Medium",
        "lc": "912",
        "tags": "sorting"
      },
      {
        "id": "so8",
        "name": "Largest Number",
        "diff": "Medium",
        "lc": "179",
        "tags": "custom sort"
      },
      {
        "id": "so9",
        "name": "Wiggle Sort II",
        "diff": "Medium",
        "lc": "324",
        "tags": "sorting"
      },
      {
        "id": "so10",
        "name": "Count of Smaller Numbers After Self",
        "diff": "Hard",
        "lc": "315",
        "tags": "merge sort"
      },
      {
        "id": "so11",
        "name": "Reverse Pairs",
        "diff": "Hard",
        "lc": "493",
        "tags": "merge sort"
      },
      {
        "id": "so12",
        "name": "Employee Free Time",
        "diff": "Hard",
        "lc": "759",
        "tags": "intervals"
      },
      {
        "id": "so13",
        "name": "Minimum Interval to Include Each Query",
        "diff": "Hard",
        "lc": "1851",
        "tags": "sweep + heap"
      },
      {
        "id": "so14",
        "name": "Data Stream as Disjoint Intervals",
        "diff": "Hard",
        "lc": "352",
        "tags": "intervals"
      },
      {
        "id": "so15",
        "name": "Sort List (Merge Sort on LL)",
        "diff": "Medium",
        "lc": "148",
        "tags": "merge sort"
      }
    ]
  },
  {
    "id": "monotonic",
    "name": "Monotonic Stack / Queue",
    "shortName": "Monotonic",
    "color": "#d4a373",
    "problems": [
      {
        "id": "ms1",
        "name": "Next Greater Element I",
        "diff": "Easy",
        "lc": "496",
        "tags": "mono stack"
      },
      {
        "id": "ms2",
        "name": "Next Greater Element II (Circular)",
        "diff": "Medium",
        "lc": "503",
        "tags": "mono stack"
      },
      {
        "id": "ms3",
        "name": "Daily Temperatures",
        "diff": "Medium",
        "lc": "739",
        "tags": "mono stack"
      },
      {
        "id": "ms4",
        "name": "Largest Rectangle in Histogram",
        "diff": "Hard",
        "lc": "84",
        "tags": "mono stack"
      },
      {
        "id": "ms5",
        "name": "Maximal Rectangle",
        "diff": "Hard",
        "lc": "85",
        "tags": "mono stack + kadane"
      },
      {
        "id": "ms6",
        "name": "Trapping Rain Water (Stack version)",
        "diff": "Hard",
        "lc": "42",
        "tags": "mono stack"
      },
      {
        "id": "ms7",
        "name": "Sum of Subarray Minimums",
        "diff": "Medium",
        "lc": "907",
        "tags": "contribution"
      },
      {
        "id": "ms8",
        "name": "Sum of Subarray Ranges",
        "diff": "Medium",
        "lc": "2104",
        "tags": "contribution"
      },
      {
        "id": "ms9",
        "name": "Remove K Digits",
        "diff": "Medium",
        "lc": "402",
        "tags": "mono stack"
      },
      {
        "id": "ms10",
        "name": "132 Pattern",
        "diff": "Medium",
        "lc": "456",
        "tags": "mono stack"
      },
      {
        "id": "ms11",
        "name": "Online Stock Span",
        "diff": "Medium",
        "lc": "901",
        "tags": "mono stack"
      },
      {
        "id": "ms12",
        "name": "Previous Smaller Element (GFG)",
        "diff": "Easy",
        "lc": "",
        "tags": "mono stack"
      },
      {
        "id": "ms13",
        "name": "Sliding Window Maximum (Mono Queue)",
        "diff": "Hard",
        "lc": "239",
        "tags": "mono deque"
      },
      {
        "id": "ms14",
        "name": "Jump Game VI",
        "diff": "Medium",
        "lc": "1696",
        "tags": "mono deque + DP"
      },
      {
        "id": "ms15",
        "name": "Asteroid Collision",
        "diff": "Medium",
        "lc": "735",
        "tags": "stack"
      },
      {
        "id": "ms16",
        "name": "Buildings With an Ocean View",
        "diff": "Medium",
        "lc": "1762",
        "tags": "mono stack"
      }
    ]
  },
  {
    "id": "hashing",
    "name": "Hashing",
    "shortName": "Hashing",
    "color": "#5cb85c",
    "problems": [
      {
        "id": "h1",
        "name": "Two Sum",
        "diff": "Easy",
        "lc": "1",
        "tags": "hashmap"
      },
      {
        "id": "h2",
        "name": "Valid Anagram",
        "diff": "Easy",
        "lc": "242",
        "tags": "frequency"
      },
      {
        "id": "h3",
        "name": "Group Anagrams",
        "diff": "Medium",
        "lc": "49",
        "tags": "hashmap"
      },
      {
        "id": "h4",
        "name": "Top K Frequent Elements",
        "diff": "Medium",
        "lc": "347",
        "tags": "frequency"
      },
      {
        "id": "h5",
        "name": "Encode and Decode Strings",
        "diff": "Medium",
        "lc": "271",
        "tags": "hashing"
      },
      {
        "id": "h6",
        "name": "Longest Consecutive Sequence",
        "diff": "Medium",
        "lc": "128",
        "tags": "hashset"
      },
      {
        "id": "h7",
        "name": "4Sum II",
        "diff": "Medium",
        "lc": "454",
        "tags": "hashmap"
      },
      {
        "id": "h8",
        "name": "Isomorphic Strings",
        "diff": "Easy",
        "lc": "205",
        "tags": "hashmap"
      },
      {
        "id": "h9",
        "name": "Word Pattern",
        "diff": "Easy",
        "lc": "290",
        "tags": "hashmap"
      },
      {
        "id": "h10",
        "name": "Number of Pairs of Interchangeable Rectangles",
        "diff": "Medium",
        "lc": "2001",
        "tags": "hashmap"
      },
      {
        "id": "h11",
        "name": "Ransom Note",
        "diff": "Easy",
        "lc": "383",
        "tags": "frequency"
      },
      {
        "id": "h12",
        "name": "Happy Number",
        "diff": "Easy",
        "lc": "202",
        "tags": "hashset cycle"
      },
      {
        "id": "h13",
        "name": "Contains Duplicate II",
        "diff": "Easy",
        "lc": "219",
        "tags": "hashmap"
      },
      {
        "id": "h14",
        "name": "Equal Row and Column Pairs",
        "diff": "Medium",
        "lc": "2352",
        "tags": "hashmap"
      },
      {
        "id": "h15",
        "name": "Number of Distinct Substrings (GFG/Rolling Hash)",
        "diff": "Medium",
        "lc": "",
        "tags": "rolling hash"
      }
    ]
  },
  {
    "id": "linked-lists",
    "name": "Linked Lists",
    "shortName": "Linked Lists",
    "color": "#7a9e8a",
    "problems": [
      {
        "id": "ll1",
        "name": "Reverse Linked List",
        "diff": "Easy",
        "lc": "206",
        "tags": "reversal"
      },
      {
        "id": "ll2",
        "name": "Merge Two Sorted Lists",
        "diff": "Easy",
        "lc": "21",
        "tags": "merging"
      },
      {
        "id": "ll3",
        "name": "Linked List Cycle",
        "diff": "Easy",
        "lc": "141",
        "tags": "fast slow"
      },
      {
        "id": "ll4",
        "name": "Linked List Cycle II (Find Start)",
        "diff": "Medium",
        "lc": "142",
        "tags": "fast slow"
      },
      {
        "id": "ll5",
        "name": "Find the Middle of Linked List",
        "diff": "Easy",
        "lc": "876",
        "tags": "fast slow"
      },
      {
        "id": "ll6",
        "name": "Reverse Linked List II (Partial)",
        "diff": "Medium",
        "lc": "92",
        "tags": "partial reversal"
      },
      {
        "id": "ll7",
        "name": "Reverse Nodes in k-Group",
        "diff": "Hard",
        "lc": "25",
        "tags": "k-group reversal"
      },
      {
        "id": "ll8",
        "name": "Remove Nth Node From End of List",
        "diff": "Medium",
        "lc": "19",
        "tags": "pointer manip"
      },
      {
        "id": "ll9",
        "name": "Reorder List",
        "diff": "Medium",
        "lc": "143",
        "tags": "reversal + merge"
      },
      {
        "id": "ll10",
        "name": "Merge K Sorted Lists",
        "diff": "Hard",
        "lc": "23",
        "tags": "merge K"
      },
      {
        "id": "ll11",
        "name": "Copy List with Random Pointer",
        "diff": "Medium",
        "lc": "138",
        "tags": "clone list"
      },
      {
        "id": "ll12",
        "name": "LRU Cache",
        "diff": "Medium",
        "lc": "146",
        "tags": "doubly LL + hashmap"
      },
      {
        "id": "ll13",
        "name": "Flatten a Multilevel Doubly Linked List",
        "diff": "Medium",
        "lc": "430",
        "tags": "recursion"
      },
      {
        "id": "ll14",
        "name": "Palindrome Linked List",
        "diff": "Easy",
        "lc": "234",
        "tags": "fast slow + reverse"
      },
      {
        "id": "ll15",
        "name": "Intersection of Two Linked Lists",
        "diff": "Easy",
        "lc": "160",
        "tags": "two pointers"
      },
      {
        "id": "ll16",
        "name": "Partition List",
        "diff": "Medium",
        "lc": "86",
        "tags": "pointer manip"
      },
      {
        "id": "ll17",
        "name": "Rotate List",
        "diff": "Medium",
        "lc": "61",
        "tags": "pointer manip"
      },
      {
        "id": "ll18",
        "name": "Odd Even Linked List",
        "diff": "Medium",
        "lc": "328",
        "tags": "pointer manip"
      },
      {
        "id": "ll19",
        "name": "Design Linked List",
        "diff": "Medium",
        "lc": "707",
        "tags": "design"
      },
      {
        "id": "ll20",
        "name": "Add Two Numbers",
        "diff": "Medium",
        "lc": "2",
        "tags": "LL + math"
      }
    ]
  },
  {
    "id": "stack",
    "name": "Stack",
    "shortName": "Stack",
    "color": "#b07a9a",
    "problems": [
      {
        "id": "st1",
        "name": "Valid Parentheses",
        "diff": "Easy",
        "lc": "20",
        "tags": "stack"
      },
      {
        "id": "st2",
        "name": "Min Stack",
        "diff": "Medium",
        "lc": "155",
        "tags": "design"
      },
      {
        "id": "st3",
        "name": "Evaluate Reverse Polish Notation",
        "diff": "Medium",
        "lc": "150",
        "tags": "expression"
      },
      {
        "id": "st4",
        "name": "Basic Calculator II",
        "diff": "Medium",
        "lc": "227",
        "tags": "expression"
      },
      {
        "id": "st5",
        "name": "Basic Calculator",
        "diff": "Hard",
        "lc": "224",
        "tags": "expression"
      },
      {
        "id": "st6",
        "name": "Decode String",
        "diff": "Medium",
        "lc": "394",
        "tags": "stack"
      },
      {
        "id": "st7",
        "name": "Simplify Path",
        "diff": "Medium",
        "lc": "71",
        "tags": "stack"
      },
      {
        "id": "st8",
        "name": "Score of Parentheses",
        "diff": "Medium",
        "lc": "856",
        "tags": "stack"
      },
      {
        "id": "st9",
        "name": "Remove Duplicate Letters (Lex Smallest)",
        "diff": "Medium",
        "lc": "316",
        "tags": "mono stack"
      },
      {
        "id": "st10",
        "name": "Exclusive Time of Functions",
        "diff": "Medium",
        "lc": "636",
        "tags": "stack"
      },
      {
        "id": "st11",
        "name": "Maximum Frequency Stack",
        "diff": "Hard",
        "lc": "895",
        "tags": "design"
      },
      {
        "id": "st12",
        "name": "Longest Valid Parentheses",
        "diff": "Hard",
        "lc": "32",
        "tags": "stack"
      },
      {
        "id": "st13",
        "name": "Number of Visible People in a Queue",
        "diff": "Hard",
        "lc": "1944",
        "tags": "mono stack"
      },
      {
        "id": "st14",
        "name": "Check if Array is Sorted and Rotated",
        "diff": "Easy",
        "lc": "1752",
        "tags": "simple"
      }
    ]
  },
  {
    "id": "trees",
    "name": "Trees — DFS & BFS",
    "shortName": "Trees",
    "color": "#6cb8a0",
    "problems": [
      {
        "id": "tr1",
        "name": "Maximum Depth of Binary Tree",
        "diff": "Easy",
        "lc": "104",
        "tags": "DFS"
      },
      {
        "id": "tr2",
        "name": "Invert Binary Tree",
        "diff": "Easy",
        "lc": "226",
        "tags": "DFS"
      },
      {
        "id": "tr3",
        "name": "Symmetric Tree",
        "diff": "Easy",
        "lc": "101",
        "tags": "DFS"
      },
      {
        "id": "tr4",
        "name": "Same Tree",
        "diff": "Easy",
        "lc": "100",
        "tags": "DFS"
      },
      {
        "id": "tr5",
        "name": "Path Sum",
        "diff": "Easy",
        "lc": "112",
        "tags": "DFS path"
      },
      {
        "id": "tr6",
        "name": "Path Sum II (All Paths)",
        "diff": "Medium",
        "lc": "113",
        "tags": "DFS backtrack"
      },
      {
        "id": "tr7",
        "name": "Binary Tree Level Order Traversal",
        "diff": "Medium",
        "lc": "102",
        "tags": "BFS"
      },
      {
        "id": "tr8",
        "name": "Binary Tree Zigzag Level Order Traversal",
        "diff": "Medium",
        "lc": "103",
        "tags": "BFS"
      },
      {
        "id": "tr9",
        "name": "Binary Tree Right Side View",
        "diff": "Medium",
        "lc": "199",
        "tags": "BFS"
      },
      {
        "id": "tr10",
        "name": "Vertical Order Traversal",
        "diff": "Hard",
        "lc": "987",
        "tags": "BFS + sort"
      },
      {
        "id": "tr11",
        "name": "Diameter of Binary Tree",
        "diff": "Easy",
        "lc": "543",
        "tags": "tree DP"
      },
      {
        "id": "tr12",
        "name": "Binary Tree Maximum Path Sum",
        "diff": "Hard",
        "lc": "124",
        "tags": "tree DP"
      },
      {
        "id": "tr13",
        "name": "Lowest Common Ancestor of Binary Tree",
        "diff": "Medium",
        "lc": "236",
        "tags": "LCA"
      },
      {
        "id": "tr14",
        "name": "Lowest Common Ancestor of BST",
        "diff": "Medium",
        "lc": "235",
        "tags": "BST + LCA"
      },
      {
        "id": "tr15",
        "name": "Validate Binary Search Tree",
        "diff": "Medium",
        "lc": "98",
        "tags": "BST"
      },
      {
        "id": "tr16",
        "name": "Kth Smallest Element in a BST",
        "diff": "Medium",
        "lc": "230",
        "tags": "BST"
      },
      {
        "id": "tr17",
        "name": "Construct Binary Tree from Preorder and Inorder",
        "diff": "Medium",
        "lc": "105",
        "tags": "construction"
      },
      {
        "id": "tr18",
        "name": "Construct Binary Tree from Postorder and Inorder",
        "diff": "Medium",
        "lc": "106",
        "tags": "construction"
      },
      {
        "id": "tr19",
        "name": "Serialize and Deserialize Binary Tree",
        "diff": "Hard",
        "lc": "297",
        "tags": "construction"
      },
      {
        "id": "tr20",
        "name": "Flatten Binary Tree to Linked List",
        "diff": "Medium",
        "lc": "114",
        "tags": "DFS"
      },
      {
        "id": "tr21",
        "name": "Count Complete Tree Nodes",
        "diff": "Easy",
        "lc": "222",
        "tags": "binary search"
      },
      {
        "id": "tr22",
        "name": "Find All Nodes at Distance K in Binary Tree",
        "diff": "Medium",
        "lc": "863",
        "tags": "BFS"
      },
      {
        "id": "tr23",
        "name": "Recover Binary Search Tree",
        "diff": "Medium",
        "lc": "99",
        "tags": "BST"
      },
      {
        "id": "tr24",
        "name": "Convert Sorted Array to BST",
        "diff": "Easy",
        "lc": "108",
        "tags": "BST construct"
      },
      {
        "id": "tr25",
        "name": "Delete Node in a BST",
        "diff": "Medium",
        "lc": "450",
        "tags": "BST"
      },
      {
        "id": "tr26",
        "name": "Sum Root to Leaf Numbers",
        "diff": "Medium",
        "lc": "129",
        "tags": "DFS"
      },
      {
        "id": "tr27",
        "name": "Check Completeness of a Binary Tree",
        "diff": "Medium",
        "lc": "958",
        "tags": "BFS"
      },
      {
        "id": "tr28",
        "name": "Maximum Width of Binary Tree",
        "diff": "Medium",
        "lc": "662",
        "tags": "BFS"
      },
      {
        "id": "tr29",
        "name": "Balanced Binary Tree",
        "diff": "Easy",
        "lc": "110",
        "tags": "DFS"
      },
      {
        "id": "tr30",
        "name": "Burn Binary Tree from Leaf (GFG)",
        "diff": "Hard",
        "lc": "",
        "tags": "BFS + parent map"
      }
    ]
  },
  {
    "id": "heap",
    "name": "Heap / Priority Queue",
    "shortName": "Heap",
    "color": "#d4a373",
    "problems": [
      {
        "id": "hp1",
        "name": "Kth Largest Element in an Array",
        "diff": "Medium",
        "lc": "215",
        "tags": "top K"
      },
      {
        "id": "hp2",
        "name": "Top K Frequent Elements",
        "diff": "Medium",
        "lc": "347",
        "tags": "top K"
      },
      {
        "id": "hp3",
        "name": "K Closest Points to Origin",
        "diff": "Medium",
        "lc": "973",
        "tags": "top K"
      },
      {
        "id": "hp4",
        "name": "Find Median from Data Stream",
        "diff": "Hard",
        "lc": "295",
        "tags": "running median"
      },
      {
        "id": "hp5",
        "name": "Merge K Sorted Lists",
        "diff": "Hard",
        "lc": "23",
        "tags": "merge K sorted"
      },
      {
        "id": "hp6",
        "name": "Ugly Number II",
        "diff": "Medium",
        "lc": "264",
        "tags": "heap"
      },
      {
        "id": "hp7",
        "name": "Task Scheduler",
        "diff": "Medium",
        "lc": "621",
        "tags": "greedy heap"
      },
      {
        "id": "hp8",
        "name": "Reorganize String",
        "diff": "Medium",
        "lc": "767",
        "tags": "greedy heap"
      },
      {
        "id": "hp9",
        "name": "Least Number of Unique Integers after K Removals",
        "diff": "Medium",
        "lc": "1481",
        "tags": "heap"
      },
      {
        "id": "hp10",
        "name": "Maximum Performance of a Team",
        "diff": "Hard",
        "lc": "1383",
        "tags": "heap"
      },
      {
        "id": "hp11",
        "name": "IPO (Maximize Capital)",
        "diff": "Hard",
        "lc": "502",
        "tags": "greedy + heap"
      },
      {
        "id": "hp12",
        "name": "Kth Smallest Element in a Sorted Matrix",
        "diff": "Medium",
        "lc": "378",
        "tags": "heap/binary search"
      },
      {
        "id": "hp13",
        "name": "Find K Pairs with Smallest Sums",
        "diff": "Medium",
        "lc": "373",
        "tags": "heap"
      },
      {
        "id": "hp14",
        "name": "Furthest Building You Can Reach",
        "diff": "Medium",
        "lc": "1642",
        "tags": "greedy heap"
      },
      {
        "id": "hp15",
        "name": "Single-Threaded CPU",
        "diff": "Medium",
        "lc": "1834",
        "tags": "scheduling"
      }
    ]
  },
  {
    "id": "greedy",
    "name": "Greedy",
    "shortName": "Greedy",
    "color": "#c9a66b",
    "problems": [
      {
        "id": "gr1",
        "name": "Jump Game",
        "diff": "Medium",
        "lc": "55",
        "tags": "greedy"
      },
      {
        "id": "gr2",
        "name": "Jump Game II",
        "diff": "Medium",
        "lc": "45",
        "tags": "greedy"
      },
      {
        "id": "gr3",
        "name": "Gas Station",
        "diff": "Medium",
        "lc": "134",
        "tags": "greedy circular"
      },
      {
        "id": "gr4",
        "name": "Candy",
        "diff": "Hard",
        "lc": "135",
        "tags": "greedy"
      },
      {
        "id": "gr5",
        "name": "Hand of Straights",
        "diff": "Medium",
        "lc": "846",
        "tags": "greedy"
      },
      {
        "id": "gr6",
        "name": "Merge Triplets to Form Target Triplet",
        "diff": "Medium",
        "lc": "1899",
        "tags": "greedy"
      },
      {
        "id": "gr7",
        "name": "Partition Labels",
        "diff": "Medium",
        "lc": "763",
        "tags": "greedy interval"
      },
      {
        "id": "gr8",
        "name": "Valid Parenthesis String",
        "diff": "Medium",
        "lc": "678",
        "tags": "greedy"
      },
      {
        "id": "gr9",
        "name": "Minimum Number of Taps to Open to Water a Garden",
        "diff": "Hard",
        "lc": "1326",
        "tags": "greedy interval"
      },
      {
        "id": "gr10",
        "name": "Broken Calculator",
        "diff": "Medium",
        "lc": "991",
        "tags": "greedy"
      },
      {
        "id": "gr11",
        "name": "Maximize Number of Subsequences",
        "diff": "Medium",
        "lc": "2207",
        "tags": "greedy"
      },
      {
        "id": "gr12",
        "name": "Minimize Maximum Pair Sum in Array",
        "diff": "Medium",
        "lc": "1877",
        "tags": "greedy"
      },
      {
        "id": "gr13",
        "name": "Minimum Deletions to Make Character Frequencies Unique",
        "diff": "Medium",
        "lc": "1647",
        "tags": "greedy"
      },
      {
        "id": "gr14",
        "name": "Assign Cookies",
        "diff": "Easy",
        "lc": "455",
        "tags": "greedy"
      },
      {
        "id": "gr15",
        "name": "Lemonade Change",
        "diff": "Easy",
        "lc": "860",
        "tags": "greedy"
      },
      {
        "id": "gr16",
        "name": "Activity Selection (GFG)",
        "diff": "Medium",
        "lc": "",
        "tags": "interval greedy"
      },
      {
        "id": "gr17",
        "name": "Maximum Units on a Truck",
        "diff": "Easy",
        "lc": "1710",
        "tags": "greedy sort"
      },
      {
        "id": "gr18",
        "name": "Two City Scheduling",
        "diff": "Medium",
        "lc": "1029",
        "tags": "greedy sort"
      }
    ]
  },
  {
    "id": "dp",
    "name": "Dynamic Programming",
    "shortName": "DP",
    "color": "#b890b0",
    "problems": [
      {
        "id": "dp1",
        "name": "Climbing Stairs",
        "diff": "Easy",
        "lc": "70",
        "tags": "1D DP"
      },
      {
        "id": "dp2",
        "name": "House Robber",
        "diff": "Medium",
        "lc": "198",
        "tags": "1D DP"
      },
      {
        "id": "dp3",
        "name": "House Robber II (Circular)",
        "diff": "Medium",
        "lc": "213",
        "tags": "1D DP"
      },
      {
        "id": "dp4",
        "name": "House Robber III (Tree)",
        "diff": "Medium",
        "lc": "337",
        "tags": "tree DP"
      },
      {
        "id": "dp5",
        "name": "Coin Change",
        "diff": "Medium",
        "lc": "322",
        "tags": "unbounded knapsack"
      },
      {
        "id": "dp6",
        "name": "Coin Change II (Count ways)",
        "diff": "Medium",
        "lc": "518",
        "tags": "unbounded knapsack"
      },
      {
        "id": "dp7",
        "name": "Unique Paths",
        "diff": "Medium",
        "lc": "62",
        "tags": "2D DP"
      },
      {
        "id": "dp8",
        "name": "Unique Paths II (Obstacles)",
        "diff": "Medium",
        "lc": "63",
        "tags": "2D DP"
      },
      {
        "id": "dp9",
        "name": "Minimum Path Sum",
        "diff": "Medium",
        "lc": "64",
        "tags": "2D DP"
      },
      {
        "id": "dp10",
        "name": "Triangle",
        "diff": "Medium",
        "lc": "120",
        "tags": "2D DP"
      },
      {
        "id": "dp11",
        "name": "Maximal Square",
        "diff": "Medium",
        "lc": "221",
        "tags": "2D DP"
      },
      {
        "id": "dp12",
        "name": "Dungeon Game",
        "diff": "Hard",
        "lc": "174",
        "tags": "2D DP"
      },
      {
        "id": "dp13",
        "name": "Partition Equal Subset Sum",
        "diff": "Medium",
        "lc": "416",
        "tags": "0/1 knapsack"
      },
      {
        "id": "dp14",
        "name": "Target Sum",
        "diff": "Medium",
        "lc": "494",
        "tags": "0/1 knapsack"
      },
      {
        "id": "dp15",
        "name": "Last Stone Weight II",
        "diff": "Medium",
        "lc": "1049",
        "tags": "0/1 knapsack"
      },
      {
        "id": "dp16",
        "name": "0/1 Knapsack (GFG)",
        "diff": "Medium",
        "lc": "",
        "tags": "0/1 knapsack"
      },
      {
        "id": "dp17",
        "name": "Count Subsets with Sum K (GFG)",
        "diff": "Medium",
        "lc": "",
        "tags": "0/1 knapsack"
      },
      {
        "id": "dp18",
        "name": "Longest Common Subsequence",
        "diff": "Medium",
        "lc": "1143",
        "tags": "LCS"
      },
      {
        "id": "dp19",
        "name": "Longest Increasing Subsequence",
        "diff": "Medium",
        "lc": "300",
        "tags": "LIS"
      },
      {
        "id": "dp20",
        "name": "Edit Distance",
        "diff": "Medium",
        "lc": "72",
        "tags": "string DP"
      },
      {
        "id": "dp21",
        "name": "Distinct Subsequences",
        "diff": "Hard",
        "lc": "115",
        "tags": "string DP"
      },
      {
        "id": "dp22",
        "name": "Interleaving String",
        "diff": "Medium",
        "lc": "97",
        "tags": "string DP"
      },
      {
        "id": "dp23",
        "name": "Shortest Common Supersequence",
        "diff": "Hard",
        "lc": "1092",
        "tags": "LCS"
      },
      {
        "id": "dp24",
        "name": "Number of LIS",
        "diff": "Medium",
        "lc": "673",
        "tags": "LIS"
      },
      {
        "id": "dp25",
        "name": "Russian Doll Envelopes",
        "diff": "Hard",
        "lc": "354",
        "tags": "LIS 2D"
      },
      {
        "id": "dp26",
        "name": "Longest Palindromic Subsequence",
        "diff": "Medium",
        "lc": "516",
        "tags": "palindrome DP"
      },
      {
        "id": "dp27",
        "name": "Minimum Insertions to Make String Palindrome",
        "diff": "Medium",
        "lc": "1312",
        "tags": "palindrome DP"
      },
      {
        "id": "dp28",
        "name": "Palindrome Partitioning II",
        "diff": "Hard",
        "lc": "132",
        "tags": "palindrome DP"
      },
      {
        "id": "dp29",
        "name": "Count Palindromic Substrings",
        "diff": "Medium",
        "lc": "647",
        "tags": "palindrome DP"
      },
      {
        "id": "dp30",
        "name": "Matrix Chain Multiplication (GFG)",
        "diff": "Hard",
        "lc": "",
        "tags": "partition DP"
      },
      {
        "id": "dp31",
        "name": "Burst Balloons",
        "diff": "Hard",
        "lc": "312",
        "tags": "interval DP"
      },
      {
        "id": "dp32",
        "name": "Minimum Cost to Cut a Stick",
        "diff": "Hard",
        "lc": "1547",
        "tags": "interval DP"
      },
      {
        "id": "dp33",
        "name": "Strange Printer",
        "diff": "Hard",
        "lc": "664",
        "tags": "interval DP"
      },
      {
        "id": "dp34",
        "name": "Best Time to Buy and Sell Stock II",
        "diff": "Medium",
        "lc": "122",
        "tags": "stock DP"
      },
      {
        "id": "dp35",
        "name": "Best Time to Buy and Sell Stock III (2 txns)",
        "diff": "Hard",
        "lc": "123",
        "tags": "stock DP"
      },
      {
        "id": "dp36",
        "name": "Best Time to Buy and Sell Stock IV (K txns)",
        "diff": "Hard",
        "lc": "188",
        "tags": "stock DP"
      },
      {
        "id": "dp37",
        "name": "Best Time to Buy and Sell with Cooldown",
        "diff": "Medium",
        "lc": "309",
        "tags": "stock DP"
      },
      {
        "id": "dp38",
        "name": "Best Time to Buy and Sell with Fee",
        "diff": "Medium",
        "lc": "714",
        "tags": "stock DP"
      },
      {
        "id": "dp39",
        "name": "Word Break",
        "diff": "Medium",
        "lc": "139",
        "tags": "DP"
      },
      {
        "id": "dp40",
        "name": "Word Break II",
        "diff": "Hard",
        "lc": "140",
        "tags": "DP + backtrack"
      },
      {
        "id": "dp41",
        "name": "Decode Ways",
        "diff": "Medium",
        "lc": "91",
        "tags": "1D DP"
      },
      {
        "id": "dp42",
        "name": "Decode Ways II",
        "diff": "Hard",
        "lc": "639",
        "tags": "1D DP"
      },
      {
        "id": "dp43",
        "name": "Count Numbers with Unique Digits",
        "diff": "Medium",
        "lc": "357",
        "tags": "digit DP"
      },
      {
        "id": "dp44",
        "name": "Non-negative Integers without Consecutive Ones",
        "diff": "Hard",
        "lc": "600",
        "tags": "digit DP"
      },
      {
        "id": "dp45",
        "name": "Partition to K Equal Sum Subsets",
        "diff": "Medium",
        "lc": "698",
        "tags": "bitmask DP"
      },
      {
        "id": "dp46",
        "name": "Minimum Cost to Connect All Points (TSP)",
        "diff": "Hard",
        "lc": "1584",
        "tags": "bitmask DP"
      },
      {
        "id": "dp47",
        "name": "Shortest Path Visiting All Nodes",
        "diff": "Hard",
        "lc": "847",
        "tags": "bitmask DP + BFS"
      },
      {
        "id": "dp48",
        "name": "Regular Expression Matching",
        "diff": "Hard",
        "lc": "10",
        "tags": "string DP"
      },
      {
        "id": "dp49",
        "name": "Wildcard Matching",
        "diff": "Hard",
        "lc": "44",
        "tags": "string DP"
      },
      {
        "id": "dp50",
        "name": "Longest Valid Parentheses",
        "diff": "Hard",
        "lc": "32",
        "tags": "1D DP"
      },
      {
        "id": "dp51",
        "name": "Minimum Score Triangulation of Polygon",
        "diff": "Medium",
        "lc": "1039",
        "tags": "interval DP"
      },
      {
        "id": "dp52",
        "name": "Arithmetic Slices II - Subsequence",
        "diff": "Hard",
        "lc": "446",
        "tags": "hashmap DP"
      }
    ]
  },
  {
    "id": "graphs",
    "name": "Graphs",
    "shortName": "Graphs",
    "color": "#7aafa0",
    "problems": [
      {
        "id": "g1",
        "name": "Number of Islands",
        "diff": "Medium",
        "lc": "200",
        "tags": "DFS/BFS"
      },
      {
        "id": "g2",
        "name": "Max Area of Island",
        "diff": "Medium",
        "lc": "695",
        "tags": "DFS"
      },
      {
        "id": "g3",
        "name": "Flood Fill",
        "diff": "Easy",
        "lc": "733",
        "tags": "DFS/BFS"
      },
      {
        "id": "g4",
        "name": "Clone Graph",
        "diff": "Medium",
        "lc": "133",
        "tags": "DFS"
      },
      {
        "id": "g5",
        "name": "Number of Connected Components (GFG)",
        "diff": "Medium",
        "lc": "",
        "tags": "DFS/DSU"
      },
      {
        "id": "g6",
        "name": "Pacific Atlantic Water Flow",
        "diff": "Medium",
        "lc": "417",
        "tags": "DFS multi-source"
      },
      {
        "id": "g7",
        "name": "Surrounded Regions",
        "diff": "Medium",
        "lc": "130",
        "tags": "DFS"
      },
      {
        "id": "g8",
        "name": "Rotting Oranges",
        "diff": "Medium",
        "lc": "994",
        "tags": "multi-source BFS"
      },
      {
        "id": "g9",
        "name": "01 Matrix (Distance)",
        "diff": "Medium",
        "lc": "542",
        "tags": "multi-source BFS"
      },
      {
        "id": "g10",
        "name": "Word Ladder",
        "diff": "Hard",
        "lc": "127",
        "tags": "BFS"
      },
      {
        "id": "g11",
        "name": "Word Ladder II",
        "diff": "Hard",
        "lc": "126",
        "tags": "BFS + backtrack"
      },
      {
        "id": "g12",
        "name": "Detect Cycle in Directed Graph (GFG)",
        "diff": "Medium",
        "lc": "",
        "tags": "DFS topo"
      },
      {
        "id": "g13",
        "name": "Detect Cycle in Undirected Graph (GFG)",
        "diff": "Medium",
        "lc": "",
        "tags": "DFS/DSU"
      },
      {
        "id": "g14",
        "name": "Course Schedule (Cycle in directed)",
        "diff": "Medium",
        "lc": "207",
        "tags": "topo sort"
      },
      {
        "id": "g15",
        "name": "Course Schedule II",
        "diff": "Medium",
        "lc": "210",
        "tags": "topo sort"
      },
      {
        "id": "g16",
        "name": "Alien Dictionary",
        "diff": "Hard",
        "lc": "269",
        "tags": "topo sort"
      },
      {
        "id": "g17",
        "name": "Find Eventual Safe States",
        "diff": "Medium",
        "lc": "802",
        "tags": "reverse topo"
      },
      {
        "id": "g18",
        "name": "Cheapest Flights Within K Stops",
        "diff": "Medium",
        "lc": "787",
        "tags": "Bellman-Ford / BFS"
      },
      {
        "id": "g19",
        "name": "Network Delay Time (Dijkstra)",
        "diff": "Medium",
        "lc": "743",
        "tags": "Dijkstra"
      },
      {
        "id": "g20",
        "name": "Path with Minimum Effort",
        "diff": "Medium",
        "lc": "1631",
        "tags": "Dijkstra"
      },
      {
        "id": "g21",
        "name": "Swim in Rising Water",
        "diff": "Hard",
        "lc": "778",
        "tags": "Dijkstra"
      },
      {
        "id": "g22",
        "name": "Shortest Path in Binary Matrix",
        "diff": "Medium",
        "lc": "1091",
        "tags": "BFS"
      },
      {
        "id": "g23",
        "name": "Number of Ways to Arrive at Destination",
        "diff": "Medium",
        "lc": "1976",
        "tags": "Dijkstra"
      },
      {
        "id": "g24",
        "name": "Min Cost to Connect All Points (Prim's)",
        "diff": "Medium",
        "lc": "1584",
        "tags": "Prim's MST"
      },
      {
        "id": "g25",
        "name": "Find Critical and Pseudo-Critical Edges in MST",
        "diff": "Hard",
        "lc": "1489",
        "tags": "Kruskal"
      },
      {
        "id": "g26",
        "name": "Redundant Connection (DSU)",
        "diff": "Medium",
        "lc": "684",
        "tags": "DSU"
      },
      {
        "id": "g27",
        "name": "Redundant Connection II (Directed)",
        "diff": "Hard",
        "lc": "685",
        "tags": "DSU"
      },
      {
        "id": "g28",
        "name": "Is Graph Bipartite?",
        "diff": "Medium",
        "lc": "785",
        "tags": "bipartite"
      },
      {
        "id": "g29",
        "name": "Possible Bipartition",
        "diff": "Medium",
        "lc": "886",
        "tags": "bipartite"
      },
      {
        "id": "g30",
        "name": "Critical Connections in a Network",
        "diff": "Hard",
        "lc": "1192",
        "tags": "bridges Tarjan"
      },
      {
        "id": "g31",
        "name": "Number of Provinces (DSU)",
        "diff": "Medium",
        "lc": "547",
        "tags": "DSU"
      },
      {
        "id": "g32",
        "name": "Satisfiability of Equality Equations",
        "diff": "Medium",
        "lc": "990",
        "tags": "DSU"
      },
      {
        "id": "g33",
        "name": "Accounts Merge",
        "diff": "Medium",
        "lc": "721",
        "tags": "DSU"
      },
      {
        "id": "g34",
        "name": "Minimum Spanning Tree (Kruskal GFG)",
        "diff": "Medium",
        "lc": "",
        "tags": "Kruskal"
      },
      {
        "id": "g35",
        "name": "As Far from Land as Possible",
        "diff": "Medium",
        "lc": "1162",
        "tags": "multi-source BFS"
      },
      {
        "id": "g36",
        "name": "Making a Large Island",
        "diff": "Hard",
        "lc": "827",
        "tags": "DFS + DSU"
      },
      {
        "id": "g37",
        "name": "Reconstruct Itinerary (Euler Path)",
        "diff": "Hard",
        "lc": "332",
        "tags": "Euler path"
      },
      {
        "id": "g38",
        "name": "Number of Operations to Make Network Connected",
        "diff": "Medium",
        "lc": "1319",
        "tags": "DSU"
      }
    ]
  },
  {
    "id": "tries",
    "name": "Tries",
    "shortName": "Tries",
    "color": "#8ab8c8",
    "problems": [
      {
        "id": "t1",
        "name": "Implement Trie (Prefix Tree)",
        "diff": "Medium",
        "lc": "208",
        "tags": "trie"
      },
      {
        "id": "t2",
        "name": "Search Suggestions System",
        "diff": "Medium",
        "lc": "1268",
        "tags": "trie"
      },
      {
        "id": "t3",
        "name": "Word Search II",
        "diff": "Hard",
        "lc": "212",
        "tags": "trie + backtrack"
      },
      {
        "id": "t4",
        "name": "Design Add and Search Words",
        "diff": "Medium",
        "lc": "211",
        "tags": "trie"
      },
      {
        "id": "t5",
        "name": "Replace Words",
        "diff": "Medium",
        "lc": "648",
        "tags": "trie"
      },
      {
        "id": "t6",
        "name": "Maximum XOR of Two Numbers in Array",
        "diff": "Medium",
        "lc": "421",
        "tags": "XOR trie"
      },
      {
        "id": "t7",
        "name": "Maximum XOR With an Element From Array",
        "diff": "Hard",
        "lc": "1707",
        "tags": "XOR trie"
      },
      {
        "id": "t8",
        "name": "Prefix and Suffix Search",
        "diff": "Hard",
        "lc": "745",
        "tags": "trie"
      },
      {
        "id": "t9",
        "name": "Distinct Substrings Count (Rolling Hash / Trie)",
        "diff": "Hard",
        "lc": "",
        "tags": "trie"
      },
      {
        "id": "t10",
        "name": "Count Pairs With XOR in Range",
        "diff": "Hard",
        "lc": "1803",
        "tags": "XOR trie"
      }
    ]
  },
  {
    "id": "segment-tree",
    "name": "Segment Tree & BIT",
    "shortName": "Seg Tree / BIT",
    "color": "#a0c090",
    "problems": [
      {
        "id": "sg1",
        "name": "Range Sum Query - Mutable (Segment Tree)",
        "diff": "Medium",
        "lc": "307",
        "tags": "segment tree"
      },
      {
        "id": "sg2",
        "name": "Range Min Query (Segment Tree GFG)",
        "diff": "Medium",
        "lc": "",
        "tags": "segment tree"
      },
      {
        "id": "sg3",
        "name": "Count of Smaller Numbers After Self (BIT)",
        "diff": "Hard",
        "lc": "315",
        "tags": "BIT"
      },
      {
        "id": "sg4",
        "name": "Reverse Pairs (BIT / Merge Sort)",
        "diff": "Hard",
        "lc": "493",
        "tags": "BIT"
      },
      {
        "id": "sg5",
        "name": "Range Sum Query 2D - Mutable",
        "diff": "Hard",
        "lc": "308",
        "tags": "2D BIT"
      },
      {
        "id": "sg6",
        "name": "My Calendar I",
        "diff": "Medium",
        "lc": "729",
        "tags": "segment tree / BST"
      },
      {
        "id": "sg7",
        "name": "Falling Squares",
        "diff": "Hard",
        "lc": "699",
        "tags": "segment tree"
      },
      {
        "id": "sg8",
        "name": "The Skyline Problem",
        "diff": "Hard",
        "lc": "218",
        "tags": "segment tree / heap"
      }
    ]
  },
  {
    "id": "dsu",
    "name": "Union Find (DSU)",
    "shortName": "DSU",
    "color": "#c98a8a",
    "problems": [
      {
        "id": "u1",
        "name": "Find if Path Exists in Graph",
        "diff": "Easy",
        "lc": "1971",
        "tags": "DSU"
      },
      {
        "id": "u2",
        "name": "Number of Provinces",
        "diff": "Medium",
        "lc": "547",
        "tags": "DSU"
      },
      {
        "id": "u3",
        "name": "Redundant Connection",
        "diff": "Medium",
        "lc": "684",
        "tags": "DSU"
      },
      {
        "id": "u4",
        "name": "Accounts Merge",
        "diff": "Medium",
        "lc": "721",
        "tags": "DSU"
      },
      {
        "id": "u5",
        "name": "Largest Component Size by Common Factor",
        "diff": "Hard",
        "lc": "952",
        "tags": "DSU"
      },
      {
        "id": "u6",
        "name": "Smallest String With Swaps",
        "diff": "Medium",
        "lc": "1202",
        "tags": "DSU"
      },
      {
        "id": "u7",
        "name": "Satisfiability of Equality Equations",
        "diff": "Medium",
        "lc": "990",
        "tags": "DSU"
      },
      {
        "id": "u8",
        "name": "Checking Existence of Edge Length Limited Paths",
        "diff": "Hard",
        "lc": "1697",
        "tags": "offline DSU"
      },
      {
        "id": "u9",
        "name": "Number of Islands II (Online)",
        "diff": "Hard",
        "lc": "305",
        "tags": "dynamic DSU"
      },
      {
        "id": "u10",
        "name": "Making a Large Island",
        "diff": "Hard",
        "lc": "827",
        "tags": "DSU + DFS"
      }
    ]
  },
  {
    "id": "bit-manip",
    "name": "Bit Manipulation",
    "shortName": "Bit Manip",
    "color": "#8a9ec8",
    "problems": [
      {
        "id": "bm1",
        "name": "Single Number",
        "diff": "Easy",
        "lc": "136",
        "tags": "XOR"
      },
      {
        "id": "bm2",
        "name": "Single Number II",
        "diff": "Medium",
        "lc": "137",
        "tags": "bit counting"
      },
      {
        "id": "bm3",
        "name": "Single Number III (Two unique)",
        "diff": "Medium",
        "lc": "260",
        "tags": "XOR"
      },
      {
        "id": "bm4",
        "name": "Missing Number",
        "diff": "Easy",
        "lc": "268",
        "tags": "XOR / math"
      },
      {
        "id": "bm5",
        "name": "Number of 1 Bits",
        "diff": "Easy",
        "lc": "191",
        "tags": "bit ops"
      },
      {
        "id": "bm6",
        "name": "Counting Bits",
        "diff": "Easy",
        "lc": "338",
        "tags": "DP + bits"
      },
      {
        "id": "bm7",
        "name": "Reverse Bits",
        "diff": "Easy",
        "lc": "190",
        "tags": "bit ops"
      },
      {
        "id": "bm8",
        "name": "Power of Two",
        "diff": "Easy",
        "lc": "231",
        "tags": "bit ops"
      },
      {
        "id": "bm9",
        "name": "Sum of Two Integers (No + or -)",
        "diff": "Medium",
        "lc": "371",
        "tags": "bit ops"
      },
      {
        "id": "bm10",
        "name": "Subsets via Bit Mask",
        "diff": "Medium",
        "lc": "78",
        "tags": "bitmask"
      },
      {
        "id": "bm11",
        "name": "Maximum XOR of Two Numbers",
        "diff": "Medium",
        "lc": "421",
        "tags": "trie + bits"
      },
      {
        "id": "bm12",
        "name": "Bitwise AND of Numbers Range",
        "diff": "Medium",
        "lc": "201",
        "tags": "bit ops"
      },
      {
        "id": "bm13",
        "name": "Total Hamming Distance",
        "diff": "Medium",
        "lc": "477",
        "tags": "bit counting"
      }
    ]
  },
  {
    "id": "math",
    "name": "Math & Number Theory",
    "shortName": "Math",
    "color": "#d4c08a",
    "problems": [
      {
        "id": "mt1",
        "name": "Sieve of Eratosthenes - Count Primes",
        "diff": "Medium",
        "lc": "204",
        "tags": "sieve"
      },
      {
        "id": "mt2",
        "name": "GCD / LCM (GFG)",
        "diff": "Easy",
        "lc": "",
        "tags": "GCD/LCM"
      },
      {
        "id": "mt3",
        "name": "Pow(x, n) — Fast Exponentiation",
        "diff": "Medium",
        "lc": "50",
        "tags": "fast expo"
      },
      {
        "id": "mt4",
        "name": "Integer to Roman",
        "diff": "Medium",
        "lc": "12",
        "tags": "math"
      },
      {
        "id": "mt5",
        "name": "Roman to Integer",
        "diff": "Easy",
        "lc": "13",
        "tags": "math"
      },
      {
        "id": "mt6",
        "name": "Ugly Number",
        "diff": "Easy",
        "lc": "263",
        "tags": "math"
      },
      {
        "id": "mt7",
        "name": "Excel Sheet Column Number",
        "diff": "Easy",
        "lc": "171",
        "tags": "base conversion"
      },
      {
        "id": "mt8",
        "name": "Factorial Trailing Zeroes",
        "diff": "Medium",
        "lc": "172",
        "tags": "math"
      },
      {
        "id": "mt9",
        "name": "Palindrome Number",
        "diff": "Easy",
        "lc": "9",
        "tags": "math"
      },
      {
        "id": "mt10",
        "name": "Reverse Integer",
        "diff": "Medium",
        "lc": "7",
        "tags": "math"
      },
      {
        "id": "mt11",
        "name": "Perfect Squares (DP + math)",
        "diff": "Medium",
        "lc": "279",
        "tags": "math/DP"
      },
      {
        "id": "mt12",
        "name": "Largest Number After Digit Swaps by Parity",
        "diff": "Easy",
        "lc": "2231",
        "tags": "math"
      },
      {
        "id": "mt13",
        "name": "Multiply Strings",
        "diff": "Medium",
        "lc": "43",
        "tags": "math"
      },
      {
        "id": "mt14",
        "name": "Fraction to Recurring Decimal",
        "diff": "Medium",
        "lc": "166",
        "tags": "math + hashing"
      },
      {
        "id": "mt15",
        "name": "Largest Divisible Subset",
        "diff": "Medium",
        "lc": "368",
        "tags": "math + DP"
      }
    ]
  },
  {
    "id": "strings-advanced",
    "name": "Strings — Pattern Matching & DP",
    "shortName": "Strings Advanced",
    "color": "#a090c0",
    "problems": [
      {
        "id": "sa1",
        "name": "KMP - Implement strStr()",
        "diff": "Hard",
        "lc": "28",
        "tags": "KMP"
      },
      {
        "id": "sa2",
        "name": "Repeated String Match (Rabin-Karp)",
        "diff": "Medium",
        "lc": "686",
        "tags": "rolling hash"
      },
      {
        "id": "sa3",
        "name": "Longest Happy Prefix (KMP)",
        "diff": "Hard",
        "lc": "1392",
        "tags": "KMP"
      },
      {
        "id": "sa4",
        "name": "Find All Occurrences of Pattern in String (Z-algo)",
        "diff": "Easy",
        "lc": "2185",
        "tags": "Z algo"
      },
      {
        "id": "sa5",
        "name": "Shortest Palindrome (KMP)",
        "diff": "Hard",
        "lc": "214",
        "tags": "KMP"
      },
      {
        "id": "sa6",
        "name": "Longest Duplicate Substring",
        "diff": "Hard",
        "lc": "1044",
        "tags": "rolling hash / SA"
      },
      {
        "id": "sa7",
        "name": "Minimum Window Substring",
        "diff": "Hard",
        "lc": "76",
        "tags": "sliding window"
      },
      {
        "id": "sa8",
        "name": "Longest Palindromic Substring (Manacher's / expand)",
        "diff": "Medium",
        "lc": "5",
        "tags": "palindrome"
      },
      {
        "id": "sa9",
        "name": "Count Palindromic Substrings",
        "diff": "Medium",
        "lc": "647",
        "tags": "palindrome expand"
      },
      {
        "id": "sa10",
        "name": "Longest Common Prefix",
        "diff": "Easy",
        "lc": "14",
        "tags": "string"
      },
      {
        "id": "sa11",
        "name": "Integer to English Words",
        "diff": "Hard",
        "lc": "273",
        "tags": "string"
      },
      {
        "id": "sa12",
        "name": "Number of Matching Subsequences",
        "diff": "Medium",
        "lc": "792",
        "tags": "string"
      },
      {
        "id": "sa13",
        "name": "Distinct Subsequences",
        "diff": "Hard",
        "lc": "115",
        "tags": "string DP"
      },
      {
        "id": "sa14",
        "name": "Wildcard Matching",
        "diff": "Hard",
        "lc": "44",
        "tags": "string DP"
      },
      {
        "id": "sa15",
        "name": "Regular Expression Matching",
        "diff": "Hard",
        "lc": "10",
        "tags": "string DP"
      }
    ]
  },
  {
    "id": "queue-bfs",
    "name": "Queue & BFS Advanced",
    "shortName": "Queue/BFS",
    "color": "#7dbfa3",
    "problems": [
      {
        "id": "qb1",
        "name": "Walls and Gates",
        "diff": "Medium",
        "lc": "286",
        "tags": "multi-source BFS"
      },
      {
        "id": "qb2",
        "name": "Shortest Path in Binary Matrix",
        "diff": "Medium",
        "lc": "1091",
        "tags": "BFS"
      },
      {
        "id": "qb3",
        "name": "Open the Lock",
        "diff": "Medium",
        "lc": "752",
        "tags": "BFS"
      },
      {
        "id": "qb4",
        "name": "Minimum Steps to Reach Target (GFG)",
        "diff": "Medium",
        "lc": "",
        "tags": "BFS"
      },
      {
        "id": "qb5",
        "name": "Jump Game III",
        "diff": "Medium",
        "lc": "1306",
        "tags": "BFS/DFS"
      },
      {
        "id": "qb6",
        "name": "Snakes and Ladders",
        "diff": "Medium",
        "lc": "909",
        "tags": "BFS"
      },
      {
        "id": "qb7",
        "name": "Bus Routes",
        "diff": "Hard",
        "lc": "815",
        "tags": "BFS"
      },
      {
        "id": "qb8",
        "name": "Minimum Genetic Mutation",
        "diff": "Medium",
        "lc": "433",
        "tags": "BFS"
      },
      {
        "id": "qb9",
        "name": "K Shortest Paths (Yen's)",
        "diff": "Hard",
        "lc": "2203",
        "tags": "BFS + heap"
      },
      {
        "id": "qb10",
        "name": "Circular Queue Design",
        "diff": "Medium",
        "lc": "622",
        "tags": "design"
      },
      {
        "id": "qb11",
        "name": "Design Hit Counter",
        "diff": "Medium",
        "lc": "362",
        "tags": "queue design"
      },
      {
        "id": "qb12",
        "name": "Time Needed to Inform All Employees",
        "diff": "Medium",
        "lc": "1376",
        "tags": "BFS/DFS"
      }
    ]
  }
];

// Raw Pratyush sections list
export const PRATYUSH_SECTIONS: PratyushSection[] = [
  {
    "name": "Two Pointers (Pratyush)",
    "problems": [
      {
        "id": "pw1",
        "name": "Pair with Target Sum",
        "diff": "Easy",
        "lc": "167",
        "note": ""
      },
      {
        "id": "pw2",
        "name": "Rearrange 0 and 1",
        "diff": "Easy",
        "lc": "",
        "note": ""
      },
      {
        "id": "pw3",
        "name": "Remove Duplicates",
        "diff": "Easy",
        "lc": "83",
        "note": ""
      },
      {
        "id": "pw4",
        "name": "Squaring a Sorted Array",
        "diff": "Easy",
        "lc": "977",
        "note": ""
      },
      {
        "id": "pw5",
        "name": "Triplet Sum to Zero",
        "diff": "Medium",
        "lc": "15",
        "note": ""
      },
      {
        "id": "pw6",
        "name": "Triplet Sum Close to Target",
        "diff": "Medium",
        "lc": "16",
        "note": ""
      },
      {
        "id": "pw7",
        "name": "Triplets with Smaller Sum",
        "diff": "Medium",
        "lc": "",
        "note": ""
      },
      {
        "id": "pw8",
        "name": "Subarrays with Product Less than a Target",
        "diff": "Medium",
        "lc": "713",
        "note": ""
      },
      {
        "id": "pw9",
        "name": "Dutch National Flag Problem",
        "diff": "Medium",
        "lc": "75",
        "note": ""
      },
      {
        "id": "pw10",
        "name": "Problem Challenge 1: Quadruple Sum to Target",
        "diff": "Medium",
        "lc": "18",
        "note": ""
      },
      {
        "id": "pw11",
        "name": "Problem Challenge 2: Comparing Strings containing Backspaces",
        "diff": "Medium",
        "lc": "844",
        "note": ""
      },
      {
        "id": "pw12",
        "name": "Problem Challenge 3: Minimum Window Sort",
        "diff": "Medium",
        "lc": "581",
        "note": ""
      }
    ]
  },
  {
    "name": "Fast & Slow Pointers (Pratyush)",
    "problems": [
      {
        "id": "pw13",
        "name": "LinkedList Cycle",
        "diff": "Easy",
        "lc": "141",
        "note": ""
      },
      {
        "id": "pw14",
        "name": "Start of LinkedList Cycle",
        "diff": "Medium",
        "lc": "142",
        "note": ""
      },
      {
        "id": "pw15",
        "name": "Happy Number",
        "diff": "Easy",
        "lc": "202",
        "note": ""
      },
      {
        "id": "pw16",
        "name": "FIND DUPLICATE NUMBER",
        "diff": "Easy",
        "lc": "287",
        "note": ""
      },
      {
        "id": "pw17",
        "name": "Middle of the LinkedList",
        "diff": "Easy",
        "lc": "876",
        "note": ""
      },
      {
        "id": "pw18",
        "name": "Problem Challenge 1: Palindrome LinkedList",
        "diff": "Medium",
        "lc": "234",
        "note": ""
      },
      {
        "id": "pw19",
        "name": "Problem Challenge 2: Rearrange a LinkedList",
        "diff": "Medium",
        "lc": "143",
        "note": ""
      },
      {
        "id": "pw20",
        "name": "Problem Challenge 3: Cycle in a Circular Array",
        "diff": "Hard",
        "lc": "457",
        "note": ""
      }
    ]
  },
  {
    "name": "Sliding Window (Pratyush)",
    "problems": [
      {
        "id": "pw21",
        "name": "Maximum Sum Subarray of Size K",
        "diff": "Easy",
        "lc": "",
        "note": ""
      },
      {
        "id": "pw22",
        "name": "Smallest Subarray with a given sum",
        "diff": "Easy",
        "lc": "209",
        "note": ""
      },
      {
        "id": "pw23",
        "name": "Longest Substring with K Distinct Characters",
        "diff": "Medium",
        "lc": "",
        "note": ""
      },
      {
        "id": "pw24",
        "name": "Fruits into Baskets",
        "diff": "Medium",
        "lc": "904",
        "note": ""
      },
      {
        "id": "pw25",
        "name": "No-repeat Substring",
        "diff": "Hard",
        "lc": "3",
        "note": ""
      },
      {
        "id": "pw26",
        "name": "Longest Substring with Same Letters after Replacement",
        "diff": "Hard",
        "lc": "424",
        "note": ""
      },
      {
        "id": "pw27",
        "name": "Longest Subarray with Ones after Replacement",
        "diff": "Hard",
        "lc": "1004",
        "note": ""
      },
      {
        "id": "pw28",
        "name": "Minimum size subarray SUM",
        "diff": "Medium",
        "lc": "209",
        "note": ""
      },
      {
        "id": "pw29",
        "name": "MInimum Size Substring",
        "diff": "Hard",
        "lc": "",
        "note": ""
      },
      {
        "id": "pw30",
        "name": "Problem Challenge 1: Permutation in a String",
        "diff": "Hard",
        "lc": "567",
        "note": ""
      },
      {
        "id": "pw31",
        "name": "Problem Challenge 2: String Anagrams",
        "diff": "Hard",
        "lc": "438",
        "note": ""
      },
      {
        "id": "pw32",
        "name": "Problem Challenge 4: Words Concatenation",
        "diff": "Hard",
        "lc": "30",
        "note": ""
      }
    ]
  },
  {
    "name": "Kadane Pattern (Pratyush)",
    "problems": [
      {
        "id": "pw33",
        "name": "Maximum subarray sum",
        "diff": "Easy",
        "lc": "53",
        "note": ""
      },
      {
        "id": "pw34",
        "name": "Minimum Subarray Sum",
        "diff": "Easy",
        "lc": "",
        "note": ""
      },
      {
        "id": "pw35",
        "name": "Maximum product subarray",
        "diff": "Medium",
        "lc": "152",
        "note": ""
      },
      {
        "id": "pw36",
        "name": "Maximum subarray sum with one deletion",
        "diff": "Easy",
        "lc": "1186",
        "note": ""
      },
      {
        "id": "pw37",
        "name": "Maximum absolute sum of any subarray",
        "diff": "Medium",
        "lc": "1749",
        "note": ""
      },
      {
        "id": "pw38",
        "name": "Maximum sum in circular array variant",
        "diff": "Easy",
        "lc": "918",
        "note": ""
      }
    ]
  },
  {
    "name": "PREFIX SUM (Pratyush)",
    "problems": [
      {
        "id": "pw39",
        "name": "Subarray Sum Equals K",
        "diff": "Medium",
        "lc": "560",
        "note": ""
      },
      {
        "id": "pw40",
        "name": "Find Pivot Index",
        "diff": "Easy",
        "lc": "724",
        "note": ""
      },
      {
        "id": "pw41",
        "name": "Subarray Sums Divisible By K",
        "diff": "Medium",
        "lc": "974",
        "note": ""
      },
      {
        "id": "pw42",
        "name": "Contiguous array",
        "diff": "Medium",
        "lc": "525",
        "note": ""
      },
      {
        "id": "pw43",
        "name": "Problem challenge: Shortest Subarray With Sum at Least K",
        "diff": "Hard",
        "lc": "862",
        "note": ""
      },
      {
        "id": "pw44",
        "name": "Problem challenge: Count Range Sum",
        "diff": "Hard",
        "lc": "327",
        "note": ""
      }
    ]
  },
  {
    "name": "Merge Intervals (Pratyush)",
    "problems": [
      {
        "id": "pw45",
        "name": "Merge Intervals",
        "diff": "Medium",
        "lc": "56",
        "note": ""
      },
      {
        "id": "pw46",
        "name": "Insert Interval",
        "diff": "Medium",
        "lc": "57",
        "note": ""
      },
      {
        "id": "pw47",
        "name": "Intervals Intersection",
        "diff": "Medium",
        "lc": "986",
        "note": ""
      },
      {
        "id": "pw48",
        "name": "Overlapping Intervals",
        "diff": "Easy",
        "lc": "",
        "note": ""
      },
      {
        "id": "pw49",
        "name": "Problem Challenge 1: Minimum Meeting Rooms",
        "diff": "Hard",
        "lc": "",
        "note": ""
      },
      {
        "id": "pw50",
        "name": "Problem Challenge 2: Maximum CPU Load",
        "diff": "Hard",
        "lc": "",
        "note": ""
      },
      {
        "id": "pw51",
        "name": "Problem Challenge 3: Employee Free Time",
        "diff": "Hard",
        "lc": "",
        "note": ""
      }
    ]
  },
  {
    "name": "In-place Reversal Of A LinkedList (Pratyush)",
    "problems": [
      {
        "id": "pw52",
        "name": "Reverse a LinkedList",
        "diff": "Easy",
        "lc": "206",
        "note": ""
      },
      {
        "id": "pw53",
        "name": "Reverse a Sub-list",
        "diff": "Medium",
        "lc": "92",
        "note": ""
      },
      {
        "id": "pw54",
        "name": "Reverse List in Pairs",
        "diff": "Medium",
        "lc": "24",
        "note": ""
      },
      {
        "id": "pw55",
        "name": "Reverse every K-element Sub-list",
        "diff": "Hard",
        "lc": "25",
        "note": ""
      },
      {
        "id": "pw56",
        "name": "Problem Challenge 1: Reverse nodes in EVEN Length Groups",
        "diff": "Hard",
        "lc": "2074",
        "note": ""
      },
      {
        "id": "pw57",
        "name": "Problem Challenge 2: Rotate a LinkedList",
        "diff": "Medium",
        "lc": "61",
        "note": ""
      }
    ]
  },
  {
    "name": "Stack (Pratyush)",
    "problems": [
      {
        "id": "pw58",
        "name": "remove adjacent duplicates",
        "diff": "Easy",
        "lc": "1047",
        "note": ""
      },
      {
        "id": "pw59",
        "name": "Balanced Parentheses",
        "diff": "Easy",
        "lc": "20",
        "note": ""
      },
      {
        "id": "pw60",
        "name": "Reverse a String",
        "diff": "Easy",
        "lc": "",
        "note": ""
      },
      {
        "id": "pw61",
        "name": "Next Greater Element",
        "diff": "Easy",
        "lc": "503",
        "note": ""
      },
      {
        "id": "pw62",
        "name": "Daily Temperatures",
        "diff": "Medium",
        "lc": "739",
        "note": ""
      },
      {
        "id": "pw63",
        "name": "Remove Nodes From Linked List",
        "diff": "Easy",
        "lc": "2487",
        "note": ""
      },
      {
        "id": "pw64",
        "name": "Remove All Adjacent Duplicates in String II",
        "diff": "Medium",
        "lc": "1209",
        "note": ""
      },
      {
        "id": "pw65",
        "name": "Simplify Path (Problem Challenge)",
        "diff": "Easy",
        "lc": "71",
        "note": ""
      },
      {
        "id": "pw66",
        "name": "Remove K Digits Problem challenge",
        "diff": "Hard",
        "lc": "402",
        "note": ""
      }
    ]
  },
  {
    "name": "Hash Maps (Pratyush)",
    "problems": [
      {
        "id": "pw67",
        "name": "First Non-repeating Character",
        "diff": "Easy",
        "lc": "387",
        "note": ""
      },
      {
        "id": "pw68",
        "name": "Maximum Number of Balloons",
        "diff": "Easy",
        "lc": "1189",
        "note": ""
      },
      {
        "id": "pw69",
        "name": "Longest Palindrome",
        "diff": "Easy",
        "lc": "409",
        "note": ""
      },
      {
        "id": "pw70",
        "name": "Ransom Note",
        "diff": "Easy",
        "lc": "383",
        "note": ""
      }
    ]
  },
  {
    "name": "Binary Search (Pratyush)",
    "problems": [
      {
        "id": "pw71",
        "name": "Binary search basic",
        "diff": "Easy",
        "lc": "704",
        "note": ""
      },
      {
        "id": "pw72",
        "name": "Upper Bound/ Ceiling",
        "diff": "Easy",
        "lc": "",
        "note": ""
      },
      {
        "id": "pw73",
        "name": "First and Last position",
        "diff": "Easy",
        "lc": "34",
        "note": ""
      },
      {
        "id": "pw74",
        "name": "Count number of occurences",
        "diff": "Easy",
        "lc": "",
        "note": ""
      },
      {
        "id": "pw75",
        "name": "Search in infinite Sorted array",
        "diff": "Easy",
        "lc": "",
        "note": ""
      },
      {
        "id": "pw76",
        "name": "Peak index in Mountain",
        "diff": "Easy",
        "lc": "852",
        "note": ""
      },
      {
        "id": "pw77",
        "name": "Find peak in mountain range",
        "diff": "Easy",
        "lc": "162",
        "note": ""
      },
      {
        "id": "pw78",
        "name": "Find minimum in rotated sorted array",
        "diff": "Medium",
        "lc": "153",
        "note": ""
      },
      {
        "id": "pw79",
        "name": "Find number of rotations to sorted array",
        "diff": "Easy",
        "lc": "",
        "note": ""
      },
      {
        "id": "pw80",
        "name": "Search in rotated sorted array",
        "diff": "Medium",
        "lc": "33",
        "note": ""
      },
      {
        "id": "pw81",
        "name": "KOKO eating BANANAS",
        "diff": "Medium",
        "lc": "875",
        "note": ""
      },
      {
        "id": "pw82",
        "name": "Min num of days to make m bouquets",
        "diff": "Easy",
        "lc": "1482",
        "note": ""
      },
      {
        "id": "pw83",
        "name": "Aggresive cows",
        "diff": "Easy",
        "lc": "",
        "note": ""
      },
      {
        "id": "pw84",
        "name": "H index 2",
        "diff": "Easy",
        "lc": "275",
        "note": ""
      },
      {
        "id": "pw85",
        "name": "Max candies to k children",
        "diff": "Easy",
        "lc": "2305",
        "note": ""
      },
      {
        "id": "pw86",
        "name": "Capacity to ship packages in d days",
        "diff": "Medium",
        "lc": "1011",
        "note": ""
      },
      {
        "id": "pw87",
        "name": "Book Allocation Problem",
        "diff": "Hard",
        "lc": "",
        "note": ""
      },
      {
        "id": "pw88",
        "name": "Split largest arrray",
        "diff": "Easy",
        "lc": "410",
        "note": ""
      },
      {
        "id": "pw89",
        "name": "Search 2 D matrix",
        "diff": "Easy",
        "lc": "74",
        "note": ""
      },
      {
        "id": "pw90",
        "name": "Search 2D matrix",
        "diff": "Hard",
        "lc": "240",
        "note": ""
      },
      {
        "id": "pw91",
        "name": "kth smallest in sorted matrix",
        "diff": "Easy",
        "lc": "378",
        "note": ""
      },
      {
        "id": "pw92",
        "name": "kth smallest in multiplication matrix",
        "diff": "Easy",
        "lc": "668",
        "note": ""
      },
      {
        "id": "pw93",
        "name": "median of 2 sorted arrays",
        "diff": "Easy",
        "lc": "4",
        "note": ""
      }
    ]
  },
  {
    "name": "HEAP PATTERN (Pratyush)",
    "problems": [
      {
        "id": "pw94",
        "name": "kth smallest",
        "diff": "Easy",
        "lc": "",
        "note": "Kth"
      },
      {
        "id": "pw95",
        "name": "kth largest",
        "diff": "Easy",
        "lc": "215",
        "note": ""
      },
      {
        "id": "pw96",
        "name": "TOP K frequent Elements",
        "diff": "Medium",
        "lc": "347",
        "note": ""
      },
      {
        "id": "pw97",
        "name": "Top K frequent Words",
        "diff": "Easy",
        "lc": "692",
        "note": ""
      },
      {
        "id": "pw98",
        "name": "K closest points to origin",
        "diff": "Medium",
        "lc": "973",
        "note": "K closest"
      },
      {
        "id": "pw99",
        "name": "Find K closest elements",
        "diff": "Easy",
        "lc": "658",
        "note": ""
      },
      {
        "id": "pw100",
        "name": "Kth weakest row in Matrix",
        "diff": "Easy",
        "lc": "1337",
        "note": ""
      },
      {
        "id": "pw101",
        "name": "Merge K Sorted Arrays",
        "diff": "Easy",
        "lc": "",
        "note": "heap as pointer"
      },
      {
        "id": "pw102",
        "name": "Kth Smallest in Sorted Matrix",
        "diff": "Easy",
        "lc": "378",
        "note": ""
      },
      {
        "id": "pw103",
        "name": "LAST STONE WEIGHT",
        "diff": "Easy",
        "lc": "1046",
        "note": "GREEDY+heap"
      },
      {
        "id": "pw104",
        "name": "CPU Task Scheduler",
        "diff": "Easy",
        "lc": "621",
        "note": ""
      },
      {
        "id": "pw105",
        "name": "Reorganize String",
        "diff": "Medium",
        "lc": "767",
        "note": ""
      },
      {
        "id": "pw106",
        "name": "Min number of refueling stops",
        "diff": "Easy",
        "lc": "871",
        "note": ""
      },
      {
        "id": "pw107",
        "name": "IPO",
        "diff": "Easy",
        "lc": "502",
        "note": ""
      },
      {
        "id": "pw108",
        "name": "Course Scheduler 3",
        "diff": "Easy",
        "lc": "630",
        "note": ""
      },
      {
        "id": "pw109",
        "name": "Find median in data stream",
        "diff": "Easy",
        "lc": "295",
        "note": "2 heaps"
      },
      {
        "id": "pw110",
        "name": "Sliding Window Median",
        "diff": "Hard",
        "lc": "480",
        "note": ""
      }
    ]
  },
  {
    "name": "Recursion & Backtracking (Pratyush)",
    "problems": [
      {
        "id": "pw111",
        "name": "Fibonnaci",
        "diff": "Easy",
        "lc": "509",
        "note": ""
      },
      {
        "id": "pw112",
        "name": "Check if string is Pallindrome",
        "diff": "Easy",
        "lc": "",
        "note": ""
      },
      {
        "id": "pw113",
        "name": "Check if Array is Sorted",
        "diff": "Easy",
        "lc": "1752",
        "note": ""
      },
      {
        "id": "pw114",
        "name": "Sum of digits of a number",
        "diff": "Easy",
        "lc": "",
        "note": ""
      },
      {
        "id": "pw115",
        "name": "Remove occurences of a character in string",
        "diff": "Easy",
        "lc": "",
        "note": ""
      },
      {
        "id": "pw116",
        "name": "Generate parenthesis",
        "diff": "Easy",
        "lc": "22",
        "note": ""
      },
      {
        "id": "pw117",
        "name": "Letter Combinations of phone number",
        "diff": "Easy",
        "lc": "17",
        "note": ""
      },
      {
        "id": "pw118",
        "name": "Permutations",
        "diff": "Medium",
        "lc": "46",
        "note": ""
      },
      {
        "id": "pw119",
        "name": "Combination Sum",
        "diff": "Medium",
        "lc": "39",
        "note": ""
      },
      {
        "id": "pw120",
        "name": "Pallindrome partition",
        "diff": "Easy",
        "lc": "131",
        "note": ""
      }
    ]
  },
  {
    "name": "Trees (Pratyush)",
    "problems": [
      {
        "id": "pw121",
        "name": "Inorder",
        "diff": "Easy",
        "lc": "94",
        "note": "Traversal"
      },
      {
        "id": "pw122",
        "name": "Preorder",
        "diff": "Easy",
        "lc": "144",
        "note": ""
      },
      {
        "id": "pw123",
        "name": "Postorder",
        "diff": "Easy",
        "lc": "145",
        "note": ""
      },
      {
        "id": "pw124",
        "name": "Level Order",
        "diff": "Easy",
        "lc": "102",
        "note": ""
      },
      {
        "id": "pw125",
        "name": "ZigZag Order",
        "diff": "Easy",
        "lc": "103",
        "note": ""
      },
      {
        "id": "pw126",
        "name": "Level Order II",
        "diff": "Easy",
        "lc": "107",
        "note": ""
      },
      {
        "id": "pw127",
        "name": "Invert Tree",
        "diff": "Easy",
        "lc": "226",
        "note": "Mirror and Symmetry"
      },
      {
        "id": "pw128",
        "name": "Symmetric Tree",
        "diff": "Easy",
        "lc": "101",
        "note": ""
      },
      {
        "id": "pw129",
        "name": "Same Tree",
        "diff": "Easy",
        "lc": "100",
        "note": ""
      },
      {
        "id": "pw130",
        "name": "Subtree of another TREE",
        "diff": "Easy",
        "lc": "572",
        "note": ""
      },
      {
        "id": "pw131",
        "name": "Flip Equivalent Tree",
        "diff": "Medium",
        "lc": "951",
        "note": ""
      },
      {
        "id": "pw132",
        "name": "LCA of Binary TREE",
        "diff": "Medium",
        "lc": "236",
        "note": "Search"
      },
      {
        "id": "pw133",
        "name": "Binary Search Tree",
        "diff": "Easy",
        "lc": "700",
        "note": ""
      },
      {
        "id": "pw134",
        "name": "LCA of BST",
        "diff": "Easy",
        "lc": "235",
        "note": ""
      },
      {
        "id": "pw135",
        "name": "LCA of Deepest Leaves",
        "diff": "Medium",
        "lc": "1123",
        "note": ""
      },
      {
        "id": "pw136",
        "name": "Two Sum IV",
        "diff": "Easy",
        "lc": "653",
        "note": ""
      },
      {
        "id": "pw137",
        "name": "Kth smallest element in BST",
        "diff": "Medium",
        "lc": "230",
        "note": ""
      },
      {
        "id": "pw138",
        "name": "Minimum Depth of Binary Tree",
        "diff": "Easy",
        "lc": "111",
        "note": "Validation"
      },
      {
        "id": "pw139",
        "name": "Maximum Depth of Binary Tree",
        "diff": "Easy",
        "lc": "104",
        "note": ""
      },
      {
        "id": "pw140",
        "name": "Balanced Binary Tree",
        "diff": "Easy",
        "lc": "110",
        "note": ""
      },
      {
        "id": "pw141",
        "name": "Diameter of Binary Tree",
        "diff": "Easy",
        "lc": "543",
        "note": ""
      },
      {
        "id": "pw142",
        "name": "Check Completeness of Binary Tree",
        "diff": "Medium",
        "lc": "958",
        "note": ""
      },
      {
        "id": "pw143",
        "name": "Validate BST",
        "diff": "Medium",
        "lc": "98",
        "note": ""
      },
      {
        "id": "pw144",
        "name": "Recover BST",
        "diff": "Medium",
        "lc": "99",
        "note": ""
      },
      {
        "id": "pw145",
        "name": "Path Sum",
        "diff": "Easy",
        "lc": "112",
        "note": "Path SUM"
      },
      {
        "id": "pw146",
        "name": "Path Sum II",
        "diff": "Medium",
        "lc": "113",
        "note": ""
      },
      {
        "id": "pw147",
        "name": "Sum of Root to Leaf",
        "diff": "Medium",
        "lc": "129",
        "note": ""
      },
      {
        "id": "pw148",
        "name": "Maximum Path Sum",
        "diff": "Hard",
        "lc": "124",
        "note": ""
      },
      {
        "id": "pw149",
        "name": "Contruct tree from preorder and inorder",
        "diff": "Medium",
        "lc": "105",
        "note": "Construction"
      },
      {
        "id": "pw150",
        "name": "Contruct tree from postorder and inorder",
        "diff": "Medium",
        "lc": "106",
        "note": ""
      },
      {
        "id": "pw151",
        "name": "Sorted Array to BST",
        "diff": "Easy",
        "lc": "108",
        "note": ""
      }
    ]
  },
  {
    "name": "Graphs (Pratyush)",
    "problems": [
      {
        "id": "pw152",
        "name": "Construct Adjancency List from EDGES+Nodes",
        "diff": "Easy",
        "lc": "",
        "note": ""
      },
      {
        "id": "pw153",
        "name": "Graph DFS",
        "diff": "Easy",
        "lc": "",
        "note": ""
      },
      {
        "id": "pw154",
        "name": "GRAPH BFS",
        "diff": "Easy",
        "lc": "",
        "note": ""
      },
      {
        "id": "pw155",
        "name": "Number of Islands",
        "diff": "Medium",
        "lc": "200",
        "note": ""
      },
      {
        "id": "pw156",
        "name": "Number of Provinces",
        "diff": "Medium",
        "lc": "547",
        "note": ""
      },
      {
        "id": "pw157",
        "name": "Rotten Oranges",
        "diff": "Medium",
        "lc": "994",
        "note": ""
      },
      {
        "id": "pw158",
        "name": "Cycle detection in undirected graph",
        "diff": "Medium",
        "lc": "",
        "note": ""
      },
      {
        "id": "pw159",
        "name": "Cycle detection in directed graph",
        "diff": "Medium",
        "lc": "",
        "note": ""
      },
      {
        "id": "pw160",
        "name": "Topological sort",
        "diff": "Medium",
        "lc": "",
        "note": ""
      },
      {
        "id": "pw161",
        "name": "Bipartite Graph/ Graph Coloring",
        "diff": "Easy",
        "lc": "785",
        "note": ""
      },
      {
        "id": "pw162",
        "name": "Surrounded Regoins",
        "diff": "Easy",
        "lc": "130",
        "note": ""
      },
      {
        "id": "pw163",
        "name": "Shortest Path in Non-Weighted Graph",
        "diff": "Medium",
        "lc": "",
        "note": ""
      },
      {
        "id": "pw164",
        "name": "Dijkstra's Algorithm",
        "diff": "Medium",
        "lc": "",
        "note": ""
      },
      {
        "id": "pw165",
        "name": "Network Delay",
        "diff": "Easy",
        "lc": "743",
        "note": ""
      },
      {
        "id": "pw166",
        "name": "Path With Minimum Effort",
        "diff": "Medium",
        "lc": "1631",
        "note": ""
      },
      {
        "id": "pw167",
        "name": "Swim in Rising Water",
        "diff": "Hard",
        "lc": "778",
        "note": ""
      },
      {
        "id": "pw168",
        "name": "Bellman ford",
        "diff": "Medium",
        "lc": "",
        "note": ""
      },
      {
        "id": "pw169",
        "name": "Cheapest Path in K stops",
        "diff": "Easy",
        "lc": "787",
        "note": ""
      },
      {
        "id": "pw170",
        "name": "Prim MST",
        "diff": "Medium",
        "lc": "",
        "note": ""
      },
      {
        "id": "pw171",
        "name": "Word Ladder",
        "diff": "Hard",
        "lc": "127",
        "note": ""
      }
    ]
  },
  {
    "name": "Dynamic Programming (Pratyush)",
    "problems": [
      {
        "id": "pw172",
        "name": "Episode-02: Fibonacci",
        "diff": "Easy",
        "lc": "509",
        "note": ""
      },
      {
        "id": "pw173",
        "name": "Episode 03: Climbing Stairs",
        "diff": "Easy",
        "lc": "70",
        "note": ""
      },
      {
        "id": "pw174",
        "name": "Episode 04: House Robber",
        "diff": "Medium",
        "lc": "198",
        "note": ""
      },
      {
        "id": "pw175",
        "name": "Episode 05: 0/1 Knapsack",
        "diff": "Medium",
        "lc": "",
        "note": ""
      },
      {
        "id": "pw176",
        "name": "Episode 06: tabulation Intro",
        "diff": "Easy",
        "lc": "",
        "note": ""
      },
      {
        "id": "pw177",
        "name": "Episode 07: 0/1 Knapsack Tabulation",
        "diff": "Medium",
        "lc": "",
        "note": ""
      },
      {
        "id": "pw178",
        "name": "Episode 08: Subset sum",
        "diff": "Medium",
        "lc": "",
        "note": ""
      },
      {
        "id": "pw179",
        "name": "Episode 09 : Target Sum",
        "diff": "Medium",
        "lc": "494",
        "note": ""
      },
      {
        "id": "pw180",
        "name": "Episode 10 : LIS",
        "diff": "Medium",
        "lc": "300",
        "note": ""
      },
      {
        "id": "pw181",
        "name": "Episode 11 : LIS Tabulation",
        "diff": "Medium",
        "lc": "",
        "note": ""
      },
      {
        "id": "pw182",
        "name": "Episode 12 : LCS",
        "diff": "Medium",
        "lc": "1143",
        "note": ""
      },
      {
        "id": "pw183",
        "name": "Episode 13 : Unique Paths",
        "diff": "Medium",
        "lc": "62",
        "note": ""
      },
      {
        "id": "pw184",
        "name": "Episode 14: Buy Sell Stocks",
        "diff": "Hard",
        "lc": "121",
        "note": ""
      }
    ]
  }
];

// Curated Sheets sources
export const CURATED_SHEET_SOURCES: CuratedSheetSource[] = [
  {
    id: 'a2z',
    name: 'A2Z DSA Sheet',
    color: 'linear-gradient(90deg, #7c9cff, #5ad3ff)',
    description: "Striver's A2Z DSA Sheet: A comprehensive track of 455 problems covering all essential topics.",
    sections: [
  {
    "title": "Learn the basics",
    "items": [
      "User Input / Output",
      "Data Types",
      "If Else statements",
      "Switch Statement",
      "What are arrays, strings?",
      "For loops",
      "While loops",
      "Functions (Pass by Reference and Value)",
      "Time Complexity [Learn Basics, and then analyse in next Steps]",
      "Patterns",
      "C++ STL",
      "Java Collections",
      "Count Digits",
      "Reverse a Number",
      "Check Palindrome",
      "GCD Or HCF",
      "Armstrong Numbers",
      "Print all Divisors",
      "Check for Prime",
      "Understand recursion by print something N times",
      "Print name N times using recursion",
      "Print 1 to N using recursion",
      "Print N to 1 using recursion",
      "Sum of first N numbers",
      "Factorial of N numbers",
      "Reverse an array",
      "Check if a string is palindrome or not",
      "Fibonacci Number",
      "Hashing Theory",
      "Counting frequencies of array elements",
      "Find the highest/lowest frequency element"
    ]
  },
  {
    "title": "Learn Important Sorting Techniques",
    "items": [
      "Selection Sort",
      "Bubble Sort",
      "Insertion Sort",
      "Sort an Array (Merge Sort / Quick Sort)",
      "Recursive Bubble Sort",
      "Recursive Insertion Sort",
      "Sort an Array (Merge Sort / Quick Sort)"
    ]
  },
  {
    "title": "Solve Problems on Arrays [Easy -> Medium -> Hard]",
    "items": [
      "Largest Element in an Array",
      "Second Largest Element in an Array without sorting",
      "Check if the array is sorted",
      "Remove duplicates from Sorted array",
      "Left Rotate an array by one place",
      "Left Rotate an array by one place",
      "Move Zeros to end",
      "Linear Search",
      "Find the Union",
      "Find missing number in an array",
      "Maximum Consecutive Ones",
      "Find the number that appears once, and other numbers twice.",
      "Longest subarray with given sum K(positives)",
      "Longest subarray with sum K (Positives + Negatives)",
      "2Sum Problem",
      "Sort an array of 0's 1's and 2's",
      "Majority Element (>n/2 times)",
      "Kadane's Algorithm, maximum subarray sum",
      "Print subarray with maximum subarray sum (extended version of above problem)",
      "Stock Buy and Sell",
      "Rearrange the array in alternating positive and negative items",
      "Next Permutation",
      "Leaders in an Array problem",
      "Longest Consecutive Sequence in an Array",
      "Set Matrix Zeros",
      "Rotate Matrix by 90 degrees",
      "Print the matrix in spiral manner",
      "Count subarrays with given sum",
      "Pascal's Triangle",
      "Majority Element (n/3 times)",
      "3-Sum Problem",
      "4-Sum Problem",
      "Largest Subarray with 0 Sum",
      "Count number of subarrays with given xor K",
      "Merge Overlapping Subintervals",
      "Merge two sorted arrays without extra space",
      "Find the repeating and missing number",
      "Count Inversions",
      "Reverse Pairs",
      "Maximum Product Subarray"
    ]
  },
  {
    "title": "Binary Search [1D, 2D Arrays, Search Space]",
    "items": [
      "Binary Search to find X in sorted array",
      "Implement Lower Bound",
      "Implement Upper Bound",
      "Search Insert Position",
      "Floor/Ceil in Sorted Array",
      "Find the first or last occurrence of a given number in a sorted array",
      "Count occurrences of a number in a sorted array with duplicates",
      "Search in Rotated Sorted Array I",
      "Search in Rotated Sorted Array II",
      "Find minimum in Rotated Sorted Array",
      "Find out how many times has an array been rotated",
      "Single element in a Sorted Array",
      "Find peak element",
      "Find square root of a number in log n",
      "Find the Nth root of a number using binary search",
      "Koko Eating Bananas",
      "Minimum days to make M bouquets",
      "Find the smallest Divisor",
      "Capacity to Ship Packages within D Days",
      "Kth Missing Positive Number",
      "Aggressive Cows",
      "Book Allocation Problem",
      "Split array - Largest Sum",
      "Painter's partition",
      "Minimize Max Distance to Gas Station",
      "Median of 2 sorted arrays",
      "Kth element of 2 sorted arrays",
      "Find the row with maximum number of 1's",
      "Search in a 2 D matrix",
      "Search in a row and column wise sorted matrix",
      "Find Peak Element (2D Matrix)",
      "Matrix Median"
    ]
  },
  {
    "title": "Strings [Basic and Medium]",
    "items": [
      "Remove outermost Paranthesis",
      "Reverse words in a given string / Palindrome Check",
      "Largest odd number in a string",
      "Longest Common Prefix",
      "Isomorphic String",
      "check whether one string is a rotation of another",
      "Check if two strings are anagram of each other",
      "Sort Characters by frequency",
      "Maximum Nesting Depth of Paranthesis",
      "Roman Number to Integer and vice versa",
      "Implement Atoi",
      "Count Number of Substrings",
      "Longest Palindromic Substring[Do it without DP]",
      "Sum of Beauty of all substring",
      "Reverse words in a given string / Palindrome Check"
    ]
  },
  {
    "title": "Learn LinkedList [Single LL, Double LL, Medium, Hard Problems]",
    "items": [
      "Introduction to LinkedList, learn about struct, and how is node represented",
      "Inserting a node in LinkedList",
      "Deleting a node in LinkedList",
      "Find the length of the linkedlist [learn traversal]",
      "Search an element in the LL",
      "Introduction to DLL, learn about struct, and how is node represented",
      "Insert a node in DLL",
      "Delete a node in DLL",
      "Reverse a DLL",
      "Middle of a LinkedList [TortoiseHare Method]",
      "Reverse a LinkedList [Iterative]",
      "Reverse a LinkedList [Iterative]",
      "Detect a loop in LL",
      "Find the starting point in LL",
      "Length of Loop in LL",
      "Check if LL is palindrome or not",
      "Segrregate odd and even nodes in LL",
      "Remove Nth node from the back of the LL",
      "Delete the middle node of LL",
      "Sort LL",
      "Sort a LL of 0's 1's and 2's by changing links",
      "Find the intersection point of Y LL",
      "Add 1 to a number represented by LL",
      "Add 2 numbers in LL",
      "Delete all occurrences of a key in DLL",
      "Find pairs with given sum in DLL",
      "Remove duplicates from sorted DLL",
      "Reverse LL in group of given size K",
      "Rotate a LL",
      "Flattening of LL",
      "Clone a Linked List with random and next pointer"
    ]
  },
  {
    "title": "Recursion [PatternWise]",
    "items": [
      "Implement Atoi",
      "Pow(x, n)",
      "Count Good numbers",
      "Sort a stack using recursion",
      "Reverse a stack using recursion",
      "Generate all binary strings",
      "Generate Paranthesis",
      "Print all subsequences/Power Set",
      "Learn All Patterns of Subsequences (Theory)",
      "Count all subsequences with sum K",
      "Check if there exists a subsequence with sum K",
      "Combination Sum",
      "Combination Sum-II",
      "Subset Sum-I",
      "Subset Sum-II",
      "Combination Sum - III",
      "Letter Combinations of a Phone number",
      "Palindrome Partitioning",
      "Word Search",
      "N Queen",
      "Rat in a Maze",
      "Word Break",
      "M Coloring Problem",
      "Sudoko Solver",
      "Expression Add Operators"
    ]
  },
  {
    "title": "Bit Manipulation [Concepts & Problems]",
    "items": [
      "Introduction to Bit Manipulation [Theory]",
      "Check if the i-th bit is set or not",
      "Check if a number is odd or not",
      "Check if a number is power of 2 or not",
      "Count the number of set bits",
      "Set/Unset the rightmost unset bit",
      "Swap two numbers",
      "Divide two integers without using multiplication, division and mod operator",
      "Count number of bits to be flipped to convert A to B",
      "Find the number that appears once, and other numbers twice.",
      "Print all subsequences/Power Set",
      "Find xor of numbers from L to R",
      "Find the two numbers appearing odd number of times",
      "Print Prime Factors of a Number",
      "All Divisors of a Number",
      "Sieve of Eratosthenes",
      "Find Prime Factorisation of a Number using Sieve",
      "Pow(x, n)"
    ]
  },
  {
    "title": "Stack and Queues [Learning, Pre-In-Post-fix, Monotonic Stack, Implementation]",
    "items": [
      "Implement Stack using Arrays",
      "Implement Queue using Arrays",
      "Implement Stack using Queue",
      "Implement Queue using Stack",
      "Implement stack using Linkedlist",
      "Implement queue using Linkedlist",
      "Check for balanced paranthesis",
      "Implement Min Stack",
      "Infix to Postfix Conversion using Stack",
      "Prefix to Infix Conversion",
      "Prefix to Postfix Conversion",
      "Postfix to Prefix Conversion",
      "Postfix to Infix",
      "Convert Infix To Prefix Notation",
      "Next Greater Element",
      "Next Greater Element 2",
      "Next Smaller Element",
      "Number of NGEs to the right",
      "Trapping Rainwater",
      "Sum of subarray minimum",
      "Asteroid Collision",
      "Sum of subarray ranges",
      "Remove k Digits",
      "Largest rectangle in a histogram",
      "Maximal Rectangles",
      "Sliding Window maximum",
      "Stock span problem",
      "The Celebrity Problem",
      "LRU cache (IMPORTANT)",
      "LFU cache"
    ]
  },
  {
    "title": "Sliding Window & Two Pointer Combined Problems",
    "items": [
      "Longest Substring Without Repeating Characters",
      "Max Consecutive Ones III",
      "Fruit Into Baskets",
      "longest repeating character replacement",
      "Binary subarray with sum",
      "Count number of nice subarrays",
      "Number of substring containing all three characters",
      "Maximum point you can obtain from cards",
      "Longest Substring with At Most K Distinct Characters",
      "Subarray with k different integers",
      "Minimum Window Substring",
      "Minimum Window Subsequence"
    ]
  },
  {
    "title": "Heaps [Learning, Medium, Hard Problems]",
    "items": [
      "Introduction to Priority Queues using Binary Heaps",
      "Min Heap and Max Heap Implementation",
      "Check if an array represents a min-heap or not",
      "Convert min Heap to max Heap",
      "Kth largest element in an array [use priority queue]",
      "Kth smallest element in an array [use priority queue]",
      "Sort K sorted array",
      "Merge M sorted Lists",
      "Replace each array element by its corresponding rank",
      "Task Scheduler",
      "Hands of Straights",
      "Design twitter",
      "Connect `n` ropes with minimal cost",
      "Kth largest element in a stream of running integers",
      "Maximum Sum Combination",
      "Find Median from Data Stream",
      "K most frequent elements"
    ]
  },
  {
    "title": "Greedy Algorithms [Easy, Medium/Hard]",
    "items": [
      "Assign Cookies",
      "Fractional Knapsack Problem",
      "Greedy algorithm to find minimum number of coins",
      "Lemonade Change",
      "Valid Paranthesis Checker",
      "N meetings in one room",
      "Jump Game",
      "Jump Game 2",
      "Minimum number of platforms required for a railway",
      "Job sequencing Problem",
      "Candy",
      "Program for Shortest Job First (or SJF) CPU Scheduling",
      "Program for Least Recently Used (LRU) Page Replacement Algorithm",
      "Insert Interval",
      "Merge Intervals",
      "Non-overlapping Intervals"
    ]
  },
  {
    "title": "Binary Trees [Traversals, Medium and Hard Problems]",
    "items": [
      "Introduction to Trees",
      "Binary Tree Representation in C++",
      "Binary Tree Representation in Java",
      "Binary Tree Traversals in Binary Tree",
      "Preorder Traversal of Binary Tree",
      "Inorder Traversal of Binary Tree",
      "Post-order Traversal of Binary Tree",
      "Level order Traversal / Level order traversal in spiral form",
      "Preorder Traversal of Binary Tree",
      "Inorder Traversal of Binary Tree",
      "Post-order Traversal of Binary Tree",
      "Post-order Traversal of Binary Tree",
      "Preorder, Inorder, and Postorder Traversal in one Traversal",
      "Height of a Binary Tree",
      "Check if the Binary tree is height-balanced or not",
      "Diameter of Binary Tree",
      "Maximum path sum",
      "Check if two trees are identical or not",
      "Zig Zag Traversal of Binary Tree",
      "Boundary Traversal of Binary Tree",
      "Vertical Order Traversal of Binary Tree",
      "Top View of Binary Tree",
      "Bottom View of Binary Tree",
      "Right/Left View of Binary Tree",
      "Symmetric Binary Tree",
      "Root to Node Path in Binary Tree",
      "LCA in Binary Tree",
      "Maximum width of a Binary Tree",
      "Check for Children Sum Property",
      "Print all the Nodes at a distance of K in a Binary Tree",
      "Minimum time taken to BURN the Binary Tree from a Node",
      "Count total Nodes in a COMPLETE Binary Tree",
      "Requirements needed to construct a Unique Binary Tree | Theory",
      "Construct Binary Tree from inorder and preorder",
      "Construct the Binary Tree from Postorder and Inorder Traversal",
      "Serialize and deserialize Binary Tree",
      "Inorder Traversal of Binary Tree",
      "Inorder Traversal of Binary Tree",
      "Flatten Binary Tree to LinkedList"
    ]
  },
  {
    "title": "Binary Search Trees [Concept and Problems]",
    "items": [
      "Introduction to Binary Search Tree",
      "Search in a Binary Search Tree",
      "Find Min/Max in BST",
      "Ceil in a Binary Search Tree",
      "Floor in a Binary Search Tree",
      "Insert a given Node in Binary Search Tree",
      "Delete a Node in Binary Search Tree",
      "Find K-th smallest/largest element in BST",
      "Check if a tree is a BST or BT",
      "LCA in Binary Search Tree",
      "Construct a BST from a preorder traversal",
      "Inorder Successor/Predecessor in BST",
      "Merge 2 BST's",
      "Two Sum In BST | Check if there exists a pair with Sum K",
      "Recover BST | Correct BST with two nodes swapped",
      "Largest BST in Binary Tree"
    ]
  },
  {
    "title": "Graphs [Concepts & Problems]",
    "items": [
      "Graph and Types",
      "Graph Representation | C++",
      "Graph Representation | Java",
      "Connected Components | Logic Explanation",
      "BFS",
      "DFS",
      "Number of provinces (leetcode)",
      "Connected Components Problem in Matrix",
      "Rotten Oranges",
      "Flood fill",
      "Cycle Detection in unirected Graph (bfs)",
      "Cycle Detection in undirected Graph (dfs)",
      "0/1 Matrix (Bfs Problem)",
      "Surrounded Regions (dfs)",
      "Number of Enclaves [flood fill implementation - multisource]",
      "Word ladder - 1",
      "Word ladder - 2",
      "Number of Distinct Islands [dfs multisource]",
      "Bipartite Graph (DFS)",
      "Cycle Detection in Directed Graph (DFS)",
      "Topo Sort",
      "Kahn's Algorithm",
      "Cycle Detection in Directed Graph (BFS)",
      "Course Schedule - I",
      "Cycle Detection in Directed Graph (DFS)",
      "Find eventual safe states",
      "Alien dictionary",
      "Shortest Path in UG with unit weights",
      "Shortest Path in DAG",
      "Djisktra's Algorithm",
      "Why priority Queue is used in Djisktra's Algorithm",
      "Shortest path in a binary maze",
      "Path with minimum effort",
      "Cheapest flights within k stops",
      "Network Delay time",
      "Number of ways to arrive at destination",
      "Minimum steps to reach end from start by performing multiplication and mod operations with array elements",
      "Bellman Ford Algorithm",
      "Floyd Warshal Algorithm",
      "Find the city with the smallest number of neighbors in a threshold distance",
      "Minimum Spanning Tree",
      "Prim's Algorithm",
      "Disjoint Set [Union by Rank]",
      "Disjoint Set [Union by Size]",
      "Kruskal's Algorithm",
      "Number of operations to make network connected",
      "Most stones removed with same rows or columns",
      "Accounts merge",
      "Number of island II",
      "Making a Large Island",
      "Swim in rising water",
      "Bridges in Graph",
      "Articulation Point",
      "Kosaraju's Algorithm"
    ]
  },
  {
    "title": "Dynamic Programming [Patterns and Problems]",
    "items": [
      "Dynamic Programming Introduction",
      "Climbing Stars",
      "Frog Jump(DP-3)",
      "Frog Jump with k distances(DP-4)",
      "Maximum sum of non-adjacent elements (DP 5)",
      "House Robber (DP 6)",
      "Ninja's Training (DP 7)",
      "Grid Unique Paths : DP on Grids (DP8)",
      "Grid Unique Paths 2 (DP 9)",
      "Minimum path sum in Grid (DP 10)",
      "Minimum path sum in Triangular Grid (DP 11)",
      "Minimum/Maximum Falling Path Sum (DP-12)",
      "3-d DP : Ninja and his friends (DP-13)",
      "Subset sum equal to target (DP- 14)",
      "Partition Equal Subset Sum (DP- 15)",
      "Partition Set Into 2 Subsets With Min Absolute Sum Diff (DP- 16)",
      "Count Subsets with Sum K (DP - 17)",
      "Count Partitions with Given Difference (DP - 18)",
      "Assign Cookies",
      "Minimum Coins (DP - 20)",
      "Target Sum (DP - 21)",
      "Coin Change 2 (DP - 22)",
      "Unbounded Knapsack (DP - 23)",
      "Rod Cutting Problem | (DP - 24)",
      "Longest Common Subsequence | (DP - 25)",
      "Print Longest Common Subsequence | (DP - 26)",
      "Longest Common Substring | (DP - 27)",
      "Longest Palindromic Subsequence | (DP-28)",
      "Minimum insertions to make string palindrome | DP-29",
      "Minimum Insertions/Deletions to Convert String | (DP- 30)",
      "Shortest Common Supersequence | (DP - 31)",
      "Distinct Subsequences| (DP-32)",
      "Edit Distance | (DP-33)",
      "Wildcard Matching | (DP-34)",
      "Stock Buy and Sell",
      "Buy and Sell Stock - II|(DP-36)",
      "Buy and Sell Stocks III|(DP-37)",
      "Buy and Stock Sell IV |(DP-38)",
      "Buy and Sell Stocks With Cooldown|(DP-39)",
      "Buy and Sell Stocks With Transaction Fee|(DP-40)",
      "Longest Increasing Subsequence |(DP-41)",
      "Printing Longest Increasing Subsequence|(DP-42)",
      "Longest Increasing Subsequence |(DP-43)",
      "Largest Divisible Subset|(DP-44)",
      "Longest String Chain|(DP-45)",
      "Longest Bitonic Subsequence |(DP-46)",
      "Number of Longest Increasing Subsequences|(DP-47)",
      "Matrix Chain Multiplication|(DP-48)",
      "Matrix Chain Multiplication | Bottom-Up|(DP-49)",
      "Minimum Cost to Cut the Stick|(DP-50)",
      "Burst Balloons|(DP-51)",
      "Evaluate Boolean Expression to True|(DP-52)",
      "Palindrome Partitioning - II|(DP-53)",
      "Partition Array for Maximum Sum|(DP-54)",
      "Maximal Rectangles",
      "Count Square Submatrices with All Ones|(DP-56)"
    ]
  },
  {
    "title": "Tries",
    "items": [
      "Implement TRIE | INSERT | SEARCH | STARTSWITH",
      "Implement Trie - 2 (Prefix Tree)",
      "Longest String with All Prefixes",
      "Number of Distinct Substrings in a String",
      "Bit PreRequisites for TRIE Problems",
      "Maximum XOR of two numbers in an array",
      "Maximum XOR With an Element From Array"
    ]
  },
  {
    "title": "Strings",
    "items": [
      "Minimum number of bracket reversals needed to make an expression balanced",
      "Count and say",
      "Hashing In Strings | Theory",
      "Rabin Karp",
      "Z-Function",
      "Z-Function",
      "Shortest Palindrome",
      "Longest happy prefix",
      "Count palindromic subsequence in given string"
    ]
  }
]
  },
  {
    id: 'neetcode150',
    name: 'NeetCode 150',
    color: 'linear-gradient(90deg, #5ad3ff, #7c9cff)',
    description: 'NeetCode 150: A curated list of 150 questions covering key interview patterns.',
    sections: [
  {
    "title": "Arrays & Hashing",
    "items": [
      "Contains Duplicate",
      "Valid Anagram",
      "Two Sum",
      "Group Anagrams",
      "Top K Frequent Elements",
      "Encode and Decode Strings",
      "Product of Array Except Self",
      "Valid Sudoku",
      "Longest Consecutive Sequence"
    ]
  },
  {
    "title": "Two Pointers",
    "items": [
      "Valid Palindrome",
      "Two Sum II Input Array Is Sorted",
      "3Sum",
      "Container With Most Water",
      "Trapping Rain Water"
    ]
  },
  {
    "title": "Sliding Window",
    "items": [
      "Stock Buy and Sell",
      "Longest Substring Without Repeating Characters",
      "Longest Repeating Character Replacement",
      "Permutation In String",
      "Minimum Window Substring",
      "Sliding Window Maximum"
    ]
  },
  {
    "title": "Stack",
    "items": [
      "Valid Parentheses",
      "Min Stack",
      "Evaluate Reverse Polish Notation",
      "Daily Temperatures",
      "Car Fleet",
      "Largest rectangle in a histogram"
    ]
  },
  {
    "title": "Binary Search",
    "items": [
      "Binary Search",
      "Search a 2D Matrix",
      "Koko Eating Bananas",
      "Find minimum in Rotated Sorted Array",
      "Search in Rotated Sorted Array I",
      "Time Based Key Value Store",
      "Median of Two Sorted Arrays"
    ]
  },
  {
    "title": "Linked List",
    "items": [
      "Reverse Linked List",
      "Merge Two Sorted Lists",
      "Detect a loop in LL",
      "Reorder List",
      "Remove Nth Node From End of List",
      "Clone a Linked List with random and next pointer",
      "Add Two Numbers",
      "Find The Duplicate Number",
      "LRU Cache",
      "Merge K Sorted Lists",
      "Reverse LL in group of given size K"
    ]
  },
  {
    "title": "Trees",
    "items": [
      "Invert Binary Tree",
      "Maximum Depth of Binary Tree",
      "Diameter of Binary Tree",
      "Balanced Binary Tree",
      "Same Tree",
      "Subtree of Another Tree",
      "Lowest Common Ancestor of BST",
      "Binary Tree Level Order Traversal",
      "Binary Tree Right Side View",
      "Count Good Nodes In Binary Tree",
      "Validate Binary Search Tree",
      "Find K-th smallest/largest element in BST",
      "Construct Binary Tree from inorder and preorder",
      "Binary Tree Maximum Path Sum",
      "Serialize and deserialize Binary Tree"
    ]
  },
  {
    "title": "Heap / Priority Queue",
    "items": [
      "Kth largest element in a stream of running integers",
      "Last Stone Weight",
      "K Closest Points to Origin",
      "Kth largest element in an array [use priority queue]",
      "Task Scheduler",
      "Design twitter",
      "Find Median From Data Stream"
    ]
  },
  {
    "title": "Backtracking",
    "items": [
      "Subsets",
      "Combination Sum",
      "Combination Sum II",
      "Permutations",
      "Subsets II",
      "Generate Parentheses",
      "Word Search",
      "Palindrome Partitioning",
      "Letter Combinations of a Phone Number",
      "N Queen"
    ]
  },
  {
    "title": "Tries",
    "items": [
      "Implement TRIE | INSERT | SEARCH | STARTSWITH",
      "Design Add And Search Words Data Structure",
      "Word Search II"
    ]
  },
  {
    "title": "Graphs",
    "items": [
      "Number of Islands",
      "Max Area of Island",
      "Clone Graph",
      "Walls And Gates",
      "Rotting Oranges",
      "Pacific Atlantic Water Flow",
      "Surrounded Regions",
      "Course Schedule (Cycle in directed)",
      "Course Schedule II",
      "Graph Valid Tree",
      "Connected Components | Logic Explanation",
      "Redundant Connection",
      "Word Ladder"
    ]
  },
  {
    "title": "Advanced Graphs",
    "items": [
      "Network Delay time",
      "Reconstruct Itinerary (Euler Path)",
      "Min Cost to Connect All Points",
      "Swim in rising water",
      "Alien Dictionary",
      "Cheapest Flights Within K Stops"
    ]
  },
  {
    "title": "1-D Dynamic Programming",
    "items": [
      "Climbing Stairs",
      "Min Cost Climbing Stairs",
      "House Robber",
      "House Robber II (Circular)",
      "Longest Palindromic Substring[Do it without DP]",
      "Palindromic Substrings",
      "Decode Ways",
      "Coin Change",
      "Maximum Product Subarray",
      "Word Break",
      "Longest Increasing Subsequence",
      "Partition Equal Subset Sum"
    ]
  },
  {
    "title": "2-D Dynamic Programming",
    "items": [
      "Unique Paths",
      "Longest Common Subsequence",
      "Buy and Sell Stocks With Cooldown|(DP-39)",
      "Coin Change II (Count ways)",
      "Target Sum",
      "Interleaving String",
      "Longest Increasing Path In a Matrix",
      "Distinct Subsequences",
      "Edit Distance",
      "Burst Balloons",
      "Regular Expression Matching"
    ]
  },
  {
    "title": "Greedy",
    "items": [
      "Kadane's Algorithm, maximum subarray sum",
      "Jump Game",
      "Jump Game II",
      "Gas Station",
      "Hand of Straights",
      "Merge Triplets to Form Target Triplet",
      "Partition Labels",
      "Valid Parenthesis String"
    ]
  },
  {
    "title": "Intervals",
    "items": [
      "Insert Interval",
      "Merge Intervals",
      "Non Overlapping Intervals",
      "Meeting Rooms",
      "Meeting Rooms II",
      "Minimum Interval to Include Each Query"
    ]
  },
  {
    "title": "Math & Geometry",
    "items": [
      "Rotate Matrix by 90 degrees",
      "Print the matrix in spiral manner",
      "Set Matrix Zeros",
      "Happy Number",
      "Plus One",
      "Pow(x, n)",
      "Multiply Strings",
      "Detect Squares"
    ]
  },
  {
    "title": "Bit Manipulation",
    "items": [
      "Single Number",
      "Number of 1 Bits",
      "Counting Bits",
      "Reverse Bits",
      "Missing Number",
      "Sum of Two Integers (No + or -)",
      "Reverse Integer"
    ]
  }
]
  },
  {
    id: 'blind75',
    name: 'Blind 75',
    color: 'linear-gradient(90deg, #ff7e5f, #feb47b)',
    description: 'Blind 75: The original list of 75 essential interview questions.',
    sections: [
  {
    "title": "Arrays",
    "items": [
      "Two Sum",
      "Best Time to Buy and Sell Stock",
      "Contains Duplicate",
      "Product of Array Except Self",
      "Kadane's Algorithm, maximum subarray sum",
      "Maximum Product Subarray",
      "Find Minimum in Rotated Sorted Array",
      "Search in Rotated Sorted Array",
      "3Sum",
      "Container With Most Water"
    ]
  },
  {
    "title": "Binary",
    "items": [
      "Sum of Two Integers (No + or -)",
      "Number of 1 Bits",
      "Counting Bits",
      "Missing Number",
      "Reverse Bits"
    ]
  },
  {
    "title": "Dynamic Programming",
    "items": [
      "Climbing Stairs",
      "Coin Change",
      "Longest Increasing Subsequence",
      "Longest Common Subsequence",
      "Word Break",
      "Combination Sum",
      "House Robber",
      "House Robber II (Circular)",
      "Decode Ways",
      "Unique Paths",
      "Jump Game"
    ]
  },
  {
    "title": "Graph",
    "items": [
      "Clone Graph",
      "Course Schedule (Cycle in directed)",
      "Pacific Atlantic Water Flow",
      "Number of Islands",
      "Longest Consecutive Sequence",
      "Alien dictionary",
      "Graph Valid Tree",
      "Connected Components | Logic Explanation"
    ]
  },
  {
    "title": "Interval",
    "items": [
      "Insert Interval",
      "Merge Intervals",
      "Non-overlapping Intervals",
      "Meeting Rooms",
      "Meeting Rooms II (Leetcode Premium)"
    ]
  },
  {
    "title": "Linked List",
    "items": [
      "Reverse Linked List",
      "Detect a loop in LL",
      "Merge Two Sorted Lists",
      "Merge K Sorted Lists",
      "Remove Nth Node From End of List",
      "Reorder List"
    ]
  },
  {
    "title": "Matrix",
    "items": [
      "Set Matrix Zeros",
      "Print the matrix in spiral manner",
      "Rotate Matrix by 90 degrees",
      "Word Search"
    ]
  },
  {
    "title": "String",
    "items": [
      "Longest Substring Without Repeating Characters",
      "Longest Repeating Character Replacement",
      "Minimum Window Substring",
      "Valid Anagram",
      "Group Anagrams",
      "Valid Parentheses",
      "Valid Palindrome",
      "Longest Palindromic Substring[Do it without DP]",
      "Palindromic Substrings",
      "Encode and Decode Strings (Leetcode Premium)"
    ]
  },
  {
    "title": "Tree",
    "items": [
      "Maximum Depth of Binary Tree",
      "Same Tree",
      "Invert Binary Tree",
      "Binary Tree Maximum Path Sum",
      "Binary Tree Level Order Traversal",
      "Serialize and Deserialize Binary Tree",
      "Subtree of Another Tree",
      "Construct Binary Tree from Preorder and Inorder",
      "Validate Binary Search Tree",
      "Kth Smallest Element in a BST",
      "Lowest Common Ancestor of BST",
      "Implement Trie (Prefix Tree)",
      "Add and Search Word Data Structure Design",
      "Word Search II"
    ]
  },
  {
    "title": "Heap",
    "items": [
      "Top K Frequent Elements",
      "Find Median from Data Stream"
    ]
  }
]
  }
];

// Extra problems definition list
export const EXTRA_PROBLEMS: ProblemItem[] = [
  { id: "ext-100", name: "User Input / Output", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/input-output", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-101", name: "Data Types", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/cpp", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-102", name: "If Else statements", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/if-elseif", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-103", name: "Switch Statement", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/switch-case", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-104", name: "What are arrays, strings?", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/cpp", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-105", name: "For loops", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/cpp", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-106", name: "While loops", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/cpp", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-107", name: "Functions (Pass by Reference and Value)", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/cpp", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-108", name: "Time Complexity [Learn Basics, and then analyse in next Steps]", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/time-complexity/time-and-space-complexity-strivers-a2z-dsa-course/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-109", name: "Patterns", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/easy-and-medium", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-110", name: "C++ STL", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/c/c-stl-tutorial-most-frequent-used-stl-containers/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-111", name: "Java Collections", diff: "Easy", lc: "", tags: "a2z", url: "", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-112", name: "Count Digits", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/count-all-digits-of-a-number", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-113", name: "Reverse a Number", diff: "Easy", lc: "reverse-integer", tags: "a2z", url: "https://leetcode.com/problems/reverse-integer/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-114", name: "Check Palindrome", diff: "Easy", lc: "palindrome-number", tags: "a2z", url: "https://leetcode.com/problems/palindrome-number/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-115", name: "GCD Or HCF", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/gcd-of-two-numbers", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-116", name: "Armstrong Numbers", diff: "Easy", lc: "armstrong-number", tags: "a2z", url: "https://leetcode.com/problems/armstrong-number/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-117", name: "Print all Divisors", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/divisors-of-a-number", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-118", name: "Check for Prime", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/check-for-prime-number", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-119", name: "Understand recursion by print something N times", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/recursion/introduction-to-recursion-understand-recursion-by-printing-something-n-times/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-120", name: "Print name N times using recursion", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/recursion/print-name-n-times-using-recursion/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-121", name: "Print 1 to N using recursion", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/print-1-to-n-using-recursion", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-122", name: "Print N to 1 using recursion", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/print-n-to-1-using-recursion", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-123", name: "Sum of first N numbers", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/sum-of-first-n-numbers", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-124", name: "Factorial of N numbers", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/factorial-of-a-given-number", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-125", name: "Reverse an array", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/reverse-an-array", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-126", name: "Check if a string is palindrome or not", diff: "Medium", lc: "valid-palindrome", tags: "a2z", url: "https://leetcode.com/problems/valid-palindrome/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-127", name: "Hashing Theory", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/hashing/hashing-maps-time-complexity-collisions-division-rule-of-hashing-strivers-a2z-dsa-course/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-128", name: "Counting frequencies of array elements", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/counting-frequencies-of-array-elements", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-129", name: "Find the highest/lowest frequency element", diff: "Easy", lc: "frequency-of-the-most-frequent-element", tags: "a2z", url: "https://leetcode.com/problems/frequency-of-the-most-frequent-element/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-130", name: "Selection Sort", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/selection-sort", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-131", name: "Bubble Sort", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/bubble-sort", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-132", name: "Insertion Sort", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/insertion-sorting", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-133", name: "Recursive Bubble Sort", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/recursive-bubble-sort", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-134", name: "Recursive Insertion Sort", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/recursive-insertion-sort", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-135", name: "Largest Element in an Array", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/largest-element", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-136", name: "Second Largest Element in an Array without sorting", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/second-largest-element", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-137", name: "Check if the array is sorted", diff: "Easy", lc: "check-if-array-is-sorted-and-rotated", tags: "a2z", url: "https://leetcode.com/problems/check-if-array-is-sorted-and-rotated/#:~:text=Input%3A%20nums%20%3D%20%5B2%2C,no%20rotation)%20to%20make%20nums.", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-138", name: "Remove duplicates from Sorted array", diff: "Easy", lc: "remove-duplicates-from-sorted-array", tags: "a2z", url: "https://leetcode.com/problems/remove-duplicates-from-sorted-array/#:~:text=Input%3A%20nums%20%3D%20%5B0%2C,%2C%203%2C%20and%204%20respectively.", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-139", name: "Left Rotate an array by one place", diff: "Easy", lc: "rotate-array", tags: "a2z", url: "https://leetcode.com/problems/rotate-array/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-140", name: "Move Zeros to end", diff: "Easy", lc: "move-zeroes", tags: "a2z", url: "https://leetcode.com/problems/move-zeroes/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-141", name: "Linear Search", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/linear-search", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-142", name: "Find the Union", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/union-of-two-sorted-arrays", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-143", name: "Find missing number in an array", diff: "Easy", lc: "missing-number", tags: "a2z", url: "https://leetcode.com/problems/missing-number/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-144", name: "Maximum Consecutive Ones", diff: "Easy", lc: "max-consecutive-ones", tags: "a2z", url: "https://leetcode.com/problems/max-consecutive-ones/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-145", name: "Find the number that appears once, and other numbers twice.", diff: "Medium", lc: "single-number", tags: "a2z", url: "https://leetcode.com/problems/single-number/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-146", name: "Longest subarray with given sum K(positives)", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/longest-subarray-with-sum-k", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-147", name: "Longest subarray with sum K (Positives + Negatives)", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/longest-subarray-with-sum-k", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-148", name: "2Sum Problem", diff: "Medium", lc: "two-sum", tags: "a2z", url: "https://leetcode.com/problems/two-sum/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-149", name: "Sort an array of 0's 1's and 2's", diff: "Medium", lc: "sort-colors", tags: "a2z", url: "https://leetcode.com/problems/sort-colors/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-150", name: "Majority Element (>n/2 times)", diff: "Easy", lc: "majority-element", tags: "a2z", url: "https://leetcode.com/problems/majority-element/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-151", name: "Kadane's Algorithm, maximum subarray sum", diff: "Easy", lc: "maximum-subarray", tags: "a2z", url: "https://leetcode.com/problems/maximum-subarray/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-152", name: "Print subarray with maximum subarray sum (extended version of above problem)", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/kadane's-algorithm", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-153", name: "Stock Buy and Sell", diff: "Easy", lc: "best-time-to-buy-and-sell-stock", tags: "a2z", url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-154", name: "Rearrange the array in alternating positive and negative items", diff: "Medium", lc: "rearrange-array-elements-by-sign", tags: "a2z", url: "https://leetcode.com/problems/rearrange-array-elements-by-sign/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-155", name: "Next Permutation", diff: "Medium", lc: "next-permutation", tags: "a2z", url: "https://leetcode.com/problems/next-permutation/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-156", name: "Leaders in an Array problem", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/leaders-in-an-array", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-157", name: "Longest Consecutive Sequence in an Array", diff: "Easy", lc: "longest-consecutive-sequence", tags: "a2z", url: "https://leetcode.com/problems/longest-consecutive-sequence/solution/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-158", name: "Set Matrix Zeros", diff: "Medium", lc: "set-matrix-zeroes", tags: "a2z", url: "https://leetcode.com/problems/set-matrix-zeroes/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-159", name: "Rotate Matrix by 90 degrees", diff: "Medium", lc: "rotate-image", tags: "a2z", url: "https://leetcode.com/problems/rotate-image/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-160", name: "Print the matrix in spiral manner", diff: "Medium", lc: "spiral-matrix", tags: "a2z", url: "https://leetcode.com/problems/spiral-matrix/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-161", name: "Count subarrays with given sum", diff: "Easy", lc: "subarray-sum-equals-k", tags: "a2z", url: "https://leetcode.com/problems/subarray-sum-equals-k/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-162", name: "Pascal's Triangle", diff: "Medium", lc: "pascals-triangle", tags: "a2z", url: "https://leetcode.com/problems/pascals-triangle/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-163", name: "Majority Element (n/3 times)", diff: "Medium", lc: "majority-element-ii", tags: "a2z", url: "https://leetcode.com/problems/majority-element-ii/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-164", name: "3-Sum Problem", diff: "Medium", lc: "3sum", tags: "a2z", url: "https://leetcode.com/problems/3sum/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-165", name: "4-Sum Problem", diff: "Hard", lc: "4sum", tags: "a2z", url: "https://leetcode.com/problems/4sum/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-166", name: "Largest Subarray with 0 Sum", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/largest-subarray-with-sum-0", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-167", name: "Count number of subarrays with given xor K", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/count-subarrays-with-given-xor-k", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-168", name: "Merge Overlapping Subintervals", diff: "Medium", lc: "merge-intervals", tags: "a2z", url: "https://leetcode.com/problems/merge-intervals/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-169", name: "Merge two sorted arrays without extra space", diff: "Medium", lc: "merge-sorted-array", tags: "a2z", url: "https://leetcode.com/problems/merge-sorted-array/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-170", name: "Find the repeating and missing number", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/find-the-repeating-and-missing-number", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-171", name: "Count Inversions", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/count-inversions", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-172", name: "Binary Search to find X in sorted array", diff: "Easy", lc: "binary-search", tags: "a2z", url: "https://leetcode.com/problems/binary-search/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-173", name: "Implement Lower Bound", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/lower-bound-", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-174", name: "Implement Upper Bound", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/upper-bound", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-175", name: "Search Insert Position", diff: "Easy", lc: "search-insert-position", tags: "a2z", url: "https://leetcode.com/problems/search-insert-position/#:~:text=Search%20Insert%20Position%20%2D%20LeetCode&text=Given%20a%20sorted%20array%20of,(log%20n)%20runtime%20complexity.", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-176", name: "Floor/Ceil in Sorted Array", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/floor-and-ceil-in-sorted-array", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-177", name: "Find the first or last occurrence of a given number in a sorted array", diff: "Easy", lc: "find-first-and-last-position-of-element-in-sorted-array", tags: "a2z", url: "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-178", name: "Count occurrences of a number in a sorted array with duplicates", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/count-occurrences-in-a-sorted-array", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-179", name: "Search in Rotated Sorted Array I", diff: "Medium", lc: "search-in-rotated-sorted-array", tags: "a2z", url: "https://leetcode.com/problems/search-in-rotated-sorted-array/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-180", name: "Search in Rotated Sorted Array II", diff: "Medium", lc: "search-in-rotated-sorted-array-ii", tags: "a2z", url: "https://leetcode.com/problems/search-in-rotated-sorted-array-ii/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-181", name: "Find minimum in Rotated Sorted Array", diff: "Medium", lc: "find-minimum-in-rotated-sorted-array", tags: "a2z", url: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-182", name: "Find out how many times has an array been rotated", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/find-out-how-many-times-the-array-is-rotated", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-183", name: "Single element in a Sorted Array", diff: "Easy", lc: "single-element-in-a-sorted-array", tags: "a2z", url: "https://leetcode.com/problems/single-element-in-a-sorted-array/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-184", name: "Find peak element", diff: "Hard", lc: "find-peak-element", tags: "a2z", url: "https://leetcode.com/problems/find-peak-element/#:~:text=Find%20Peak%20Element%20%2D%20LeetCode&text=A%20peak%20element%20is%20an,to%20any%20of%20the%20peaks.", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-185", name: "Find square root of a number in log n", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/find-square-root-of-a-number", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-186", name: "Find the Nth root of a number using binary search", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/find-nth-root-of-a-number", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-187", name: "Minimum days to make M bouquets", diff: "Hard", lc: "minimum-number-of-days-to-make-m-bouquets", tags: "a2z", url: "https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-188", name: "Find the smallest Divisor", diff: "Easy", lc: "find-the-smallest-divisor-given-a-threshold", tags: "a2z", url: "https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-189", name: "Capacity to Ship Packages within D Days", diff: "Hard", lc: "capacity-to-ship-packages-within-d-days", tags: "a2z", url: "https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-190", name: "Kth Missing Positive Number", diff: "Easy", lc: "kth-missing-positive-number", tags: "a2z", url: "https://leetcode.com/problems/kth-missing-positive-number/#:~:text=Given%20an%20array%20arr%20of,13%2C...%5D.", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-191", name: "Aggressive Cows", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/aggressive-cows", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-192", name: "Split array - Largest Sum", diff: "Hard", lc: "split-array-largest-sum", tags: "a2z", url: "https://leetcode.com/problems/split-array-largest-sum/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-193", name: "Painter's partition", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/painters-partition", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-194", name: "Median of 2 sorted arrays", diff: "Hard", lc: "median-of-two-sorted-arrays", tags: "a2z", url: "https://leetcode.com/problems/median-of-two-sorted-arrays/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-195", name: "Kth element of 2 sorted arrays", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/kth-element-of-2-sorted-arrays", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-196", name: "Find the row with maximum number of 1's", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/find-row-with-maximum-1's", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-197", name: "Search in a 2 D matrix", diff: "Medium", lc: "search-a-2d-matrix", tags: "a2z", url: "https://leetcode.com/problems/search-a-2d-matrix/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-198", name: "Search in a row and column wise sorted matrix", diff: "Medium", lc: "search-a-2d-matrix-ii", tags: "a2z", url: "https://leetcode.com/problems/search-a-2d-matrix-ii/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-199", name: "Find Peak Element (2D Matrix)", diff: "Hard", lc: "find-a-peak-element-ii", tags: "a2z", url: "https://leetcode.com/problems/find-a-peak-element-ii/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-200", name: "Matrix Median", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/matrix-median", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-201", name: "Remove outermost Paranthesis", diff: "Easy", lc: "remove-outermost-parentheses", tags: "a2z", url: "https://leetcode.com/problems/remove-outermost-parentheses/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-202", name: "Reverse words in a given string / Palindrome Check", diff: "Easy", lc: "reverse-words-in-a-string", tags: "a2z", url: "https://leetcode.com/problems/reverse-words-in-a-string/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-203", name: "Largest odd number in a string", diff: "Easy", lc: "largest-odd-number-in-string", tags: "a2z", url: "https://leetcode.com/problems/largest-odd-number-in-string/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-204", name: "Isomorphic String", diff: "Easy", lc: "isomorphic-strings", tags: "a2z", url: "https://leetcode.com/problems/isomorphic-strings/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-205", name: "check whether one string is a rotation of another", diff: "Medium", lc: "rotate-string", tags: "a2z", url: "https://leetcode.com/problems/rotate-string/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-206", name: "Check if two strings are anagram of each other", diff: "Medium", lc: "valid-anagram", tags: "a2z", url: "https://leetcode.com/problems/valid-anagram/#:~:text=Given%20two%20strings%20s%20and,the%20original%20letters%20exactly%20once.&text=Constraints%3A,.length%20%3C%3D%205%20*%2010", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-207", name: "Sort Characters by frequency", diff: "Easy", lc: "sort-characters-by-frequency", tags: "a2z", url: "https://leetcode.com/problems/sort-characters-by-frequency/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-208", name: "Maximum Nesting Depth of Paranthesis", diff: "Easy", lc: "maximum-nesting-depth-of-the-parentheses", tags: "a2z", url: "https://leetcode.com/problems/maximum-nesting-depth-of-the-parentheses/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-209", name: "Roman Number to Integer and vice versa", diff: "Easy", lc: "roman-to-integer", tags: "a2z", url: "https://leetcode.com/problems/roman-to-integer/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-210", name: "Implement Atoi", diff: "Medium", lc: "string-to-integer-atoi", tags: "a2z", url: "https://leetcode.com/problems/string-to-integer-atoi/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-211", name: "Count Number of Substrings", diff: "Medium", lc: "", tags: "a2z", url: "", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-212", name: "Longest Palindromic Substring[Do it without DP]", diff: "Hard", lc: "longest-palindromic-substring", tags: "a2z", url: "https://leetcode.com/problems/longest-palindromic-substring/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-213", name: "Sum of Beauty of all substring", diff: "Medium", lc: "sum-of-beauty-of-all-substrings", tags: "a2z", url: "https://leetcode.com/problems/sum-of-beauty-of-all-substrings/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-214", name: "Introduction to LinkedList, learn about struct, and how is node represented", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/linked-list/linked-list-introduction", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-215", name: "Inserting a node in LinkedList", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/insertion-at-the-head-of-ll", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-216", name: "Deleting a node in LinkedList", diff: "Medium", lc: "delete-node-in-a-linked-list", tags: "a2z", url: "https://leetcode.com/problems/delete-node-in-a-linked-list/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-217", name: "Find the length of the linkedlist [learn traversal]", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/find-the-length-of-the-linked-list", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-218", name: "Search an element in the LL", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/search-in-linked-list", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-219", name: "Introduction to DLL, learn about struct, and how is node represented", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/introduction-to-doubly-ll", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-220", name: "Insert a node in DLL", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/insert-node-before-head-in-dll", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-221", name: "Delete a node in DLL", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/delete-head-of-dll", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-222", name: "Reverse a DLL", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/reverse-a-doubly-linked-list", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-223", name: "Middle of a LinkedList [TortoiseHare Method]", diff: "Easy", lc: "middle-of-the-linked-list", tags: "a2z", url: "https://leetcode.com/problems/middle-of-the-linked-list/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-224", name: "Reverse a LinkedList [Iterative]", diff: "Easy", lc: "reverse-linked-list", tags: "a2z", url: "https://leetcode.com/problems/reverse-linked-list/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-225", name: "Detect a loop in LL", diff: "Medium", lc: "linked-list-cycle", tags: "a2z", url: "https://leetcode.com/problems/linked-list-cycle/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-226", name: "Find the starting point in LL", diff: "Medium", lc: "linked-list-cycle-ii", tags: "a2z", url: "https://leetcode.com/problems/linked-list-cycle-ii/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-227", name: "Length of Loop in LL", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/length-of-loop-in-ll", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-228", name: "Check if LL is palindrome or not", diff: "Medium", lc: "palindrome-linked-list", tags: "a2z", url: "https://leetcode.com/problems/palindrome-linked-list/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-229", name: "Segrregate odd and even nodes in LL", diff: "Medium", lc: "odd-even-linked-list", tags: "a2z", url: "https://leetcode.com/problems/odd-even-linked-list/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-230", name: "Remove Nth node from the back of the LL", diff: "Medium", lc: "remove-nth-node-from-end-of-list", tags: "a2z", url: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-231", name: "Delete the middle node of LL", diff: "Medium", lc: "delete-the-middle-node-of-a-linked-list", tags: "a2z", url: "https://leetcode.com/problems/delete-the-middle-node-of-a-linked-list/#:~:text=You%20are%20given%20the%20head,than%20or%20equal%20to%20x%20.", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-232", name: "Sort LL", diff: "Medium", lc: "sort-list", tags: "a2z", url: "https://leetcode.com/problems/sort-list/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-233", name: "Sort a LL of 0's 1's and 2's by changing links", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/sort-a-ll-of-0's-1's-and-2's", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-234", name: "Find the intersection point of Y LL", diff: "Medium", lc: "intersection-of-two-linked-lists", tags: "a2z", url: "https://leetcode.com/problems/intersection-of-two-linked-lists/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-235", name: "Add 1 to a number represented by LL", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/add-one-to-a-number-represented-by-ll\\", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-236", name: "Add 2 numbers in LL", diff: "Medium", lc: "add-two-numbers", tags: "a2z", url: "https://leetcode.com/problems/add-two-numbers/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-237", name: "Delete all occurrences of a key in DLL", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/delete-all-occurrences-of-a-key-in-dll", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-238", name: "Find pairs with given sum in DLL", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/find-pairs-with-given-sum-in-doubly-linked-list", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-239", name: "Remove duplicates from sorted DLL", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/remove-duplicated-from-sorted-dll", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-240", name: "Reverse LL in group of given size K", diff: "Hard", lc: "reverse-nodes-in-k-group", tags: "a2z", url: "https://leetcode.com/problems/reverse-nodes-in-k-group/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-241", name: "Rotate a LL", diff: "Medium", lc: "rotate-list", tags: "a2z", url: "https://leetcode.com/problems/rotate-list/description/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-242", name: "Flattening of LL", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/flattening-of-ll", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-243", name: "Clone a Linked List with random and next pointer", diff: "Hard", lc: "copy-list-with-random-pointer", tags: "a2z", url: "https://leetcode.com/problems/copy-list-with-random-pointer/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-244", name: "Pow(x, n)", diff: "Medium", lc: "powx-n", tags: "a2z", url: "https://leetcode.com/problems/powx-n/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-245", name: "Count Good numbers", diff: "Easy", lc: "count-good-numbers", tags: "a2z", url: "https://leetcode.com/problems/count-good-numbers/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-246", name: "Sort a stack using recursion", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/sort-a-stack", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-247", name: "Reverse a stack using recursion", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/reverse-a-stack", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-248", name: "Generate all binary strings", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/generate-binary-strings-without-consecutive-1s", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-249", name: "Generate Paranthesis", diff: "Medium", lc: "generate-parentheses", tags: "a2z", url: "https://leetcode.com/problems/generate-parentheses/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-250", name: "Print all subsequences/Power Set", diff: "Medium", lc: "subsets", tags: "a2z", url: "https://leetcode.com/problems/subsets/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-251", name: "Learn All Patterns of Subsequences (Theory)", diff: "Medium", lc: "", tags: "a2z", url: "", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-252", name: "Count all subsequences with sum K", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/count-all-subsequences-with-sum-k", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-253", name: "Check if there exists a subsequence with sum K", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/check-if-there-exists-a-subsequence-with-sum-k", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-254", name: "Combination Sum-II", diff: "Medium", lc: "combination-sum-ii", tags: "a2z", url: "https://leetcode.com/problems/combination-sum-ii/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-255", name: "Subset Sum-I", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/subsets-i", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-256", name: "Subset Sum-II", diff: "Medium", lc: "subsets-ii", tags: "a2z", url: "https://leetcode.com/problems/subsets-ii/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-257", name: "Combination Sum - III", diff: "Hard", lc: "combination-sum-iii", tags: "a2z", url: "https://leetcode.com/problems/combination-sum-iii/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-258", name: "Letter Combinations of a Phone number", diff: "Medium", lc: "letter-combinations-of-a-phone-number", tags: "a2z", url: "https://leetcode.com/problems/letter-combinations-of-a-phone-number/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-259", name: "N Queen", diff: "Hard", lc: "n-queens", tags: "a2z", url: "https://leetcode.com/problems/n-queens/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-260", name: "Rat in a Maze", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/rat-in-a-maze", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-261", name: "M Coloring Problem", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/m-coloring-problem", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-262", name: "Sudoko Solver", diff: "Hard", lc: "sudoku-solver", tags: "a2z", url: "https://leetcode.com/problems/sudoku-solver/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-263", name: "Introduction to Bit Manipulation [Theory]", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/introduction-to-bits-and-tricks", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-264", name: "Check if the i-th bit is set or not", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/check-if-the-i-th-bit-is-set-or-not", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-265", name: "Check if a number is odd or not", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/check-if-a-number-is-odd-or-not", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-266", name: "Check if a number is power of 2 or not", diff: "Easy", lc: "power-of-two", tags: "a2z", url: "https://leetcode.com/problems/power-of-two/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-267", name: "Count the number of set bits", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/count-the-number-of-set-bits", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-268", name: "Set/Unset the rightmost unset bit", diff: "Easy", lc: "", tags: "a2z", url: "", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-269", name: "Swap two numbers", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/swap-two-numbers", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-270", name: "Divide two integers without using multiplication, division and mod operator", diff: "Medium", lc: "divide-two-integers", tags: "a2z", url: "https://leetcode.com/problems/divide-two-integers/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-271", name: "Count number of bits to be flipped to convert A to B", diff: "Medium", lc: "minimum-bit-flips-to-convert-number", tags: "a2z", url: "https://leetcode.com/problems/minimum-bit-flips-to-convert-number/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-272", name: "Find xor of numbers from L to R", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/xor-of-numbers-in-a-given-range", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-273", name: "Find the two numbers appearing odd number of times", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/single-number---iii", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-274", name: "Print Prime Factors of a Number", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/prime-factorisation-of-a-number", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-275", name: "All Divisors of a Number", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/divisors-of-a-number", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-276", name: "Sieve of Eratosthenes", diff: "Medium", lc: "count-primes", tags: "a2z", url: "https://leetcode.com/problems/count-primes/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-277", name: "Find Prime Factorisation of a Number using Sieve", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/prime-factorisation-of-a-number", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-278", name: "Implement Stack using Arrays", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/implement-stack-using-arrays", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-279", name: "Implement Queue using Arrays", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/implement-queue-using-arrays", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-280", name: "Implement Stack using Queue", diff: "Medium", lc: "implement-stack-using-queues", tags: "a2z", url: "https://leetcode.com/problems/implement-stack-using-queues/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-281", name: "Implement Queue using Stack", diff: "Medium", lc: "implement-queue-using-stacks", tags: "a2z", url: "https://leetcode.com/problems/implement-queue-using-stacks/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-282", name: "Implement stack using Linkedlist", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/implement-stack-using-linkedlist", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-283", name: "Implement queue using Linkedlist", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/implement-queue-using-linkedlist", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-284", name: "Check for balanced paranthesis", diff: "Medium", lc: "valid-parentheses", tags: "a2z", url: "https://leetcode.com/problems/valid-parentheses/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-285", name: "Implement Min Stack", diff: "Medium", lc: "min-stack", tags: "a2z", url: "https://leetcode.com/problems/min-stack/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-286", name: "Infix to Postfix Conversion using Stack", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/infix-to-postfix-conversion", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-287", name: "Prefix to Infix Conversion", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/prefix-to-infix-conversion", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-288", name: "Prefix to Postfix Conversion", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/prefix-to-postfix-conversion", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-289", name: "Postfix to Prefix Conversion", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/postfix-to-prefix-conversion", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-290", name: "Postfix to Infix", diff: "Medium", lc: "", tags: "a2z", url: "", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-291", name: "Convert Infix To Prefix Notation", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/infix-to-prefix-conversion", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-292", name: "Next Greater Element 2", diff: "Medium", lc: "next-greater-element-ii", tags: "a2z", url: "https://leetcode.com/problems/next-greater-element-ii/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-293", name: "Next Smaller Element", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/next-smaller-element", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-294", name: "Number of NGEs to the right", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/next-greater-element", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-295", name: "Trapping Rainwater", diff: "Hard", lc: "trapping-rain-water", tags: "a2z", url: "https://leetcode.com/problems/trapping-rain-water/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-296", name: "Sum of subarray minimum", diff: "Medium", lc: "sum-of-subarray-minimums", tags: "a2z", url: "https://leetcode.com/problems/sum-of-subarray-minimums/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-297", name: "Sum of subarray ranges", diff: "Medium", lc: "sum-of-subarray-ranges", tags: "a2z", url: "https://leetcode.com/problems/sum-of-subarray-ranges/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-298", name: "Remove k Digits", diff: "Medium", lc: "remove-k-digits", tags: "a2z", url: "https://leetcode.com/problems/remove-k-digits/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-299", name: "Largest rectangle in a histogram", diff: "Medium", lc: "largest-rectangle-in-histogram", tags: "a2z", url: "https://leetcode.com/problems/largest-rectangle-in-histogram/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-300", name: "Maximal Rectangles", diff: "Hard", lc: "maximal-rectangle", tags: "a2z", url: "https://leetcode.com/problems/maximal-rectangle/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-301", name: "Sliding Window maximum", diff: "Hard", lc: "sliding-window-maximum", tags: "a2z", url: "https://leetcode.com/problems/sliding-window-maximum/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-302", name: "Stock span problem", diff: "Medium", lc: "online-stock-span", tags: "a2z", url: "https://leetcode.com/problems/online-stock-span/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-303", name: "The Celebrity Problem", diff: "Hard", lc: "", tags: "a2z", url: "https://leetcode.com/accounts/login/?next=/problems/find-the-celebrity/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-304", name: "LRU cache (IMPORTANT)", diff: "Hard", lc: "lru-cache", tags: "a2z", url: "https://leetcode.com/problems/lru-cache/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-305", name: "LFU cache", diff: "Hard", lc: "lfu-cache", tags: "a2z", url: "https://leetcode.com/problems/lfu-cache/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-306", name: "longest repeating character replacement", diff: "Medium", lc: "longest-repeating-character-replacement", tags: "a2z", url: "https://leetcode.com/problems/longest-repeating-character-replacement/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-307", name: "Binary subarray with sum", diff: "Easy", lc: "binary-subarrays-with-sum", tags: "a2z", url: "https://leetcode.com/problems/binary-subarrays-with-sum/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-308", name: "Count number of nice subarrays", diff: "Medium", lc: "count-number-of-nice-subarrays", tags: "a2z", url: "https://leetcode.com/problems/count-number-of-nice-subarrays/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-309", name: "Number of substring containing all three characters", diff: "Medium", lc: "number-of-substrings-containing-all-three-characters", tags: "a2z", url: "https://leetcode.com/problems/number-of-substrings-containing-all-three-characters/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-310", name: "Maximum point you can obtain from cards", diff: "Medium", lc: "maximum-points-you-can-obtain-from-cards", tags: "a2z", url: "https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-311", name: "Longest Substring with At Most K Distinct Characters", diff: "Medium", lc: "longest-substring-with-at-most-k-distinct-characters", tags: "a2z", url: "https://leetcode.com/problems/longest-substring-with-at-most-k-distinct-characters/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-312", name: "Subarray with k different integers", diff: "Hard", lc: "subarrays-with-k-different-integers", tags: "a2z", url: "https://leetcode.com/problems/subarrays-with-k-different-integers/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-313", name: "Introduction to Priority Queues using Binary Heaps", diff: "Medium", lc: "", tags: "a2z", url: "", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-314", name: "Min Heap and Max Heap Implementation", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/implement-min-heap", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-315", name: "Check if an array represents a min-heap or not", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/check-if-an-array-represents-a-min-heap-", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-316", name: "Convert min Heap to max Heap", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/convert-min-heap-to-max-heap", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-317", name: "Kth largest element in an array [use priority queue]", diff: "Easy", lc: "kth-largest-element-in-an-array", tags: "a2z", url: "https://leetcode.com/problems/kth-largest-element-in-an-array/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-318", name: "Kth smallest element in an array [use priority queue]", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/data-structure/kth-largest-smallest-element-in-an-array/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-319", name: "Sort K sorted array", diff: "Easy", lc: "", tags: "a2z", url: "", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-320", name: "Merge M sorted Lists", diff: "Hard", lc: "merge-k-sorted-lists", tags: "a2z", url: "https://leetcode.com/problems/merge-k-sorted-lists/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-321", name: "Replace each array element by its corresponding rank", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/data-structure/replace-elements-by-its-rank-in-the-array/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-322", name: "Hands of Straights", diff: "Medium", lc: "hand-of-straights", tags: "a2z", url: "https://leetcode.com/problems/hand-of-straights/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-323", name: "Design twitter", diff: "Medium", lc: "design-twitter", tags: "a2z", url: "https://leetcode.com/problems/design-twitter/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-324", name: "Connect `n` ropes with minimal cost", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/minimum-cost-to-connect-sticks", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-325", name: "Kth largest element in a stream of running integers", diff: "Easy", lc: "kth-largest-element-in-a-stream", tags: "a2z", url: "https://leetcode.com/problems/kth-largest-element-in-a-stream/#:~:text=Implement%20KthLargest%20class%3A,largest%20element%20in%20the%20stream.", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-326", name: "Maximum Sum Combination", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/maximum-sum-combination", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-327", name: "K most frequent elements", diff: "Medium", lc: "top-k-frequent-elements", tags: "a2z", url: "https://leetcode.com/problems/top-k-frequent-elements/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-328", name: "Fractional Knapsack Problem", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/fractional-knapsack", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-329", name: "Greedy algorithm to find minimum number of coins", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/minimum-coins", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-330", name: "Valid Paranthesis Checker", diff: "Medium", lc: "valid-parenthesis-string", tags: "a2z", url: "https://leetcode.com/problems/valid-parenthesis-string/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-331", name: "N meetings in one room", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/n-meetings-in-one-room", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-332", name: "Jump Game 2", diff: "Medium", lc: "jump-game-ii", tags: "a2z", url: "https://leetcode.com/problems/jump-game-ii/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-333", name: "Minimum number of platforms required for a railway", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/minimum-number-of-platforms-required-for-a-railway", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-334", name: "Job sequencing Problem", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/job-sequencing-problem", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-335", name: "Program for Shortest Job First (or SJF) CPU Scheduling", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/shortest-job-first", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-336", name: "Program for Least Recently Used (LRU) Page Replacement Algorithm", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/lru-cache", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-337", name: "Introduction to Trees", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/binary-tree/introduction-to-trees/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-338", name: "Binary Tree Representation in C++", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/binary-tree/binary-tree-representation-in-c/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-339", name: "Binary Tree Representation in Java", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/binary-tree/binary-tree-representation-in-java/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-340", name: "Binary Tree Traversals in Binary Tree", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/binary-tree/binary-tree-traversal-inorder-preorder-postorder/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-341", name: "Preorder Traversal of Binary Tree", diff: "Easy", lc: "binary-tree-preorder-traversal", tags: "a2z", url: "https://leetcode.com/problems/binary-tree-preorder-traversal/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-342", name: "Inorder Traversal of Binary Tree", diff: "Easy", lc: "binary-tree-inorder-traversal", tags: "a2z", url: "https://leetcode.com/problems/binary-tree-inorder-traversal/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-343", name: "Post-order Traversal of Binary Tree", diff: "Easy", lc: "binary-tree-postorder-traversal", tags: "a2z", url: "https://leetcode.com/problems/binary-tree-postorder-traversal/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-344", name: "Level order Traversal / Level order traversal in spiral form", diff: "Easy", lc: "binary-tree-level-order-traversal", tags: "a2z", url: "https://leetcode.com/problems/binary-tree-level-order-traversal/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-345", name: "Preorder, Inorder, and Postorder Traversal in one Traversal", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/pre,-post,-inorder-in-one-traversal", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-346", name: "Height of a Binary Tree", diff: "Medium", lc: "maximum-depth-of-binary-tree", tags: "a2z", url: "https://leetcode.com/problems/maximum-depth-of-binary-tree/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-347", name: "Check if the Binary tree is height-balanced or not", diff: "Medium", lc: "balanced-binary-tree", tags: "a2z", url: "https://leetcode.com/problems/balanced-binary-tree/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-348", name: "Maximum path sum", diff: "Hard", lc: "binary-tree-maximum-path-sum", tags: "a2z", url: "https://leetcode.com/problems/binary-tree-maximum-path-sum/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-349", name: "Check if two trees are identical or not", diff: "Medium", lc: "same-tree", tags: "a2z", url: "https://leetcode.com/problems/same-tree/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-350", name: "Zig Zag Traversal of Binary Tree", diff: "Easy", lc: "binary-tree-zigzag-level-order-traversal", tags: "a2z", url: "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-351", name: "Boundary Traversal of Binary Tree", diff: "Medium", lc: "boundary-of-binary-tree", tags: "a2z", url: "https://leetcode.com/problems/boundary-of-binary-tree/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-352", name: "Vertical Order Traversal of Binary Tree", diff: "Easy", lc: "vertical-order-traversal-of-a-binary-tree", tags: "a2z", url: "https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-353", name: "Top View of Binary Tree", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/top-view-of-bt", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-354", name: "Bottom View of Binary Tree", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/bottom-view-of-bt", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-355", name: "Right/Left View of Binary Tree", diff: "Medium", lc: "binary-tree-right-side-view", tags: "a2z", url: "https://leetcode.com/problems/binary-tree-right-side-view/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-356", name: "Symmetric Binary Tree", diff: "Medium", lc: "symmetric-tree", tags: "a2z", url: "https://leetcode.com/problems/symmetric-tree/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-357", name: "Root to Node Path in Binary Tree", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/print-root-to-note-path-in-bt", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-358", name: "LCA in Binary Tree", diff: "Medium", lc: "lowest-common-ancestor-of-a-binary-tree", tags: "a2z", url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-359", name: "Maximum width of a Binary Tree", diff: "Medium", lc: "maximum-width-of-binary-tree", tags: "a2z", url: "https://leetcode.com/problems/maximum-width-of-binary-tree/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-360", name: "Check for Children Sum Property", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/children-sum-property-in-binary-tree", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-361", name: "Print all the Nodes at a distance of K in a Binary Tree", diff: "Medium", lc: "all-nodes-distance-k-in-binary-tree", tags: "a2z", url: "https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-362", name: "Minimum time taken to BURN the Binary Tree from a Node", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/minimum-time-taken-to-burn-the-bt-from-a-given-node", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-363", name: "Count total Nodes in a COMPLETE Binary Tree", diff: "Medium", lc: "count-complete-tree-nodes", tags: "a2z", url: "https://leetcode.com/problems/count-complete-tree-nodes/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-364", name: "Requirements needed to construct a Unique Binary Tree | Theory", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/requirements-needed-to-construct-a-unique-bt", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-365", name: "Construct Binary Tree from inorder and preorder", diff: "Hard", lc: "construct-binary-tree-from-preorder-and-inorder-traversal", tags: "a2z", url: "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-366", name: "Construct the Binary Tree from Postorder and Inorder Traversal", diff: "Hard", lc: "construct-binary-tree-from-inorder-and-postorder-traversal", tags: "a2z", url: "https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-367", name: "Serialize and deserialize Binary Tree", diff: "Hard", lc: "serialize-and-deserialize-binary-tree", tags: "a2z", url: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-368", name: "Flatten Binary Tree to LinkedList", diff: "Hard", lc: "flatten-binary-tree-to-linked-list", tags: "a2z", url: "https://leetcode.com/problems/flatten-binary-tree-to-linked-list/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-369", name: "Introduction to Binary Search Tree", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/binary-search-tree/introduction-to-binary-search-trees/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-370", name: "Search in a Binary Search Tree", diff: "Easy", lc: "search-in-a-binary-search-tree", tags: "a2z", url: "https://leetcode.com/problems/search-in-a-binary-search-tree/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-371", name: "Find Min/Max in BST", diff: "Medium", lc: "", tags: "a2z", url: "", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-372", name: "Ceil in a Binary Search Tree", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/floor-and-ceil-in-a-bst", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-373", name: "Floor in a Binary Search Tree", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/floor-and-ceil-in-a-bst", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-374", name: "Insert a given Node in Binary Search Tree", diff: "Easy", lc: "insert-into-a-binary-search-tree", tags: "a2z", url: "https://leetcode.com/problems/insert-into-a-binary-search-tree/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-375", name: "Delete a Node in Binary Search Tree", diff: "Medium", lc: "delete-node-in-a-bst", tags: "a2z", url: "https://leetcode.com/problems/delete-node-in-a-bst/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-376", name: "Find K-th smallest/largest element in BST", diff: "Medium", lc: "kth-smallest-element-in-a-bst", tags: "a2z", url: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-377", name: "Check if a tree is a BST or BT", diff: "Medium", lc: "validate-binary-search-tree", tags: "a2z", url: "https://leetcode.com/problems/validate-binary-search-tree/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-378", name: "LCA in Binary Search Tree", diff: "Medium", lc: "lowest-common-ancestor-of-a-binary-search-tree", tags: "a2z", url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-379", name: "Construct a BST from a preorder traversal", diff: "Medium", lc: "construct-binary-search-tree-from-preorder-traversal", tags: "a2z", url: "https://leetcode.com/problems/construct-binary-search-tree-from-preorder-traversal/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-380", name: "Inorder Successor/Predecessor in BST", diff: "Medium", lc: "inorder-successor-in-bst", tags: "a2z", url: "https://leetcode.com/problems/inorder-successor-in-bst/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-381", name: "Merge 2 BST's", diff: "Hard", lc: "binary-search-tree-iterator", tags: "a2z", url: "https://leetcode.com/problems/binary-search-tree-iterator/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-382", name: "Two Sum In BST | Check if there exists a pair with Sum K", diff: "Medium", lc: "two-sum-iv-input-is-a-bst", tags: "a2z", url: "https://leetcode.com/problems/two-sum-iv-input-is-a-bst/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-383", name: "Recover BST | Correct BST with two nodes swapped", diff: "Hard", lc: "recover-binary-search-tree", tags: "a2z", url: "https://leetcode.com/problems/recover-binary-search-tree/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-384", name: "Largest BST in Binary Tree", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/largest-bst-in-binary-tree", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-385", name: "Graph and Types", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/graph/introduction-to-graph/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-386", name: "Graph Representation | C++", diff: "Easy", lc: "", tags: "a2z", url: "https://takeuforward.org/graph/graph-representation-in-c/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-387", name: "Graph Representation | Java", diff: "Easy", lc: "", tags: "a2z", url: "", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-388", name: "Connected Components | Logic Explanation", diff: "Hard", lc: "number-of-connected-components-in-an-undirected-graph", tags: "a2z", url: "https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-389", name: "BFS", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/traversal-techniques", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-390", name: "DFS", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/traversal-techniques", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-391", name: "Number of provinces (leetcode)", diff: "Medium", lc: "number-of-provinces", tags: "a2z", url: "https://leetcode.com/problems/number-of-provinces/#:~:text=A%20province%20is%20a%20group,the%20total%20number%20of%20provinces.", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-392", name: "Connected Components Problem in Matrix", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/connected-components", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-393", name: "Flood fill", diff: "Hard", lc: "flood-fill", tags: "a2z", url: "https://leetcode.com/problems/flood-fill/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-394", name: "Cycle Detection in unirected Graph (bfs)", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/detect-a-cycle-in-an-undirected-graph", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-395", name: "Cycle Detection in undirected Graph (dfs)", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/detect-a-cycle-in-an-undirected-graph", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-396", name: "0/1 Matrix (Bfs Problem)", diff: "Medium", lc: "01-matrix", tags: "a2z", url: "https://leetcode.com/problems/01-matrix/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-397", name: "Surrounded Regions (dfs)", diff: "Hard", lc: "surrounded-regions", tags: "a2z", url: "https://leetcode.com/problems/surrounded-regions/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-398", name: "Number of Enclaves [flood fill implementation - multisource]", diff: "Hard", lc: "number-of-enclaves", tags: "a2z", url: "https://leetcode.com/problems/number-of-enclaves/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-399", name: "Word ladder - 1", diff: "Hard", lc: "word-ladder", tags: "a2z", url: "https://leetcode.com/problems/word-ladder/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-400", name: "Word ladder - 2", diff: "Hard", lc: "word-ladder-ii", tags: "a2z", url: "https://leetcode.com/problems/word-ladder-ii/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-401", name: "Number of Distinct Islands [dfs multisource]", diff: "Hard", lc: "number-of-distinct-islands-ii", tags: "a2z", url: "https://leetcode.com/problems/number-of-distinct-islands-ii/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-402", name: "Bipartite Graph (DFS)", diff: "Medium", lc: "is-graph-bipartite", tags: "a2z", url: "https://leetcode.com/problems/is-graph-bipartite/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-403", name: "Cycle Detection in Directed Graph (DFS)", diff: "Hard", lc: "course-schedule-ii", tags: "a2z", url: "https://leetcode.com/problems/course-schedule-ii/discuss/293048/detecting-cycle-in-directed-graph-problem", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-404", name: "Topo Sort", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/topological-sort-or-kahns-algorithm", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-405", name: "Kahn's Algorithm", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/topological-sort-or-kahns-algorithm", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-406", name: "Cycle Detection in Directed Graph (BFS)", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/detect-a-cycle-in-a-directed-graph", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-407", name: "Course Schedule - I", diff: "Hard", lc: "course-schedule", tags: "a2z", url: "https://leetcode.com/problems/course-schedule/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-408", name: "Find eventual safe states", diff: "Hard", lc: "find-eventual-safe-states", tags: "a2z", url: "https://leetcode.com/problems/find-eventual-safe-states/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-409", name: "Alien dictionary", diff: "Hard", lc: "alien-dictionary", tags: "a2z", url: "https://leetcode.com/problems/alien-dictionary/solution/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-410", name: "Shortest Path in UG with unit weights", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/shortest-path-in-undirected-graph-with-unit-weights", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-411", name: "Shortest Path in DAG", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/shortest-path-in-dag", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-412", name: "Djisktra's Algorithm", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/dijkstra's-algorithm", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-413", name: "Why priority Queue is used in Djisktra's Algorithm", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/dijkstra's-algorithm", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-414", name: "Shortest path in a binary maze", diff: "Medium", lc: "shortest-path-in-binary-matrix", tags: "a2z", url: "https://leetcode.com/problems/shortest-path-in-binary-matrix/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-415", name: "Path with minimum effort", diff: "Medium", lc: "path-with-minimum-effort", tags: "a2z", url: "https://leetcode.com/problems/path-with-minimum-effort/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-416", name: "Cheapest flights within k stops", diff: "Hard", lc: "cheapest-flights-within-k-stops", tags: "a2z", url: "https://leetcode.com/problems/cheapest-flights-within-k-stops/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-417", name: "Network Delay time", diff: "Medium", lc: "network-delay-time", tags: "a2z", url: "https://leetcode.com/problems/network-delay-time/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-418", name: "Number of ways to arrive at destination", diff: "Medium", lc: "number-of-ways-to-arrive-at-destination", tags: "a2z", url: "https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-419", name: "Minimum steps to reach end from start by performing multiplication and mod operations with array elements", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/minimum-multiplications-to-reach-end", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-420", name: "Bellman Ford Algorithm", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/bellman-ford-algorithm", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-421", name: "Floyd Warshal Algorithm", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/floyd-warshall-algorithm", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-422", name: "Find the city with the smallest number of neighbors in a threshold distance", diff: "Hard", lc: "find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance", tags: "a2z", url: "https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-423", name: "Minimum Spanning Tree", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/mst-theory", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-424", name: "Prim's Algorithm", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/find-the-mst-weight", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-425", name: "Disjoint Set [Union by Rank]", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/disjoint-set-", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-426", name: "Disjoint Set [Union by Size]", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/disjoint-set-", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-427", name: "Kruskal's Algorithm", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/find-the-mst-weight", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-428", name: "Number of operations to make network connected", diff: "Medium", lc: "number-of-operations-to-make-network-connected", tags: "a2z", url: "https://leetcode.com/problems/number-of-operations-to-make-network-connected/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-429", name: "Most stones removed with same rows or columns", diff: "Medium", lc: "most-stones-removed-with-same-row-or-column", tags: "a2z", url: "https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-430", name: "Accounts merge", diff: "Hard", lc: "accounts-merge", tags: "a2z", url: "https://leetcode.com/problems/accounts-merge/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-431", name: "Number of island II", diff: "Hard", lc: "number-of-islands-ii", tags: "a2z", url: "https://leetcode.com/problems/number-of-islands-ii/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-432", name: "Swim in rising water", diff: "Hard", lc: "swim-in-rising-water", tags: "a2z", url: "https://leetcode.com/problems/swim-in-rising-water/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-433", name: "Bridges in Graph", diff: "Hard", lc: "critical-connections-in-a-network", tags: "a2z", url: "https://leetcode.com/problems/critical-connections-in-a-network/discuss/382385/find-bridges-in-a-graph", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-434", name: "Articulation Point", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/articulation-point-in-graph", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-435", name: "Kosaraju's Algorithm", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/kosaraju's-algorithm", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-436", name: "Dynamic Programming Introduction", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/introduction-to-dp", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-437", name: "Climbing Stars", diff: "Medium", lc: "climbing-stairs", tags: "a2z", url: "https://leetcode.com/problems/climbing-stairs/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-438", name: "Frog Jump(DP-3)", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/frog-jump", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-439", name: "Frog Jump with k distances(DP-4)", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/frog-jump-with-k-distances", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-440", name: "Maximum sum of non-adjacent elements (DP 5)", diff: "Medium", lc: "house-robber", tags: "a2z", url: "https://leetcode.com/problems/house-robber/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-441", name: "House Robber (DP 6)", diff: "Medium", lc: "house-robber-ii", tags: "a2z", url: "https://leetcode.com/problems/house-robber-ii/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-442", name: "Ninja's Training (DP 7)", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/ninja's-training", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-443", name: "Grid Unique Paths : DP on Grids (DP8)", diff: "Medium", lc: "unique-paths", tags: "a2z", url: "https://leetcode.com/problems/unique-paths/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-444", name: "Grid Unique Paths 2 (DP 9)", diff: "Medium", lc: "unique-paths-ii", tags: "a2z", url: "https://leetcode.com/problems/unique-paths-ii/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-445", name: "Minimum path sum in Grid (DP 10)", diff: "Medium", lc: "minimum-path-sum", tags: "a2z", url: "https://leetcode.com/problems/minimum-path-sum/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-446", name: "Minimum path sum in Triangular Grid (DP 11)", diff: "Medium", lc: "triangle", tags: "a2z", url: "https://leetcode.com/problems/triangle/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-447", name: "Minimum/Maximum Falling Path Sum (DP-12)", diff: "Medium", lc: "minimum-falling-path-sum", tags: "a2z", url: "https://leetcode.com/problems/minimum-falling-path-sum/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-448", name: "3-d DP : Ninja and his friends (DP-13)", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/ninja-and-his-friends", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-449", name: "Subset sum equal to target (DP- 14)", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/subset-sum-equals-to-target", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-450", name: "Partition Equal Subset Sum (DP- 15)", diff: "Medium", lc: "partition-equal-subset-sum", tags: "a2z", url: "https://leetcode.com/problems/partition-equal-subset-sum/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-451", name: "Partition Set Into 2 Subsets With Min Absolute Sum Diff (DP- 16)", diff: "Medium", lc: "partition-array-into-two-arrays-to-minimize-sum-difference", tags: "a2z", url: "https://leetcode.com/problems/partition-array-into-two-arrays-to-minimize-sum-difference/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-452", name: "Count Subsets with Sum K (DP - 17)", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/count-subsets-with-sum-k", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-453", name: "Count Partitions with Given Difference (DP - 18)", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/count-partitions-with-given-difference", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-454", name: "Minimum Coins (DP - 20)", diff: "Hard", lc: "coin-change", tags: "a2z", url: "https://leetcode.com/problems/coin-change/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-455", name: "Target Sum (DP - 21)", diff: "Medium", lc: "target-sum", tags: "a2z", url: "https://leetcode.com/problems/target-sum/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-456", name: "Coin Change 2 (DP - 22)", diff: "Hard", lc: "coin-change-2", tags: "a2z", url: "https://leetcode.com/problems/coin-change-2/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-457", name: "Unbounded Knapsack (DP - 23)", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/unbounded-knapsack", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-458", name: "Rod Cutting Problem | (DP - 24)", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/rod-cutting-problem", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-459", name: "Longest Common Subsequence | (DP - 25)", diff: "Hard", lc: "longest-common-subsequence", tags: "a2z", url: "https://leetcode.com/problems/longest-common-subsequence/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-460", name: "Print Longest Common Subsequence | (DP - 26)", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/longest-common-subsequence", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-461", name: "Longest Common Substring | (DP - 27)", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/longest-common-substring", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-462", name: "Longest Palindromic Subsequence | (DP-28)", diff: "Hard", lc: "longest-palindromic-subsequence", tags: "a2z", url: "https://leetcode.com/problems/longest-palindromic-subsequence/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-463", name: "Minimum insertions to make string palindrome | DP-29", diff: "Hard", lc: "minimum-insertion-steps-to-make-a-string-palindrome", tags: "a2z", url: "https://leetcode.com/problems/minimum-insertion-steps-to-make-a-string-palindrome/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-464", name: "Minimum Insertions/Deletions to Convert String | (DP- 30)", diff: "Hard", lc: "delete-operation-for-two-strings", tags: "a2z", url: "https://leetcode.com/problems/delete-operation-for-two-strings/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-465", name: "Shortest Common Supersequence | (DP - 31)", diff: "Hard", lc: "shortest-common-supersequence", tags: "a2z", url: "https://leetcode.com/problems/shortest-common-supersequence/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-466", name: "Distinct Subsequences| (DP-32)", diff: "Hard", lc: "distinct-subsequences", tags: "a2z", url: "https://leetcode.com/problems/distinct-subsequences/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-467", name: "Edit Distance | (DP-33)", diff: "Hard", lc: "edit-distance", tags: "a2z", url: "https://leetcode.com/problems/edit-distance/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-468", name: "Wildcard Matching | (DP-34)", diff: "Medium", lc: "wildcard-matching", tags: "a2z", url: "https://leetcode.com/problems/wildcard-matching/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-469", name: "Buy and Sell Stock - II|(DP-36)", diff: "Hard", lc: "best-time-to-buy-and-sell-stock-ii", tags: "a2z", url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-470", name: "Buy and Sell Stocks III|(DP-37)", diff: "Hard", lc: "best-time-to-buy-and-sell-stock-iii", tags: "a2z", url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/description/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-471", name: "Buy and Stock Sell IV |(DP-38)", diff: "Hard", lc: "best-time-to-buy-and-sell-stock-iv", tags: "a2z", url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-472", name: "Buy and Sell Stocks With Cooldown|(DP-39)", diff: "Hard", lc: "best-time-to-buy-and-sell-stock-with-cooldown", tags: "a2z", url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-473", name: "Buy and Sell Stocks With Transaction Fee|(DP-40)", diff: "Hard", lc: "best-time-to-buy-and-sell-stock-with-transaction-fee", tags: "a2z", url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-474", name: "Longest Increasing Subsequence |(DP-41)", diff: "Hard", lc: "longest-increasing-subsequence", tags: "a2z", url: "https://leetcode.com/problems/longest-increasing-subsequence/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-475", name: "Printing Longest Increasing Subsequence|(DP-42)", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/print-longest-increasing-subsequence", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-476", name: "Longest Increasing Subsequence |(DP-43)", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/longest-increasing-subsequence", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-477", name: "Largest Divisible Subset|(DP-44)", diff: "Hard", lc: "largest-divisible-subset", tags: "a2z", url: "https://leetcode.com/problems/largest-divisible-subset/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-478", name: "Longest String Chain|(DP-45)", diff: "Hard", lc: "longest-string-chain", tags: "a2z", url: "https://leetcode.com/problems/longest-string-chain/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-479", name: "Longest Bitonic Subsequence |(DP-46)", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/longest-bitonic-subsequence", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-480", name: "Number of Longest Increasing Subsequences|(DP-47)", diff: "Hard", lc: "number-of-longest-increasing-subsequence", tags: "a2z", url: "https://leetcode.com/problems/number-of-longest-increasing-subsequence/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-481", name: "Matrix Chain Multiplication|(DP-48)", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/matrix-chain-multiplication", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-482", name: "Matrix Chain Multiplication | Bottom-Up|(DP-49)", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/matrix-chain-multiplication", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-483", name: "Minimum Cost to Cut the Stick|(DP-50)", diff: "Hard", lc: "minimum-cost-to-cut-a-stick", tags: "a2z", url: "https://leetcode.com/problems/minimum-cost-to-cut-a-stick/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-484", name: "Burst Balloons|(DP-51)", diff: "Hard", lc: "burst-balloons", tags: "a2z", url: "https://leetcode.com/problems/burst-balloons/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-485", name: "Evaluate Boolean Expression to True|(DP-52)", diff: "Hard", lc: "parsing-a-boolean-expression", tags: "a2z", url: "https://leetcode.com/problems/parsing-a-boolean-expression/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-486", name: "Palindrome Partitioning - II|(DP-53)", diff: "Hard", lc: "palindrome-partitioning-ii", tags: "a2z", url: "https://leetcode.com/problems/palindrome-partitioning-ii/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-487", name: "Partition Array for Maximum Sum|(DP-54)", diff: "Hard", lc: "partition-array-for-maximum-sum", tags: "a2z", url: "https://leetcode.com/problems/partition-array-for-maximum-sum/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-488", name: "Count Square Submatrices with All Ones|(DP-56)", diff: "Hard", lc: "count-square-submatrices-with-all-ones", tags: "a2z", url: "https://leetcode.com/problems/count-square-submatrices-with-all-ones/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-489", name: "Implement TRIE | INSERT | SEARCH | STARTSWITH", diff: "Hard", lc: "implement-trie-prefix-tree", tags: "a2z", url: "https://leetcode.com/problems/implement-trie-prefix-tree/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-490", name: "Implement Trie - 2 (Prefix Tree)", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/trie-implementation-and-advanced-operations", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-491", name: "Longest String with All Prefixes", diff: "Medium", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/longest-word-with-all-prefixes", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-492", name: "Number of Distinct Substrings in a String", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/number-of-distinct-substrings-in-a-string", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-493", name: "Bit PreRequisites for TRIE Problems", diff: "Hard", lc: "", tags: "a2z", url: "", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-494", name: "Maximum XOR of two numbers in an array", diff: "Medium", lc: "maximum-xor-of-two-numbers-in-an-array", tags: "a2z", url: "https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-495", name: "Minimum number of bracket reversals needed to make an expression balanced", diff: "Medium", lc: "minimum-add-to-make-parentheses-valid", tags: "a2z", url: "https://leetcode.com/problems/minimum-add-to-make-parentheses-valid/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-496", name: "Count and say", diff: "Medium", lc: "count-and-say", tags: "a2z", url: "https://leetcode.com/problems/count-and-say/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-497", name: "Hashing In Strings | Theory", diff: "Medium", lc: "", tags: "a2z", url: "", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-498", name: "Rabin Karp", diff: "Hard", lc: "repeated-string-match", tags: "a2z", url: "https://leetcode.com/problems/repeated-string-match/discuss/416144/Rabin-Karp-algorithm-C%2B%2B-implementation", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-499", name: "Z-Function", diff: "Easy", lc: "implement-strstr", tags: "a2z", url: "https://leetcode.com/problems/implement-strstr/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-500", name: "Shortest Palindrome", diff: "Hard", lc: "shortest-palindrome", tags: "a2z", url: "https://leetcode.com/problems/shortest-palindrome/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-501", name: "Longest happy prefix", diff: "Hard", lc: "longest-happy-prefix", tags: "a2z", url: "https://leetcode.com/problems/longest-happy-prefix/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-502", name: "Count palindromic subsequence in given string", diff: "Hard", lc: "", tags: "a2z", url: "https://takeuforward.org/plus/dsa/problems/count-palindromic-subsequences", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-503", name: "Contains Duplicate", diff: "Easy", lc: "", tags: "neetcode150", url: "https://leetcode.com/problems/contains-duplicate/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-504", name: "Valid Sudoku", diff: "Medium", lc: "", tags: "neetcode150", url: "https://leetcode.com/problems/valid-sudoku/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-505", name: "Two Sum II Input Array Is Sorted", diff: "Medium", lc: "", tags: "neetcode150", url: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-506", name: "Permutation In String", diff: "Medium", lc: "", tags: "neetcode150", url: "https://leetcode.com/problems/permutation-in-string/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-507", name: "Car Fleet", diff: "Medium", lc: "", tags: "neetcode150", url: "https://leetcode.com/problems/car-fleet/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-508", name: "Time Based Key Value Store", diff: "Medium", lc: "", tags: "neetcode150", url: "https://leetcode.com/problems/time-based-key-value-store/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-509", name: "Find The Duplicate Number", diff: "Medium", lc: "", tags: "neetcode150", url: "https://leetcode.com/problems/find-the-duplicate-number/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-510", name: "Subtree of Another Tree", diff: "Easy", lc: "", tags: "neetcode150", url: "https://leetcode.com/problems/subtree-of-another-tree/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-511", name: "Count Good Nodes In Binary Tree", diff: "Medium", lc: "", tags: "neetcode150", url: "https://leetcode.com/problems/count-good-nodes-in-binary-tree/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-512", name: "Last Stone Weight", diff: "Easy", lc: "", tags: "neetcode150", url: "https://leetcode.com/problems/last-stone-weight/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-513", name: "Find Median From Data Stream", diff: "Hard", lc: "", tags: "neetcode150", url: "https://leetcode.com/problems/find-median-from-data-stream/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-514", name: "Design Add And Search Words Data Structure", diff: "Medium", lc: "", tags: "neetcode150", url: "https://leetcode.com/problems/design-add-and-search-words-data-structure/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-515", name: "Walls And Gates", diff: "Medium", lc: "", tags: "neetcode150", url: "https://leetcode.com/problems/walls-and-gates/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-516", name: "Graph Valid Tree", diff: "Medium", lc: "", tags: "neetcode150", url: "https://leetcode.com/problems/graph-valid-tree/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-517", name: "Min Cost to Connect All Points", diff: "Medium", lc: "", tags: "neetcode150", url: "https://leetcode.com/problems/min-cost-to-connect-all-points/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-518", name: "Min Cost Climbing Stairs", diff: "Easy", lc: "", tags: "neetcode150", url: "https://leetcode.com/problems/min-cost-climbing-stairs/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-519", name: "Palindromic Substrings", diff: "Medium", lc: "", tags: "neetcode150", url: "https://leetcode.com/problems/palindromic-substrings/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-520", name: "Longest Increasing Path In a Matrix", diff: "Hard", lc: "", tags: "neetcode150", url: "https://leetcode.com/problems/longest-increasing-path-in-a-matrix/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "45m" },
  { id: "ext-521", name: "Non Overlapping Intervals", diff: "Medium", lc: "", tags: "neetcode150", url: "https://leetcode.com/problems/non-overlapping-intervals/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-522", name: "Meeting Rooms", diff: "Easy", lc: "", tags: "neetcode150", url: "https://leetcode.com/problems/meeting-rooms/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-523", name: "Plus One", diff: "Easy", lc: "", tags: "neetcode150", url: "https://leetcode.com/problems/plus-one/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "15m" },
  { id: "ext-524", name: "Detect Squares", diff: "Medium", lc: "", tags: "neetcode150", url: "https://leetcode.com/problems/detect-squares/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "30m" },
  { id: "ext-525", name: "Meeting Rooms II (Leetcode Premium)", diff: "Medium", lc: "", tags: "blind75", url: "https://leetcode.com/problems/meeting-rooms-ii/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "" },
  { id: "ext-526", name: "Encode and Decode Strings (Leetcode Premium)", diff: "Medium", lc: "", tags: "blind75", url: "https://leetcode.com/problems/encode-and-decode-strings/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "" },
  { id: "ext-527", name: "Add and Search Word Data Structure Design", diff: "Medium", lc: "", tags: "blind75", url: "https://leetcode.com/problems/add-and-search-word-data-structure-design/", platform: "lc", acceptance: "", premium: false, companies: "", estTime: "" }
];
