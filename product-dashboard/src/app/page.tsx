"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import type { Product, ProductListResponse } from "@/types/product"
import { getErrorMessages } from "@/lib/getErrorMessages"
import CountNumber from "@/custom_components/CountNumber"
import ErrorMessage from "@/custom_components/ErrorMessage"
import SkeletonGrid from "@/custom_components/SkeletonGrid"

export default function Home() {
    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [errors, setErrors] = useState<string[]>([])

    useEffect(() => {
        async function loadProducts() {
            try {
                const response = await axios.get<ProductListResponse>("http://localhost:4000/products")
                setProducts(response.data.data)
                setErrors([])
            } catch (error) {
                setErrors(getErrorMessages(error))
            }

            setLoading(false)
        }

        loadProducts()
    }, [])

    const totalProducts = products.length
    const activeProducts = products.filter((p) => p.isActive).length
    const totalStock = products.reduce((sum, p) => sum + p.stock, 0)

    return (
        <>
            <h1 className="text-3xl font-extrabold tracking-tight text-blue-700 sm:text-4xl dark:text-blue-400">Product Inventory Dashboard</h1>
            <p className="mt-2 text-stone-600 dark:text-stone-300">See and manage all your products in one place.</p>

            <ErrorMessage messages={errors}></ErrorMessage>

            {loading && <SkeletonGrid></SkeletonGrid>}

            {
                !loading && errors.length === 0 && (
                    <div className="mt-8 grid grid-cols-1 divide-y divide-dashed divide-stone-300 rounded-md border border-stone-300 bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0 dark:divide-stone-700 dark:border-stone-700 dark:bg-stone-900">
                        <div className="px-6 py-5">
                            <p className="text-sm text-stone-600 dark:text-stone-300">Total products</p>
                            <p className="mt-1 text-5xl font-extrabold tracking-tight tabular-nums"><CountNumber value={totalProducts}></CountNumber></p>
                        </div>
                        <div className="px-6 py-5">
                            <p className="text-sm text-stone-600 dark:text-stone-300">Active products</p>
                            <p className="mt-1 text-5xl font-extrabold tracking-tight tabular-nums"><CountNumber value={activeProducts}></CountNumber></p>
                        </div>
                        <div className="px-6 py-5">
                            <p className="text-sm text-stone-600 dark:text-stone-300">Total stock</p>
                            <p className="mt-1 text-5xl font-extrabold tracking-tight tabular-nums"><CountNumber value={totalStock}></CountNumber></p>
                        </div>
                    </div>
                )
            }
        </>
    )
}
