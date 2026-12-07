import { PublicUser } from "./models";

declare global {
  namespace Express {
    interface Request {
      user?: PublicUser; // set by attachUser when the session cookie is valid
    }
  }
}

export {};
