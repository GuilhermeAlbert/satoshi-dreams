import type { ItemDetailMeta } from "@/data/item-detail";
import type { SiteCopy } from "@/data/site";
import type { Locale, LocalizedDreamItem } from "@/types";

export type ItemHeroProps = {
  copy: SiteCopy;
  isSaved: boolean;
  item: LocalizedDreamItem;
  locale: Locale;
  meta: ItemDetailMeta;
  onToggleCollection: () => void;
};
