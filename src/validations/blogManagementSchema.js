import { z } from 'zod';

export const createAdminBlogSchema = z.object({
  title: z.string().trim().optional().default(''),
  slug: z.string().trim().optional().default(''),
  category: z.string().trim().min(1, 'At least one category is required'),
  subcategory: z.string().trim().optional().default(''),
  shortDescription: z
    .string()
    .trim()
    .min(10, 'Short description must be at least 10 characters'),
  content: z.string().min(20, 'Blog content must be at least 20 characters'),
  seoTitle: z.string().trim().max(70, 'SEO title cannot exceed 70 characters').optional().default(''),
  focusKeyword: z.string().trim().optional().default(''),
  metaDescription: z
    .string()
    .trim()
    .max(160, 'Meta description cannot exceed 160 characters')
    .optional()
    .default(''),
  featuredImageAlt: z.string().trim().optional().default(''),
  featuredImageSize: z.string().trim().optional().default('original'),
  status: z.enum(['draft', 'published']).optional().default('draft'),
});

export const updateAdminBlogSchema = createAdminBlogSchema.partial();

export function validateAdminBlog(data, isEdit = false) {
  const schema = isEdit ? updateAdminBlogSchema : createAdminBlogSchema;
  const result = schema.safeParse(data);
  if (result.success) {
    return { success: true, errors: {} };
  }
  const errors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0];
    if (field && !errors[field]) {
      errors[field] = issue.message;
    }
  }
  return { success: false, errors };
}
