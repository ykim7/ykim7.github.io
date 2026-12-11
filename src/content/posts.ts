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
            "This is a placeholder post to show how the blog works.",
            "Replace it with your own writing.",
        ],
    },
];
