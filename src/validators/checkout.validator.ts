import { INDIAN_STATES } from "../config/states";
import { FieldErrors } from "../types/api";
import { isValidEmail, isValidPhone } from "./auth.validator";

const text = (value: unknown): string =>
  typeof value === "string" ? value.trim() : "";

const NAME_REGEX = /^[\p{L}][\p{L} .'-]*$/u; // letters, spaces, . ' -
const PINCODE_REGEX = /^[1-9]\d{5}$/; // 6 digits, can't start with 0

export function validateCheckout(body: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {};

  const fullName = text(body.fullName);
  const phone = text(body.phone);
  const email = text(body.email);
  const addressLine1 = text(body.addressLine1);
  const addressLine2 = text(body.addressLine2);
  const city = text(body.city);
  const state = text(body.state);
  const pincode = text(body.pincode);
  const deliveryNotes = text(body.deliveryNotes);

  if (!fullName) errors.fullName = "Full name is required.";
  else if (fullName.length < 2)
    errors.fullName = "Full name must be at least 2 characters.";
  else if (fullName.length > 50)
    errors.fullName = "Full name must be 50 characters or fewer.";
  else if (!NAME_REGEX.test(fullName))
    errors.fullName = "Full name can only contain letters, spaces and . ' -";

  if (!phone) errors.phone = "Phone number is required.";
  else if (!isValidPhone(phone))
    errors.phone = "Enter a valid 10-digit mobile number.";

  if (!email) errors.email = "Email is required.";
  else if (!isValidEmail(email)) errors.email = "Enter a valid email address.";

  if (!addressLine1) errors.addressLine1 = "Address is required.";
  else if (addressLine1.length < 5)
    errors.addressLine1 = "Please enter a more complete address.";
  else if (addressLine1.length > 100)
    errors.addressLine1 = "Address must be 100 characters or fewer.";

  // addressLine2 is optional, but if given it has a length limit
  if (addressLine2.length > 100)
    errors.addressLine2 = "Address line 2 must be 100 characters or fewer.";

  if (!city) errors.city = "City is required.";
  else if (city.length < 2 || city.length > 50 || !NAME_REGEX.test(city)) {
    errors.city = "Enter a valid city name.";
  }

  if (!state) errors.state = "Please select a state.";
  else if (!INDIAN_STATES.includes(state))
    errors.state = "Please select a valid state.";

  if (!pincode) errors.pincode = "Pincode is required.";
  else if (!PINCODE_REGEX.test(pincode))
    errors.pincode = "Enter a valid 6-digit pincode.";

  if (deliveryNotes.length > 200)
    errors.deliveryNotes = "Delivery notes must be 200 characters or fewer.";

  return errors;
}
