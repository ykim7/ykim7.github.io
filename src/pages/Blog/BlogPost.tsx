import { Link, useParams } from "react-router-dom";
import { posts } from "../../content/posts";

export default function BlogPost() {
    const { lang, slug } = useParams();
    const post = posts.find((p) => p.lang === lang && p.slug === slug);

    if (!post) {
        return (
            <div>
                <p className="text-muted-foreground">Post not found.</p>
                <Link to="/blog" className="underline">
                    Back to blog
                </Link>
            </div>
        );
    }

    return (
        <article>
            <Link
                to="/blog"
                className="text-sm text-muted-foreground hover:text-foreground"
            >
                ← Back to blog
            </Link>

            <header className="mt-4 mb-8">
                <h1 className="text-2xl font-semibold">{post.title}</h1>
                <time className="text-sm text-muted-foreground">
                    {post.date}
                </time>
            </header>

            <div className="space-y-4">
                {post.body.map((paragraph, i) => (
                    <p key={i} className="leading-relaxed">
                        {paragraph}
                    </p>
                ))}
            </div>
        </article>
    );
}
