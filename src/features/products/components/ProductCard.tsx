import { Link, useLocation } from "react-router-dom";
import type { Product } from "../types/product";
import { formatPrice, truncateDescription } from "../utils/products";
import { FavoriteButton } from "../../favorites/components/FavoriteButton";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const location = useLocation();

  return (
    <article className="flex min-h-full flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-700 dark:bg-slate-800">
      <Link
        className="block bg-slate-100 focus-ring dark:bg-slate-700"
        to={`/products/${product.id}${location.search}`}
      >
        <img className="block h-56 w-full object-contain p-5" src={product.thumbnail} alt={product.title} loading="lazy" />
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <p className="m-0 text-xs font-bold uppercase text-slate-500 dark:text-slate-300">{product.category}</p>
          <h2 className="m-0 text-lg font-extrabold leading-tight">
            <Link className="focus-ring" to={`/products/${product.id}${location.search}`}>
              {product.title}
            </Link>
          </h2>
        </div>
        <p className="m-0 line-clamp-3 text-slate-600 dark:text-slate-300">{truncateDescription(product.description)}</p>
        <div className="mt-auto flex items-center justify-between pt-1">
          <strong className="text-lg">{formatPrice(product.price)}</strong>
          <span className="rounded-full bg-amber-100 px-2.5 py-1 font-bold text-amber-900 dark:bg-amber-950 dark:text-amber-200" aria-label={`Rating ${product.rating} out of 5`}>
            {product.rating.toFixed(1)}
          </span>
        </div>
        <FavoriteButton productId={product.id} />
      </div>
    </article>
  );
}
