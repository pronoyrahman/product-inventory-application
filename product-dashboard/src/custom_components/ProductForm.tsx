"use client"

import { useState } from "react"
import type { ProductFormData } from "@/types/product"
import ErrorMessage from "./ErrorMessage"

interface ProductFormProps {
    initialValues: ProductFormData,
    onSubmit: (formData: ProductFormData) => Promise<string[]>,
}

export default function ProductForm({ initialValues, onSubmit }: ProductFormProps) {
    const [formData, setFormData] = useState<ProductFormData>(initialValues)
    const [errors, setErrors] = useState<string[]>([])
    const [saving, setSaving] = useState<boolean>(false)

    async function handleSubmit() {
        setSaving(true)

        const messages = await onSubmit(formData)

        setErrors(messages)
        setSaving(false)
    }

    return (
        <form noValidate className="formBox" onSubmit={(e) => {
            e.preventDefault()
            handleSubmit()
        }}>
            <ErrorMessage messages={errors}></ErrorMessage>

            <div className="formGrid">
                <div className="fullRow">
                    <label htmlFor="name" className="inputLabel">Name</label>
                    <input className="inputBox" type="text" id="name" name="name" autoComplete="off" value={formData.name} onChange={(e) => {
                        setFormData({
                            ...formData,
                            name: e.target.value,
                        })
                    }}></input>
                </div>

                <div className="fullRow">
                    <label htmlFor="description" className="inputLabel">Description (optional)</label>
                    <textarea className="inputBox" rows={3} id="description" name="description" autoComplete="off" value={formData.description} onChange={(e) => {
                        setFormData({
                            ...formData,
                            description: e.target.value,
                        })
                    }}></textarea>
                </div>

                <div>
                    <label htmlFor="price" className="inputLabel">Price</label>
                    <input className="inputBox" type="number" step="0.01" id="price" name="price" autoComplete="off" value={formData.price} onChange={(e) => {
                        setFormData({
                            ...formData,
                            price: e.target.value,
                        })
                    }}></input>
                </div>

                <div>
                    <label htmlFor="stock" className="inputLabel">Stock (optional)</label>
                    <input className="inputBox" type="number" id="stock" name="stock" autoComplete="off" value={formData.stock} onChange={(e) => {
                        setFormData({
                            ...formData,
                            stock: e.target.value,
                        })
                    }}></input>
                </div>

                <div className="fullRow">
                    <label htmlFor="category" className="inputLabel">Category</label>
                    <input className="inputBox" type="text" id="category" name="category" autoComplete="off" value={formData.category} onChange={(e) => {
                        setFormData({
                            ...formData,
                            category: e.target.value,
                        })
                    }}></input>
                </div>

                <label htmlFor="isActive" className="checkRow fullRow">
                    <input type="checkbox" id="isActive" name="isActive" checked={formData.isActive} onChange={(e) => {
                        setFormData({
                            ...formData,
                            isActive: e.target.checked,
                        })
                    }}></input>
                    Active
                </label>
            </div>

            <button className="button mainButton" type="submit" disabled={saving}>{saving ? "Saving..." : "Save Product"}</button>
        </form>
    )
}
