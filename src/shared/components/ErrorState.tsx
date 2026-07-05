type ErrorStateProps = {
  message: string;
  onRetry?: () => void;
};

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <section className="rounded-lg border border-red-300 bg-white p-7 text-center dark:border-red-800 dark:bg-slate-800" role="alert">
      <h2 className="m-0 text-2xl font-black">Something went wrong</h2>
      <p className="mt-3 text-slate-600 dark:text-slate-300">{message}</p>
      {onRetry ? (
        <button className="button button-primary focus-ring mt-4" type="button" onClick={onRetry}>
          Try again
        </button>
      ) : null}
    </section>
  );
}
