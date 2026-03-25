export default function SettingsLoading() {
  return (
    <div className="max-w-4xl p-8 space-y-8">
      <div className="space-y-2">
        <div className="h-8 w-32 bg-muted rounded-md animate-pulse" />
        <div className="h-4 w-64 bg-muted/50 rounded-md animate-pulse" />
      </div>

      <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
        <div className="p-8 space-y-8 border-b">
          <div className="space-y-2">
            <div className="h-6 w-24 bg-muted rounded-md animate-pulse" />
            <div className="h-4 w-56 bg-muted/50 rounded-md animate-pulse" />
          </div>
          <div className="flex flex-col md:flex-row gap-8">
            <div className="w-24 h-24 rounded-full bg-muted animate-pulse" />
            <div className="flex-1 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="h-10 bg-muted/50 rounded-md animate-pulse" />
                <div className="h-10 bg-muted/50 rounded-md animate-pulse" />
              </div>
              <div className="h-10 bg-muted/50 rounded-md animate-pulse" />
              <div className="h-10 w-32 bg-muted rounded-md animate-pulse" />
            </div>
          </div>
        </div>

        <div className="p-8 space-y-6 border-b">
          <div className="space-y-2">
            <div className="h-6 w-32 bg-muted rounded-md animate-pulse" />
            <div className="h-4 w-56 bg-muted/50 rounded-md animate-pulse" />
          </div>
          <div className="h-24 bg-muted/30 rounded-xl animate-pulse" />
        </div>

        <div className="p-8 space-y-4">
          <div className="h-6 w-28 bg-muted rounded-md animate-pulse" />
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 bg-muted/30 rounded-lg animate-pulse" />
          ))}
        </div>
      </div>
    </div>
  );
}
