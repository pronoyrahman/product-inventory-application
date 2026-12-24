import type { Product } from "@/types/product"

interface ProductNamesProps {
    products: Product[]
}

export default function ProductNames({ products }: ProductNamesProps) {
    return (
        <ul className="mt-6 divide-y divide-stone-300 rounded-md border border-stone-300 bg-white dark:border-stone-700 dark:bg-stone-900 dark:divide-stone-700">
            {
                products.map((p) => (
                    <li key={p.id} className="px-4 py-3 wrap-anywhere">{p.name}</li>
                ))
            }
        </ul>
    )
}
