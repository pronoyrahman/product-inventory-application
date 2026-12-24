import ProductDetails from "@/custom_components/ProductDetails"

export const instant = false

export default async function ProductDetailsPage({ params }: {
    params: Promise<{
        id: string,
    }>
}) {
    const { id } = await params

    return (
        <ProductDetails id={id}></ProductDetails>
    )
}
