type EmptyStateProps = {
  title: string;
  message: string;
};

export function EmptyState({ title, message }: EmptyStateProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-7 text-center dark:border-slate-700 dark:bg-slate-800" aria-live="polite">
      <h2 className="m-0 text-2xl font-black">{title}</h2>
      <p className="mt-3 text-slate-600 dark:text-slate-300">{message}</p>
    </section>
  );
}
