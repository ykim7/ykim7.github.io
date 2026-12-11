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
        slug: "hello-world",
        lang: "en",
        title: "Hello, World",
        date: "2026-12-11",
        excerpt: "The first post on this blog.",
        body: [
            "Hello Folks",
            "Replace it with your own writing.",
        ],
    },
];
