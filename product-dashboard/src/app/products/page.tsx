"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import axios from "axios"
import type { Product, ProductListResponse, ProductResponse } from "@/types/product"
import { getErrorMessages } from "@/lib/getErrorMessages"
import Button from "@/custom_components/Button"
import ErrorMessage from "@/custom_components/ErrorMessage"
import ProductGrid from "@/custom_components/ProductGrid"
import SkeletonGrid from "@/custom_components/SkeletonGrid"

export default function ProductsPage() {
    const [products, setProducts] = useState<Product[]>([])
    const [categories, setCategories] = useState<string[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [errors, setErrors] = useState<string[]>([])
    const [searchText, setSearchText] = useState<string>("")
    const [keyword, setKeyword] = useState<string>("")
    const [reload, setReload] = useState<number>(0)

    useEffect(() => {
        async function loadProducts() {
            try {
                if (keyword === "") {
                    const response = await axios.get<ProductListResponse>("http://localhost:4000/products")
                    const allProducts = response.data.data
                    setProducts(allProducts)
                    setCategories([...new Set(allProducts.map((p) => p.category))])
                } else {
                    const response = await axios.get<ProductListResponse>(`http://localhost:4000/products/search?keyword=${encodeURIComponent(keyword)}`)
                    setProducts(response.data.data)
                }

                setErrors([])
            } catch (error) {
                setProducts([])
                setErrors(getErrorMessages(error))
            }

            setLoading(false)
        }

        loadProducts()
    }, [keyword, reload])

    function searchProducts() {
        setLoading(true)
        setKeyword(searchText.trim())
        setReload(reload + 1)
    }

    async function toggleProduct(id: number) {
        try {
            const response = await axios.patch<ProductResponse>(`http://localhost:4000/products/${id}/toggle`)
            setProducts(products.map((p) => (p.id === id ? response.data.data : p)))
            setErrors([])
        } catch (error) {
            setErrors(getErrorMessages(error))
        }
    }

    async function deleteProduct(id: number) {
        if (!confirm("Are you sure you want to delete this product?")) {
            return
        }

        try {
            await axios.delete(`http://localhost:4000/products/${id}`)
            setProducts(products.filter((p) => p.id !== id))
            setErrors([])
        } catch (error) {
            setErrors(getErrorMessages(error))
        }
    }

    return (
        <>
            <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Products</h1>
                <Link href="/products/new" className="rounded border border-brand bg-brand px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 dark:border-emerald-600 dark:bg-emerald-700 dark:hover:bg-emerald-600">Add Product</Link>
            </div>

            <form className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end" onSubmit={(e) => {
                e.preventDefault()
                searchProducts()
            }}>
                <div className="w-full sm:max-w-sm">
                    <label htmlFor="search" className="mb-1 block text-sm font-bold">Search by name</label>
                    <input className="w-full rounded border border-stone-400 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand dark:border-stone-600 dark:bg-stone-900 dark:focus:ring-emerald-400" type="text" id="search" name="search" autoComplete="off" value={searchText} onChange={(e) => setSearchText(e.target.value)}></input>
                </div>
                <Button variant="secondary" type="submit" disabled={loading}>Search</Button>
            </form>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="text-sm font-bold">Categories:</span>
                {
                    categories.map((category) => (
                        <Link key={category} href={`/products/category/${encodeURIComponent(category)}`} className="text-sm font-bold text-brand underline underline-offset-4 hover:text-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:text-emerald-300 dark:hover:text-emerald-200">{category}</Link>
                    ))
                }
            </div>

            <ErrorMessage messages={errors}></ErrorMessage>

            {
                loading ? (<SkeletonGrid></SkeletonGrid>) : (
                    <>
                        {
                            products.length === 0 && errors.length === 0 && (
                                <p className="mt-6">{keyword === "" ? "No products yet" : `No products found for "${keyword}"`}</p>
                            )
                        }

                        <ProductGrid
                            products={products}
                            onToggle={toggleProduct}
                            onDelete={deleteProduct}
                        ></ProductGrid>
                    </>
                )
            }
        </>
    )
}
