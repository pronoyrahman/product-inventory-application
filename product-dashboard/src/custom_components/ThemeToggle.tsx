"use client"

import Button from "./Button"

export default function ThemeToggle() {
    function switchTheme() {
        const isDark = document.documentElement.classList.toggle("dark")
        localStorage.setItem("theme", isDark ? "dark" : "light")
    }

    return (
        <Button variant="secondary" className="border-white! bg-transparent! text-white! hover:bg-white/15!" onClick={switchTheme}>
            <span className="dark:hidden">Dark mode</span>
            <span className="hidden dark:inline">Light mode</span>
        </Button>
    )
}
