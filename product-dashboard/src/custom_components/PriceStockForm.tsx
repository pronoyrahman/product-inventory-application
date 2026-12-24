"use client"

import { useState } from "react"
import axios from "axios"
import type { Product } from "@/types/product"
import { getErrorMessages } from "@/lib/getErrorMessages"
import Button from "./Button"
import ErrorMessage from "./ErrorMessage"

interface PriceStockFormProps {
    product: Product,
    onUpdated: () => void,
}

const labelStyle = "mb-1 block text-sm font-bold"
const inputStyle = "w-full rounded border bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand dark:bg-stone-950 dark:focus:ring-emerald-400"
const normalBorder = "border-stone-400 dark:border-stone-600"
const errorBorder = "border-red-600 dark:border-red-400"

export default function PriceStockForm({ product, onUpdated }: PriceStockFormProps) {
    const [price, setPrice] = useState<string>(String(product.price))
    const [stock, setStock] = useState<string>(String(product.stock))
    const [errors, setErrors] = useState<string[]>([])
    const [saving, setSaving] = useState<boolean>(false)

    async function updatePriceStock() {
        const emptyErrors: string[] = []

        if (price === "") {
            emptyErrors.push("price should not be empty")
        }

        if (stock === "") {
            emptyErrors.push("stock should not be empty")
        }

        if (emptyErrors.length > 0) {
            setErrors(emptyErrors)
            return
        }

        setSaving(true)

        try {
            await axios.patch(`http://localhost:4000/products/${product.id}`, {
                price: Number(price),
                stock: Number(stock),
            })

            setErrors([])
            onUpdated()
        } catch (error) {
            setErrors(getErrorMessages(error))
        }

        setSaving(false)
    }

    function getBorder(field: string) {
        return errors.some((message) => message.startsWith(field)) ? errorBorder : normalBorder
    }

    return (
        <form noValidate className="rounded-md border border-stone-300 bg-white p-5 sm:p-6 dark:border-stone-700 dark:bg-stone-900" onSubmit={(e) => {
            e.preventDefault()
            updatePriceStock()
        }}>
            <h2 className="text-lg font-bold">Update price and stock</h2>

            <ErrorMessage messages={errors}></ErrorMessage>

            <div className="mt-4">
                <label htmlFor="newPrice" className={labelStyle}>Price</label>
                <input className={`${inputStyle} ${getBorder("price")}`} type="number" step="0.01" id="newPrice" name="newPrice" autoComplete="off" value={price} onChange={(e) => setPrice(e.target.value)}></input>
            </div>

            <div className="mt-4">
                <label htmlFor="newStock" className={labelStyle}>Stock</label>
                <input className={`${inputStyle} ${getBorder("stock")}`} type="number" id="newStock" name="newStock" autoComplete="off" value={stock} onChange={(e) => setStock(e.target.value)}></input>
            </div>

            <Button type="submit" className="mt-6" disabled={saving}>{saving ? "Updating..." : "Update"}</Button>
        </form>
    )
}
