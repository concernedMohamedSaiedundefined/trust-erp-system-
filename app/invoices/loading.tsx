export default function InvoicesLoading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Skeleton */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-slate-200 rounded-md animate-pulse"></div>
            <div>
              <div className="w-64 h-8 bg-slate-200 rounded animate-pulse mb-2"></div>
              <div className="w-48 h-4 bg-slate-200 rounded animate-pulse"></div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-20 h-10 bg-slate-200 rounded animate-pulse"></div>
            <div className="w-32 h-10 bg-slate-200 rounded animate-pulse"></div>
          </div>
        </div>

        {/* Stats Cards Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white rounded-lg p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <div className="w-24 h-4 bg-slate-200 rounded animate-pulse mb-2"></div>
                  <div className="w-16 h-6 bg-slate-200 rounded animate-pulse"></div>
                </div>
                <div className="w-8 h-8 bg-slate-200 rounded animate-pulse"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Table Skeleton */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b">
            <div className="w-48 h-6 bg-slate-200 rounded animate-pulse mb-2"></div>
            <div className="w-64 h-4 bg-slate-200 rounded animate-pulse"></div>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex items-center space-x-4">
                  <div className="w-32 h-4 bg-slate-200 rounded animate-pulse"></div>
                  <div className="w-24 h-4 bg-slate-200 rounded animate-pulse"></div>
                  <div className="w-20 h-4 bg-slate-200 rounded animate-pulse"></div>
                  <div className="w-28 h-4 bg-slate-200 rounded animate-pulse"></div>
                  <div className="w-16 h-4 bg-slate-200 rounded animate-pulse"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
