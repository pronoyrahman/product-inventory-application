"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import axios from "axios"
import type { Product, ProductResponse } from "@/types/product"
import { getErrorMessages } from "@/lib/getErrorMessages"
import ChangeText from "./ChangeText"
import ErrorMessage from "./ErrorMessage"
import PriceStockForm from "./PriceStockForm"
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
        return <p>Loading...</p>
    }

    return (
        <>
            {isNotFound && <h1>Product not found</h1>}

            <ErrorMessage messages={errors}></ErrorMessage>

            {
                product && (
                    <div className="detailsGrid">
                        <div className="detailsBox">
                            <h1>{product.name}</h1>
                            <p className="priceLabel">
                                <ChangeText text={`$${Number(product.price).toFixed(2)}`}></ChangeText>
                            </p>
                            <p className={product.isActive ? "status statusActive" : "status"}>
                                <ChangeText text={product.isActive ? "Active" : "Inactive"}></ChangeText>
                            </p>
                            <p>Stock: <ChangeText text={String(product.stock)}></ChangeText></p>
                            <StockBar stock={product.stock}></StockBar>
                            <p>Id: {product.id}</p>
                            <p>Category: {product.category}</p>
                            <p>Description: {product.description ? product.description : "No description"}</p>
                            <p>Created at: {new Date(product.createdAt).toLocaleString()}</p>
                            <p>Updated at: {new Date(product.updatedAt).toLocaleString()}</p>

                            <div className="detailsActions">
                                <button className="button" type="button" onClick={toggleActive}>Toggle Active</button>
                                <Link href={`/products/${product.id}/edit`} className="textLink">Edit</Link>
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

            <br></br>
            <Link href="/products" className="textLink">Back to products</Link>
        </>
    )
}
