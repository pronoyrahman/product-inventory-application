"use client"

import { useState } from "react"
import type { ProductFormData } from "@/types/product"
import Button from "./Button"
import ErrorMessage from "./ErrorMessage"

interface ProductFormProps {
    initialValues: ProductFormData,
    onSubmit: (formData: ProductFormData) => Promise<string[]>,
}

const labelStyle = "mb-1 block text-sm font-bold"
const inputStyle = "w-full rounded border bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand dark:bg-stone-950 dark:focus:ring-emerald-400"
const normalBorder = "border-stone-400 dark:border-stone-600"
const errorBorder = "border-red-600 dark:border-red-400"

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

    function getBorder(field: string) {
        return errors.some((message) => message.startsWith(field)) ? errorBorder : normalBorder
    }

    return (
        <form noValidate className="mt-6 max-w-2xl rounded-md border border-stone-300 bg-white p-5 sm:p-6 dark:border-stone-700 dark:bg-stone-900" onSubmit={(e) => {
            e.preventDefault()
            handleSubmit()
        }}>
            <ErrorMessage messages={errors}></ErrorMessage>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                    <label htmlFor="name" className={labelStyle}>Name</label>
                    <input type="text" className={`${inputStyle} ${getBorder("name")}`} id="name" name="name" autoComplete="off" value={formData.name} onChange={(e) => {
                        setFormData({
                            ...formData,
                            name: e.target.value,
                        })
                    }}></input>
                </div>

                <div className="sm:col-span-2">
                    <label htmlFor="description" className={labelStyle}>Description (optional)</label>
                    <textarea rows={3} className={`${inputStyle} ${getBorder("description")}`} id="description" name="description" autoComplete="off" value={formData.description} onChange={(e) => {
                        setFormData({
                            ...formData,
                            description: e.target.value,
                        })
                    }}></textarea>
                </div>

                <div>
                    <label htmlFor="price" className={labelStyle}>Price</label>
                    <input type="number" step="0.01" className={`${inputStyle} ${getBorder("price")}`} id="price" name="price" autoComplete="off" value={formData.price} onChange={(e) => {
                        setFormData({
                            ...formData,
                            price: e.target.value,
                        })
                    }}></input>
                </div>

                <div>
                    <label htmlFor="stock" className={labelStyle}>Stock (optional)</label>
                    <input type="number" className={`${inputStyle} ${getBorder("stock")}`} id="stock" name="stock" autoComplete="off" value={formData.stock} onChange={(e) => {
                        setFormData({
                            ...formData,
                            stock: e.target.value,
                        })
                    }}></input>
                </div>

                <div className="sm:col-span-2">
                    <label htmlFor="category" className={labelStyle}>Category</label>
                    <input type="text" className={`${inputStyle} ${getBorder("category")}`} id="category" name="category" autoComplete="off" value={formData.category} onChange={(e) => {
                        setFormData({
                            ...formData,
                            category: e.target.value,
                        })
                    }}></input>
                </div>

                <label htmlFor="isActive" className="flex items-center gap-2 text-sm font-bold sm:col-span-2">
                    <input className="size-4 accent-brand" type="checkbox" id="isActive" name="isActive" checked={formData.isActive} onChange={(e) => {
                        setFormData({
                            ...formData,
                            isActive: e.target.checked,
                        })
                    }}></input>
                    Active
                </label>
            </div>

            <Button type="submit" className="mt-6" disabled={saving}>{saving ? "Saving..." : "Save Product"}</Button>
        </form>
    )
}
