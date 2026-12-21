import { studyOrder } from "./topInterview150";

export const studyStartDate = "2026-12-22";
const start = Date.parse(studyStartDate);
const dayInMilliseconds = 86_400_000;
const studyCalendar = new Intl.DateTimeFormat("en", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "numeric",
    day: "numeric",
});

export const studySchedule = studyOrder.map((problem, index) => ({
    ...problem,
    day: index + 1,
    date: new Date(start + index * dayInMilliseconds).toISOString().slice(0, 10),
}));

export function studyDayIndex(now = new Date()) {
    const parts = Object.fromEntries(
        studyCalendar.formatToParts(now).map(({ type, value }) => [type, value]),
    );
    const today = Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day));
    return (today - start) / dayInMilliseconds;
}

export type StudyNote = {
    keywords: string[];
    concept: string;
    hints: string[];
    solution: string;
    complexity: string;
    pitfall: string;
    reviewQuestion: string;
};

export const studyNotes: Partial<Record<string, StudyNote>> = {
    "merge-sorted-array": {
        keywords: ["Two pointers", "Sorted arrays", "In-place merge"],
        concept: "When the destination has spare room at the end, merge from right to left so that writing a value never overwrites an unread value.",
        hints: [
            "Where is the largest remaining value in each sorted array?",
            "Which end of the destination array can you fill without overwriting an unread value?",
        ],
        solution: "Start at the last valid element of each array and the last slot of nums1. Write the larger remaining value, then move its read pointer and the write pointer left. Once nums2 is exhausted, any unread values in nums1 are already in place.",
        complexity: "O(m + n) time and O(1) extra space.",
        pitfall: "Start the first read pointer at m − 1, not at the end of nums1. A zero in its first m positions is valid input, not an empty slot.",
        reviewQuestion: "Why do leftover values from nums2 need to be copied while leftover values from nums1 can stay where they are?",
    },
};
