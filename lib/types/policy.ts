export const POLICIES = [
  { slug: "bao-hanh", title: "Chính sách bảo hành" },
  { slug: "bao-mat", title: "Chính sách bảo mật" },
  { slug: "doi-tra-hang", title: "Chính sách đổi trả hàng" },
  { slug: "giao-hang", title: "Chính sách giao hàng" },
] as const;

export type PolicyInfo = (typeof POLICIES)[number];

export type Policy = {
  slug: string;
  title: string;
  content: string;
  updatedAt: string | null;
};

export function findPolicy(slug: string): PolicyInfo | undefined {
  return POLICIES.find((policy) => policy.slug === slug);
}
