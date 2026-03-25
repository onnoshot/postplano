export default function DashboardLoading() {
  return (
    <div className="p-8 space-y-8 h-full">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <div className="h-8 w-48 bg-muted rounded-md animate-pulse" />
          <div className="h-4 w-64 bg-muted/50 rounded-md animate-pulse" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-[120px] bg-white rounded-xl border p-6 flex flex-col justify-between shadow-sm">
            <div className="flex justify-between items-center">
              <div className="h-4 w-24 bg-muted/50 rounded-md animate-pulse" />
              <div className="h-4 w-4 bg-muted rounded-full animate-pulse" />
            </div>
            <div className="h-8 w-32 bg-muted rounded-md animate-pulse mt-4" />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 h-[450px] bg-white rounded-xl border shadow-sm p-6 animate-pulse">
           <div className="h-6 w-48 bg-muted rounded-md mb-2" />
           <div className="h-4 w-64 bg-muted/50 rounded-md mb-8" />
           <div className="h-[300px] w-full bg-muted/30 rounded-md" />
        </div>
        <div className="h-[450px] bg-white rounded-xl border shadow-sm p-6 animate-pulse">
           <div className="h-6 w-32 bg-muted rounded-md mb-2" />
           <div className="h-4 w-48 bg-muted/50 rounded-md mb-8" />
           <div className="h-[250px] w-[250px] bg-muted/30 rounded-full mx-auto mt-4" />
        </div>
      </div>
    </div>
  );
}
