import { PublicUser, User } from "../types/models";

// Removes the password before a user is sent to the client
export function toPublicUser(user: User): PublicUser {
  const { password: _password, ...publicUser } = user;
  return publicUser;
}
