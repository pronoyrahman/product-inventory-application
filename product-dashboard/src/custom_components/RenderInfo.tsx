interface RenderInfoProps {
    label: string
}

export default function RenderInfo({ label }: RenderInfoProps) {
    const time = new Date().toLocaleTimeString()

    return (
        <div className="mt-4 rounded-md border border-stone-300 bg-white dark:border-stone-700 dark:bg-stone-900 px-4 py-3 text-sm">
            <p><b>{label}:</b> {time}</p>
        </div>
    )
}
