"use client";

import { useSyncExternalStore } from "react";
import { preferencesCopy } from "@/data/preferences-copy";
import { themeStorageKey } from "@/lib/theme";
import { Icon } from "@/ui/components/icon";
import type { IconName } from "@/types";
import { useLanguage } from "../language-provider";
import { PreferenceMenu } from "./preference-menu";

type ThemePreference = "system" | "light" | "dark";
const themeChangeEvent = "satoshi-dreams:theme-change";
const themeIcons: Record<ThemePreference, IconName> = { system: "monitor", light: "sun", dark: "moon" };

function normalizePreference(value: string | null | undefined): ThemePreference {
  return value === "light" || value === "dark" ? value : "system";
}

function applyPreference(preference: ThemePreference) {
  const root = document.documentElement;
  root.dataset.themePreference = preference;
  root.dataset.theme = preference === "dark" ||
    (preference === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches)
    ? "dark" : "light";
}

function subscribe(onChange: () => void) {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  function syncSystem() {
    applyPreference(getSnapshot());
    onChange();
  }
  function syncStorage(event: StorageEvent) {
    if (event.key === themeStorageKey || event.key === null) {
      applyPreference(normalizePreference(event.newValue));
      onChange();
    }
  }
  media.addEventListener("change", syncSystem);
  window.addEventListener("storage", syncStorage);
  window.addEventListener(themeChangeEvent, onChange);
  return () => {
    media.removeEventListener("change", syncSystem);
    window.removeEventListener("storage", syncStorage);
    window.removeEventListener(themeChangeEvent, onChange);
  };
}

function getSnapshot() {
  return normalizePreference(document.documentElement.dataset.themePreference);
}

function getServerSnapshot(): ThemePreference {
  return "system";
}

function setPreference(preference: ThemePreference) {
  applyPreference(preference);
  try { window.localStorage.setItem(themeStorageKey, preference); } catch { /* The preference still applies to this visit. */ }
  window.dispatchEvent(new Event(themeChangeEvent));
}

export function ThemeControl() {
  const { locale } = useLanguage();
  const text = preferencesCopy[locale];
  const preference = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const options = (["system", "light", "dark"] as const).map(value => ({ value, label: text[value], icon: themeIcons[value] }));
  return (
    <PreferenceMenu className="size-11" label={text.appearance} onChange={setPreference} options={options} value={preference} wrapperClassName="theme-menu">
      <Icon name={themeIcons[preference]} size={18} />
    </PreferenceMenu>
  );
}
