export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://guilhermealbert.github.io/satoshi-dreams";
export const repositoryUrl = "https://github.com/GuilhermeAlbert/satoshi-dreams";
export const fortuneBtc = 1_000_000;
export const referenceUsdPerBtc = 73_000;

export function assetPath(path: string) {
  return `${basePath}${path}`;
}
