import { z } from 'zod';

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

const seoMetaSchema = z.object({
  metaTitle: z
    .string()
    .trim()
    .max(70, 'Meta title cannot exceed 70 characters')
    .optional()
    .default(''),
  metaDescription: z
    .string()
    .trim()
    .max(160, 'Meta description cannot exceed 160 characters')
    .optional()
    .default(''),
});

export const createSubCategorySchema = z.object({
  category: z.string().regex(objectIdRegex, 'Invalid parent category ID'),
  name: z
    .string({ required_error: 'Subcategory name is required' })
    .min(2, 'Subcategory name must be at least 2 characters')
    .max(60, 'Subcategory name cannot exceed 60 characters')
    .trim(),
  description: z.string().max(300, 'Description cannot exceed 300 characters').optional().default(''),
  seoMeta: seoMetaSchema.optional().default({}),
  isActive: z.boolean().optional().default(true),
});

export const updateSubCategorySchema = z
  .object({
    category: z.string().regex(objectIdRegex, 'Invalid parent category ID').optional(),
    name: z.string().min(2, 'Subcategory name must be at least 2 characters').max(60).trim().optional(),
    description: z.string().max(300).optional(),
    seoMeta: z
      .object({
        metaTitle: z.string().trim().max(70).optional(),
        metaDescription: z.string().trim().max(160).optional(),
      })
      .optional(),
    isActive: z.boolean().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  });

export const toggleSubCategoryStatusSchema = z.object({
  isActive: z.boolean({ required_error: 'isActive must be true or false' }),
});

export function validateCreateSubCategory(data) {
  const result = createSubCategorySchema.safeParse(data);
  if (result.success) return { success: true, data: result.data, errors: {} };
  const errors = {};
  for (const issue of result.error.issues) {
    const field = issue.path.join('.');
    if (field && !errors[field]) errors[field] = issue.message;
  }
  return { success: false, data: null, errors };
}

export function validateUpdateSubCategory(data) {
  const result = updateSubCategorySchema.safeParse(data);
  if (result.success) return { success: true, data: result.data, errors: {} };
  const errors = {};
  for (const issue of result.error.issues) {
    const field = issue.path.join('.');
    if (field && !errors[field]) errors[field] = issue.message;
  }
  return { success: false, data: null, errors };
}
