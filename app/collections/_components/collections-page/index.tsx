"use client";

import { useEffect, useMemo, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { getLocalizedCategories, getLocalizedItems } from "@/data/catalog";
import { experienceCopy } from "@/data/experience";
import { useLocalCollection } from "@/hooks/use-local-collection";
import { encodeCollection, parseCollection } from "@/lib/collections";
import { localizedPath } from "@/lib/i18n";
import { basePath } from "@/lib/site-config";
import { cx } from "@/lib/utils";
import { Container } from "@/ui/components/container";
import { DreamCard } from "@/ui/components/dream-card";
import { ShareActions } from "@/ui/components/share-actions";
import { useLanguage } from "@/app/_components/language-provider";

function normalize(value: string) { return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim(); }

export function CollectionsPage() {
  const { copy, locale } = useLanguage();
  const text = experienceCopy[locale];
  const categories = getLocalizedCategories(locale).filter(entry => entry.itemCount > 0);
  const items = getLocalizedItems(locale);
  const collection = useLocalCollection();
  const params = useSearchParams();
  const pathname = usePathname();
  const searchInput = useRef<HTMLInputElement>(null);
  const requestedCategory = params.get("category");
  const category = categories.some(entry => entry.id === requestedCategory) ? requestedCategory : "all";
  const query = params.get("q") ?? "";
  useEffect(() => {
    if (searchInput.current && document.activeElement !== searchInput.current) searchInput.current.value = query;
    const syncHistory = () => { if (searchInput.current) searchInput.current.value = new URLSearchParams(window.location.search).get("q") ?? ""; };
    window.addEventListener("popstate", syncHistory);
    return () => window.removeEventListener("popstate", syncHistory);
  }, [query]);
  const savedOnly = params.get("saved") === "1";
  const isShared = params.has("dreams");
  const shared = useMemo(() => parseCollection(params.get("dreams")), [params]);
  const filteredItems = items.filter(item => (category === "all" || item.category === category) && (!savedOnly || collection.has(item.slug)) && (!isShared || shared.includes(item.slug)) && normalize(`${item.name} ${item.shortDescription} ${item.eyebrow}`).includes(normalize(query)));

  function update(key: string, value: string | null) {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key,value); else next.delete(key);
    window.history.replaceState(null, "", `${basePath}${pathname}${next.size ? `?${next}` : ""}`);
  }
  const shareUrl = `${basePath}${localizedPath("/collections",locale)}?dreams=${encodeURIComponent(encodeCollection(collection.slugs))}`;

  return <main id="main-content">
    <section className="border-b border-line py-12 sm:py-16"><Container size="wide">
      <p className="text-xs font-bold uppercase text-gold">{copy.collections.eyebrow}</p>
      <h1 className="mt-5 max-w-3xl font-serif text-5xl leading-tight sm:text-6xl">{isShared ? text.sharedCollection : copy.collections.title}</h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">{copy.collections.subtitle}</p>
      <p className="mt-4 max-w-2xl text-sm leading-6 text-muted">{text.savedNote}</p>
    </Container></section>
    <section className="py-10"><Container size="wide">
      <div className="flex flex-wrap items-center justify-between gap-5">
        <h2 className="font-serif text-3xl">{copy.collections.browserTitle}</h2>
        <label className="w-full sm:max-w-sm"><span className="sr-only">{copy.common.searchPlaceholder}</span><input type="search" className="h-12 w-full rounded-full border border-line bg-surface px-5 text-sm" ref={searchInput} defaultValue={query} placeholder={copy.common.searchPlaceholder} onChange={event => update("q",event.target.value)} /></label>
      </div>
      <div className="mt-7 flex flex-wrap gap-3" aria-label={copy.home.categoriesTitle}>
        {[{id:"all",title:copy.common.allCategories},...categories].map(entry => <button aria-pressed={category === entry.id} className={cx("rounded-full border px-5 py-3 text-sm font-bold", category === entry.id ? "border-ink bg-ink text-cream" : "border-line bg-surface")} key={entry.id} type="button" onClick={() => update("category",entry.id === "all" ? null : entry.id)}>{entry.title}</button>)}
        <button aria-pressed={savedOnly} className={cx("rounded-full border px-5 py-3 text-sm font-bold", savedOnly ? "border-gold bg-gold-soft" : "border-line bg-surface")} type="button" onClick={() => update("saved",savedOnly ? null : "1")}>{text.saved} ({collection.slugs.length})</button>
      </div>
      {isShared && shared.length > 0 ? <button type="button" onClick={() => collection.add(shared)} className="mt-6 rounded-full bg-ink px-6 py-3 font-bold text-cream">{shared.every(slug => collection.has(slug)) ? copy.actions.addedToCollection : text.saveShared}</button> : null}
      {collection.slugs.length > 0 ? <div className="mt-6"><ShareActions label={text.shareCollection} copiedLabel={copy.actions.copied} copyLabel={copy.actions.copyLink} shareLabel={copy.actions.share} sharedLabel={copy.actions.shared} title="Satoshi Dreams" text={text.collection} url={shareUrl} /></div> : null}
      <p className="mt-7 text-sm text-muted" role="status">{filteredItems.length} {filteredItems.length === 1 ? text.count.slice(0, -1) : text.count}</p>
      {filteredItems.length > 0 ? <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{filteredItems.map(item => <DreamCard item={item} key={item.slug} locale={locale} />)}</div> : <div className="mt-5 rounded-xl border border-line bg-surface p-10 text-center"><p className="font-serif text-2xl">{isShared && shared.length === 0 ? text.emptyShared : savedOnly ? copy.common.savedEmpty : copy.common.noResults}</p><button className="mt-5 font-bold underline underline-offset-4" onClick={() => { if (searchInput.current) searchInput.current.value = ""; window.history.replaceState(null, "", `${basePath}${pathname}`); }} type="button">{text.clearFilters}</button></div>}
    </Container></section>
  </main>;
}
