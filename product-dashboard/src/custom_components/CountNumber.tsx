"use client"

import { useEffect, useState } from "react"
import { animate, useReducedMotion } from "motion/react"

interface CountNumberProps {
    value: number
}

export default function CountNumber({ value }: CountNumberProps) {
    const [number, setNumber] = useState<number>(0)
    const reduceMotion = useReducedMotion()

    useEffect(() => {
        const controls = animate(0, value, {
            duration: reduceMotion ? 0 : 0.8,
            ease: "easeOut",
            onUpdate: (latest) => setNumber(Math.round(latest)),
        })

        return () => controls.stop()
    }, [value, reduceMotion])

    return (
        <>{number}</>
    )
}
