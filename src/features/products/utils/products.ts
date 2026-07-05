import type { Product } from "../types/product";

export function truncateDescription(description: string, maxLength = 100): string {
  if (description.length <= maxLength) {
    return description;
  }

  return `${description.slice(0, maxLength).trim()}...`;
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(price);
}

export function filterProducts(
  products: Product[],
  category: string,
  minPrice: string,
  maxPrice: string
): Product[] {
  const min = minPrice ? Number(minPrice) : undefined;
  const max = maxPrice ? Number(maxPrice) : undefined;

  return products.filter((product) => {
    const matchesCategory = category ? product.category === category : true;
    const matchesMin = typeof min === "number" && !Number.isNaN(min) ? product.price >= min : true;
    const matchesMax = typeof max === "number" && !Number.isNaN(max) ? product.price <= max : true;

    return matchesCategory && matchesMin && matchesMax;
  });
}

export function paginateProducts(products: Product[], page: number, pageSize: number): Product[] {
  const start = (page - 1) * pageSize;
  return products.slice(start, start + pageSize);
}
