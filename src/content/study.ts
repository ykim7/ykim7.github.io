export type StudyNote = {
    date: string;
    number: number;
    title: string;
    difficulty: "Easy" | "Medium" | "Hard";
    category: string;
    url: string;
    keywords: string[];
    concept: string;
    hints: string[];
    solution: string;
    complexity: string;
    pitfall: string;
    reviewQuestion: string;
};

export const studyNotes: StudyNote[] = [
    {
        date: "2026-12-21",
        number: 128,
        title: "Longest Consecutive Sequence",
        difficulty: "Medium",
        category: "해시",
        url: "https://leetcode.com/problems/longest-consecutive-sequence/",
        keywords: ["해시 집합", "수열의 시작점", "평균 O(n)"],
        concept: "연속 구간의 시작점에서만 길이를 세면 같은 구간을 반복해서 탐색하지 않아도 됩니다.",
        hints: [
            "숫자가 배열 안에 있는지 빠르게 확인하려면 어떤 자료구조가 좋을까요?",
            "숫자 x가 연속 구간의 첫 번째 숫자라면 x - 1은 집합에 있을까요?",
        ],
        solution: "배열을 집합으로 바꾼 뒤, x - 1이 없는 숫자 x에서만 시작합니다. x + 1, x + 2, …가 집합에 있는 동안 길이를 세고 가장 긴 값을 기록합니다.",
        complexity: "시간 평균 O(n), 추가 공간 O(n)",
        pitfall: "원본 배열 대신 집합을 순회하세요. 배열에 같은 시작점이 여러 번 나오면 같은 구간을 반복해서 셀 수 있습니다.",
        reviewQuestion: "반복문 안에 연속 구간을 세는 반복문이 있는데도, 전체 시간 복잡도가 평균 O(n)인 이유는 무엇인가요?",
    },
];
