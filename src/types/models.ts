export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  brand: string;
  rating: number;
  reviewCount: number;
  stock: number;
  image: string;
  tags: string[];
  featured: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string; // always stored lowercase
  phone: string;
  password: string; // plain text (kept simple for this project)
  createdAt: string;
}

export type PublicUser = Omit<User, "password">;

export interface Session {
  id: string; // random value stored in the cookie
  userId: string;
  expiresAt: number; // ms timestamp
}

// What we store: just the product id and how many. Prices are looked up at read time.
export interface CartItem {
  productId: number;
  quantity: number;
}

export interface DeliveryDetails {
  fullName: string;
  phone: string;
  email: string;
  addressLine1: string;
  addressLine2: string; // optional, "" if not given
  city: string;
  state: string;
  pincode: string;
  deliveryNotes: string; // optional, "" if not given
}

// A snapshot of a product at the time of purchase. If the product changes later, old orders stay correct.
export interface OrderItem {
  productId: number;
  name: string;
  image: string;
  price: number;
  quantity: number;
  lineTotal: number;
}

export interface Order {
  id: string; // e.g. "ORD-3F9A1C2B"
  userId: string;
  items: OrderItem[];
  delivery: DeliveryDetails;
  subtotal: number;
  shippingFee: number;
  total: number;
  paymentMethod: "cod"; // cash on delivery
  status: "placed";
  placedAt: string; // ISO date
}
