import { useState } from "react";
import { studyDay, studySchedule, studyStartDate, type StudyNote } from "../content/study";
import notes from "../content/studyNotes.json";
import { studyPlanUrl } from "../content/topInterview150";

const studyNotes: Partial<Record<string, StudyNote>> = notes;

function NoteBody({ slug }: { slug: string }) {
    const note = studyNotes[slug];
    if (!note) {
        return <p className="text-sm text-muted-foreground">No study notes yet for this problem.</p>;
    }

    return (
        <div className="space-y-5 text-sm leading-relaxed">
            <section>
                <p className="font-semibold">Key Terms</p>
                <ul className="mt-2 flex flex-wrap gap-2">
                    {note.keywords.map((keyword) => (
                        <li key={keyword} className="rounded-full bg-muted px-3 py-1">
                            {keyword}
                        </li>
                    ))}
                </ul>
            </section>

            <section>
                <p className="font-semibold">Core Concept</p>
                <p className="mt-1">{note.concept}</p>
            </section>

            {note.hints.map((hint, index) => (
                <details key={hint} className="rounded-lg border border-border px-4 py-3">
                    <summary className="cursor-pointer font-medium">Hint {index + 1}</summary>
                    <p className="mt-2">{hint}</p>
                </details>
            ))}

            <details className="rounded-lg border border-border px-4 py-3">
                <summary className="cursor-pointer font-medium">Solution Overview</summary>
                <p className="mt-2">{note.solution}</p>
                <p className="mt-2"><strong>Complexity:</strong> {note.complexity}</p>
                <p className="mt-2"><strong>Common Pitfall:</strong> {note.pitfall}</p>
            </details>

            <section className="rounded-lg bg-muted px-4 py-3">
                <p className="font-semibold">Review Question</p>
                <p className="mt-1">{note.reviewQuestion}</p>
            </section>
        </div>
    );
}

export default function Study() {
    const [category, setCategory] = useState("");
    const { date, index } = studyDay();
    const nextProblem = studySchedule[index];
    const today = nextProblem?.date === date ? nextProblem : undefined;
    const pastProblems = studySchedule.slice(0, index).reverse();
    const categories = [...new Set(pastProblems.map((problem) => problem.category))].sort();
    const archive = category
        ? pastProblems.filter((problem) => problem.category === category)
        : pastProblems;

    return (
        <div className="space-y-10">
            <header>
                <h1 className="text-2xl font-semibold">LeetCode Study</h1>
                <p className="mt-2 text-sm text-muted-foreground">
                    One problem each weekday from{" "}
                    <a href={studyPlanUrl} className="underline">LeetCode’s Top Interview 150</a>.
                    Start with Easy, then move on to Medium and Hard. Within each difficulty,
                    take one problem from each category in the official order before starting the next round.
                </p>
                <p className="mt-2 text-xs text-muted-foreground">New problems are posted Monday through Friday at midnight Toronto time.</p>
            </header>

            <section aria-labelledby="daily-problem">
                <h2 id="daily-problem" className="mb-3 text-lg font-semibold">Today’s Problem</h2>
                {today ? (
                    <article className="space-y-5 rounded-xl border border-border p-5 sm:p-6">
                        <header>
                            <h3 className="text-xl font-semibold">
                                <a href={today.url} className="hover:underline">{today.title}</a>
                            </h3>
                            <p className="mt-2 text-sm text-muted-foreground">
                                Day {today.day} of {studySchedule.length}
                                {" · "}<time dateTime={today.date}>{today.date}</time>
                                {" · "}{today.category}{" · "}{today.difficulty}
                            </p>
                        </header>
                        <NoteBody slug={today.slug} />
                    </article>
                ) : (
                    <p className="text-sm text-muted-foreground">
                        {date < studyStartDate
                            ? `The study plan begins on ${studyStartDate}.`
                            : nextProblem
                                ? "No new problem this weekend. See you Monday!"
                                : "All 150 problems have been published."}
                    </p>
                )}
            </section>

            <section aria-labelledby="study-archive">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                    <h2 id="study-archive" className="text-lg font-semibold">Problem Archive</h2>
                    {categories.length > 0 && (
                        <label className="flex items-center gap-2 text-sm">
                            Category
                            <select
                                value={category}
                                onChange={(event) => setCategory(event.target.value)}
                                className="rounded-md border border-border bg-background px-3 py-2"
                            >
                                <option value="">All Categories</option>
                                {categories.map((name) => <option key={name}>{name}</option>)}
                            </select>
                        </label>
                    )}
                </div>
                {archive.length > 0 ? (
                    <ul className="divide-y divide-border rounded-xl border border-border">
                        {archive.map((problem) => (
                            <li key={problem.slug}>
                                <details className="px-4 py-3">
                                    <summary className="cursor-pointer text-sm font-medium">
                                        <time dateTime={problem.date}>{problem.date}</time>
                                        {" · "}{problem.title}{" · "}{problem.category}{" · "}{problem.difficulty}
                                    </summary>
                                    <div className="mt-4 space-y-4">
                                        <a href={problem.url} className="text-sm underline">View on LeetCode</a>
                                        <NoteBody slug={problem.slug} />
                                    </div>
                                </details>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-sm text-muted-foreground">Past problems will appear here.</p>
                )}
            </section>
        </div>
    );
}
