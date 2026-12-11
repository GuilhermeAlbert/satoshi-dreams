import { LocalizedLink as Link } from "@/ui/components/localized-link";
import { Icon } from "@/ui/components/icon";
import type { ItemBreadcrumbProps } from "./types";

export function ItemBreadcrumb({ categoryLabel, exploreLabel, item }: ItemBreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-4 text-[14px] font-semibold text-muted">
      <Link className="transition hover:text-ink" href="/">
        {exploreLabel}
      </Link>
      <Icon className="text-muted/70" name="arrowRight" size={14} />
      <Link className="transition hover:text-ink" href="/collections">
        {categoryLabel}
      </Link>
      <Icon className="text-muted/70" name="arrowRight" size={14} />
      <span className="text-muted">{item.name}</span>
    </nav>
  );
}
