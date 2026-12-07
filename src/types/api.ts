import { Product, PublicUser } from "./models";

export type ProductSort = "price-asc" | "price-desc" | "rating" | "name-asc";

export interface ProductFilters {
  category?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  inStock?: boolean;
  sort?: ProductSort;
}

export interface SignupBody {
  name: string;
  email: string;
  phone: string;
  password: string;
}

export interface LoginBody {
  email: string;
  password: string;
}

export interface AuthResult {
  user: PublicUser;
  sessionId: string;
}

export interface AddToCartBody {
  productId: number;
  quantity?: number; // defaults to 1
}

export interface UpdateQuantityBody {
  quantity: number;
}

// One row of the cart as the frontend sees it
export interface CartLine {
  product: Product;
  quantity: number;
  lineTotal: number; // product.price * quantity
}

export interface CartView {
  items: CartLine[];
  totalItems: number; // sum of quantities (for the navbar badge)
  subtotal: number;
}

export type FieldErrors = Record<string, string>;
export type Validator = (body: Record<string, unknown>) => FieldErrors;

// What the checkout form sends. The two optional fields may be missing.
export interface CheckoutBody {
  fullName: string;
  phone: string;
  email: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  deliveryNotes?: string;
}
