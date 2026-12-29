export function slugifyText(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function getBlogPath(blog: {
  id: string;
  category: string;
  categorySlug?: string;
}): string {
  const catSlug = blog.categorySlug || slugifyText(blog.category) || "ai-tools";
  return `/blog/${catSlug}/${blog.id}`;
}
