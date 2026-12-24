"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import axios from "axios"
import type { Product, ProductListResponse } from "@/types/product"
import { getErrorMessages } from "@/lib/getErrorMessages"
import ErrorMessage from "@/custom_components/ErrorMessage"
import ProductNames from "@/custom_components/ProductNames"

export default function CSR() {
    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [errors, setErrors] = useState<string[]>([])
    const [time, setTime] = useState<string>("")

    useEffect(() => {
        async function loadProducts() {
            try {
                const response = await axios.get<ProductListResponse>("http://localhost:4000/products")
                setProducts(response.data.data)
                setTime(new Date().toLocaleTimeString())
                setErrors([])
            } catch (error) {
                setErrors(getErrorMessages(error))
            }

            setLoading(false)
        }

        loadProducts()
    }, [])

    return (
        <>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">CSR: Client-Side Rendering</h1>

            <ErrorMessage messages={errors}></ErrorMessage>

            {
                loading ? (<p className="mt-4">Loading...</p>) : (
                    <>
                        {time && <p className="mt-4 text-sm"><b>Browser got the data at:</b> {time}</p>}
                        <ProductNames products={products}></ProductNames>
                    </>
                )
            }

            <Link href="/rendering" className="mt-6 inline-block text-sm font-bold text-brand underline underline-offset-4 hover:text-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:text-emerald-300 dark:hover:text-emerald-200">Back to rendering</Link>
        </>
    )
}
