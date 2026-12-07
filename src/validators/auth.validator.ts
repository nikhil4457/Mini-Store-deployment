import { FieldErrors } from "../types/api";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[6-9]\d{9}$/; // Indian 10-digit mobile number

// Exported so the checkout validator can reuse them
export const isValidEmail = (value: string): boolean =>
  value.length <= 254 && EMAIL_REGEX.test(value);
export const isValidPhone = (value: string): boolean => PHONE_REGEX.test(value);

const text = (value: unknown): string =>
  typeof value === "string" ? value.trim() : "";

export function validateSignup(body: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {};
  const name = text(body.name);
  const email = text(body.email);
  const phone = text(body.phone);
  const password = typeof body.password === "string" ? body.password : ""; // we don't trim passwords

  if (!name) errors.name = "Name is required.";
  else if (name.length < 2) errors.name = "Name must be at least 2 characters.";
  else if (name.length > 50)
    errors.name = "Name must be 50 characters or fewer.";

  if (!email) errors.email = "Email is required.";
  else if (!isValidEmail(email)) errors.email = "Enter a valid email address.";

  if (!phone) errors.phone = "Phone number is required.";
  else if (!isValidPhone(phone))
    errors.phone = "Enter a valid 10-digit mobile number.";

  if (!password) errors.password = "Password is required.";
  else if (password.length < 8)
    errors.password = "Password must be at least 8 characters.";
  else if (password.length > 128)
    errors.password = "Password must be 128 characters or fewer.";
  else if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    errors.password =
      "Password must include at least one letter and one number.";
  }

  return errors;
}

export function validateLogin(body: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {};

  if (!text(body.email)) errors.email = "Email is required.";
  if (typeof body.password !== "string" || body.password === "") {
    errors.password = "Password is required.";
  }

  return errors;
}
