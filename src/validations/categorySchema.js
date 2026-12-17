import { z } from 'zod';

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

const subcategoryItemSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Subcategory name must be at least 2 characters')
    .max(60, 'Subcategory name cannot exceed 60 characters'),
  description: z.string().max(300, 'Description cannot exceed 300 characters').optional().default(''),
});

export const createCategorySchema = z
  .object({
    name: z
      .string({ required_error: 'Category name is required' })
      .trim()
      .min(2, 'Category name must be at least 2 characters')
      .max(60, 'Category name cannot exceed 60 characters'),
    description: z
      .string()
      .max(300, 'Description cannot exceed 300 characters')
      .optional()
      .default(''),
    parentCategory: z
      .string()
      .regex(objectIdRegex, 'Invalid parent category ID')
      .nullable()
      .optional()
      .or(z.literal('')),
    subcategories: z.array(subcategoryItemSchema).optional().default([]),
    showInNavbar: z.boolean().optional().default(false),
    navbarOrder: z
      .number()
      .int('Navbar order must be an integer')
      .min(1, 'Navbar order must be between 1 and 7')
      .max(7, 'Navbar order cannot exceed 7')
      .nullable()
      .optional(),
  })
  .superRefine((data, ctx) => {
    if (data.parentCategory && data.showInNavbar) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['showInNavbar'],
        message: 'Subcategories cannot be placed directly in the main navbar',
      });
    }
    if (data.parentCategory && data.subcategories && data.subcategories.length > 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['subcategories'],
        message: 'A subcategory cannot have nested subcategories',
      });
    }
  });

export function validateCreateCategory(data) {
  const result = createCategorySchema.safeParse(data);
  if (result.success) {
    return { success: true, data: result.data, errors: {} };
  }

  const errors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0];
    if (field && !errors[field]) {
      errors[field] = issue.message;
    }
  }
  return { success: false, data: null, errors };
}
