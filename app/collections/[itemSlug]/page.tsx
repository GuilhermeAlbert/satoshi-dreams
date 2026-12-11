import { dreamItems } from "@/data/catalog";
import { LocaleRedirect } from "@/app/_components/locale-redirect";
export const dynamicParams = false;
export function generateStaticParams() { return dreamItems.map(item => ({itemSlug:item.slug})); }
export default async function Page({params}: { params: Promise<{itemSlug:string}> }) { const {itemSlug}=await params; return <LocaleRedirect path={`/collections/${itemSlug}`} />; }
