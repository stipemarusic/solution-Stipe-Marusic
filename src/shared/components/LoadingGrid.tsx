export function LoadingGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3" aria-label="Loading products">
      {Array.from({ length: 8 }, (_, index) => (
        <article className="grid gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800" key={index}>
          <div className="h-56 animate-pulse rounded-md bg-slate-200 dark:bg-slate-700" />
          <div className="h-4 animate-pulse rounded-md bg-slate-200 dark:bg-slate-700" />
          <div className="h-4 w-2/3 animate-pulse rounded-md bg-slate-200 dark:bg-slate-700" />
          <div className="h-4 animate-pulse rounded-md bg-slate-200 dark:bg-slate-700" />
        </article>
      ))}
    </div>
  );
}
