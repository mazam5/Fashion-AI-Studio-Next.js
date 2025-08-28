export const fileToBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      const img = new window.Image();
      img.src = reader.result as string;

      img.onload = () => {
        const maxSize = 1920;
        let { width, height } = img;

        if (width > maxSize || height > maxSize) {
          const scale = Math.min(maxSize / width, maxSize / height);
          width = Math.floor(width * scale);
          height = Math.floor(height * scale);
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) return reject(new Error("Canvas context not available"));

        ctx.drawImage(img, 0, 0, width, height);

        const mimeType =
          file.type && file.type.startsWith("image/")
            ? file.type
            : "image/jpeg";

        resolve(canvas.toDataURL(mimeType, 0.9));
      };

      img.onerror = (err) => reject(err);
    };

    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(file);
  });

export const addToLocalStorageArray = <T>(key: string, newObject: T): void => {
  if (typeof window === "undefined") return;

  try {
    const existing = localStorage.getItem(key);
    const array: T[] = existing ? JSON.parse(existing) : [];
    array.push(newObject);
    localStorage.setItem(key, JSON.stringify(array));
  } catch (error) {
    console.error("Error working with localStorage", error);
  }
};

export const retryWithBackoff = async <T>(
  fn: () => Promise<T>,
  retries = 3,
  delay = 1000
): Promise<T> => {
  try {
    return await fn();
  } catch (error) {
    if (retries <= 0) throw error;
    await new Promise((res) => setTimeout(res, delay));
    return retryWithBackoff(fn, retries - 1, delay * 2);
  }
};

export const findCreatedAgo = (timestamp: string): string => {
  const postDate = new Date(timestamp);
  const now = new Date();
  const diffMs = now.getTime() - postDate.getTime();

  const seconds = Math.floor(diffMs / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const weeks = Math.floor(days / 7);
  const months = Math.floor(days / 30);
  const years = Math.floor(days / 365);

  if (seconds < 60) return `${seconds}s ago`;
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  if (weeks < 5) return `${weeks}w ago`;
  if (months < 12) return `${months}mo ago`;
  return `${years}y ago`;
};
