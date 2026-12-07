import { CartItem } from "../types/models";

const carts = new Map<string, CartItem[]>();

export function getCartItems(userId: string): CartItem[] {
  return carts.get(userId) ?? [];
}

export function saveCartItems(userId: string, items: CartItem[]): void {
  carts.set(userId, items);
}

export function clearCart(userId: string): void {
  carts.delete(userId);
}
