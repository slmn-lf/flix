type DetailSkeletonProps = {
  series?: boolean;
};

const DetailSkeleton = ({ series = false }: DetailSkeletonProps) => {
  return (
    <div className="min-h-screen bg-black text-white py-8 px-4 lg:px-16 animate-pulse">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <div className="w-full aspect-video rounded-lg bg-neutral-800 shadow-2xl" />
        </div>

        <div className="flex flex-wrap items-center gap-3 mb-6">
          <div className="w-20 h-9 bg-neutral-800 rounded" />
          <div className="w-28 h-9 bg-neutral-800 rounded" />
          {series && <div className="w-24 h-9 bg-neutral-800 rounded" />}
          {series && <div className="w-16 h-9 bg-neutral-800 rounded" />}
          <div className="w-20 h-9 bg-neutral-800 rounded" />
        </div>

        {series && (
          <div className="mb-8 p-4 bg-neutral-800 rounded-lg">
            <div className="h-5 w-72 bg-neutral-700 rounded mb-2" />
            <div className="h-4 w-full bg-neutral-700 rounded mb-2" />
            <div className="flex gap-4">
              <div className="h-3 w-24 bg-neutral-700 rounded" />
              <div className="h-3 w-20 bg-neutral-700 rounded" />
              <div className="h-3 w-16 bg-neutral-700 rounded" />
            </div>
          </div>
        )}

        {series && (
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2 mb-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i}>
                <div className="aspect-[2/3] bg-neutral-800 rounded-lg" />
                <div className="mt-1 h-4 bg-neutral-800 rounded" />
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-8 mb-8">
          <div className="shrink-0 w-36 sm:w-48 lg:w-64">
            <div className="aspect-[2/3] bg-neutral-800 rounded-lg" />
          </div>

          <div className="flex-1 min-w-0">
            <div className="h-8 md:h-10 lg:h-11 w-3/4 bg-neutral-800 rounded mb-2" />
            <div className="h-4 w-1/2 bg-neutral-800 rounded mb-4" />
            <div className="flex flex-wrap gap-2 mb-4">
              <div className="w-16 h-6 bg-neutral-800 rounded-full" />
              <div className="w-20 h-6 bg-neutral-800 rounded-full" />
              <div className="w-14 h-6 bg-neutral-800 rounded-full" />
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 mb-4">
              <div className="h-4 w-20 bg-neutral-800 rounded" />
              <div className="h-4 w-24 bg-neutral-800 rounded" />
              <div className="h-4 w-16 bg-neutral-800 rounded" />
            </div>
            <div className="space-y-2 mb-6">
              <div className="h-4 w-full bg-neutral-800 rounded" />
              <div className="h-4 w-5/6 bg-neutral-800 rounded" />
              <div className="h-4 w-3/4 bg-neutral-800 rounded" />
            </div>
          </div>
        </div>

        <div className="flex gap-3 mb-8">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="w-12 h-12 bg-neutral-800 rounded-full shrink-0" />
          ))}
          <div className="flex-1 space-y-2">
            <div className="h-4 w-32 bg-neutral-800 rounded" />
            <div className="h-3 w-48 bg-neutral-800 rounded" />
          </div>
        </div>
        {Array.from({ length: 2 }).map((_, i) => (
          <div key={i} className="flex gap-3 mb-4">
            <div className="w-12 h-12 bg-neutral-800 rounded-full shrink-0" />
            <div className="flex-1 space-y-2">
              <div className="h-4 w-32 bg-neutral-800 rounded" />
              <div className="h-3 w-48 bg-neutral-800 rounded" />
            </div>
          </div>
        ))}

        <div className="h-10 w-32 bg-neutral-800 rounded mb-4" />

        <div className="flex gap-2 mb-8">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="w-1/3 sm:w-1/4 md:w-1/5 lg:w-1/6 shrink-0">
              <div className="aspect-[2/3] bg-neutral-800 rounded-lg" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DetailSkeleton;
