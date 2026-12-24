import Link from "next/link"
import axios from "axios"
import type { Product, ProductListResponse } from "@/types/product"
import { getErrorMessages } from "@/lib/getErrorMessages"
import ErrorMessage from "@/custom_components/ErrorMessage"
import ProductNames from "@/custom_components/ProductNames"
import RenderInfo from "@/custom_components/RenderInfo"

export const instant = false

export default async function SSR() {
    let products: Product[] = []
    let errors: string[] = []

    try {
        const response = await axios.get<ProductListResponse>("http://localhost:4000/products")
        products = response.data.data
    } catch (error) {
        errors = getErrorMessages(error)
    }

    return (
        <>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">SSR: Server-Side Rendering</h1>

            <RenderInfo label="Rendered on the server at"></RenderInfo>

            <ErrorMessage messages={errors}></ErrorMessage>

            <ProductNames products={products}></ProductNames>

            <Link href="/rendering" className="mt-6 inline-block text-sm font-bold text-brand underline underline-offset-4 hover:text-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:text-emerald-300 dark:hover:text-emerald-200">Back to rendering</Link>
        </>
    )
}
