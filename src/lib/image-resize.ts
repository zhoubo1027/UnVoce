/** Shrink a chosen picture in the browser so phone photos upload quickly. */
export async function shrinkImage(file: File, maxSide = 1400): Promise<Blob> {
  if (!file.type.startsWith("image/")) throw new Error("Choose a picture file.");
  if (file.type === "image/gif" && file.size < 3_000_000) return file;

  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error("That picture could not be opened. Try a JPG, PNG, or WebP file.");
  }

  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Could not prepare that picture.");
  context.fillStyle = "#15201c";
  context.fillRect(0, 0, width, height);
  context.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.88));
  if (!blob) throw new Error("Could not prepare that picture.");
  return blob;
}
