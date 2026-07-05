import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { ProductCard } from "./ProductCard";
import type { Product } from "../types/product";
import { AuthProvider } from "../../auth/context/AuthContext";
import { FavoritesProvider } from "../../favorites/context/FavoritesContext";

describe("ProductCard", () => {
  it("renders product basics and links to the details page", () => {
    render(
      <MemoryRouter initialEntries={["/products?q=phone"]}>
        <AuthProvider>
          <FavoritesProvider>
            <ProductCard product={product} />
          </FavoritesProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByRole("heading", { name: "Test Phone" })).toBeInTheDocument();
    expect(screen.getByText("$399.00")).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "Test Phone" })).toHaveLength(2);
    expect(screen.getAllByRole("link", { name: "Test Phone" })[1]).toHaveAttribute(
      "href",
      "/products/7?q=phone"
    );
  });
});

const product: Product = {
  id: 7,
  title: "Test Phone",
  description: "A reliable phone with a bright display.",
  category: "smartphones",
  price: 399,
  discountPercentage: 5,
  rating: 4.6,
  stock: 24,
  brand: "Test Brand",
  thumbnail: "https://example.com/phone.png",
  images: ["https://example.com/phone.png"]
};
