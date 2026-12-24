"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import axios from "axios"
import type { Product, ProductListResponse } from "@/types/product"
import { getErrorMessages } from "@/lib/getErrorMessages"
import ErrorMessage from "./ErrorMessage"
import ProductGrid from "./ProductGrid"
import SkeletonGrid from "./SkeletonGrid"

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
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl wrap-anywhere">Category: {category}</h1>
            <Link href="/products" className="mt-2 inline-block text-sm font-bold text-brand underline underline-offset-4 hover:text-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:text-emerald-300 dark:hover:text-emerald-200">Back to products</Link>

            <ErrorMessage messages={errors}></ErrorMessage>

            {loading && <SkeletonGrid></SkeletonGrid>}

            {!loading && errors.length === 0 && products.length === 0 && <p className="mt-6">No products in this category</p>}

            <ProductGrid products={products}></ProductGrid>
        </>
    )
}
