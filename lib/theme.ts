export const themeStorageKey = "satoshi-dreams.theme.v1";

// Runs before page content is parsed, so a saved preference also applies to
// the first paint of a static export. No request-time cookies are needed.
export const themeInitializationScript = `(() => {
  const root = document.documentElement;
  let preference = "system";
  try {
    const saved = localStorage.getItem(${JSON.stringify(themeStorageKey)});
    if (saved === "light" || saved === "dark") preference = saved;
  } catch {}
  root.dataset.themePreference = preference;
  root.dataset.theme = preference === "dark" ||
    (preference === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches)
      ? "dark" : "light";
})();`;
