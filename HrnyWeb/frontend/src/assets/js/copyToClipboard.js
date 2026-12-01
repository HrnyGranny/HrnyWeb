export async function copyToClipboard(text) {
  if (typeof navigator === "undefined" || !navigator.clipboard?.writeText) {
    throw new Error("Clipboard access is not available in this browser.")
  }

  await navigator.clipboard.writeText(text)
}
