import { RequestHandler } from "express";
import * as cartService from "../services/cart.service";
import { AddToCartBody, UpdateQuantityBody } from "../types/api";
import { AppError } from "../utils/httpError";

function parseProductId(value: string): number {
  const id = Number(value);
  if (!Number.isInteger(id))
    throw new AppError(400, "Product id must be a number.");
  return id;
}

export const getCart: RequestHandler = (req, res) => {
  res.json({ cart: cartService.getCart(req.user!.id) });
};

export const addItem: RequestHandler = (req, res) => {
  const { productId, quantity = 1 } = req.body as AddToCartBody;
  res
    .status(201)
    .json({ cart: cartService.addItem(req.user!.id, productId, quantity) });
};

export const updateQuantity: RequestHandler = (req, res) => {
  const productId = parseProductId(req.params.productId as string);
  const { quantity } = req.body as UpdateQuantityBody;
  res.json({
    cart: cartService.updateQuantity(req.user!.id, productId, quantity),
  });
};

export const removeItem: RequestHandler = (req, res) => {
  const productId = parseProductId(req.params.productId as string);
  res.json({ cart: cartService.removeItem(req.user!.id, productId) });
};
