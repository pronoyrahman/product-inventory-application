"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "motion/react"

const links = [
    { href: "/", text: "Home" },
    { href: "/products", text: "Products" },
    { href: "/about", text: "About" },
    { href: "/help", text: "Help" },
]

export default function Navbar() {
    const pathname = usePathname()

    function isCurrentPage(href: string) {
        if (href === "/") {
            return pathname === "/"
        }

        return pathname.startsWith(href)
    }

    return (
        <nav className="navbar">
            <div className="navInner">
                {
                    links.map((link) => (
                        <Link key={link.href} href={link.href} className={isCurrentPage(link.href) ? "navLink activeLink" : "navLink"}>
                            {
                                isCurrentPage(link.href) && (
                                    <motion.span
                                        layoutId="activeLabel"
                                        className="activeLabel"
                                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                                    ></motion.span>
                                )
                            }
                            <span className="navText">{link.text}</span>
                        </Link>
                    ))
                }
            </div>
        </nav>
    )
}
