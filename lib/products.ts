import { prisma } from "@/lib/db";
import { formatProduct, normalizeImages, serializeDetails, slugify, type Product, type ProductInput } from "@/lib/types/product";

export async function getAllProducts(): Promise<Product[]> {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
  });

  return products.map(formatProduct);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const product = await prisma.product.findUnique({
    where: { slug },
  });

  return product ? formatProduct(product) : null;
}

export async function getProductById(id: string): Promise<Product | null> {
  const product = await prisma.product.findUnique({
    where: { id },
  });

  return product ? formatProduct(product) : null;
}

async function resolveUniqueSlug(name: string, slug?: string, excludeId?: string) {
  const baseSlug = slug?.trim() || slugify(name);
  let candidate = baseSlug;
  let suffix = 1;

  while (true) {
    const existing = await prisma.product.findUnique({
      where: { slug: candidate },
    });

    if (!existing || existing.id === excludeId) {
      return candidate;
    }

    suffix += 1;
    candidate = `${baseSlug}-${suffix}`;
  }
}

export async function createProduct(input: ProductInput): Promise<Product> {
  const slug = await resolveUniqueSlug(input.name, input.slug);
  const images = normalizeImages(input.images);

  const product = await prisma.product.create({
    data: {
      slug,
      name: input.name.trim(),
      price: input.price.trim(),
      note: input.note.trim(),
      image: images[0] ?? "",
      images,
      category: input.category.trim(),
      description: input.description.trim(),
      details: serializeDetails(input.details),
      dimensions: input.dimensions.trim(),
      material: input.material.trim(),
      care: input.care.trim(),
    },
  });

  return formatProduct(product);
}

export async function updateProduct(id: string, input: ProductInput): Promise<Product> {
  const slug = await resolveUniqueSlug(input.name, input.slug, id);
  const images = normalizeImages(input.images);

  const product = await prisma.product.update({
    where: { id },
    data: {
      slug,
      name: input.name.trim(),
      price: input.price.trim(),
      note: input.note.trim(),
      image: images[0] ?? "",
      images,
      category: input.category.trim(),
      description: input.description.trim(),
      details: serializeDetails(input.details),
      dimensions: input.dimensions.trim(),
      material: input.material.trim(),
      care: input.care.trim(),
    },
  });

  return formatProduct(product);
}

export async function deleteProduct(id: string): Promise<void> {
  await prisma.product.delete({
    where: { id },
  });
}
