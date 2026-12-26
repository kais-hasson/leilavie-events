/** Wide enough for a full screen; phones send photos several times this size. */
const MAX_SIDE = 1800;
const SMALL_ENOUGH = 300 * 1024;

/** A smaller copy of a photo, so pages load fast. Returns the file itself if that is no better. */
export async function shrinkPhoto(file: File): Promise<Blob> {
  if (file.size <= SMALL_ENOUGH) {
    return file;
  }
  try {
    const image = await createImageBitmap(file);
    const scale = Math.min(1, MAX_SIDE / Math.max(image.width, image.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(image.width * scale);
    canvas.height = Math.round(image.height * scale);
    canvas.getContext('2d')?.drawImage(image, 0, 0, canvas.width, canvas.height);
    image.close();
    const draw = (type: string) =>
      new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, 0.85));
    let small = await draw('image/webp');
    // Some browsers cannot write WebP. JPEG has no transparency, so a PNG stays as it is.
    if (small?.type !== 'image/webp') {
      small = file.type === 'image/jpeg' ? await draw('image/jpeg') : null;
    }
    return small && small.size < file.size ? small : file;
  } catch {
    // Not a photo this browser can read: the API decides.
    return file;
  }
}
