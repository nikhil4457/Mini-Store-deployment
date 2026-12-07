import { RequestHandler } from "express";
import { INDIAN_STATES } from "../config/states";
import * as orderService from "../services/order.service";
import { CheckoutBody } from "../types/api";

// requireAuth runs before these, so req.user is always set
export const placeOrder: RequestHandler = (req, res) => {
  const order = orderService.placeOrder(req.user!.id, req.body as CheckoutBody);
  res.status(201).json({ order });
};

export const getOrder: RequestHandler = (req, res) => {
  res.json({
    order: orderService.getOrder(req.user!.id, req.params.id as string),
  });
};

export const listOrders: RequestHandler = (req, res) => {
  res.json({ orders: orderService.getOrders(req.user!.id) });
};

// Lets the checkout form fill its state dropdown from the server
export const getStates: RequestHandler = (_req, res) => {
  res.json({ states: INDIAN_STATES });
};
