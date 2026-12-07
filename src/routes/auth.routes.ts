import { Router } from "express";
import { login, logout, me, signup } from "../controllers/auth.controller";
import { validate } from "../middleware/validate.middleware";
import { validateLogin, validateSignup } from "../validators/auth.validator";

const router = Router();

router.post("/signup", validate(validateSignup), signup);
router.post("/login", validate(validateLogin), login);
router.post("/logout", logout);
router.get("/me", me);

export default router;
