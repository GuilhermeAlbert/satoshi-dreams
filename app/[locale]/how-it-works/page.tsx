import { HowItWorksPage } from "@/app/how-it-works/_components/how-it-works-page";
import { storyCopy } from "@/app/how-it-works/_components/how-it-works-page/story-copy";
import { pageMetadata } from "@/lib/metadata";
import type { Locale } from "@/types";
export async function generateMetadata({ params }: { params: Promise<{locale: Locale}> }) {
  const { locale } = await params;
  const text = storyCopy[locale];
  return pageMetadata(locale, "/how-it-works", text.metadataTitle, text.metadataDescription);
}
export default function Page() { return <HowItWorksPage />; }
