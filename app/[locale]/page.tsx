import { HomePage } from "@/app/_components/home/home-page";
import { pageMetadata } from "@/lib/metadata";
import { siteCopy } from "@/data/site";
import type { Locale } from "@/types";
export async function generateMetadata({ params }: { params: Promise<{locale: Locale}> }) { const {locale} = await params; return pageMetadata(locale,"/",siteCopy[locale].title); }
export default function Page() { return <HomePage />; }
