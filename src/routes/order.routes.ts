import { Router } from "express";
import {
  getOrder,
  getStates,
  listOrders,
  placeOrder,
} from "../controllers/order.controller";
import { requireAuth } from "../middleware/auth.middleware";
import { validate } from "../middleware/validate.middleware";
import { validateCheckout } from "../validators/checkout.validator";

const router = Router();

router.use(requireAuth);

router.get("/states", getStates); // before "/:id", otherwise "states" would be read as an order id
router.get("/", listOrders);
router.post("/", validate(validateCheckout), placeOrder);
router.get("/:id", getOrder);

export default router;
