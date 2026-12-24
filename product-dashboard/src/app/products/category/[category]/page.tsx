import CategoryProducts from "@/custom_components/CategoryProducts"

export const instant = false

export default async function CategoryPage({ params }: {
    params: Promise<{
        category: string,
    }>
}) {
    const { category } = await params

    return (
        <CategoryProducts category={decodeURIComponent(category)}></CategoryProducts>
    )
}
