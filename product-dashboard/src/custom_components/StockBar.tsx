"use client"

import { motion } from "motion/react"

interface StockBarProps {
    stock: number
}

export default function StockBar({ stock }: StockBarProps) {
    return (
        <div className="stockBar" aria-hidden="true">
            <motion.div
                className={stock < 10 ? "stockFill stockFillLow" : "stockFill"}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: Math.min(stock, 100) / 100 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
            ></motion.div>
        </div>
    )
}
