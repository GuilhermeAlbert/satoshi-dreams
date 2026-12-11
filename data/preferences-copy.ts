import type { Locale } from "@/types";

export const preferencesCopy: Record<Locale, {
  appearance: string;
  system: string;
  light: string;
  dark: string;
}> = {
  en: { appearance: "Appearance", system: "Use device setting", light: "Light", dark: "Dark" },
  "pt-br": { appearance: "Aparência", system: "Usar ajuste do aparelho", light: "Claro", dark: "Escuro" },
  es: { appearance: "Apariencia", system: "Usar ajuste del dispositivo", light: "Claro", dark: "Oscuro" },
};
