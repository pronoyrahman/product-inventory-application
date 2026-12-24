"use client"

import { motion } from "motion/react"

interface ErrorMessageProps {
    messages: string[]
}

export default function ErrorMessage({ messages }: ErrorMessageProps) {
    if (messages.length === 0) {
        return null
    }

    return (
        <motion.div
            key={messages.join()}
            className="my-4 rounded border-l-4 border-red-700 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-400 dark:bg-red-950 dark:text-red-100"
            role="alert"
            initial={{ x: 0 }}
            animate={{ x: [0, -8, 8, -4, 4, 0] }}
            transition={{ duration: 0.35 }}
        >
            {
                messages.map((message, index) => (
                    <p key={index}>{message}</p>
                ))
            }
        </motion.div>
    )
}
