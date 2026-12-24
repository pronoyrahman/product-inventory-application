"use client"


import { useEffect, useState } from "react"
import Link from "next/link"
import axios from "axios"
import type { Product, ProductListResponse } from "@/types/product"
import { getErrorMessages } from "@/lib/getErrorMessages"
import ErrorMessage from "./ErrorMessage"
import ProductGrid from "./ProductGrid"

interface CategoryProductsProps {
    category: string
}

export default function CategoryProducts({ category }: CategoryProductsProps) {
    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [errors, setErrors] = useState<string[]>([])

    useEffect(() => {
        async function loadProducts() {
            try {
                const response = await axios.get<ProductListResponse>(`http://localhost:4000/products/category/${encodeURIComponent(category)}`)
                setProducts(response.data.data)
                setErrors([])
            } catch (error) {
                setProducts([])
                setErrors(getErrorMessages(error))
            }

            setLoading(false)
        }

        loadProducts()
    }, [category])

    return (
        <>
            <h1>Category: {category}</h1>
            <Link href="/products" className="textLink">Back to products</Link>

            <ErrorMessage messages={errors}></ErrorMessage>

            {loading && <p>Loading...</p>}

            {!loading && errors.length === 0 && products.length === 0 && <p>No products in this category</p>}

            <ProductGrid products={products}></ProductGrid>
        </>
    )
}
