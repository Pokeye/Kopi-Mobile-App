import type { Category, FlowerType, Product } from "@/types/catalog";

export const CATEGORIES: Category[] = [
  { id: "roses", title: "Roses", subtitle: "Romantic classics" },
  { id: "tulips", title: "Tulips", subtitle: "Soft & modern" },
  { id: "lilies", title: "Lilies", subtitle: "Elegant fragrance" },
  { id: "sunflowers", title: "Sunflowers", subtitle: "Warm sunshine" },
  { id: "mixed", title: "Mixed", subtitle: "Seasonal blends" },
];

const desc = {
  roses:
    "Hand-tied roses with a velvety finish—arranged for a gentle, romantic silhouette and wrapped in warm cream tissue.",
  tulips:
    "Fresh tulips with clean lines and a dreamy palette—minimalist luxury, perfect for a modern love note.",
  lilies:
    "Lush lilies with graceful petals and a soft fragrance—an elevated bouquet that feels calm and couture.",
  sunflowers:
    "Golden sunflowers for instant warmth—bright, cozy, and uplifting with a boutique finish.",
  mixed:
    "A seasonal mix curated by our florist—layered textures, muted rose tones, and a premium hand-picked feel.",
} satisfies Record<FlowerType, string>;

const make = (
  id: string,
  name: string,
  type: FlowerType,
  price: number,
  rating: number,
  reviewsCount: number,
  tags: string[],
  flags?: Pick<Product, "bestSeller" | "newArrival">,
): Product => ({
  id,
  name,
  type,
  price,
  rating,
  reviewsCount,
  description: desc[type],
  tags,
  ...flags,
});

export const PRODUCTS: Product[] = [
  make(
    "p-rose-01",
    "Blush Rose Whisper",
    "roses",
    39,
    4.8,
    312,
    ["Soft blush", "Ribbon wrap"],
    {
      bestSeller: true,
    },
  ),
  make("p-rose-02", "Puce Velvet Roses", "roses", 49, 4.7, 198, [
    "Deep romantic",
    "Premium stems",
  ]),
  make(
    "p-rose-03",
    "Antique White Roses",
    "roses",
    44,
    4.6,
    141,
    ["Creamy tones", "Minimal wrap"],
    {
      newArrival: true,
    },
  ),
  make("p-tulip-01", "Tulip Cloud", "tulips", 36, 4.7, 226, [
    "Modern",
    "Pastel",
  ]),
  make(
    "p-tulip-02",
    "Rosewater Tulips",
    "tulips",
    42,
    4.8,
    287,
    ["Muted rose", "Florist pick"],
    {
      bestSeller: true,
    },
  ),
  make(
    "p-tulip-03",
    "Creamy Tulip Muse",
    "tulips",
    34,
    4.5,
    92,
    ["Warm cream", "Soft ribbon"],
    {
      newArrival: true,
    },
  ),
  make(
    "p-lily-01",
    "Lily Lune",
    "lilies",
    52,
    4.7,
    104,
    ["Elegant", "Fragrant"],
    {
      bestSeller: true,
    },
  ),
  make("p-lily-02", "Moonlit Lilies", "lilies", 58, 4.6, 76, [
    "Lux",
    "Statement",
  ]),
  make(
    "p-lily-03",
    "Blush Lily Aura",
    "lilies",
    54,
    4.8,
    88,
    ["Soft pink", "Premium wrap"],
    {
      newArrival: true,
    },
  ),
  make("p-sun-01", "Sunflower Cozy", "sunflowers", 33, 4.6, 155, [
    "Bright",
    "Cozy",
  ]),
  make(
    "p-sun-02",
    "Golden Hour Sunflowers",
    "sunflowers",
    38,
    4.7,
    203,
    ["Warm glow", "Ribbon"],
    {
      bestSeller: true,
    },
  ),
  make(
    "p-sun-03",
    "Cream & Sun",
    "sunflowers",
    35,
    4.5,
    67,
    ["Warm cream", "Boutique wrap"],
    {
      newArrival: true,
    },
  ),
  make(
    "p-mix-01",
    "Seasonal Rose Blend",
    "mixed",
    45,
    4.7,
    174,
    ["Seasonal", "Textured"],
    {
      bestSeller: true,
    },
  ),
  make("p-mix-02", "Florist’s Dreamy Mix", "mixed", 59, 4.8, 129, [
    "Premium",
    "Muted rose",
  ]),
  make(
    "p-mix-03",
    "Soft Luxury Bouquet",
    "mixed",
    64,
    4.9,
    211,
    ["Signature", "Silky wrap"],
    {
      newArrival: true,
    },
  ),
  make("p-mix-04", "Warm Cream Harmony", "mixed", 47, 4.6, 83, [
    "Cream tones",
    "Calm vibe",
  ]),
];

export const getProductById = (id: string) => PRODUCTS.find((p) => p.id === id);

export const getFeatured = () =>
  PRODUCTS.filter((p) => p.bestSeller).slice(0, 6);

export const getBestSellers = () => PRODUCTS.filter((p) => p.bestSeller);

export const getNewArrivals = () => PRODUCTS.filter((p) => p.newArrival);
