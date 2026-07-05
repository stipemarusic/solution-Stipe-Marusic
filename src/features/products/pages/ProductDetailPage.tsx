import { useQuery } from "@tanstack/react-query";
import { Link, useLocation, useParams } from "react-router-dom";
import { getProduct } from "../api/products";
import { formatPrice } from "../utils/products";
import { FavoriteButton } from "../../favorites/components/FavoriteButton";
import { AppShell } from "../../../shared/components/AppShell";
import { ErrorState } from "../../../shared/components/ErrorState";

export function ProductDetailPage() {
  const { id } = useParams();
  const location = useLocation();
  const productQuery = useQuery({
    queryKey: ["product", id],
    queryFn: ({ signal }) => getProduct(id ?? "", signal),
    enabled: Boolean(id)
  });
  const product = productQuery.data;

  return (
    <AppShell>
      <Link className="mb-5 inline-flex font-extrabold text-teal-800 focus-ring dark:text-teal-300" to={`/products${location.search}`}>
        Back to products
      </Link>

      {productQuery.isLoading ? (
        <div className="rounded-lg border border-slate-200 bg-white p-7 dark:border-slate-700 dark:bg-slate-800">
          Loading product details...
        </div>
      ) : null}
      {productQuery.error ? (
        <ErrorState
          message={productQuery.error instanceof Error ? productQuery.error.message : "Unable to load product details."}
          onRetry={() => void productQuery.refetch()}
        />
      ) : null}
      {!productQuery.isLoading && !productQuery.error && product ? (
        <article className="grid gap-6 lg:grid-cols-5">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:col-span-3">
            {product.images.map((image) => (
              <img
                className="h-72 w-full rounded-lg border border-slate-200 bg-white object-contain p-5 dark:border-slate-700 dark:bg-slate-800"
                src={image}
                alt={product.title}
                key={image}
              />
            ))}
          </div>
          <div className="self-start rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800 lg:col-span-2">
            <p className="m-0 text-xs font-bold uppercase text-slate-500 dark:text-slate-300">{product.category}</p>
            <h2 className="mt-1 text-3xl font-black leading-none sm:text-5xl">{product.title}</h2>
            <p className="my-5 text-lg leading-relaxed text-slate-600 dark:text-slate-300">{product.description}</p>
            <FavoriteButton productId={product.id} />
            <dl className="mt-6 grid grid-cols-2 gap-3">
              <div className="border-t border-slate-200 pt-3 dark:border-slate-700">
                <dt className="text-xs font-extrabold uppercase text-slate-500 dark:text-slate-400">Price</dt>
                <dd className="mt-1 text-lg font-extrabold">{formatPrice(product.price)}</dd>
              </div>
              <div className="border-t border-slate-200 pt-3 dark:border-slate-700">
                <dt className="text-xs font-extrabold uppercase text-slate-500 dark:text-slate-400">Rating</dt>
                <dd className="mt-1 text-lg font-extrabold">{product.rating.toFixed(1)} / 5</dd>
              </div>
              <div className="border-t border-slate-200 pt-3 dark:border-slate-700">
                <dt className="text-xs font-extrabold uppercase text-slate-500 dark:text-slate-400">Stock</dt>
                <dd className="mt-1 text-lg font-extrabold">{product.stock}</dd>
              </div>
              {product.brand ? (
                <div className="border-t border-slate-200 pt-3 dark:border-slate-700">
                  <dt className="text-xs font-extrabold uppercase text-slate-500 dark:text-slate-400">Brand</dt>
                  <dd className="mt-1 text-lg font-extrabold">{product.brand}</dd>
                </div>
              ) : null}
            </dl>
          </div>
        </article>
      ) : null}
    </AppShell>
  );
}
