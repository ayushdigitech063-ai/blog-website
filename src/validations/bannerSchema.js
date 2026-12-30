import { z } from 'zod';

export const BANNER_PAGES = [
  'landing',
  'about_us',
  'become_author',
  'offers',
  'write_for_us',
];

const safeCtaLinkSchema = z
  .string()
  .trim()
  .max(300)
  .refine(
    (val) => {
      if (!val) return true;
      if (val.startsWith('/')) return true;
      try {
        const parsed = new URL(val);
        return parsed.protocol === 'http:' || parsed.protocol === 'https:';
      } catch {
        return false;
      }
    },
    { message: 'Link must be a relative path (/...) or start with http:// or https://' }
  )
  .optional()
  .or(z.literal(''));

const ctaSchema = z.object({
  label: z.string().trim().max(40).optional().or(z.literal('')),
  link: safeCtaLinkSchema,
});

const statSchema = z.object({
  value: z.string().trim().min(1, 'Stat value is required').max(30),
  label: z.string().trim().min(1, 'Stat label is required').max(50),
});

export const upsertBannerSchema = z.object({
  page: z.enum(BANNER_PAGES, {
    error: `Page must be one of: ${BANNER_PAGES.join(', ')}`,
  }),
  badgeText: z.string().trim().max(60).optional(),
  title: z
    .string()
    .trim()
    .min(2, 'Title must be at least 2 characters')
    .max(120, 'Title cannot exceed 120 characters'),
  highlightText: z.string().trim().max(80).optional(),
  subtitle: z.string().trim().max(300).optional(),
  primaryCta: ctaSchema.optional(),
  secondaryCta: ctaSchema.optional(),
  stats: z.array(statSchema).max(5, 'At most 5 stat items allowed').optional(),
  removeBackgroundImage: z.boolean().optional(),
  isActive: z.boolean().optional(),
});

export function validateUpsertBanner(data) {
  const result = upsertBannerSchema.safeParse(data);
  if (result.success) return { success: true, data: result.data, errors: {} };
  const errors = {};
  for (const issue of result.error.issues) {
    const field = issue.path.join('.');
    if (field && !errors[field]) errors[field] = issue.message;
  }
  return { success: false, data: null, errors };
}
