import { env } from "../config/env";
import { FieldErrors } from "../types/api";

function quantityError(value: unknown): string | undefined {
  if (!Number.isInteger(value)) return "Quantity must be a whole number.";
  const quantity = value as number;
  if (quantity < 1 || quantity > env.MAX_QTY_PER_ITEM) {
    return `Quantity must be between 1 and ${env.MAX_QTY_PER_ITEM}.`;
  }
  return undefined;
}

export function validateAddToCart(body: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {};

  if (!Number.isInteger(body.productId) || (body.productId as number) < 1) {
    errors.productId = "A valid product id is required.";
  }

  // quantity is optional (defaults to 1), but if it's sent it must be valid
  if (body.quantity !== undefined) {
    const error = quantityError(body.quantity);
    if (error) errors.quantity = error;
  }
  return errors;
}

export function validateUpdateQuantity(
  body: Record<string, unknown>,
): FieldErrors {
  const errors: FieldErrors = {};
  const error = quantityError(body.quantity);
  if (error) errors.quantity = error;
  return errors;
}
