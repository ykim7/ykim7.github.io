export const studyPlanUrl = "https://leetcode.com/studyplan/top-interview-150/";

const difficulties = ["Easy", "Medium", "Hard"] as const;
type Difficulty = typeof difficulties[number];
type Topic = [category: string, problems: [slug: string, title: string, difficulty: Difficulty][]];

// Category and problem order match the official study plan.
const topics: Topic[] = [
    ["Array / String", [
        ["merge-sorted-array", "Merge Sorted Array", "Easy"],
        ["remove-element", "Remove Element", "Easy"],
        ["remove-duplicates-from-sorted-array", "Remove Duplicates from Sorted Array", "Easy"],
        ["remove-duplicates-from-sorted-array-ii", "Remove Duplicates from Sorted Array II", "Medium"],
        ["majority-element", "Majority Element", "Easy"],
        ["rotate-array", "Rotate Array", "Medium"],
        ["best-time-to-buy-and-sell-stock", "Best Time to Buy and Sell Stock", "Easy"],
        ["best-time-to-buy-and-sell-stock-ii", "Best Time to Buy and Sell Stock II", "Medium"],
        ["jump-game", "Jump Game", "Medium"],
        ["jump-game-ii", "Jump Game II", "Medium"],
        ["h-index", "H-Index", "Medium"],
        ["insert-delete-getrandom-o1", "Insert Delete GetRandom O(1)", "Medium"],
        ["product-of-array-except-self", "Product of Array Except Self", "Medium"],
        ["gas-station", "Gas Station", "Medium"],
        ["candy", "Candy", "Hard"],
        ["trapping-rain-water", "Trapping Rain Water", "Hard"],
        ["roman-to-integer", "Roman to Integer", "Easy"],
        ["integer-to-roman", "Integer to Roman", "Medium"],
        ["length-of-last-word", "Length of Last Word", "Easy"],
        ["longest-common-prefix", "Longest Common Prefix", "Easy"],
        ["reverse-words-in-a-string", "Reverse Words in a String", "Medium"],
        ["zigzag-conversion", "Zigzag Conversion", "Medium"],
        ["find-the-index-of-the-first-occurrence-in-a-string", "Find the Index of the First Occurrence in a String", "Easy"],
        ["text-justification", "Text Justification", "Hard"],
    ]],
    ["Two Pointers", [
        ["valid-palindrome", "Valid Palindrome", "Easy"],
        ["is-subsequence", "Is Subsequence", "Easy"],
        ["two-sum-ii-input-array-is-sorted", "Two Sum II - Input Array Is Sorted", "Medium"],
        ["container-with-most-water", "Container With Most Water", "Medium"],
        ["3sum", "3Sum", "Medium"],
    ]],
    ["Sliding Window", [
        ["minimum-size-subarray-sum", "Minimum Size Subarray Sum", "Medium"],
        ["longest-substring-without-repeating-characters", "Longest Substring Without Repeating Characters", "Medium"],
        ["substring-with-concatenation-of-all-words", "Substring with Concatenation of All Words", "Hard"],
        ["minimum-window-substring", "Minimum Window Substring", "Hard"],
    ]],
    ["Matrix", [
        ["valid-sudoku", "Valid Sudoku", "Medium"],
        ["spiral-matrix", "Spiral Matrix", "Medium"],
        ["rotate-image", "Rotate Image", "Medium"],
        ["set-matrix-zeroes", "Set Matrix Zeroes", "Medium"],
        ["game-of-life", "Game of Life", "Medium"],
    ]],
    ["Hashmap", [
        ["ransom-note", "Ransom Note", "Easy"],
        ["isomorphic-strings", "Isomorphic Strings", "Easy"],
        ["word-pattern", "Word Pattern", "Easy"],
        ["valid-anagram", "Valid Anagram", "Easy"],
        ["group-anagrams", "Group Anagrams", "Medium"],
        ["two-sum", "Two Sum", "Easy"],
        ["happy-number", "Happy Number", "Easy"],
        ["contains-duplicate-ii", "Contains Duplicate II", "Easy"],
        ["longest-consecutive-sequence", "Longest Consecutive Sequence", "Medium"],
    ]],
    ["Intervals", [
        ["summary-ranges", "Summary Ranges", "Easy"],
        ["merge-intervals", "Merge Intervals", "Medium"],
        ["insert-interval", "Insert Interval", "Medium"],
        ["minimum-number-of-arrows-to-burst-balloons", "Minimum Number of Arrows to Burst Balloons", "Medium"],
    ]],
    ["Stack", [
        ["valid-parentheses", "Valid Parentheses", "Easy"],
        ["simplify-path", "Simplify Path", "Medium"],
        ["min-stack", "Min Stack", "Medium"],
        ["evaluate-reverse-polish-notation", "Evaluate Reverse Polish Notation", "Medium"],
        ["basic-calculator", "Basic Calculator", "Hard"],
    ]],
    ["Linked List", [
        ["linked-list-cycle", "Linked List Cycle", "Easy"],
        ["add-two-numbers", "Add Two Numbers", "Medium"],
        ["merge-two-sorted-lists", "Merge Two Sorted Lists", "Easy"],
        ["copy-list-with-random-pointer", "Copy List with Random Pointer", "Medium"],
        ["reverse-linked-list-ii", "Reverse Linked List II", "Medium"],
        ["reverse-nodes-in-k-group", "Reverse Nodes in k-Group", "Hard"],
        ["remove-nth-node-from-end-of-list", "Remove Nth Node From End of List", "Medium"],
        ["remove-duplicates-from-sorted-list-ii", "Remove Duplicates from Sorted List II", "Medium"],
        ["rotate-list", "Rotate List", "Medium"],
        ["partition-list", "Partition List", "Medium"],
        ["lru-cache", "LRU Cache", "Medium"],
    ]],
    ["Binary Tree General", [
        ["maximum-depth-of-binary-tree", "Maximum Depth of Binary Tree", "Easy"],
        ["same-tree", "Same Tree", "Easy"],
        ["invert-binary-tree", "Invert Binary Tree", "Easy"],
        ["symmetric-tree", "Symmetric Tree", "Easy"],
        ["construct-binary-tree-from-preorder-and-inorder-traversal", "Construct Binary Tree from Preorder and Inorder Traversal", "Medium"],
        ["construct-binary-tree-from-inorder-and-postorder-traversal", "Construct Binary Tree from Inorder and Postorder Traversal", "Medium"],
        ["populating-next-right-pointers-in-each-node-ii", "Populating Next Right Pointers in Each Node II", "Medium"],
        ["flatten-binary-tree-to-linked-list", "Flatten Binary Tree to Linked List", "Medium"],
        ["path-sum", "Path Sum", "Easy"],
        ["sum-root-to-leaf-numbers", "Sum Root to Leaf Numbers", "Medium"],
        ["binary-tree-maximum-path-sum", "Binary Tree Maximum Path Sum", "Hard"],
        ["binary-search-tree-iterator", "Binary Search Tree Iterator", "Medium"],
        ["count-complete-tree-nodes", "Count Complete Tree Nodes", "Medium"],
        ["lowest-common-ancestor-of-a-binary-tree", "Lowest Common Ancestor of a Binary Tree", "Medium"],
    ]],
    ["Binary Tree BFS", [
        ["binary-tree-right-side-view", "Binary Tree Right Side View", "Medium"],
        ["average-of-levels-in-binary-tree", "Average of Levels in Binary Tree", "Easy"],
        ["binary-tree-level-order-traversal", "Binary Tree Level Order Traversal", "Medium"],
        ["binary-tree-zigzag-level-order-traversal", "Binary Tree Zigzag Level Order Traversal", "Medium"],
    ]],
    ["Binary Search Tree", [
        ["minimum-absolute-difference-in-bst", "Minimum Absolute Difference in BST", "Easy"],
        ["kth-smallest-element-in-a-bst", "Kth Smallest Element in a BST", "Medium"],
        ["validate-binary-search-tree", "Validate Binary Search Tree", "Medium"],
    ]],
    ["Graph General", [
        ["number-of-islands", "Number of Islands", "Medium"],
        ["surrounded-regions", "Surrounded Regions", "Medium"],
        ["clone-graph", "Clone Graph", "Medium"],
        ["evaluate-division", "Evaluate Division", "Medium"],
        ["course-schedule", "Course Schedule", "Medium"],
        ["course-schedule-ii", "Course Schedule II", "Medium"],
    ]],
    ["Graph BFS", [
        ["snakes-and-ladders", "Snakes and Ladders", "Medium"],
        ["minimum-genetic-mutation", "Minimum Genetic Mutation", "Medium"],
        ["word-ladder", "Word Ladder", "Hard"],
    ]],
    ["Trie", [
        ["implement-trie-prefix-tree", "Implement Trie (Prefix Tree)", "Medium"],
        ["design-add-and-search-words-data-structure", "Design Add and Search Words Data Structure", "Medium"],
        ["word-search-ii", "Word Search II", "Hard"],
    ]],
    ["Backtracking", [
        ["letter-combinations-of-a-phone-number", "Letter Combinations of a Phone Number", "Medium"],
        ["combinations", "Combinations", "Medium"],
        ["permutations", "Permutations", "Medium"],
        ["combination-sum", "Combination Sum", "Medium"],
        ["n-queens-ii", "N-Queens II", "Hard"],
        ["generate-parentheses", "Generate Parentheses", "Medium"],
        ["word-search", "Word Search", "Medium"],
    ]],
    ["Divide & Conquer", [
        ["convert-sorted-array-to-binary-search-tree", "Convert Sorted Array to Binary Search Tree", "Easy"],
        ["sort-list", "Sort List", "Medium"],
        ["construct-quad-tree", "Construct Quad Tree", "Medium"],
        ["merge-k-sorted-lists", "Merge k Sorted Lists", "Hard"],
    ]],
    ["Kadane's Algorithm", [
        ["maximum-subarray", "Maximum Subarray", "Medium"],
        ["maximum-sum-circular-subarray", "Maximum Sum Circular Subarray", "Medium"],
    ]],
    ["Binary Search", [
        ["search-insert-position", "Search Insert Position", "Easy"],
        ["search-a-2d-matrix", "Search a 2D Matrix", "Medium"],
        ["find-peak-element", "Find Peak Element", "Medium"],
        ["search-in-rotated-sorted-array", "Search in Rotated Sorted Array", "Medium"],
        ["find-first-and-last-position-of-element-in-sorted-array", "Find First and Last Position of Element in Sorted Array", "Medium"],
        ["find-minimum-in-rotated-sorted-array", "Find Minimum in Rotated Sorted Array", "Medium"],
        ["median-of-two-sorted-arrays", "Median of Two Sorted Arrays", "Hard"],
    ]],
    ["Heap", [
        ["kth-largest-element-in-an-array", "Kth Largest Element in an Array", "Medium"],
        ["ipo", "IPO", "Hard"],
        ["find-k-pairs-with-smallest-sums", "Find K Pairs with Smallest Sums", "Medium"],
        ["find-median-from-data-stream", "Find Median from Data Stream", "Hard"],
    ]],
    ["Bit Manipulation", [
        ["add-binary", "Add Binary", "Medium"],
        ["reverse-bits", "Reverse Bits", "Easy"],
        ["number-of-1-bits", "Number of 1 Bits", "Easy"],
        ["single-number", "Single Number", "Easy"],
        ["single-number-ii", "Single Number II", "Medium"],
        ["bitwise-and-of-numbers-range", "Bitwise AND of Numbers Range", "Medium"],
    ]],
    ["Math", [
        ["palindrome-number", "Palindrome Number", "Easy"],
        ["plus-one", "Plus One", "Easy"],
        ["factorial-trailing-zeroes", "Factorial Trailing Zeroes", "Medium"],
        ["sqrtx", "Sqrt(x)", "Easy"],
        ["powx-n", "Pow(x, n)", "Medium"],
        ["max-points-on-a-line", "Max Points on a Line", "Hard"],
    ]],
    ["1D DP", [
        ["climbing-stairs", "Climbing Stairs", "Easy"],
        ["house-robber", "House Robber", "Medium"],
        ["word-break", "Word Break", "Medium"],
        ["coin-change", "Coin Change", "Medium"],
        ["longest-increasing-subsequence", "Longest Increasing Subsequence", "Medium"],
    ]],
    ["Multidimensional DP", [
        ["triangle", "Triangle", "Medium"],
        ["minimum-path-sum", "Minimum Path Sum", "Medium"],
        ["unique-paths-ii", "Unique Paths II", "Medium"],
        ["longest-palindromic-substring", "Longest Palindromic Substring", "Medium"],
        ["interleaving-string", "Interleaving String", "Medium"],
        ["edit-distance", "Edit Distance", "Medium"],
        ["best-time-to-buy-and-sell-stock-iii", "Best Time to Buy and Sell Stock III", "Hard"],
        ["best-time-to-buy-and-sell-stock-iv", "Best Time to Buy and Sell Stock IV", "Hard"],
        ["maximal-square", "Maximal Square", "Medium"],
    ]],
];

export const studyOrder = difficulties.flatMap((difficulty) => {
    const queues = topics.map(([category, problems]) =>
        problems
            .filter(([, , level]) => level === difficulty)
            .map(([slug, title]) => ({
                slug,
                title,
                url: `https://leetcode.com/problems/${slug}/`,
                category,
                difficulty,
            })),
    );
    const rounds = Math.max(...queues.map((queue) => queue.length));

    return Array.from({ length: rounds }, (_, round) =>
        queues.flatMap((queue) => queue.slice(round, round + 1)),
    ).flat();
});
