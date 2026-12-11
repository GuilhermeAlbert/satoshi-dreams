"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useLanguage } from "@/app/_components/language-provider";
import { localizedPath } from "@/lib/i18n";

export function LocalizedLink({ href, ...props }: ComponentProps<typeof Link>) {
  const { locale } = useLanguage();
  return <Link {...props} href={typeof href === "string" ? localizedPath(href, locale) : href} />;
}
