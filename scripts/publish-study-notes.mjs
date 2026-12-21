import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const repository = "https://github.com/ykim7/ykim7.github.io.git";
const notesPath = "src/content/studyNotes.json";
const stringFields = ["concept", "solution", "complexity", "pitfall", "reviewQuestion"];
const listFields = ["keywords", "hints"];

function git(cwd, ...args) {
    execFileSync("git", args, {
        cwd,
        env: { ...process.env, GIT_TERMINAL_PROMPT: "0" },
        stdio: "inherit",
        timeout: 60_000,
    });
}

function generateNote(problem, cwd) {
    const prompt = [
        `Write an original English study note for LeetCode’s "${problem.title}" (${problem.difficulty}, ${problem.category}).`,
        `Problem reference: ${problem.url}`,
        "Do not call tools. Return a single JSON object with no Markdown fences or extra text.",
        "Use exactly these keys: keywords (array of 3 short phrases), concept (one transferable idea), hints (array of 2 progressively more specific questions), solution (a short explanation, no code), complexity (time and auxiliary space), pitfall (a common edge case or mistake), reviewQuestion (one question). All values besides the two arrays must be strings.",
        "Explain one correct approach for the actual problem. Make sure the hints, solution, and complexity describe the same approach. State any assumptions that affect the bounds. Do not copy the problem statement or an editorial.",
    ].join("\n");

    const output = execFileSync(process.env.OPENCODE_BIN ?? "opencode", [
        "--standalone", "run", "--archived", "--format", "json",
        "--model", "openai/gpt-6.2-sol", prompt,
    ], { cwd, encoding: "utf8", timeout: 120_000, stdio: ["ignore", "pipe", "inherit"] });

    const events = output.trim().split("\n").map((line) => JSON.parse(line));
    const text = events.filter((event) => event.type === "text").map((event) => event.part.text).join("");
    const note = JSON.parse(text.trim());
    const isText = (value) => typeof value === "string" && value.trim().length > 0;

    if (!note || Object.keys(note).length !== stringFields.length + listFields.length ||
        !stringFields.every((field) => isText(note[field])) ||
        !listFields.every((field) => Array.isArray(note[field]) && note[field].every(isText)) ||
        note.keywords.length !== 3 || note.hints.length !== 2) {
        throw new Error(`Invalid study note for ${problem.slug}`);
    }
    return note;
}

async function publish(workspace) {
    const checkout = join(workspace, "site");
    git(workspace, "clone", "--single-branch", "--branch", "main", "--depth", "1", repository, checkout);
    const { studyDay, studySchedule } = await import(pathToFileURL(join(checkout, "src/content/study.ts")));
    const { date, index, weekend } = studyDay();
    if (weekend) {
        console.log("No study notes are published on weekends.");
        return;
    }

    const filename = join(checkout, notesPath);
    const notes = JSON.parse(readFileSync(filename, "utf8"));
    const isMissing = (problem) => problem && !Object.hasOwn(notes, problem.slug);
    // Prepare today and the next scheduled weekday. Catch up on one older note per run.
    const scheduledToday = studySchedule[index]?.date === date;
    const missing = [
        ...studySchedule.slice(index, index + (scheduledToday ? 2 : 1)),
        studySchedule.slice(0, index).find(isMissing),
    ].filter(isMissing);

    if (missing.length === 0) {
        console.log("No missing study notes to publish.");
        return;
    }

    writeFileSync(join(workspace, "opencode.json"), JSON.stringify({
        $schema: "https://opencode.ai/config.json",
        permissions: [{ action: "*", resource: "*", effect: "deny" }],
    }));

    const failures = [];
    for (const problem of missing) {
        try {
            notes[problem.slug] = generateNote(problem, workspace);
            console.log(`Generated Day ${problem.day}: ${problem.title}`);
        } catch (error) {
            console.error(`Could not generate ${problem.slug}: ${error.message}`);
            failures.push(problem.slug);
        }
    }

    if (failures.length < missing.length) {
        writeFileSync(filename, `${JSON.stringify(notes, null, 4)}\n`);
        git(checkout, "add", "--", notesPath);
        git(checkout, "commit", "-m", "Publish LeetCode study notes");
        git(checkout, "push", "origin", "main");
    }

    if (failures.length > 0) {
        throw new Error(`Study notes pending retry: ${failures.join(", ")}`);
    }
}

const workspace = mkdtempSync(join(tmpdir(), "leetcode-study-"));
try {
    await publish(workspace);
} finally {
    rmSync(workspace, { recursive: true, force: true });
}
