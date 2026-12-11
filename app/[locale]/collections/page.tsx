import { Suspense } from "react";
import { CollectionsPage } from "@/app/collections/_components/collections-page";
import { pageMetadata } from "@/lib/metadata";
import { siteCopy } from "@/data/site";
import type { Locale } from "@/types";
export async function generateMetadata({ params }: { params: Promise<{locale: Locale}> }) { const {locale} = await params; return pageMetadata(locale,"/collections",siteCopy[locale].collections.title); }
export default function Page() { return <Suspense><CollectionsPage /></Suspense>; }
