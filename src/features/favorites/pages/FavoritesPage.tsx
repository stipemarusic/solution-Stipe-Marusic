import { useQueries } from "@tanstack/react-query";
import { useFavorites } from "../context/FavoritesContext";
import { ProductCard } from "../../products/components/ProductCard";
import { getProduct } from "../../products/api/products";
import { AppShell } from "../../../shared/components/AppShell";
import { EmptyState } from "../../../shared/components/EmptyState";
import { ErrorState } from "../../../shared/components/ErrorState";
import { LoadingGrid } from "../../../shared/components/LoadingGrid";

export function FavoritesPage() {
  const { favoriteIds } = useFavorites();
  const favoriteQueries = useQueries({
    queries: favoriteIds.map((id) => ({
      queryKey: ["product", String(id)],
      queryFn: ({ signal }: { signal: AbortSignal }) => getProduct(String(id), signal)
    }))
  });
  const isLoading = favoriteQueries.some((query) => query.isLoading);
  const error = favoriteQueries.find((query) => query.error)?.error;
  const products = favoriteQueries.flatMap((query) => (query.data ? [query.data] : []));

  return (
    <AppShell>
      <section className="my-4 text-slate-600 dark:text-slate-300" aria-live="polite">
        <p>
          Saved products: <strong>{products.length}</strong>
        </p>
      </section>

      {favoriteIds.length === 0 ? (
        <EmptyState title="No favorites yet" message="Save products from the catalog to see them here." />
      ) : null}
      {isLoading ? <LoadingGrid /> : null}
      {error ? (
        <ErrorState message={error instanceof Error ? error.message : "Unable to load favorite products."} />
      ) : null}
      {!isLoading && !error && products.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard product={product} key={product.id} />
          ))}
        </div>
      ) : null}
    </AppShell>
  );
}
