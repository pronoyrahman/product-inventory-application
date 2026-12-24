import SkeletonCard from "./SkeletonCard"

export default function SkeletonGrid() {
    return (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6" role="status" aria-label="Loading">
            {
                [1, 2, 3, 4, 5, 6].map((number) => (
                    <SkeletonCard key={number}></SkeletonCard>
                ))
            }
        </div>
    )
}
