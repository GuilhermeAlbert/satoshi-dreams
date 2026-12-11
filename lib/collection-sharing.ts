type FileShareCapabilities = {
  share?: (data: ShareData) => unknown;
  canShare?: (data: ShareData) => boolean;
};

export function canShareCollectionImage(file: File, capabilities: FileShareCapabilities) {
  try {
    return typeof capabilities.share === "function" && typeof capabilities.canShare === "function" && capabilities.canShare({ files: [file] });
  } catch {
    return false;
  }
}

export function isCancelledShare(error: unknown) {
  return typeof error === "object" && error !== null && "name" in error && error.name === "AbortError";
}
