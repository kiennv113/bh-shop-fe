export type Product = {
  id: string;
  slug: string;
  name: string;
  price: string;
  note: string;
  image: string;
  images: string[];
  category: string;
  description: string;
  details: string[];
  dimensions: string;
  material: string;
  care: string;
  createdAt: Date;
  updatedAt: Date;
};

export type ProductInput = {
  name: string;
  slug?: string;
  price: string;
  note: string;
  images: string[];
  category: string;
  description: string;
  details: string[];
  dimensions: string;
  material: string;
  care: string;
};

export function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function formatProduct(product: {
  id: string;
  slug: string;
  name: string;
  price: string;
  note: string;
  image: string;
  images: string[];
  category: string;
  description: string;
  details: string;
  dimensions: string;
  material: string;
  care: string;
  createdAt: Date;
  updatedAt: Date;
}): Product {
  let details: string[] = [];

  try {
    const parsed = JSON.parse(product.details) as unknown;
    if (Array.isArray(parsed)) {
      details = parsed.filter((item): item is string => typeof item === "string");
    }
  } catch {
    details = [];
  }

  const images =
    product.images.length > 0
      ? product.images
      : product.image
        ? [product.image]
        : [];

  return {
    ...product,
    image: images[0] ?? "",
    images,
    details,
  };
}

export function serializeDetails(details: string[]) {
  return JSON.stringify(details.map((item) => item.trim()).filter(Boolean));
}

export function normalizeImages(images: string[]) {
  return images.map((item) => item.trim()).filter(Boolean);
}
