import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

export type ProductFilters = {
  query: string;
  category: string;
  minPrice: string;
  maxPrice: string;
  page: number;
};

export function useProductFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = useMemo<ProductFilters>(
    () => ({
      query: searchParams.get("q") ?? "",
      category: searchParams.get("category") ?? "",
      minPrice: searchParams.get("min") ?? "",
      maxPrice: searchParams.get("max") ?? "",
      page: Number(searchParams.get("page") ?? "1")
    }),
    [searchParams]
  );

  function setFilter(key: keyof Omit<ProductFilters, "page">, value: string) {
    const nextParams = new URLSearchParams(searchParams);

    if (value) {
      nextParams.set(queryParamByKey[key], value);
    } else {
      nextParams.delete(queryParamByKey[key]);
    }

    nextParams.delete("page");
    setSearchParams(nextParams);
  }

  function setPage(page: number) {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set("page", String(page));
    setSearchParams(nextParams);
  }

  function clearFilters() {
    setSearchParams(new URLSearchParams());
  }

  return { filters, setFilter, setPage, clearFilters };
}

const queryParamByKey = {
  query: "q",
  category: "category",
  minPrice: "min",
  maxPrice: "max"
} satisfies Record<keyof Omit<ProductFilters, "page">, string>;
