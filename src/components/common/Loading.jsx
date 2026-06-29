export const Spinner = ({ size = 28 }) => (
  <div className="flex items-center justify-center">
    <div
      className="rounded-full border-2 border-electric-500/20 border-t-electric-500 animate-spin"
      style={{ width: size, height: size }}
    />
  </div>
);

export const PageLoading = () => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <Spinner size={36} />
  </div>
);

export const CardSkeleton = () => (
  <div className="card-surface overflow-hidden animate-pulse">
    <div className="aspect-[4/3] bg-ink/5 dark:bg-white/5" />
    <div className="p-5 space-y-3">
      <div className="h-4 w-2/3 bg-ink/10 dark:bg-white/10 rounded" />
      <div className="h-3 w-1/2 bg-ink/10 dark:bg-white/10 rounded" />
      <div className="h-3 w-1/3 bg-ink/10 dark:bg-white/10 rounded" />
    </div>
  </div>
);

export const CardGridSkeleton = ({ count = 6 }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    {Array.from({ length: count }).map((_, i) => (
      <CardSkeleton key={i} />
    ))}
  </div>
);

const Loading = PageLoading;
export default Loading;
