import { studyOrder } from "./topInterview150.ts";

export const studyStartDate = "2026-12-21";
const studyCalendar = new Intl.DateTimeFormat("en", {
    timeZone: "America/Toronto",
    year: "numeric",
    month: "numeric",
    day: "numeric",
});

function isWeekend(date: Date) {
    return date.getUTCDay() === 0 || date.getUTCDay() === 6;
}

function makeSchedule() {
    const date = new Date(studyStartDate);
    return studyOrder.map((problem, index) => {
        while (isWeekend(date)) {
            date.setUTCDate(date.getUTCDate() + 1);
        }
        const scheduledDate = date.toISOString().slice(0, 10);
        date.setUTCDate(date.getUTCDate() + 1);
        return { ...problem, day: index + 1, date: scheduledDate };
    });
}

export const studySchedule = makeSchedule();

export function studyDay(now = new Date()) {
    const parts = Object.fromEntries(
        studyCalendar.formatToParts(now).map(({ type, value }) => [type, value]),
    );
    const today = new Date(Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day)));
    const date = today.toISOString().slice(0, 10);
    const nextIndex = studySchedule.findIndex((problem) => problem.date >= date);
    return {
        date,
        index: nextIndex === -1 ? studySchedule.length : nextIndex,
        weekend: isWeekend(today),
    };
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
