"use client"

import { AnimatePresence, motion } from "motion/react"

interface ChangeTextProps {
    text: string
}

export default function ChangeText({ text }: ChangeTextProps) {
    return (
        <AnimatePresence mode="wait" initial={false}>
            <motion.span
                key={text}
                className="inline-block"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.15 }}
            >
                {text}
            </motion.span>
        </AnimatePresence>
    )
}
