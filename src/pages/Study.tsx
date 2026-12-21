import { useState } from "react";
import { studyNotes, type StudyNote } from "../content/study";

const notes = [...studyNotes].sort((a, b) => b.date.localeCompare(a.date));
const categories = [...new Set(notes.map((note) => note.category))];

function NoteBody({ note }: { note: StudyNote }) {
    return (
        <div className="space-y-5 text-sm leading-relaxed">
            <section>
                <h3 className="font-semibold">핵심 키워드</h3>
                <ul className="mt-2 flex flex-wrap gap-2">
                    {note.keywords.map((keyword) => (
                        <li key={keyword} className="rounded-full bg-muted px-3 py-1">
                            {keyword}
                        </li>
                    ))}
                </ul>
            </section>

            <section>
                <h3 className="font-semibold">꼭 알아야 할 개념</h3>
                <p className="mt-1">{note.concept}</p>
            </section>

            {note.hints.map((hint, index) => (
                <details key={hint} className="rounded-lg border border-border px-4 py-3">
                    <summary className="cursor-pointer font-medium">힌트 {index + 1}</summary>
                    <p className="mt-2">{hint}</p>
                </details>
            ))}

            <details className="rounded-lg border border-border px-4 py-3">
                <summary className="cursor-pointer font-medium">풀이 요약</summary>
                <p className="mt-2">{note.solution}</p>
                <p className="mt-2"><strong>복잡도:</strong> {note.complexity}</p>
                <p className="mt-2"><strong>주의할 점:</strong> {note.pitfall}</p>
            </details>

            <section className="rounded-lg bg-muted px-4 py-3">
                <h3 className="font-semibold">복습 질문</h3>
                <p className="mt-1">{note.reviewQuestion}</p>
            </section>
        </div>
    );
}

export default function Study() {
    const [category, setCategory] = useState("");
    const latest = notes[0];
    const archive = category ? notes.filter((note) => note.category === category) : notes;

    return (
        <div lang="ko" className="space-y-10">
            <header>
                <h1 className="text-2xl font-semibold">LeetCode 스터디</h1>
                <p className="mt-2 text-sm text-muted-foreground">
                    하루 한 문제씩, 풀이에 쓰이는 알고리즘 패턴을 익힙니다.
                </p>
            </header>

            <section aria-labelledby="daily-problem">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                    <h2 id="daily-problem" className="text-lg font-semibold">오늘의 문제</h2>
                    <span className="rounded-full bg-muted px-2 py-1 text-xs text-muted-foreground">
                        샘플 · Day 01
                    </span>
                </div>
                {latest ? (
                    <article className="space-y-5 rounded-xl border border-border p-5 sm:p-6">
                        <header>
                            <h3 className="text-xl font-semibold">
                                <a href={latest.url} className="hover:underline">
                                    <span lang="en">{latest.number}. {latest.title}</span>
                                </a>
                            </h3>
                            <p className="mt-2 text-sm text-muted-foreground">
                                <time dateTime={latest.date}>{latest.date}</time>
                                {" · "}{latest.category}{" · "}{latest.difficulty}
                            </p>
                        </header>
                        <NoteBody note={latest} />
                    </article>
                ) : (
                    <p className="text-sm text-muted-foreground">아직 등록된 문제가 없습니다.</p>
                )}
            </section>

            <section aria-labelledby="study-archive">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                    <h2 id="study-archive" className="text-lg font-semibold">날짜별 아카이브</h2>
                    <label className="flex items-center gap-2 text-sm">
                        카테고리
                        <select
                            value={category}
                            onChange={(event) => setCategory(event.target.value)}
                            className="rounded-md border border-border bg-background px-3 py-2"
                        >
                            <option value="">전체</option>
                            {categories.map((name) => <option key={name}>{name}</option>)}
                        </select>
                    </label>
                </div>
                {archive.length > 0 ? (
                    <ul className="divide-y divide-border rounded-xl border border-border">
                        {archive.map((note) => (
                            <li key={`${note.date}-${note.number}`}>
                                <details className="px-4 py-3">
                                    <summary className="cursor-pointer text-sm font-medium">
                                        <time dateTime={note.date}>{note.date}</time>
                                        {" · "}
                                        <span lang="en">{note.number}. {note.title}</span>
                                        {" · "}{note.category}
                                    </summary>
                                    <div className="mt-4 space-y-4">
                                        <a href={note.url} className="text-sm underline">LeetCode에서 문제 보기</a>
                                        <NoteBody note={note} />
                                    </div>
                                </details>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-sm text-muted-foreground">표시할 문제가 없습니다.</p>
                )}
            </section>
        </div>
    );
}
