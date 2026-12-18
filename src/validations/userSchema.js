import { z } from 'zod';

const phoneRegex = /^(?:\+91[\-\s]?)?[6-9]\d{9}$/;

const optionalUrlSchema = z
  .string()
  .trim()
  .url('Please enter a valid URL (starting with http:// or https://)')
  .optional()
  .or(z.literal(''));

const socialLinksSchema = z.object({
  linkedin: optionalUrlSchema,
  twitter: optionalUrlSchema,
  facebook: optionalUrlSchema,
  youtube: optionalUrlSchema,
  instagram: optionalUrlSchema,
  website: optionalUrlSchema,
});

export const CREATABLE_ROLES = ['admin', 'seo_manager', 'author'];

export const createUserSchema = z
  .object({
    name: z
      .string({ error: 'Name is required' })
      .trim()
      .min(2, 'Name must be at least 2 characters')
      .max(80, 'Name cannot exceed 80 characters'),
    email: z
      .string({ error: 'Email is required' })
      .trim()
      .toLowerCase()
      .email('Please enter a valid email address'),
    phone: z.string().trim().optional().default(''),
    password: z
      .string({ error: 'Password is required' })
      .min(6, 'Password must be at least 6 characters')
      .max(64, 'Password cannot exceed 64 characters'),
    role: z.enum(CREATABLE_ROLES, {
      error: 'Role must be one of: admin, seo_manager, author',
    }),
    avatar: optionalUrlSchema,
    bio: z
      .string()
      .trim()
      .max(300, 'Bio cannot exceed 300 characters')
      .optional()
      .default(''),
    socialLinks: socialLinksSchema.optional().default({}),
  })
  .superRefine((data, ctx) => {
    const requiresPhone = data.role === 'admin' || data.role === 'seo_manager';
    if (requiresPhone && !data.phone) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['phone'],
        message: 'Phone number is required for Admin and SEO Manager',
      });
      return;
    }
    if (data.phone && !phoneRegex.test(data.phone)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['phone'],
        message: 'Please enter a valid 10-digit Indian mobile number',
      });
    }
  });

export const updateUserSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, 'Name must be at least 2 characters')
      .max(80, 'Name cannot exceed 80 characters')
      .optional(),
    phone: z
      .string()
      .trim()
      .regex(phoneRegex, 'Please enter a valid 10-digit Indian mobile number')
      .optional()
      .or(z.literal('')),
    password: z
      .string()
      .min(6, 'Password must be at least 6 characters')
      .max(64, 'Password cannot exceed 64 characters')
      .optional()
      .or(z.literal('')),
    role: z.enum(CREATABLE_ROLES).optional(),
    avatar: optionalUrlSchema,
    bio: z.string().trim().max(300, 'Bio cannot exceed 300 characters').optional(),
    socialLinks: socialLinksSchema.optional(),
  });

export function validateUserForm(data, isEdit = false) {
  const schema = isEdit ? updateUserSchema : createUserSchema;
  const result = schema.safeParse(data);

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
