export default function AnalyticsLoading() {
  return (
    <div className="p-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="h-8 w-48 bg-muted rounded-md animate-pulse" />
          <div className="h-4 w-64 bg-muted/50 rounded-md animate-pulse" />
        </div>
        <div className="h-10 w-72 bg-muted rounded-lg animate-pulse" />
      </div>

      <div className="flex border-b gap-2">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-10 w-24 bg-muted/50 rounded-md animate-pulse" />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-white rounded-xl border p-6 shadow-sm animate-pulse">
            <div className="h-5 w-36 bg-muted rounded-md mb-6" />
            <div className="h-[250px] bg-muted/30 rounded-md" />
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <div className="h-6 w-48 bg-muted rounded-md animate-pulse" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white rounded-xl border shadow-sm overflow-hidden animate-pulse">
              <div className="aspect-square bg-muted" />
              <div className="p-4 space-y-3">
                <div className="h-4 w-full bg-muted/50 rounded-md" />
                <div className="flex justify-between">
                  <div className="h-4 w-12 bg-muted/50 rounded-md" />
                  <div className="h-4 w-12 bg-muted/50 rounded-md" />
                  <div className="h-4 w-12 bg-muted/50 rounded-md" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
