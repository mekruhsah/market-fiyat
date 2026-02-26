/**
 * Skeleton loading cards for product results.
 */
export default function SkeletonCard({ count = 6 }) {
    return (
        <>
            {Array.from({ length: count }).map((_, i) => (
                <div
                    key={i}
                    className="relative bg-surface-800/50 border border-white/5 rounded-2xl overflow-hidden"
                    style={{ animationDelay: `${i * 100}ms` }}
                >
                    {/* Top accent line skeleton */}
                    <div className="absolute top-0 left-0 right-0 h-0.5 skeleton" />

                    <div className="p-5">
                        <div className="flex gap-4">
                            {/* Image skeleton */}
                            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl skeleton flex-shrink-0" />

                            {/* Text skeleton */}
                            <div className="flex-1 space-y-3">
                                <div className="w-20 h-6 skeleton rounded-lg" />
                                <div className="w-full h-4 skeleton" />
                                <div className="w-3/4 h-4 skeleton" />
                                <div className="w-16 h-3 skeleton" />
                            </div>

                            {/* Price skeleton */}
                            <div className="flex-shrink-0 space-y-2">
                                <div className="w-20 h-8 skeleton rounded-lg ml-auto" />
                                <div className="w-16 h-3 skeleton ml-auto" />
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </>
    );
}
