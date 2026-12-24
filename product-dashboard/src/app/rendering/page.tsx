import Link from "next/link"

const pages = [
    { href: "/rendering/csr", title: "CSR", text: "The browser loads the products after the page opens." },
    { href: "/rendering/ssr", title: "SSR", text: "The server loads the products on every request." },
    { href: "/rendering/ssg", title: "SSG", text: "The products are loaded once, during the build." },
]

export default function RenderingPage() {
    return (
        <>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Rendering</h1>
            <p className="mt-2 text-stone-600 dark:text-stone-300">See the same products rendered in three different ways.</p>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                {
                    pages.map((page) => (
                        <Link key={page.href} href={page.href} className="rounded-md border border-stone-300 bg-white p-5 transition-colors hover:border-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:border-stone-700 dark:bg-stone-900 dark:hover:border-emerald-400">
                            <h2 className="text-lg font-bold">{page.title}</h2>
                            <p className="mt-2 text-sm text-stone-600 dark:text-stone-300">{page.text}</p>
                        </Link>
                    ))
                }
            </div>
        </>
    )
}
