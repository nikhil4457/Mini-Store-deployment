import { Request } from "express";
import { ProductFilters, ProductSort } from "../types/api";
import { AppError } from "../utils/httpError";

const SORT_OPTIONS: ProductSort[] = [
  "price-asc",
  "price-desc",
  "rating",
  "name-asc",
];

// Query values can be string | string[] | object | undefined. Accept only a non-empty string.
function readString(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return trimmed === "" ? undefined : trimmed;
}

export function parseProductQuery(query: Request["query"]): ProductFilters {
  const errors: Record<string, string> = {};
  const filters: ProductFilters = {};

  const readNumber = (
    field: "minPrice" | "maxPrice" | "minRating",
    max?: number,
  ) => {
    const raw = readString(query[field]);
    if (raw === undefined) return;
    const num = Number(raw);
    if (!Number.isFinite(num) || num < 0 || (max !== undefined && num > max)) {
      errors[field] =
        max !== undefined
          ? `${field} must be a number between 0 and ${max}`
          : `${field} must be a non-negative number`;
      return;
    }
    filters[field] = num;
  };

  filters.category = readString(query.category);
  filters.search = readString(query.search);

  readNumber("minPrice");
  readNumber("maxPrice");
  readNumber("minRating", 5);

  if (
    filters.minPrice !== undefined &&
    filters.maxPrice !== undefined &&
    filters.minPrice > filters.maxPrice
  ) {
    errors.minPrice = "minPrice cannot be greater than maxPrice";
  }

  const inStock = readString(query.inStock);
  if (inStock !== undefined) {
    if (inStock === "true") filters.inStock = true;
    else if (inStock !== "false")
      errors.inStock = "inStock must be true or false";
  }

  const sort = readString(query.sort);
  if (sort !== undefined) {
    if (SORT_OPTIONS.includes(sort as ProductSort))
      filters.sort = sort as ProductSort;
    else errors.sort = `sort must be one of: ${SORT_OPTIONS.join(", ")}`;
  }

  if (Object.keys(errors).length > 0) {
    throw new AppError(400, "Invalid filter values", errors);
  }
  return filters;
}
