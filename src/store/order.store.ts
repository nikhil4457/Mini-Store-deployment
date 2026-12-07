import { Order } from "../types/models";

const orders = new Map<string, Order>();

export function saveOrder(order: Order): void {
  orders.set(order.id, order);
}

export function findOrderById(id: string): Order | undefined {
  return orders.get(id);
}

export function listOrdersByUser(userId: string): Order[] {
  return [...orders.values()]
    .filter((order) => order.userId === userId)
    .sort((a, b) => b.placedAt.localeCompare(a.placedAt)); // newest first
}
