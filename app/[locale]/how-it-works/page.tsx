import { HowItWorksPage } from "@/app/how-it-works/_components/how-it-works-page";
import { pageMetadata } from "@/lib/metadata";
import { siteCopy } from "@/data/site";
import type { Locale } from "@/types";
export async function generateMetadata({ params }: { params: Promise<{locale: Locale}> }) { const {locale} = await params; return pageMetadata(locale,"/how-it-works",siteCopy[locale].how.title); }
export default function Page() { return <HowItWorksPage />; }
