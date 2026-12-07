import { randomUUID } from "crypto";
import {
  deleteSession,
  findSessionUserId,
  saveSession,
} from "../store/session.store";
import { findUserByEmail, findUserById, saveUser } from "../store/user.store";
import { AuthResult, LoginBody, SignupBody } from "../types/api";
import { PublicUser, User } from "../types/models";
import { AppError } from "../utils/httpError";
import { toPublicUser } from "./user.service";

const normalizeEmail = (email: string): string => email.trim().toLowerCase();

function startSession(userId: string): string {
  const sessionId = randomUUID(); // random, hard-to-guess ID
  saveSession(sessionId, userId);
  return sessionId;
}

export function signup(input: SignupBody): AuthResult {
  const email = normalizeEmail(input.email);

  if (findUserByEmail(email)) {
    throw new AppError(409, "An account with this email already exists.", {
      email: "This email is already registered. Try signing in instead.",
    });
  }

  const user: User = {
    id: randomUUID(),
    name: input.name.trim(),
    email,
    phone: input.phone.trim(),
    password: input.password,
    createdAt: new Date().toISOString(),
  };
  saveUser(user);

  // New users are signed in straight away
  return { user: toPublicUser(user), sessionId: startSession(user.id) };
}

export function login(input: LoginBody): AuthResult {
  const user = findUserByEmail(normalizeEmail(input.email));

  if (!user || user.password !== input.password) {
    throw new AppError(401, "Invalid email or password.");
  }
  return { user: toPublicUser(user), sessionId: startSession(user.id) };
}

export function logout(sessionId: string | undefined): void {
  if (sessionId) deleteSession(sessionId);
}

// Cookie -> session -> user. Used by the auth middleware on every request.
export function getUserFromSession(
  sessionId: string | undefined,
): PublicUser | undefined {
  if (!sessionId) return undefined;

  const userId = findSessionUserId(sessionId);
  if (!userId) return undefined;

  const user = findUserById(userId);
  return user ? toPublicUser(user) : undefined;
}
