"use client"

import { motion } from "motion/react"

interface StockBarProps {
    stock: number
}

export default function StockBar({ stock }: StockBarProps) {
    return (
        <div className="h-2 overflow-hidden rounded-sm bg-stone-200 dark:bg-stone-700" aria-hidden="true">
            <motion.div
                className={`h-full origin-left ${stock < 10 ? "bg-red-600 dark:bg-red-400" : "bg-brand dark:bg-emerald-400"}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: Math.min(stock, 100) / 100 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
            ></motion.div>
        </div>
    )
}
