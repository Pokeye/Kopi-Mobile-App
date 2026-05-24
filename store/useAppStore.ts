import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
// NOTE: Metro web currently serves a classic script bundle, so any `import.meta.*`
// in dependencies can hard-crash the page during parse.
// Zustand v5 ESM middleware uses `import.meta.env`, so we load the CJS build.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { createJSONStorage, persist } =
  require("zustand/middleware") as typeof import("zustand/middleware");

import { MOCK_NOTIFICATIONS } from "@/services/notifications";
import type { CartItem, NotificationItem, Order } from "@/types/catalog";

export type ThemePreference = "system" | "light" | "dark";

export type User = {
  id: string;
  name: string;
  email: string;
};

type State = {
  hasHydrated: boolean;
  hasSeenOnboarding: boolean;

  themePreference: ThemePreference;

  user: User | null;

  favorites: Record<string, true>;
  cart: CartItem[];
  promoCode: string;

  notifications: NotificationItem[];

  orders: Order[];
};

type Actions = {
  setHasHydrated: (value: boolean) => void;
  markOnboardingSeen: () => void;

  setThemePreference: (value: ThemePreference) => void;

  login: (email: string, name?: string) => void;
  updateProfileName: (name: string) => void;
  logout: () => void;

  toggleFavorite: (productId: string) => void;
  clearFavorites: () => void;

  addToCart: (productId: string, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  setCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;

  setPromoCode: (code: string) => void;

  markNotificationRead: (id: string) => void;
  clearNotifications: () => void;

  createOrder: (total: number, etaMinutes?: number) => string;
  setOrderStatus: (orderId: string, status: Order["status"]) => void;
};

export const useAppStore = create<State & Actions>()(
  persist(
    (set, get) => ({
      hasHydrated: true,
      hasSeenOnboarding: false,

      themePreference: "system",

      user: null,

      favorites: {},
      cart: [],
      promoCode: "",

      notifications: MOCK_NOTIFICATIONS,

      orders: [],

      setHasHydrated: (value) => set({ hasHydrated: value }),
      markOnboardingSeen: () => set({ hasSeenOnboarding: true }),

      setThemePreference: (value) => set({ themePreference: value }),

      login: (email, name) =>
        set({
          user: {
            id: "u-1",
            email,
            name: name ?? (email.split("@")[0] || "Kopi Customer"),
          },
        }),
      updateProfileName: (name) =>
        set((state) =>
          state.user
            ? { user: { ...state.user, name: name.trim() || state.user.name } }
            : state,
        ),
      logout: () =>
        set({
          user: null,
          cart: [],
          favorites: {},
          promoCode: "",
          orders: [],
        }),

      toggleFavorite: (productId) =>
        set((state) => {
          const next = { ...state.favorites };
          if (next[productId]) delete next[productId];
          else next[productId] = true;
          return { favorites: next };
        }),
      clearFavorites: () => set({ favorites: {} }),

      addToCart: (productId, quantity = 1) =>
        set((state) => {
          const next = [...state.cart];
          const idx = next.findIndex((i) => i.productId === productId);
          if (idx >= 0) {
            next[idx] = {
              ...next[idx],
              quantity: next[idx].quantity + quantity,
            };
          } else {
            next.push({ productId, quantity });
          }
          return { cart: next };
        }),
      removeFromCart: (productId) =>
        set((state) => ({
          cart: state.cart.filter((i) => i.productId !== productId),
        })),
      setCartQuantity: (productId, quantity) =>
        set((state) => {
          const q = Math.max(1, Math.min(99, quantity));
          const next = state.cart.map((i) =>
            i.productId === productId ? { ...i, quantity: q } : i,
          );
          return { cart: next };
        }),
      clearCart: () => set({ cart: [], promoCode: "" }),

      setPromoCode: (code) => set({ promoCode: code.trim().toUpperCase() }),

      markNotificationRead: (id) =>
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n,
          ),
        })),
      clearNotifications: () => set({ notifications: [] }),

      createOrder: (total, etaMinutes = 45) => {
        const id = `o-${Math.random().toString(16).slice(2, 8)}`;
        const order: Order = {
          id,
          createdAtISO: new Date().toISOString(),
          items: get().cart,
          total,
          status: "preparing",
          etaMinutes,
        };
        set((state) => ({
          orders: [order, ...state.orders],
          cart: [],
          promoCode: "",
        }));
        return id;
      },
      setOrderStatus: (orderId, status) =>
        set((state) => ({
          orders: state.orders.map((o) =>
            o.id === orderId ? { ...o, status } : o,
          ),
        })),
    }),
    {
      name: "kopi-app-store",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        hasSeenOnboarding: state.hasSeenOnboarding,
        themePreference: state.themePreference,
        user: state.user,
        favorites: state.favorites,
        cart: state.cart,
        promoCode: state.promoCode,
        notifications: state.notifications,
        orders: state.orders,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);

export const useIsAuthed = () => useAppStore((s) => Boolean(s.user));
