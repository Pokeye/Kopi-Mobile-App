import type { CartItem, Product } from "@/types/catalog";

export const getCartItemsDetailed = (cart: CartItem[], products: Product[]) => {
  const byId = new Map(products.map((p) => [p.id, p] as const));
  return cart
    .map((i) => {
      const product = byId.get(i.productId);
      if (!product) return null;
      return { ...i, product };
    })
    .filter(Boolean) as Array<CartItem & { product: Product }>;
};

export const getSubtotal = (cart: CartItem[], products: Product[]) => {
  const detailed = getCartItemsDetailed(cart, products);
  return detailed.reduce((sum, i) => sum + i.quantity * i.product.price, 0);
};

export const applyPromo = (code: string, subtotal: number) => {
  const normalized = code.trim().toUpperCase();
  if (!normalized) return { discount: 0, total: subtotal, label: "" };

  if (normalized === "KOPI10") {
    const discount = Math.round(subtotal * 0.1 * 100) / 100;
    return {
      discount,
      total: Math.max(0, subtotal - discount),
      label: "KOPI10 · 10% off",
    };
  }

  return { discount: 0, total: subtotal, label: "Invalid code" };
};
