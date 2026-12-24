"use client"

import { AnimatePresence, motion } from "motion/react"
import type { Product } from "@/types/product"
import ProductCard from "./ProductCard"

interface ProductGridProps {
    products: Product[],
    onToggle?: (id: number) => void,
    onDelete?: (id: number) => void,
}

export default function ProductGrid({ products, onToggle, onDelete }: ProductGridProps) {
    return (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            <AnimatePresence mode="popLayout">
                {
                    products.map((p, index) => (
                        <motion.div
                            key={p.id}
                            layout
                            className="flex min-w-0"
                            initial={{ opacity: 0, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.2 } }}
                            transition={{
                                duration: 0.25,
                                delay: Math.min(index, 8) * 0.04,
                                layout: { duration: 0.3, ease: "easeInOut" },
                            }}
                        >
                            <ProductCard product={p} onToggle={onToggle} onDelete={onDelete}></ProductCard>
                        </motion.div>
                    ))
                }
            </AnimatePresence>
        </div>
    )
}
