import Link from "next/link"

export default function NotFound() {
    return (
        <>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">404 - Page not found</h1>
            <p className="mt-4 text-stone-600 dark:text-stone-300">The page or product you are looking for does not exist.</p>
            <Link href="/products" className="mt-6 inline-block text-sm font-bold text-brand underline underline-offset-4 hover:text-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:text-emerald-300 dark:hover:text-emerald-200">Back to products</Link>
        </>
    )
}
