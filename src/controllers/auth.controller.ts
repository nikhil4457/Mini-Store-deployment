import { RequestHandler } from "express";
import * as authService from "../services/auth.service";
import { LoginBody, SignupBody } from "../types/api";
import {
  clearSessionCookie,
  readSessionId,
  setSessionCookie,
} from "../utils/cookies";

// req.body was already checked by the validate middleware, so the cast is safe
export const signup: RequestHandler = (req, res) => {
  const { user, sessionId } = authService.signup(req.body as SignupBody);
  setSessionCookie(res, sessionId);
  res.status(201).json({ user });
};

export const login: RequestHandler = (req, res) => {
  const { user, sessionId } = authService.login(req.body as LoginBody);
  setSessionCookie(res, sessionId);
  res.json({ user });
};

export const logout: RequestHandler = (req, res) => {
  authService.logout(readSessionId(req));
  clearSessionCookie(res);
  res.json({ message: "Signed out." });
};

// Always 200: { user: null } means "not signed in"
export const me: RequestHandler = (req, res) => {
  res.json({ user: req.user ?? null });
};
