import { env } from "../config/env";
import { getCartItems, saveCartItems } from "../store/cart.store";
import { CartLine, CartView } from "../types/api";
import { Product } from "../types/models";
import { AppError } from "../utils/httpError";
import { findProductById } from "./product.service";

// Turns stored { productId, quantity } entries into a full cart with prices and totals
export function getCart(userId: string): CartView {
  const items: CartLine[] = [];

  for (const entry of getCartItems(userId)) {
    const product = findProductById(entry.productId);
    if (!product) continue; // product no longer exists, skip it
    items.push({
      product,
      quantity: entry.quantity,
      lineTotal: product.price * entry.quantity,
    });
  }

  return {
    items,
    totalItems: items.reduce((sum, line) => sum + line.quantity, 0),
    subtotal: items.reduce((sum, line) => sum + line.lineTotal, 0),
  };
}

function requireProduct(productId: number): Product {
  const product = findProductById(productId);
  if (!product) throw new AppError(404, "Product not found.");
  return product;
}

// The most a user can buy: limited by stock and by the per-item cap
const maxAllowed = (product: Product): number =>
  Math.min(product.stock, env.MAX_QTY_PER_ITEM);

function assertQuantityAllowed(product: Product, quantity: number): void {
  if (product.stock <= 0) {
    throw new AppError(409, `"${product.name}" is out of stock.`);
  }
  if (quantity > maxAllowed(product)) {
    throw new AppError(
      409,
      `You can buy at most ${maxAllowed(product)} of "${product.name}".`,
    );
  }
}

export function addItem(
  userId: string,
  productId: number,
  quantity: number,
): CartView {
  const product = requireProduct(productId);
  const items = getCartItems(userId);
  const existing = items.find((item) => item.productId === productId);

  // Adding something already in the cart increases its quantity
  const newQuantity = (existing?.quantity ?? 0) + quantity;
  assertQuantityAllowed(product, newQuantity);

  const updated = existing
    ? items.map((item) =>
        item.productId === productId
          ? { ...item, quantity: newQuantity }
          : item,
      )
    : [...items, { productId, quantity: newQuantity }];

  saveCartItems(userId, updated);
  return getCart(userId);
}

export function updateQuantity(
  userId: string,
  productId: number,
  quantity: number,
): CartView {
  const items = getCartItems(userId);
  if (!items.some((item) => item.productId === productId)) {
    throw new AppError(404, "This item is not in your cart.");
  }

  assertQuantityAllowed(requireProduct(productId), quantity);

  saveCartItems(
    userId,
    items.map((item) =>
      item.productId === productId ? { ...item, quantity } : item,
    ),
  );
  return getCart(userId);
}

export function removeItem(userId: string, productId: number): CartView {
  const items = getCartItems(userId);
  if (!items.some((item) => item.productId === productId)) {
    throw new AppError(404, "This item is not in your cart.");
  }

  saveCartItems(
    userId,
    items.filter((item) => item.productId !== productId),
  );
  return getCart(userId);
}
