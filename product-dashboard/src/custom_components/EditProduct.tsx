"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import axios from "axios"
import type { Product, ProductFormData, ProductResponse } from "@/types/product"
import { getErrorMessages } from "@/lib/getErrorMessages"
import ErrorMessage from "./ErrorMessage"
import ProductForm from "./ProductForm"
import SkeletonCard from "./SkeletonCard"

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
        return <SkeletonCard></SkeletonCard>
    }

    return (
        <>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Edit Product</h1>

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

            <Link href={`/products/${id}`} className="mt-6 inline-block text-sm font-bold text-brand underline underline-offset-4 hover:text-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:text-emerald-300 dark:hover:text-emerald-200">Back to details</Link>
        </>
    )
}
