import EditProduct from "@/custom_components/EditProduct"

export const instant = false

export default async function EditProductPage({ params }: {
    params: Promise<{
        id: string,
    }>
}) {
    const { id } = await params

    return (
        <EditProduct id={id}></EditProduct>
    )
}
