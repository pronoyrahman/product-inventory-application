"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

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
            {
                links.map((link) => (
                    <Link key={link.href} href={link.href} className={isCurrentPage(link.href) ? "activeLink" : "navLink"}>
                        {link.text}
                    </Link>
                ))
            }
        </nav>
    )
}
