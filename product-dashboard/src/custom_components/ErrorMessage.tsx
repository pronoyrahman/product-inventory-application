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
            className="errorBox"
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
