"use client";

import { languageLabels, localeNames } from "@/data/site";
import { experienceCopy } from "@/data/experience";
import { locales } from "@/types";
import { Icon } from "@/ui/components/icon";
import { useLanguage } from "../language-provider";
import { PreferenceMenu } from "./preference-menu";

const languageOptions = locales.map(value => ({ value, label: localeNames[value], lang: value }));

export function LanguageControl() {
  const { locale, setLocale } = useLanguage();
  return (
    <PreferenceMenu
      className="language-control gap-1.5 px-2.5 text-[11px] font-extrabold tracking-wide sm:gap-2 sm:px-3"
      label={experienceCopy[locale].language}
      onChange={setLocale}
      options={languageOptions}
      value={locale}
    >
      <Icon className="hidden text-muted sm:block" name="globe" size={15} />
      <span aria-hidden="true">{languageLabels[locale]}</span>
      <Icon className="text-muted transition-transform [[aria-expanded=true]_&]:rotate-180" name="chevronDown" size={12} />
    </PreferenceMenu>
  );
}
