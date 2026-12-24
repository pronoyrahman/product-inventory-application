"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "motion/react"
import Button from "./Button"
import ThemeToggle from "./ThemeToggle"

const links = [
    { href: "/", text: "Home" },
    { href: "/products", text: "Products" },
    { href: "/rendering", text: "Rendering" },
    { href: "/about", text: "About" },
    { href: "/help", text: "Help" },
]

export default function Navbar() {
    const pathname = usePathname()
    const [menuOpen, setMenuOpen] = useState<boolean>(false)

    function isCurrentPage(href: string) {
        if (href === "/") {
            return pathname === "/"
        }

        return pathname.startsWith(href)
    }

    return (
        <nav className="bg-brand dark:bg-brand-dark">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
                <Link href="/" className="text-lg font-extrabold text-white hover:text-label focus:outline-none focus-visible:ring-2 focus-visible:ring-white" onClick={() => setMenuOpen(false)}>
                    Product Inventory
                </Link>

                <div className="flex items-center gap-2 md:order-last">
                    <ThemeToggle></ThemeToggle>
                    <Button variant="secondary" className="border-white! bg-transparent! text-white! hover:bg-white/15! md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
                        {menuOpen ? "Close" : "Menu"}
                    </Button>
                </div>

                <div className={`${menuOpen ? "flex" : "hidden"} w-full flex-col gap-1 md:ml-auto md:flex md:w-auto md:flex-row`}>
                    {
                        links.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setMenuOpen(false)}
                                className={`relative rounded px-3 py-2 text-sm font-bold focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${isCurrentPage(link.href) ? "text-stone-900" : "text-white hover:bg-white/15"}`}
                            >
                                {
                                    isCurrentPage(link.href) && (
                                        <motion.span
                                            layoutId="activeLabel"
                                            className="absolute inset-0 rounded bg-label"
                                            transition={{ type: "spring", stiffness: 400, damping: 34 }}
                                        ></motion.span>
                                    )
                                }
                                <span className="relative">{link.text}</span>
                            </Link>
                        ))
                    }
                </div>
            </div>
        </nav>
    )
}
