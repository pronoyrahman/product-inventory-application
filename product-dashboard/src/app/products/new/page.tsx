"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import axios from "axios"
import type { CreateProductBody, ProductFormData, ProductResponse } from "@/types/product"
import { getErrorMessages } from "@/lib/getErrorMessages"
import ProductForm from "@/custom_components/ProductForm"

const emptyProduct: ProductFormData = {
    name: "",
    description: "",
    price: "",
    stock: "",
    category: "",
    isActive: true,
}

export default function NewProductPage() {
    const router = useRouter()
    const [formKey, setFormKey] = useState<number>(0)

    async function createProduct(formData: ProductFormData) {
        const body: CreateProductBody = {
            name: formData.name,
            price: Number(formData.price),
            category: formData.category,
            isActive: formData.isActive,
        }

        if (formData.description !== "") {
            body.description = formData.description
        }

        if (formData.stock !== "") {
            body.stock = Number(formData.stock)
        }

        try {
            await axios.post<ProductResponse>("http://localhost:4000/products", body)
            setFormKey(formKey + 1)
            router.push("/products")

            return []
        } catch (error) {
            return getErrorMessages(error)
        }
    }

    return (
        <>
            <h1>Add Product</h1>
            <ProductForm key={formKey} initialValues={emptyProduct} onSubmit={createProduct}></ProductForm>
            <br></br>
            <Link href="/products" className="textLink">Back to products</Link>
        </>
    )
}
