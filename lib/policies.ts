import sanitizeHtml from "sanitize-html";

import { prisma } from "@/lib/db";
import { POLICIES, type Policy, type PolicyInfo } from "@/lib/types/policy";

// Chỉ giữ lại những thẻ mà trình soạn thảo tạo ra.
const sanitizeOptions: sanitizeHtml.IOptions = {
  allowedTags: ["p", "br", "h2", "h3", "strong", "em", "u", "s", "ul", "ol", "li", "blockquote", "hr", "a"],
  allowedAttributes: {
    a: ["href", "target", "rel"],
    ol: ["start"],
    p: ["style"],
    h2: ["style"],
    h3: ["style"],
  },
  allowedStyles: { "*": { "text-align": [/^(left|center|right|justify)$/] } },
  allowedSchemes: ["http", "https", "mailto", "tel"],
  allowProtocolRelative: false,
  transformTags: {
    a: sanitizeHtml.simpleTransform("a", { target: "_blank", rel: "noopener noreferrer" }),
  },
};

function toPolicy({ slug, title }: PolicyInfo, row?: { content: string; updatedAt: Date } | null): Policy {
  return {
    slug,
    title,
    content: row ? sanitizeHtml(row.content, sanitizeOptions) : "",
    updatedAt: row?.updatedAt.toISOString() ?? null,
  };
}

export async function getPolicy(info: PolicyInfo): Promise<Policy> {
  return toPolicy(info, await prisma.policy.findUnique({ where: { slug: info.slug } }));
}

export async function getAllPolicies(): Promise<Policy[]> {
  const rows = await prisma.policy.findMany();

  return POLICIES.map((info) =>
    toPolicy(
      info,
      rows.find((row) => row.slug === info.slug),
    ),
  );
}

export async function savePolicy(info: PolicyInfo, content: string): Promise<Policy> {
  const clean = sanitizeHtml(content, sanitizeOptions);

  await prisma.policy.upsert({
    where: { slug: info.slug },
    create: { slug: info.slug, content: clean },
    update: { content: clean },
  });

  return getPolicy(info);
}
