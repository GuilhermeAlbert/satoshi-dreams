import type { Locale, LocalizedDreamItem } from "@/types";
import { toBtc } from "@/lib/bitcoin-price";
import { getFortuneShare, formatPercent } from "@/lib/utils";

export function priceDreamItem(item: LocalizedDreamItem, usdPerBtc: number, locale: Locale): LocalizedDreamItem {
  const priceBtc = toBtc(item.priceUsd, usdPerBtc);
  return {
    ...item,
    priceBtc,
    stats: item.stats.map(stat => ({
      ...stat,
      value: /^\d+(?:\.\d+)?%$/.test(stat.value) ? `${formatPercent(getFortuneShare(priceBtc), locale)}%` : stat.value,
    })),
  };
}
