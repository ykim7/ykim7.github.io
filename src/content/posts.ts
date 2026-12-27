export interface Post {
    slug: string;
    lang: "en" | "ko";
    title: string;
    date: string;
    excerpt: string;
    body: string[];
}

export const posts: Post[] = [
    {
        slug: "linked-list-cycle",
        lang: "en",
        title: "LeetCode Top 150 · Day 6: Linked List Cycle",
        date: "2026-12-26",
        excerpt: "Detect a cycle in a singly linked list in O(n) time and O(1) space using the fast and slow pointer technique.",
        body: [
            "Today's problem is a classic: given the head of a singly linked list, determine whether the list contains a cycle — a node whose next pointer eventually leads back to an earlier node. The interesting constraint is memory, because the clean solution must work in constant auxiliary space without recording which nodes you have already visited.",
            "The key idea is Floyd's cycle-finding technique using two pointers that move at different speeds. A slow pointer advances one node at a time while a fast pointer advances two. If the list has no cycle, the fast pointer simply runs off the end. If there is a cycle, both pointers eventually step into it, and the faster pointer is forced to catch up with the slower one.",
            "Start both pointers at the head. While the fast pointer and its next node are not null, advance the slow pointer by one step and the fast pointer by two steps, then compare where they point. If they land on the same node, return true; otherwise keep going. If the fast pointer can no longer take two steps, the list is acyclic and you return false.",
            "Why does the two-step chase always resolve inside a cycle? Once both pointers are inside the loop, the distance between them decreases by exactly one position on every iteration. Because the gap can only shrink by one, it can never jump past zero, so the fast pointer must meet the slow pointer in finite time.",
            "The approach runs in O(n) time and O(1) auxiliary space, where n is the number of distinct reachable nodes.",
            "A common pitfall is comparing the two pointers before the first move. Both start at the head, so checking up front would report a cycle on every input. Always advance first, then compare.",
            "Review question: why does a one-node list whose next pointer points back to itself return true after just one iteration?",
        ],
    },
    {
        slug: "hello-world",
        lang: "en",
        title: "Hello, World",
        date: "2026-12-11",
        excerpt: "The first post on this blog.",
        body: [
            "Hello Folks",
        ],
    },
];
