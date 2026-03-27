export default function HomeLoading() {
  return (
    <div className="min-h-screen bg-surface-50 dark:bg-surface-900">
      {/* Header Skeleton */}
      <div className="h-16 border-b border-surface-200 dark:border-surface-700 bg-white/50 dark:bg-surface-800/50 animate-pulse" />
      
      <div className="flex">
        {/* Sidebar Skeleton */}
        <div className="hidden lg:block w-64 min-h-screen bg-white/50 dark:bg-surface-800/50 animate-pulse" />
        
        <main className="flex-1 p-6 lg:p-8">
          <div className="max-w-6xl mx-auto space-y-8">
            {/* Welcome Section Skeleton */}
            <div className="space-y-2">
              <div className="h-10 w-64 bg-surface-200 dark:bg-surface-700 rounded-lg animate-pulse" />
              <div className="h-5 w-48 bg-surface-200 dark:bg-surface-700 rounded-lg animate-pulse" />
            </div>

            {/* Streak Display Skeleton */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-24 bg-surface-200 dark:bg-surface-700 rounded-xl animate-pulse" />
              ))}
            </div>

            {/* Mood Selector Skeleton */}
            <div className="space-y-4">
              <div className="h-6 w-32 bg-surface-200 dark:bg-surface-700 rounded-lg animate-pulse" />
              <div className="flex gap-3">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                  <div key={i} className="w-14 h-14 bg-surface-200 dark:bg-surface-700 rounded-full animate-pulse" />
                ))}
              </div>
            </div>

            {/* Main Content Grid Skeleton */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 h-96 bg-surface-200 dark:bg-surface-700 rounded-xl animate-pulse" />
              <div className="space-y-6">
                <div className="h-64 bg-surface-200 dark:bg-surface-700 rounded-xl animate-pulse" />
                <div className="h-32 bg-surface-200 dark:bg-surface-700 rounded-xl animate-pulse" />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
