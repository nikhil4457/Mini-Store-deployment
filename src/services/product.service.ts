import fs from "fs";
import path from "path";
import { Product } from "../types/models";
import { ProductFilters } from "../types/api";

// Works from both src/ (tsx) and dist/ (compiled): both sit one level below server/
const DATA_FILE = path.resolve(__dirname, "../../data/products.json");

// Loaded once at startup. If the JSON is malformed, the server fails fast.
const products: Product[] = JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));

export function listProducts(filters: ProductFilters): Product[] {
  const search = filters.search?.toLowerCase();
  const category = filters.category?.toLowerCase();

  const result = products.filter((p) => {
    if (category && p.category.toLowerCase() !== category) return false;
    if (filters.minPrice !== undefined && p.price < filters.minPrice)
      return false;
    if (filters.maxPrice !== undefined && p.price > filters.maxPrice)
      return false;
    if (filters.minRating !== undefined && p.rating < filters.minRating)
      return false;
    if (filters.inStock && p.stock <= 0) return false;
    if (search) {
      const haystack = [p.name, p.description, p.category, p.brand, ...p.tags]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(search)) return false;
    }
    return true;
  });

  switch (filters.sort) {
    case "price-asc":
      result.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      result.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      result.sort((a, b) => b.rating - a.rating);
      break;
    case "name-asc":
      result.sort((a, b) => a.name.localeCompare(b.name));
      break;
  }
  return result;
}

export function findProductById(id: number): Product | undefined {
  return products.find((p) => p.id === id);
}

export function listCategories(): { name: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const p of products) {
    counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
  }
  return [...counts].map(([name, count]) => ({ name, count }));
}

// Called when an order is placed. Stock lives in memory, so it resets when the server restarts.
export function reduceStock(productId: number, quantity: number): void {
  const product = products.find((p) => p.id === productId);
  if (product) product.stock -= quantity;
}
