import { randomBytes } from "crypto";
import { env } from "../config/env";
import { clearCart } from "../store/cart.store";
import {
  findOrderById,
  listOrdersByUser,
  saveOrder,
} from "../store/order.store";
import { CheckoutBody } from "../types/api";
import { Order, OrderItem } from "../types/models";
import { AppError } from "../utils/httpError";
import { getCart } from "./cart.service";
import { reduceStock } from "./product.service";

function generateOrderId(): string {
  let id: string;
  do {
    id = `ORD-${randomBytes(4).toString("hex").toUpperCase()}`;
  } while (findOrderById(id)); // practically never loops, but guarantees uniqueness
  return id;
}

export function placeOrder(userId: string, input: CheckoutBody): Order {
  const cart = getCart(userId);

  if (cart.items.length === 0) {
    throw new AppError(
      400,
      "Your cart is empty. Add something before checking out.",
    );
  }

  // Check stock for EVERY line before changing anything, so an order is never half-placed
  for (const { product, quantity } of cart.items) {
    if (product.stock <= 0) {
      throw new AppError(
        409,
        `"${product.name}" is now out of stock. Please remove it from your cart.`,
      );
    }
    if (product.stock < quantity) {
      throw new AppError(
        409,
        `Only ${product.stock} of "${product.name}" left. Please lower the quantity.`,
      );
    }
  }

  const items: OrderItem[] = cart.items.map(
    ({ product, quantity, lineTotal }) => ({
      productId: product.id,
      name: product.name,
      image: product.image,
      price: product.price,
      quantity,
      lineTotal,
    }),
  );

  const subtotal = cart.subtotal;
  const shippingFee =
    subtotal >= env.FREE_SHIPPING_THRESHOLD ? 0 : env.SHIPPING_FEE;

  const order: Order = {
    id: generateOrderId(),
    userId,
    items,
    delivery: {
      fullName: input.fullName.trim(),
      phone: input.phone.trim(),
      email: input.email.trim().toLowerCase(),
      addressLine1: input.addressLine1.trim(),
      addressLine2: (input.addressLine2 ?? "").trim(),
      city: input.city.trim(),
      state: input.state.trim(),
      pincode: input.pincode.trim(),
      deliveryNotes: (input.deliveryNotes ?? "").trim(),
    },
    subtotal,
    shippingFee,
    total: subtotal + shippingFee,
    paymentMethod: "cod",
    status: "placed",
    placedAt: new Date().toISOString(),
  };

  // Everything checked, so now make the changes
  for (const item of items) reduceStock(item.productId, item.quantity);
  saveOrder(order);
  clearCart(userId);

  return order;
}

// Users can only see their own orders. Someone else's order gets the same 404 as a missing one.
export function getOrder(userId: string, orderId: string): Order {
  const order = findOrderById(orderId);
  if (!order || order.userId !== userId) {
    throw new AppError(404, "Order not found.");
  }
  return order;
}

export function getOrders(userId: string): Order[] {
  return listOrdersByUser(userId);
}
