import { AboutPage } from "@/app/about/_components/about-page";
import { pageMetadata } from "@/lib/metadata";
import { siteCopy } from "@/data/site";
import type { Locale } from "@/types";
export async function generateMetadata({ params }: { params: Promise<{locale: Locale}> }) { const {locale} = await params; return pageMetadata(locale,"/about",siteCopy[locale].about.title); }
export default function Page() { return <AboutPage />; }
