import { RequestHandler } from "express";
import { AppError } from "../utils/httpError";
import { parseProductQuery } from "../validators/product.validator";
import {
  findProductById,
  listCategories,
  listProducts,
} from "../services/product.service";

export const getProducts: RequestHandler = (req, res) => {
  const filters = parseProductQuery(req.query);
  const products = listProducts(filters);
  res.json({ products, total: products.length });
};

export const getProduct: RequestHandler = (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    throw new AppError(400, "Product id must be a number");
  }
  const product = findProductById(id);
  if (!product) {
    throw new AppError(404, "Product not found");
  }
  res.json({ product });
};

export const getCategories: RequestHandler = (_req, res) => {
  res.json({ categories: listCategories() });
};
