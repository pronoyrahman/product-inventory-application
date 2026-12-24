"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import axios from "axios"
import type { Product, ProductListResponse, ProductResponse } from "@/types/product"
import { getErrorMessages } from "@/lib/getErrorMessages"
import ErrorMessage from "@/custom_components/ErrorMessage"
import ProductGrid from "@/custom_components/ProductGrid"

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
            <div className="pageHead">
                <h1>Products</h1>
                <Link href="/products/new" className="button mainButton">Add Product</Link>
            </div>

            <form className="searchForm" onSubmit={(e) => {
                e.preventDefault()
                searchProducts()
            }}>
                <div className="searchField">
                    <label htmlFor="search" className="inputLabel">Search by name</label>
                    <input className="inputBox" type="text" id="search" name="search" autoComplete="off" value={searchText} onChange={(e) => setSearchText(e.target.value)}></input>
                </div>
                <button className="button" type="submit">Search</button>
            </form>

            <div className="categoryRow">
                <span>Categories:</span>
                {
                    categories.map((category) => (
                        <Link key={category} href={`/products/category/${encodeURIComponent(category)}`} className="textLink">{category}</Link>
                    ))
                }
            </div>

            <ErrorMessage messages={errors}></ErrorMessage>

            {
                loading ? (<p>Loading...</p>) : (
                    <>
                        {
                            products.length === 0 && errors.length === 0 && (
                                <p>{keyword === "" ? "No products yet" : `No products found for "${keyword}"`}</p>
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
