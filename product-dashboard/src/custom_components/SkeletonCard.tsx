export default function SkeletonCard() {
    return (
        <div className="animate-pulse rounded-md border border-stone-300 bg-white p-5 dark:border-stone-700 dark:bg-stone-900">
            <div className="h-5 w-2/3 rounded bg-stone-300 dark:bg-stone-700"></div>
            <div className="mt-3 h-4 w-1/3 rounded bg-stone-200 dark:bg-stone-800"></div>
            <div className="mt-5 h-8 w-24 rounded bg-stone-300 dark:bg-stone-700"></div>
            <div className="mt-5 h-2 w-full rounded bg-stone-200 dark:bg-stone-800"></div>
            <div className="mt-4 h-4 w-5/6 rounded bg-stone-200 dark:bg-stone-800"></div>
            <div className="mt-6 h-9 w-28 rounded bg-stone-300 dark:bg-stone-700"></div>
        </div>
    )
}