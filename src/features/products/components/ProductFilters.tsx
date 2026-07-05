import type { ChangeEvent } from "react";
import type { Category } from "../types/product";
import type { ProductFilters as ProductFiltersType } from "../hooks/useProductFilters";

type ProductFiltersProps = {
  categories: Category[];
  filters: ProductFiltersType;
  draftQuery: string;
  onDraftQueryChange: (value: string) => void;
  onFilterChange: (key: "category" | "minPrice" | "maxPrice", value: string) => void;
  onClear: () => void;
};

export function ProductFilters({
  categories,
  filters,
  draftQuery,
  onDraftQueryChange,
  onFilterChange,
  onClear
}: ProductFiltersProps) {
  function handleNumberChange(key: "minPrice" | "maxPrice", event: ChangeEvent<HTMLInputElement>) {
    onFilterChange(key, event.target.value);
  }

  return (
    <section
      className="mb-5 grid grid-cols-1 items-end gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800 md:grid-cols-5"
      aria-label="Product filters"
    >
      <label className="field">
        <span>Search</span>
        <input
          className="focus-ring"
          type="search"
          value={draftQuery}
          placeholder="Search by product name"
          onChange={(event) => onDraftQueryChange(event.target.value)}
        />
      </label>

      <label className="field">
        <span>Category</span>
        <select className="focus-ring" value={filters.category} onChange={(event) => onFilterChange("category", event.target.value)}>
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category.slug} value={category.slug}>
              {category.name}
            </option>
          ))}
        </select>
      </label>

      <label className="field">
        <span>Min price</span>
        <input
          className="focus-ring"
          min="0"
          type="number"
          inputMode="decimal"
          value={filters.minPrice}
          onChange={(event) => handleNumberChange("minPrice", event)}
        />
      </label>

      <label className="field">
        <span>Max price</span>
        <input
          className="focus-ring"
          min="0"
          type="number"
          inputMode="decimal"
          value={filters.maxPrice}
          onChange={(event) => handleNumberChange("maxPrice", event)}
        />
      </label>

      <button className="button button-secondary focus-ring" type="button" onClick={onClear}>
        Clear
      </button>
    </section>
  );
}
