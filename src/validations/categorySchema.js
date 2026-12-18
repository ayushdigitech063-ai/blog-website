import { z } from 'zod';

const subCategoryItemSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Subcategory name must be at least 2 characters')
    .max(60, 'Subcategory name cannot exceed 60 characters'),
  description: z
    .string()
    .trim()
    .max(300, 'Description cannot exceed 300 characters')
    .optional()
    .default(''),
});

export const createCategorySchema = z.object({
  name: z
    .string({ required_error: 'Category name is required' })
    .trim()
    .min(2, 'Category name must be at least 2 characters')
    .max(60, 'Category name cannot exceed 60 characters'),
  description: z
    .string()
    .trim()
    .max(300, 'Description cannot exceed 300 characters')
    .optional()
    .default(''),
  subCategories: z.array(subCategoryItemSchema).optional().default([]),
  showInNavbar: z.boolean().optional().default(false),
  navbarOrder: z
    .number()
    .int('Navbar order must be an integer')
    .min(1, 'Navbar order must be between 1 and 7')
    .max(7, 'Navbar order cannot exceed 7')
    .nullable()
    .optional(),
  seoMeta: z
    .object({
      metaTitle: z.string().trim().max(70, 'Meta title cannot exceed 70 characters').optional().default(''),
      metaDescription: z
        .string()
        .trim()
        .max(160, 'Meta description cannot exceed 160 characters')
        .optional()
        .default(''),
    })
    .optional()
    .default({ metaTitle: '', metaDescription: '' }),
});

export function validateCreateCategory(data) {
  const result = createCategorySchema.safeParse(data);
  if (result.success) {
    return { success: true, data: result.data, errors: {} };
  }

  const errors = {};
  for (const issue of result.error.issues) {
    const field = issue.path.join('.');
    if (field && !errors[field]) {
      errors[field] = issue.message;
    }
  }
  return { success: false, data: null, errors };
}
