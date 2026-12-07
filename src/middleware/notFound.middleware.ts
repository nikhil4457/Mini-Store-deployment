import { RequestHandler } from "express";
import { AppError } from "../utils/httpError";

export const notFound: RequestHandler = (req, _res, next) => {
  next(new AppError(404, `Route not found: ${req.method} ${req.originalUrl}`));
};
