import { Request, Response } from "express";

export const SESSION_COOKIE = "sid";
const ONE_WEEK_MS = 7 * 24 * 60 * 60 * 1000;

export function setSessionCookie(res: Response, sessionId: string): void {
  // httpOnly: JavaScript in the browser can't read this cookie
  res.cookie(SESSION_COOKIE, sessionId, {
    httpOnly: true,
    maxAge: ONE_WEEK_MS,
  });
}

export function clearSessionCookie(res: Response): void {
  res.clearCookie(SESSION_COOKIE);
}

export function readSessionId(req: Request): string | undefined {
  const value = req.cookies?.[SESSION_COOKIE];
  return typeof value === "string" ? value : undefined;
}
