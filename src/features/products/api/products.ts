import type { Category, Product, ProductsResponse } from "../types/product";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "https://dummyjson.com";

type RawCategory = string | Category;

async function request<T>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, { signal });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export function getProducts(signal?: AbortSignal): Promise<ProductsResponse> {
  return request<ProductsResponse>("/products?limit=100", signal);
}

export function searchProducts(query: string, signal?: AbortSignal): Promise<ProductsResponse> {
  const search = encodeURIComponent(query.trim());
  return request<ProductsResponse>(`/products/search?q=${search}&limit=100`, signal);
}

export function getProduct(id: string, signal?: AbortSignal): Promise<Product> {
  return request<Product>(`/products/${id}`, signal);
}

export async function getCategories(signal?: AbortSignal): Promise<Category[]> {
  const categories = await request<RawCategory[]>("/products/categories", signal);

  return categories.map((category) => {
    if (typeof category === "string") {
      return {
        slug: category,
        name: toTitleCase(category)
      };
    }

    return category;
  });
}

function toTitleCase(value: string): string {
  return value
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}
