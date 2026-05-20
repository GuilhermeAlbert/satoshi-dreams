import type { CategoryId, IconName } from "@/types";

export type ItemDetailMeta = {
  categoryLabel: string;
  heroImageClassName: string;
  icon: IconName;
};

export type ItemGalleryCrop = {
  label: string;
  position: string;
};

const categoryMeta: Record<CategoryId, ItemDetailMeta> = {
  absurd: {
    categoryLabel: "absurd",
    heroImageClassName: "object-contain object-center",
    icon: "spark",
  },
  art: {
    categoryLabel: "artworks",
    heroImageClassName: "object-contain object-center",
    icon: "spark",
  },
  luxury: {
    categoryLabel: "luxury",
    heroImageClassName: "object-contain object-center",
    icon: "wallet",
  },
  sports: {
    categoryLabel: "teams",
    heroImageClassName: "object-contain object-center",
    icon: "user",
  },
  technology: {
    categoryLabel: "rockets",
    heroImageClassName: "object-contain object-center",
    icon: "rocket",
  },
  territories: {
    categoryLabel: "islands",
    heroImageClassName: "object-contain object-center",
    icon: "globe",
  },
};

const itemMeta: Record<string, Partial<ItemDetailMeta>> = {
  "gulfstream-g650er": {
    categoryLabel: "planes",
    heroImageClassName: "origin-top object-cover object-[44%_0%] scale-[1.35]",
    icon: "plane",
  },
  monaco: {
    categoryLabel: "countries",
    heroImageClassName: "object-cover object-[55%_30%]",
    icon: "globe",
  },
};

export const itemStatIcons: Record<string, IconName[]> = {
  "gulfstream-g650er": ["clock", "globe", "user", "fuel"],
};

export const itemGalleryCrops: Record<string, ItemGalleryCrop[]> = {
  "gulfstream-g650er": [
    { label: "Cabin lounge", position: "0% 100%" },
    { label: "Private suite", position: "50% 100%" },
    { label: "Dining cabin", position: "100% 100%" },
  ],
};

export const relatedBySlug: Record<string, string[]> = {
  "gulfstream-g650er": [
    "necker-island",
    "chateau-de-chambord",
    "da-vinci-masterpieces",
    "ferrari-collection",
    "one-billion-pizzas",
  ],
};

export function getItemDetailMeta(slug: string, category: CategoryId): ItemDetailMeta {
  return {
    ...categoryMeta[category],
    ...itemMeta[slug],
  };
}

export function getItemStatIcons(slug: string) {
  return itemStatIcons[slug] ?? ["bitcoin", "globe", "user", "spark"];
}

export function getItemGalleryCrops(slug: string) {
  return itemGalleryCrops[slug] ?? [];
}
