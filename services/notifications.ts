import type { NotificationItem } from "@/types/catalog";

const now = Date.now();

export const MOCK_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "n-1",
    title: "Delivery update",
    body: "Your bouquet is being prepared with extra care.",
    createdAtISO: new Date(now - 1000 * 60 * 24).toISOString(),
    kind: "delivery",
  },
  {
    id: "n-2",
    title: "Puce Glow Weekend",
    body: "Use code KOPI10 for 10% off best sellers.",
    createdAtISO: new Date(now - 1000 * 60 * 60 * 5).toISOString(),
    kind: "promo",
  },
  {
    id: "n-3",
    title: "Seasonal announcement",
    body: "New muted-rose seasonal mixes just arrived.",
    createdAtISO: new Date(now - 1000 * 60 * 60 * 30).toISOString(),
    kind: "seasonal",
  },
];
