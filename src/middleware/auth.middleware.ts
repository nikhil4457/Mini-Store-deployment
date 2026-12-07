import { RequestHandler } from "express";
import { getUserFromSession } from "../services/auth.service";
import { readSessionId } from "../utils/cookies";
import { AppError } from "../utils/httpError";

// Runs on every /api request. Never fails: it only sets req.user if the cookie is valid.
export const attachUser: RequestHandler = (req, _res, next) => {
  req.user = getUserFromSession(readSessionId(req));
  next();
};

// Put this on routes that need a signed-in user
export const requireAuth: RequestHandler = (req, _res, next) => {
  if (!req.user) {
    return next(new AppError(401, "Please sign in to continue."));
  }
  next();
};
