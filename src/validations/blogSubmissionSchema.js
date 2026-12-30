import { z } from 'zod';

const MAX_IMAGE_SIZE = 2 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

function parseKeywordsField(val) {
  if (Array.isArray(val)) return val.map((s) => String(s).trim()).filter(Boolean);
  if (typeof val === 'string') {
    return val
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

export const blogSubmissionSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Name is required'),
  email: z
    .string()
    .trim()
    .email('Valid email is required'),
  phone: z
    .string()
    .trim()
    .min(7, 'Valid phone number is required'),
  category: z
    .string()
    .trim()
    .min(1, 'At least one category is required'),
  subcategory: z
    .string()
    .trim()
    .optional()
    .default(''),
  shortDescription: z
    .string()
    .trim()
    .min(10, 'Short description is required'),
  content: z
    .string()
    .trim()
    .min(20, 'Blog content is required'),
  title: z
    .string()
    .trim()
    .optional()
    .default(''),
  metaTitle: z
    .string()
    .trim()
    .max(70, 'Meta title cannot exceed 70 characters')
    .optional()
    .default(''),
  focusKeyword: z
    .string()
    .trim()
    .optional()
    .default(''),
  secondaryKeywords: z.preprocess(
    parseKeywordsField,
    z.array(z.string()).optional().default([])
  ),
  suggestedSlug: z
    .string()
    .trim()
    .optional()
    .default(''),
  metaDescription: z
    .string()
    .trim()
    .max(160, 'Meta description cannot exceed 160 characters')
    .optional()
    .default(''),
  image: z
    .custom((val) => val instanceof File, 'Please upload a featured image')
    .refine((file) => !file || ALLOWED_IMAGE_TYPES.includes(file.type), {
      message: 'Only JPG, PNG, or WEBP images are allowed',
    })
    .refine((file) => !file || file.size <= MAX_IMAGE_SIZE, {
      message: 'Image size must be 2MB or less',
    }),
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
  agreed: z
    .boolean()
    .refine((val) => val === true, {
      message: 'You must agree to Terms & Conditions and Content Guidelines',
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
