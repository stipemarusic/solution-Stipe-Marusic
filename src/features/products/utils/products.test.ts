import { describe, expect, it } from "vitest";
import type { Product } from "../types/product";
import { filterProducts, formatPrice, paginateProducts, truncateDescription } from "./products";

const products: Product[] = [
  createProduct({ id: 1, title: "Phone", category: "smartphones", price: 599 }),
  createProduct({ id: 2, title: "Laptop", category: "laptops", price: 1299 }),
  createProduct({ id: 3, title: "Fragrance", category: "fragrances", price: 49 })
];

describe("product utilities", () => {
  it("truncates long descriptions", () => {
    expect(truncateDescription("A".repeat(105), 100)).toHaveLength(103);
  });

  it("formats prices as USD", () => {
    expect(formatPrice(1299)).toBe("$1,299.00");
  });

  it("filters by category and price range", () => {
    expect(filterProducts(products, "laptops", "1000", "1500")).toEqual([products[1]]);
  });

  it("paginates products", () => {
    expect(paginateProducts(products, 2, 2)).toEqual([products[2]]);
  });
});

function createProduct(overrides: Pick<Product, "id" | "title" | "category" | "price">): Product {
  return {
    description: `${overrides.title} description`,
    discountPercentage: 0,
    images: [],
    rating: 4.5,
    stock: 10,
    thumbnail: "",
    ...overrides
  };
}
