import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
    const [dark, setDark] = useState(() =>
        document.documentElement.classList.contains("dark"),
    );

    useEffect(() => {
        const root = document.documentElement;
        root.classList.toggle("dark", dark);
        localStorage.setItem("theme", dark ? "dark" : "light");
    }, [dark]);

    return (
        <button
            onClick={() => setDark((prev) => !prev)}
            aria-label="Toggle theme"
            className="text-muted-foreground hover:text-foreground transition-colors"
        >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
    );
}
