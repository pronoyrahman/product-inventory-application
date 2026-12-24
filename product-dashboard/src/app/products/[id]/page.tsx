import Link from "next/link"
import { notFound } from "next/navigation"
import { products } from "@/data/products"

export const instant = false

export default async function ProductDetailsPage({ params }: {
    params: Promise<{
        id: string,
    }>
}) {
    const { id } = await params
    const product = products.find((p) => p.id === Number(id))

    if (!product) {
        notFound()
    }

    return (
        <>
            <h1>{product.name}</h1>
            <p>Id: {product.id}</p>
            <p>Description: {product.description ? product.description : "No description"}</p>
            <p>Price: ${product.price.toFixed(2)}</p>
            <p>Stock: {product.stock}</p>
            <p>Category: {product.category}</p>
            <p>Status: {product.isActive ? "Active" : "Inactive"}</p>
            <p>Created at: {new Date(product.createdAt).toLocaleString()}</p>
            <p>Updated at: {new Date(product.updatedAt).toLocaleString()}</p>
            <br></br>
            <Link href="/products" className="textLink">Back to products</Link>
        </>
    )
}
