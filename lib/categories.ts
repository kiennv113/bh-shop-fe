import { prisma } from "@/lib/db";
import { slugify } from "@/lib/types/product";
import type { Category, CategoryInput } from "@/lib/types/category";

export class CategoryRuleError extends Error {}

export async function getAllCategories(): Promise<Category[]> {
  return prisma.category.findMany({
    orderBy: [{ position: "asc" }, { createdAt: "asc" }],
  });
}

async function resolveUniqueSlug(name: string, slug?: string, excludeId?: string) {
  const baseSlug = slug?.trim() || slugify(name);
  let candidate = baseSlug;
  let suffix = 1;

  while (true) {
    const existing = await prisma.category.findUnique({
      where: { slug: candidate },
    });

    if (!existing || existing.id === excludeId) {
      return candidate;
    }

    suffix += 1;
    candidate = `${baseSlug}-${suffix}`;
  }
}

async function assertNameFree(name: string, excludeId?: string) {
  const existing = await prisma.category.findUnique({ where: { name } });

  if (existing && existing.id !== excludeId) {
    throw new CategoryRuleError("Tên danh mục đã tồn tại.");
  }
}

export async function createCategory(input: CategoryInput): Promise<Category> {
  const name = input.name.trim();
  await assertNameFree(name);

  const slug = await resolveUniqueSlug(name, input.slug);
  const last = await prisma.category.findFirst({ orderBy: { position: "desc" } });

  return prisma.category.create({
    data: {
      name,
      slug,
      image: input.image.trim(),
      tagline: input.tagline.trim(),
      description: input.description.trim(),
      position: (last?.position ?? 0) + 1,
    },
  });
}

export async function updateCategory(id: string, input: CategoryInput): Promise<Category> {
  const existing = await prisma.category.findUnique({ where: { id } });

  if (!existing) {
    throw new CategoryRuleError("Không tìm thấy danh mục.");
  }

  const name = input.name.trim();
  await assertNameFree(name, id);
  const slug = await resolveUniqueSlug(name, input.slug, id);

  const [category] = await prisma.$transaction([
    prisma.category.update({
      where: { id },
      data: {
        name,
        slug,
        image: input.image.trim(),
        tagline: input.tagline.trim(),
        description: input.description.trim(),
      },
    }),
    prisma.product.updateMany({
      where: { category: existing.name },
      data: { category: name },
    }),
  ]);

  return category;
}

export async function deleteCategory(id: string): Promise<void> {
  const existing = await prisma.category.findUnique({ where: { id } });

  if (!existing) {
    throw new CategoryRuleError("Không tìm thấy danh mục.");
  }

  const productCount = await prisma.product.count({ where: { category: existing.name } });

  if (productCount > 0) {
    throw new CategoryRuleError(
      `Danh mục đang có ${productCount} sản phẩm. Hãy chuyển hoặc xóa các sản phẩm đó trước.`,
    );
  }

  await prisma.category.delete({ where: { id } });
}