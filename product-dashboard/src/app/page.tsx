"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import type { Product, ProductListResponse } from "@/types/product"
import { getErrorMessages } from "@/lib/getErrorMessages"
import CountNumber from "@/custom_components/CountNumber"
import ErrorMessage from "@/custom_components/ErrorMessage"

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
            <h1>Product Inventory Dashboard</h1>
            <p>See and manage all your products in one place.</p>

            <ErrorMessage messages={errors}></ErrorMessage>

            {loading && <p>Loading...</p>}

            {
                !loading && errors.length === 0 && (
                    <div className="statRow">
                        <div className="statBox">
                            <p>Total products</p>
                            <p className="statNumber"><CountNumber value={totalProducts}></CountNumber></p>
                        </div>
                        <div className="statBox">
                            <p>Active products</p>
                            <p className="statNumber"><CountNumber value={activeProducts}></CountNumber></p>
                        </div>
                        <div className="statBox">
                            <p>Total stock</p>
                            <p className="statNumber"><CountNumber value={totalStock}></CountNumber></p>
                        </div>
                    </div>
                )
            }
        </>
    )
}
