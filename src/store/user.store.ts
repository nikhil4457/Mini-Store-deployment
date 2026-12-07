import { User } from "../types/models";

const usersById = new Map<string, User>();
const userIdsByEmail = new Map<string, string>();

export function saveUser(user: User): void {
  usersById.set(user.id, user);
  userIdsByEmail.set(user.email, user.id);
}

export function findUserById(id: string): User | undefined {
  return usersById.get(id);
}

// Callers pass a normalized (trimmed, lowercase) email
export function findUserByEmail(email: string): User | undefined {
  const id = userIdsByEmail.get(email);
  return id ? usersById.get(id) : undefined;
}
