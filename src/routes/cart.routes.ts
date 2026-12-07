import { Router } from "express";
import {
  addItem,
  getCart,
  removeItem,
  updateQuantity,
} from "../controllers/cart.controller";
import { requireAuth } from "../middleware/auth.middleware";
import { validate } from "../middleware/validate.middleware";
import {
  validateAddToCart,
  validateUpdateQuantity,
} from "../validators/cart.validator";

const router = Router();

router.use(requireAuth); // every cart route needs a signed-in user

router.get("/", getCart);
router.post("/items", validate(validateAddToCart), addItem);
router.patch(
  "/items/:productId",
  validate(validateUpdateQuantity),
  updateQuantity,
);
router.delete("/items/:productId", removeItem);

export default router;
