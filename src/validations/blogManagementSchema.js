import { z } from 'zod';

const parseKeywordsField = (val) => {
  if (Array.isArray(val)) return val.map((k) => String(k).trim()).filter(Boolean);
  if (typeof val === 'string') {
    return val
      .split(',')
      .map((k) => k.trim())
      .filter(Boolean);
  }
  return [];
};

export const createAdminBlogSchema = z.object({
  title: z.string().trim().min(3, 'Blog title is required'),
  slug: z.string().trim().optional().default(''),
  category: z.string().trim().min(1, 'At least one category is required'),
  subcategory: z.string().trim().optional().default(''),
  shortDescription: z
    .string()
    .trim()
    .min(10, 'Short description is required'),
  content: z.string().min(20, 'Blog content is required'),
  metaTitle: z.string().trim().max(70, 'Meta title cannot exceed 70 characters').optional().default(''),
  focusKeyword: z.string().trim().optional().default(''),
  secondaryKeywords: z.preprocess(
    parseKeywordsField,
    z.array(z.string()).optional().default([])
  ),
  metaDescription: z
    .string()
    .trim()
    .max(160, 'Meta description cannot exceed 160 characters')
    .optional()
    .default(''),
  featuredImageUrl: z
    .string()
    .trim()
    .url('Please enter a valid URL')
    .optional()
    .or(z.literal('')),
  featuredImageAlt: z.string().trim().optional().default(''),
  featuredImageSize: z.string().trim().optional().default('original'),
  faqs: z
    .array(
      z.object({
        question: z.string().trim(),
        answer: z.string().trim(),
      })
    )
    .optional()
    .default([]),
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
