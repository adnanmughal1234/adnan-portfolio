import { slugify } from "./utils";

/**
 * Uploads: images are resized and converted to WebP in the browser (small, fast pages),
 * PDFs are kept as they are. Returns the public path and the base64 content to commit.
 */

const readAsDataURL = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });

const loadImage = (src) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("This image could not be read."));
    img.src = src;
  });

export async function prepareUpload(file, { maxSize = 1600, name = "image" } = {}) {
  const stamp = Date.now().toString(36);
  const base = slugify(name || file.name.replace(/\.[^.]+$/, ""));

  if (file.type === "application/pdf") {
    if (file.size > 3 * 1024 * 1024) throw new Error("PDF is too big. Please keep it under 3 MB.");
    const dataUrl = await readAsDataURL(file);
    const path = `/uploads/${base}-${stamp}.pdf`;
    return { path, dataUrl, base64: dataUrl.split(",")[1] };
  }

  if (!file.type.startsWith("image/") || file.type === "image/svg+xml") {
    throw new Error("Please choose a JPG, PNG or WebP image (or a PDF for the resume).");
  }

  const original = await readAsDataURL(file);
  const img = await loadImage(original);
  const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(img.width * scale);
  canvas.height = Math.round(img.height * scale);
  canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
  let dataUrl = canvas.toDataURL("image/webp", 0.85);
  let ext = "webp";
  if (!dataUrl.startsWith("data:image/webp")) {
    // Very old Safari: no WebP encoder.
    dataUrl = canvas.toDataURL("image/jpeg", 0.85);
    ext = "jpg";
  }
  return { path: `/uploads/${base}-${stamp}.${ext}`, dataUrl, base64: dataUrl.split(",")[1] };
}
