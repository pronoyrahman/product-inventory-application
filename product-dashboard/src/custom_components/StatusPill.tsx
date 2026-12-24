import ChangeText from "./ChangeText"

interface StatusPillProps {
    isActive: boolean,
    stock: number,
}

export default function StatusPill({ isActive, stock }: StatusPillProps) {
    return (
        <div className="flex flex-wrap gap-2">
            <span className={`rounded-full px-3 py-1 text-xs font-bold ${isActive ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100" : "bg-stone-200 text-stone-700 dark:bg-stone-700 dark:text-stone-100"}`}>
                <ChangeText text={isActive ? "Active" : "Inactive"}></ChangeText>
            </span>
            {
                stock < 10 && (
                    <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-800 dark:bg-red-900 dark:text-red-100">Low stock</span>
                )
            }
        </div>
    )
}