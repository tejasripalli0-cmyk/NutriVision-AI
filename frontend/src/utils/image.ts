export const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const MAX_SOURCE_MB = 25; // hard limit for chosen files
const SHRINK_ABOVE_BYTES = 4 * 1024 * 1024; // large photos get downscaled before upload
const MAX_SIDE = 1600;

export function validateImageFile(file: File): string | null {
  if (!ACCEPTED_TYPES.includes(file.type)) {
    const ext = file.name.includes(".") ? file.name.split(".").pop()!.toUpperCase() : "That";
    return `${ext} files aren't supported. Please choose a JPEG, PNG or WebP image.`;
  }
  if (file.size === 0) return "That file is empty. Please choose another image.";
  if (file.size > MAX_SOURCE_MB * 1024 * 1024) return `That image is larger than ${MAX_SOURCE_MB} MB. Please choose a smaller one.`;
  return null;
}

/** Downscales very large photos (phone cameras) to keep uploads fast. Falls back to the original. */
export async function prepareForUpload(file: Blob, name: string): Promise<{ blob: Blob; name: string }> {
  if (file.size <= SHRINK_ABOVE_BYTES) return { blob: file, name };
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, MAX_SIDE / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    bmp.close();
    const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, "image/jpeg", 0.9));
    if (blob) return { blob, name: name.replace(/\.\w+$/, "") + ".jpg" };
  } catch { /* fall through to the original */ }
  return { blob: file, name };
}
