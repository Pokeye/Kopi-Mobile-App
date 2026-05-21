export type FlowerType = "roses" | "tulips" | "lilies" | "sunflowers" | "mixed";

export type Category = {
  id: FlowerType;
  title: string;
  subtitle: string;
};

export type Product = {
  id: string;
  name: string;
  type: FlowerType;
  price: number;
  rating: number;
  reviewsCount: number;
  description: string;
  tags: string[];
  bestSeller?: boolean;
  newArrival?: boolean;
};

export type CartItem = {
  productId: string;
  quantity: number;
};

export type NotificationItem = {
  id: string;
  title: string;
  body: string;
  createdAtISO: string;
  kind: "delivery" | "promo" | "seasonal";
  read?: boolean;
};

export type Order = {
  id: string;
  createdAtISO: string;
  items: CartItem[];
  total: number;
  status: "preparing" | "out_for_delivery" | "delivered";
  etaMinutes: number;
};
