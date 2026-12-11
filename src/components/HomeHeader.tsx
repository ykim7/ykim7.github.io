import { NavLink } from "react-router-dom";
import { cn } from "../lib/utils";
import { ThemeToggle } from "./ThemeToggle";

const links = [
    { to: "/about", label: "About me" },
    { to: "/resume", label: "Resume" },
    { to: "/blog", label: "Blog" },
];

export function HomeHeader() {
    return (
        <header className="pt-8 px-6">
            <div className="mx-auto flex max-w-3xl items-center justify-between">
                <NavLink
                    to="/"
                    className="font-medium text-foreground"
                >
                    Yujin Kim
                </NavLink>

                <div className="flex items-center gap-6">
                    <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                        {links.map((item) => (
                            <li key={item.to}>
                                <NavLink
                                    to={item.to}
                                    className={({ isActive }) =>
                                        cn(
                                            "transition-colors hover:text-foreground",
                                            isActive
                                                ? "text-foreground font-medium"
                                                : "text-muted-foreground",
                                        )
                                    }
                                >
                                    {item.label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>

                    <ThemeToggle />
                </div>
            </div>
        </header>
    );
}
