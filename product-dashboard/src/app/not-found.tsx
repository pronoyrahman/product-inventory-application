import Link from "next/link"

export default function NotFound() {
    return (
        <>
            <h1>404 - Page not found</h1>
            <p>The page or product you are looking for does not exist.</p>
            <br></br>
            <Link href="/products" className="textLink">Back to products</Link>
        </>
    )
}
