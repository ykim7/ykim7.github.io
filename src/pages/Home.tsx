import { NavLink } from "react-router-dom";

const baseLink = "text-muted-foreground hover:text-foreground transition-colors";

const projects = [
    {
        name: "TBC Student Manager",
        description:
            "Full-stack operational web app actively used by an education institution to manage students.",
        stack: [
            "React",
            "TypeScript",
            "Express",
            "PostgreSQL",
            "Drizzle",
            "Supabase Auth",
            "AWS S3",
        ],
        href: "https://github.com/ykim7",
    },
    {
        name: "QuickBooks Integration Tool",
        description:
            "Internal accounting automation app integrating the QuickBooks Online API with OAuth 2.0 authentication, token refresh, and error recovery.",
        stack: ["QuickBooks API", "OAuth 2.0", "Automation"],
        private: true,
    },
];

export default function Home() {
    return (
        <main className="flex-1 mx-auto w-full max-w-3xl px-6 py-20">
            <section className="mb-16">
                <h1 className="text-3xl md:text-4xl font-semibold mb-3">
                    Yujin Kim
                </h1>
                <p className="text-muted-foreground mb-6">
                    Full-Stack Developer · Toronto, ON
                </p>
                <p className="text-foreground leading-relaxed max-w-xl">
                    I build and maintain production web apps that solve real
                    operational inefficiencies, grounded in hands-on accounting
                    and education domain experience.
                </p>
            </section>

            <section className="mb-16">
                <h2 className="text-lg font-medium mb-6">Featured Projects</h2>
                <div className="space-y-4">
                    {projects.map((project) => (
                        <article
                            key={project.name}
                            className="border border-border rounded-lg p-6"
                        >
                            <div className="flex items-center justify-between gap-4">
                                <h3 className="font-medium">{project.name}</h3>
                                {project.private ? (
                                    <span className="text-xs px-2 py-0.5 rounded-full border border-border text-muted-foreground">
                                        Private
                                    </span>
                                ) : (
                                    <a
                                        href={project.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        GitHub →
                                    </a>
                                )}
                            </div>
                            <p className="text-muted-foreground text-sm mt-2 leading-relaxed">
                                {project.description}
                            </p>
                            <ul className="flex flex-wrap gap-2 mt-4">
                                {project.stack.map((tech) => (
                                    <li
                                        key={tech}
                                        className="text-xs px-2.5 py-1 rounded-full bg-muted text-muted-foreground"
                                    >
                                        {tech}
                                    </li>
                                ))}
                            </ul>
                        </article>
                    ))}
                </div>
            </section>

            <nav className="flex flex-wrap items-center gap-6">
                <NavLink
                    to="/about"
                    className={({ isActive }) =>
                        isActive ? "text-foreground font-medium" : baseLink
                    }
                >
                    About me
                </NavLink>
                <NavLink
                    to="/resume"
                    className={({ isActive }) =>
                        isActive ? "text-foreground font-medium" : baseLink
                    }
                >
                    Resume
                </NavLink>
                <NavLink
                    to="/blog"
                    className={({ isActive }) =>
                        isActive ? "text-foreground font-medium" : baseLink
                    }
                >
                    Blog
                </NavLink>
            </nav>
        </main>
    );
}
