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

const subCategoryItemSchema = z.union([
  z
    .string()
    .min(2, 'Subcategory name must be at least 2 characters')
    .max(60, 'Subcategory name cannot exceed 60 characters')
    .trim(),
  z.object({
    _id: z.string().regex(objectIdRegex, 'Invalid subcategory ID').optional(),
    name: z
      .string()
      .min(2, 'Subcategory name must be at least 2 characters')
      .max(60, 'Subcategory name cannot exceed 60 characters')
      .trim(),
    description: z
      .string()
      .max(300, 'Description cannot exceed 300 characters')
      .optional()
      .default(''),
    seoMeta: seoMetaSchema.optional().default({}),
    isActive: z.boolean().optional().default(true),
  }),
]);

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
  seoMeta: seoMetaSchema.optional().default({}),
});

export const updateCategorySchema = z
  .object({
    name: z.string().min(2, 'Category name must be at least 2 characters').max(60).trim().optional(),
    description: z.string().max(300).optional(),
    subCategories: z.array(subCategoryItemSchema).optional(),
    showInNavbar: z.boolean().optional(),
    navbarOrder: z
      .number()
      .int('Navbar order must be an integer')
      .min(1, 'Navbar order must be between 1 and 7')
      .max(7, 'Navbar order cannot exceed 7')
      .nullable()
      .optional(),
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

export function validateUpdateCategory(data) {
  const result = updateCategorySchema.safeParse(data);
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
