"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import axios from "axios"
import type { Product, ProductFormData, ProductResponse } from "@/types/product"
import { getErrorMessages } from "@/lib/getErrorMessages"
import ErrorMessage from "./ErrorMessage"
import ProductForm from "./ProductForm"

interface EditProductProps {
    id: string
}

export default function EditProduct({ id }: EditProductProps) {
    const router = useRouter()
    const [product, setProduct] = useState<Product | null>(null)
    const [loading, setLoading] = useState<boolean>(true)
    const [errors, setErrors] = useState<string[]>([])

    useEffect(() => {
        async function loadProduct() {
            try {
                const response = await axios.get<ProductResponse>(`http://localhost:4000/products/${id}`)
                setProduct(response.data.data)
                setErrors([])
            } catch (error) {
                setProduct(null)
                setErrors(getErrorMessages(error))
            }

            setLoading(false)
        }

        loadProduct()
    }, [id])

    async function replaceProduct(formData: ProductFormData) {
        try {
            await axios.put(`http://localhost:4000/products/${id}`, {
                name: formData.name,
                description: formData.description === "" ? null : formData.description,
                price: Number(formData.price),
                stock: Number(formData.stock),
                category: formData.category,
                isActive: formData.isActive,
            })

            router.push(`/products/${id}`)

            return []
        } catch (error) {
            return getErrorMessages(error)
        }
    }

    if (loading) {
        return <p>Loading...</p>
    }

    return (
        <>
            <h1>Edit Product</h1>

            <ErrorMessage messages={errors}></ErrorMessage>

            {
                product && (
                    <ProductForm
                        key={product.updatedAt}
                        initialValues={{
                            name: product.name,
                            description: product.description ? product.description : "",
                            price: String(product.price),
                            stock: String(product.stock),
                            category: product.category,
                            isActive: product.isActive,
                        }}
                        onSubmit={replaceProduct}
                    ></ProductForm>
                )
            }

            <br></br>
            <Link href={`/products/${id}`} className="textLink">Back to details</Link>
        </>
    )
}
