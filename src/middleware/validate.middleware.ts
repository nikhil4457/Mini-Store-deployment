import { RequestHandler } from "express";
import { Validator } from "../types/api";
import { AppError } from "../utils/httpError";

export const validate =
  (validator: Validator): RequestHandler =>
  (req, _res, next) => {
    const body = req.body && typeof req.body === "object" ? req.body : {};
    const errors = validator(body);

    if (Object.keys(errors).length > 0) {
      return next(
        new AppError(400, "Please fix the errors and try again.", errors),
      );
    }
    next();
  };
