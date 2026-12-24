import Link from "next/link"
import type { Product } from "@/types/product"
import Button from "./Button"
import StatusPill from "./StatusPill"
import StockBar from "./StockBar"

interface ProductCardProps {
    product: Product,
    onToggle?: (id: number) => void,
    onDelete?: (id: number) => void,
}

export default function ProductCard({ product, onToggle, onDelete }: ProductCardProps) {
    return (
        <div className={`flex w-full flex-col gap-3 rounded-md border border-stone-300 bg-white p-5 shadow-sm transition-opacity dark:border-stone-700 dark:bg-stone-900 ${product.isActive ? "" : "opacity-60"}`}>
            <h2 className="text-lg font-bold wrap-anywhere">{product.name}</h2>
            <p className="text-sm text-stone-600 dark:text-stone-300">{product.category}</p>

            <p className="self-start rounded-sm bg-label px-3 py-1 text-2xl font-extrabold tracking-tight text-stone-900 tabular-nums">${Number(product.price).toFixed(2)}</p>

            <p className="text-sm">Stock: {product.stock}</p>
            <StockBar stock={product.stock}></StockBar>

            <p className="text-sm text-stone-600 wrap-anywhere dark:text-stone-300">{product.description ? product.description : "No description"}</p>

            <StatusPill isActive={product.isActive} stock={product.stock}></StatusPill>

            <Link href={`/products/${product.id}`} className="mt-auto self-start text-sm font-bold text-brand underline underline-offset-4 hover:text-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:text-emerald-300 dark:hover:text-emerald-200">View details</Link>

            {
                onToggle && onDelete && (
                    <div className="flex flex-wrap gap-2 border-t border-dashed border-stone-300 pt-3 dark:border-stone-700">
                        <Button variant="secondary" onClick={() => onToggle(product.id)}>Toggle Active</Button>
                        <Button variant="danger" onClick={() => onDelete(product.id)}>Delete</Button>
                    </div>
                )
            }
        </div>
    )
}
