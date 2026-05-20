import type { HomeImageCard, HomeCategory } from "@/data/home";

export type HomeVisualProps = Pick<HomeImageCard | HomeCategory, "image" | "imageClassName" | "kind"> & {
  className?: string;
};
