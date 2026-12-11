import { Link } from "react-router-dom";
import { posts } from "../../content/posts";

export default function BlogList() {
    return (
        <div>
            <h1 className="text-2xl font-semibold mb-8">Blog</h1>

            {posts.length === 0 ? (
                <p className="text-muted-foreground">No posts yet.</p>
            ) : (
                <ul className="space-y-6">
                    {posts.map((post) => (
                        <li key={`${post.lang}-${post.slug}`}>
                            <Link
                                to={`/blog/${post.lang}/${post.slug}`}
                                className="group block"
                            >
                                <div className="flex items-baseline justify-between gap-4">
                                    <h2 className="text-lg font-medium group-hover:underline">
                                        {post.title}
                                    </h2>
                                    <time className="text-sm text-muted-foreground shrink-0">
                                        {post.date}
                                    </time>
                                </div>
                                <p className="text-muted-foreground mt-1">
                                    {post.excerpt}
                                </p>
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
