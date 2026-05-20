import type { Locale, LocalizedDreamItem } from "@/types";

export type RelatedDreamsProps = {
  items: LocalizedDreamItem[];
  locale: Locale;
  title: string;
};
