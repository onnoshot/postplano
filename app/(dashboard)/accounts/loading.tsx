export default function AccountsLoading() {
  return (
    <div className="p-8 space-y-8">
      <div className="space-y-2">
        <div className="h-8 w-48 bg-muted rounded-md animate-pulse" />
        <div className="h-4 w-72 bg-muted/50 rounded-md animate-pulse" />
      </div>

      <div className="space-y-6">
        <div className="h-6 w-40 bg-muted rounded-md animate-pulse" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-xl border p-6 shadow-sm space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-muted rounded-lg animate-pulse" />
                  <div className="space-y-2">
                    <div className="h-4 w-28 bg-muted rounded-md animate-pulse" />
                    <div className="h-3 w-20 bg-muted/50 rounded-md animate-pulse" />
                  </div>
                </div>
                <div className="w-5 h-5 bg-muted rounded-full animate-pulse" />
              </div>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="space-y-2">
                  <div className="h-3 w-12 bg-muted/50 rounded-md animate-pulse" />
                  <div className="h-6 w-16 bg-muted rounded-md animate-pulse" />
                </div>
                <div className="space-y-2">
                  <div className="h-3 w-20 bg-muted/50 rounded-md animate-pulse" />
                  <div className="h-3 w-16 bg-muted rounded-md animate-pulse" />
                </div>
              </div>
              <div className="flex gap-2 pt-4 border-t">
                <div className="flex-1 h-9 bg-muted rounded-md animate-pulse" />
                <div className="flex-1 h-9 bg-muted rounded-md animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
