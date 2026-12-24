import Link from "next/link"
import type { Product } from "@/types/product"
import ChangeText from "./ChangeText"
import StockBar from "./StockBar"
import styles from "./ProductCard.module.css"

interface ProductCardProps {
    product: Product,
    onToggle?: (id: number) => void,
    onDelete?: (id: number) => void,
}

export default function ProductCard({ product, onToggle, onDelete }: ProductCardProps) {
    return (
        <div className={styles.card}>
            <h2 className={styles.title}>{product.name}</h2>
            <p className={styles.muted}>{product.category}</p>

            <p className="priceLabel">${Number(product.price).toFixed(2)}</p>

            <p>Stock: {product.stock}</p>
            <StockBar stock={product.stock}></StockBar>

            <p className={styles.muted}>{product.description ? product.description : "No description"}</p>

            <p className={product.isActive ? "status statusActive" : "status"}>
                <ChangeText text={product.isActive ? "Active" : "Inactive"}></ChangeText>
            </p>

            <Link href={`/products/${product.id}`} className={styles.link}>View details</Link>

            {
                onToggle && onDelete && (
                    <div className={styles.actions}>
                        <button className="button" type="button" onClick={() => onToggle(product.id)}>Toggle Active</button>
                        <button className="button dangerButton" type="button" onClick={() => onDelete(product.id)}>Delete</button>
                    </div>
                )
            }
        </div>
    )
}
