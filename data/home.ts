import { assetPath } from "@/lib/site-config";
import type { IconName } from "@/types";

export type HomeImageCard = {
  href: string;
  image?: string;
  imageClassName?: string;
  itemCount?: string;
  kind?: "image" | "jersey" | "rocket" | "trophy" | "skyline";
  label?: string;
  price?: string;
  title: string;
};

export type HomeCategory = {
  href: string;
  image?: string;
  imageClassName?: string;
  kind?: "image" | "jersey" | "rocket" | "boat";
  label: string;
};

export type HomeMetric = {
  icon: IconName;
  label: string;
  title: string;
};

export const imagePath = {
  chambord: assetPath("/images/optimized/chambord.png"),
  daVinci: assetPath("/images/optimized/da-vinci.png"),
  ferrari: assetPath("/images/optimized/ferrari.png"),
  gulfstream: assetPath("/images/optimized/gulfstream.png"),
  hero: assetPath("/images/optimized/hero.png"),
  monaco: assetPath("/images/optimized/monaco.png"),
  necker: assetPath("/images/optimized/necker.png"),
  pizza: assetPath("/images/optimized/pizza.png"),
  satoshiAbout: assetPath("/images/optimized/satoshi-about.png"),
};

export const homeCategories: HomeCategory[] = [
  {
    href: "/collections/gulfstream-g650er",
    image: imagePath.gulfstream,
    imageClassName: "scale-[1.7] object-[47%_5%]",
    label: "planes",
  },
  {
    href: "/collections/necker-island",
    image: imagePath.necker,
    imageClassName: "scale-[1.08] object-center",
    label: "islands",
  },
  {
    href: "/collections/chateau-de-chambord",
    image: imagePath.chambord,
    imageClassName: "scale-[1.08] object-center",
    label: "castles",
  },
  {
    href: "/collections/da-vinci-masterpieces",
    image: imagePath.daVinci,
    imageClassName: "scale-[1.04] object-center",
    label: "artworks",
  },
  {
    href: "/collections?category=sports",
    kind: "jersey",
    label: "teams",
  },
  {
    href: "/collections?category=luxury",
    image: imagePath.hero,
    imageClassName: "scale-[2.2] object-[24%_74%]",
    kind: "boat",
    label: "yachts",
  },
  {
    href: "/collections/falcon-9-launches",
    kind: "rocket",
    label: "rockets",
  },
  {
    href: "/collections/ferrari-collection",
    image: imagePath.ferrari,
    imageClassName: "scale-[1.15] object-center",
    label: "cars",
  },
  {
    href: "/collections/one-billion-pizzas",
    image: imagePath.pizza,
    imageClassName: "scale-[1.04] object-center",
    label: "absurd",
  },
];

export const fortuneMetrics: HomeImageCard[] = [
  {
    href: "/collections/one-billion-pizzas",
    image: imagePath.pizza,
    label: "pizzas",
    title: "5.2B",
  },
  {
    href: "/collections/monaco",
    kind: "skyline",
    label: "average countries",
    title: "2.5",
  },
  {
    href: "/collections/monaco",
    kind: "skyline",
    label: "small cities",
    title: "18",
  },
  {
    href: "/collections/falcon-9-launches",
    kind: "rocket",
    label: "rockets to Mars",
    title: "3",
  },
];

export const curatedCollections: HomeImageCard[] = [
  {
    href: "/collections?category=luxury",
    image: imagePath.ferrari,
    imageClassName: "scale-[1.05] object-center",
    itemCount: "12 items",
    title: "Speed & Luxury",
  },
  {
    href: "/collections?category=technology",
    kind: "rocket",
    itemCount: "9 items",
    title: "Out of This World",
  },
  {
    href: "/collections?category=territories",
    image: imagePath.necker,
    imageClassName: "scale-[1.12] object-center",
    itemCount: "8 items",
    title: "Paradise Islands",
  },
  {
    href: "/collections?category=sports",
    kind: "trophy",
    itemCount: "14 items",
    title: "Sports & Power",
  },
  {
    href: "/collections?category=territories",
    kind: "skyline",
    itemCount: "11 items",
    title: "Dominate the World",
  },
];

export const dreamMetrics: HomeMetric[] = [
  {
    icon: "coins",
    label: "your fortune",
    title: "1,000,000 BTC",
  },
  {
    icon: "diamond",
    label: "possibilities",
    title: "Endless",
  },
  {
    icon: "globe",
    label: "to dream",
    title: "No limits",
  },
  {
    icon: "zap",
    label: "with an idea",
    title: "It all starts",
  },
];

export const communityDiscoveries: HomeImageCard[] = [
  {
    href: "/collections/falcon-9-launches",
    kind: "rocket",
    label: "by @btc_lover",
    price: "2h ago",
    title: "Falcon 9 Rocket",
  },
  {
    href: "/collections/necker-island",
    image: imagePath.necker,
    imageClassName: "scale-[1.1] object-center",
    label: "by @hodler",
    price: "5h ago",
    title: "Bora Bora Island",
  },
  {
    href: "/collections/chateau-de-chambord",
    image: imagePath.chambord,
    imageClassName: "scale-[1.18] object-center",
    label: "by @satoshi_fan",
    price: "8h ago",
    title: "Neuschwanstein Castle",
  },
  {
    href: "/collections?category=sports",
    kind: "jersey",
    label: "by @football_btc",
    price: "12h ago",
    title: "Dream Team #10",
  },
];
