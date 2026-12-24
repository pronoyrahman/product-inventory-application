"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import axios from "axios"
import type { Product, ProductResponse } from "@/types/product"
import { getErrorMessages } from "@/lib/getErrorMessages"
import Button from "./Button"
import ChangeText from "./ChangeText"
import ErrorMessage from "./ErrorMessage"
import PriceStockForm from "./PriceStockForm"
import SkeletonCard from "./SkeletonCard"
import StatusPill from "./StatusPill"
import StockBar from "./StockBar"

interface ProductDetailsProps {
    id: string
}

export default function ProductDetails({ id }: ProductDetailsProps) {
    const [product, setProduct] = useState<Product | null>(null)
    const [loading, setLoading] = useState<boolean>(true)
    const [errors, setErrors] = useState<string[]>([])
    const [isNotFound, setIsNotFound] = useState<boolean>(false)
    const [reload, setReload] = useState<number>(0)

    useEffect(() => {
        async function loadProduct() {
            try {
                const response = await axios.get<ProductResponse>(`http://localhost:4000/products/${id}`)
                setProduct(response.data.data)
                setErrors([])
                setIsNotFound(false)
            } catch (error) {
                setProduct(null)
                setErrors(getErrorMessages(error))
                setIsNotFound(axios.isAxiosError(error) && error.response?.status === 404)
            }

            setLoading(false)
        }

        loadProduct()
    }, [id, reload])

    async function toggleActive() {
        try {
            const response = await axios.patch<ProductResponse>(`http://localhost:4000/products/${id}/toggle`)
            setProduct(response.data.data)
            setErrors([])
        } catch (error) {
            setErrors(getErrorMessages(error))
        }
    }

    if (loading) {
        return <SkeletonCard></SkeletonCard>
    }

    return (
        <>
            {isNotFound && <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Product not found</h1>}

            <ErrorMessage messages={errors}></ErrorMessage>

            {
                product && (
                    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
                        <div className={`flex flex-col gap-3 wrap-anywhere lg:col-span-2 rounded-md border border-stone-300 bg-white p-5 sm:p-6 dark:border-stone-700 dark:bg-stone-900 ${product.isActive ? "" : "opacity-60"}`}>
                            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{product.name}</h1>
                            <p className="self-start rounded-sm bg-label px-3 py-1 text-2xl font-extrabold tracking-tight text-stone-900 tabular-nums">
                                <ChangeText text={`$${Number(product.price).toFixed(2)}`}></ChangeText>
                            </p>
                            <StatusPill isActive={product.isActive} stock={product.stock}></StatusPill>
                            <p>Stock: <ChangeText text={String(product.stock)}></ChangeText></p>
                            <StockBar stock={product.stock}></StockBar>

                            <div className="mt-2 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                                <p><b>Id:</b> {product.id}</p>
                                <p><b>Category:</b> {product.category}</p>
                                <p className="sm:col-span-2"><b>Description:</b> {product.description ? product.description : "No description"}</p>
                                <p><b>Created at:</b> {new Date(product.createdAt).toLocaleString()}</p>
                                <p><b>Updated at:</b> {new Date(product.updatedAt).toLocaleString()}</p>
                            </div>

                            <div className="mt-3 flex flex-wrap items-center gap-4">
                                <Button variant="secondary" onClick={toggleActive}>Toggle Active</Button>
                                <Link href={`/products/${product.id}/edit`} className="text-sm font-bold text-brand underline underline-offset-4 hover:text-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:text-emerald-300 dark:hover:text-emerald-200">Edit</Link>
                            </div>
                        </div>

                        <PriceStockForm
                            key={`${product.price}-${product.stock}`}
                            product={product}
                            onUpdated={() => setReload(reload + 1)}
                        ></PriceStockForm>
                    </div>
                )
            }

            <Link href="/products" className="mt-6 inline-block text-sm font-bold text-brand underline underline-offset-4 hover:text-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:text-emerald-300 dark:hover:text-emerald-200">Back to products</Link>
        </>
    )
}
