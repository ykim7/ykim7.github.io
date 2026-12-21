import { studyOrder } from "./topInterview150.ts";

export const studyStartDate = "2026-12-21";
const start = Date.parse(studyStartDate);
const dayInMilliseconds = 86_400_000;
const studyCalendar = new Intl.DateTimeFormat("en", {
    timeZone: "America/Toronto",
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
