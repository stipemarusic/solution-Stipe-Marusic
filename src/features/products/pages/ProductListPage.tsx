import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { ProductCard } from "../components/ProductCard";
import { ProductFilters } from "../components/ProductFilters";
import { getCategories, getProducts, searchProducts } from "../api/products";
import { useProductFilters } from "../hooks/useProductFilters";
import { filterProducts, paginateProducts } from "../utils/products";
import { AppShell } from "../../../shared/components/AppShell";
import { EmptyState } from "../../../shared/components/EmptyState";
import { ErrorState } from "../../../shared/components/ErrorState";
import { LoadingGrid } from "../../../shared/components/LoadingGrid";
import { Pagination } from "../../../shared/components/Pagination";
import { useDebounce } from "../../../shared/hooks/useDebounce";

const PAGE_SIZE = 12;

export function ProductListPage() {
  const { filters, setFilter, setPage, clearFilters } = useProductFilters();
  const [draftQuery, setDraftQuery] = useState(filters.query);
  const debouncedQuery = useDebounce(draftQuery);
  const productsQuery = useQuery({
    queryKey: ["products", filters.query],
    queryFn: ({ signal }) => (filters.query ? searchProducts(filters.query, signal) : getProducts(signal))
  });
  const categoriesQuery = useQuery({
    queryKey: ["categories"],
    queryFn: ({ signal }) => getCategories(signal)
  });

  useEffect(() => {
    setDraftQuery(filters.query);
  }, [filters.query]);

  useEffect(() => {
    if (debouncedQuery !== filters.query) {
      setFilter("query", debouncedQuery);
    }
  }, [debouncedQuery, filters.query, setFilter]);

  const products = productsQuery.data?.products ?? [];
  const categories = categoriesQuery.data ?? [];
  const isLoading = productsQuery.isLoading || categoriesQuery.isLoading;
  const error = productsQuery.error ?? categoriesQuery.error;

  const filteredProducts = useMemo(
    () => filterProducts(products, filters.category, filters.minPrice, filters.maxPrice),
    [filters.category, filters.maxPrice, filters.minPrice, products]
  );
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const currentPage = Math.min(Math.max(filters.page, 1), totalPages);
  const visibleProducts = paginateProducts(filteredProducts, currentPage, PAGE_SIZE);

  return (
    <AppShell>
      <ProductFilters
        categories={categories}
        filters={filters}
        draftQuery={draftQuery}
        onDraftQueryChange={setDraftQuery}
        onFilterChange={setFilter}
        onClear={() => {
          setDraftQuery("");
          clearFilters();
        }}
      />

      <section className="mb-5 text-slate-600 dark:text-slate-300" aria-live="polite">
        <p>
          Showing <strong>{visibleProducts.length}</strong> of <strong>{filteredProducts.length}</strong> products
        </p>
      </section>

      {isLoading ? <LoadingGrid /> : null}
      {error ? (
        <ErrorState
          message={error instanceof Error ? error.message : "Unable to load products."}
          onRetry={() => {
            void productsQuery.refetch();
            void categoriesQuery.refetch();
          }}
        />
      ) : null}
      {!isLoading && !error && visibleProducts.length === 0 ? (
        <EmptyState title="No products found" message="Adjust your search or filters and try again." />
      ) : null}
      {!isLoading && !error && visibleProducts.length > 0 ? (
        <>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {visibleProducts.map((product) => (
              <ProductCard product={product} key={product.id} />
            ))}
          </div>
          <Pagination page={currentPage} totalPages={totalPages} onPageChange={setPage} />
        </>
      ) : null}
    </AppShell>
  );
}
