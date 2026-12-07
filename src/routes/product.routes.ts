import { Router } from "express";
import {
  getCategories,
  getProduct,
  getProducts,
} from "../controllers/product.controller";

const router = Router();

router.get("/categories", getCategories);
router.get("/:id", getProduct);
router.get("/", getProducts);

export default router;
