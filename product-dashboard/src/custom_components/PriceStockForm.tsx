"use client"

import { useState } from "react"
import axios from "axios"
import type { Product } from "@/types/product"
import { getErrorMessages } from "@/lib/getErrorMessages"
import ErrorMessage from "./ErrorMessage"

interface PriceStockFormProps {
    product: Product,
    onUpdated: () => void,
}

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

    return (
        <form noValidate className="formBox" onSubmit={(e) => {
            e.preventDefault()
            updatePriceStock()
        }}>
            <h2 className="sectionTitle">Update price and stock</h2>

            <ErrorMessage messages={errors}></ErrorMessage>

            <label htmlFor="newPrice" className="inputLabel">Price</label>
            <input className="inputBox" type="number" step="0.01" id="newPrice" name="newPrice" autoComplete="off" value={price} onChange={(e) => setPrice(e.target.value)}></input>
            <br></br>
            <br></br>

            <label htmlFor="newStock" className="inputLabel">Stock</label>
            <input className="inputBox" type="number" id="newStock" name="newStock" autoComplete="off" value={stock} onChange={(e) => setStock(e.target.value)}></input>
            <br></br>
            <br></br>

            <button className="button mainButton" type="submit" disabled={saving}>{saving ? "Updating..." : "Update"}</button>
        </form>
    )
}
