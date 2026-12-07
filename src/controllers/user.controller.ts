import { RequestHandler } from "express";

// requireAuth runs before this, so req.user is always set here
export const getProfile: RequestHandler = (req, res) => {
  res.json({ user: req.user });
};
