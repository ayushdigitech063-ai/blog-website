import { z } from 'zod';

const MAX_IMAGE_SIZE = 2 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export const blogSubmissionSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address'),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{7,20}$/, 'Please enter a valid phone number'),
  category: z
    .string()
    .trim()
    .min(1, 'Please select a category'),
  subcategory: z
    .string()
    .trim()
    .min(1, 'Please select a subcategory'),
  shortDescription: z
    .string()
    .trim()
    .min(10, 'Short description must be at least 10 characters'),
  content: z
    .string()
    .trim()
    .min(50, 'Blog content must be at least 50 characters'),
  seoTitle: z
    .string()
    .trim()
    .max(70, 'SEO title cannot exceed 70 characters')
    .optional()
    .default(''),
  focusKeyword: z
    .string()
    .trim()
    .max(60, 'Focus keyword cannot exceed 60 characters')
    .optional()
    .default(''),
  metaDescription: z
    .string()
    .trim()
    .max(160, 'Meta description cannot exceed 160 characters')
    .optional()
    .default(''),
  suggestedSlug: z
    .string()
    .trim()
    .regex(/^[a-z0-9-]*$/, 'Slug can only contain lowercase letters, numbers, and hyphens')
    .optional()
    .default(''),
  imageSize: z
    .enum(['original', 'small', 'medium', 'large'])
    .optional()
    .default('original'),
  faqs: z
    .array(
      z.object({
        question: z.string().trim(),
        answer: z.string().trim(),
      })
    )
    .optional()
    .default([]),
  image: z
    .custom((val) => val instanceof File, 'Please upload a featured image')
    .refine((file) => !file || ALLOWED_IMAGE_TYPES.includes(file.type), {
      message: 'Only JPG, PNG, or WEBP images are allowed',
    })
    .refine((file) => !file || file.size <= MAX_IMAGE_SIZE, {
      message: 'Image size must be 2MB or less',
    }),
  agreed: z
    .boolean()
    .refine((val) => val === true, {
      message: 'You must agree to the Terms & Conditions and Content Guidelines',
    }),
});

export function validateBlogSubmission(data) {
  const result = blogSubmissionSchema.safeParse(data);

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
