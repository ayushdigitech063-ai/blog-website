import { z } from 'zod';

const MAX_IMAGE_SIZE = 2 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

const optionalUrl = z
  .string()
  .trim()
  .url('Please enter a valid URL (starting with http:// or https://)')
  .optional()
  .or(z.literal(''));

export const authorEnquirySchema = z
  .object({
    name: z.string().trim().min(2, 'Name is required'),
    email: z.string().trim().email('Valid email is required'),
    phone: z
      .string()
      .trim()
      .min(7, 'Valid phone number is required')
      .max(20, 'Phone number cannot exceed 20 characters'),
    userType: z.enum(['individual', 'freelancer', 'company']),
    bio: z
      .string()
      .trim()
      .max(1000, 'Bio cannot exceed 1000 characters')
      .optional()
      .default(''),
    avatar: z
      .any()
      .optional()
      .nullable()
      .refine(
        (file) => !file || (file instanceof File && ALLOWED_IMAGE_TYPES.includes(file.type)),
        'Only JPG, PNG, or WEBP images are allowed'
      )
      .refine(
        (file) => !file || (file instanceof File && file.size <= MAX_IMAGE_SIZE),
        'Avatar image must be 2MB or less'
      ),
    avatarUrl: optionalUrl,
    socialLinks: z.object({
      linkedin: optionalUrl,
      twitter: optionalUrl,
      facebook: optionalUrl,
      youtube: optionalUrl,
      instagram: optionalUrl,
      website: optionalUrl,
    }),
    freelancerProfiles: z.object({
      upwork: optionalUrl,
      fiverr: optionalUrl,
      freelancer: optionalUrl,
    }),
    companyDetails: z.object({
      companyName: z.string().trim().optional().default(''),
      websiteUrl: optionalUrl,
      position: z.string().trim().optional().default(''),
    }),
  })
  .superRefine((data, ctx) => {
    const filledSocialLinks = Object.values(data.socialLinks || {}).filter(
      (url) => typeof url === 'string' && url.trim() !== ''
    );
    if (filledSocialLinks.length < 2) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['socialLinks'],
        message: 'Please provide at least 2 social profile URLs',
      });
    }

    if (data.userType === 'freelancer') {
      const filledFreelancerUrls = Object.values(
        data.freelancerProfiles || {}
      ).filter((url) => typeof url === 'string' && url.trim() !== '');

      if (filledFreelancerUrls.length < 1) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['freelancerProfiles'],
          message:
            'Freelancers must provide at least 1 profile URL (upwork, fiverr, or freelancer)',
        });
      }
    }

    if (data.userType === 'company') {
      if (!data.companyDetails?.companyName) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['companyDetails', 'companyName'],
          message: 'Company name is required',
        });
      }
      if (!data.companyDetails?.websiteUrl) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['companyDetails', 'websiteUrl'],
          message: 'Company website URL is required',
        });
      }
      if (!data.companyDetails?.position) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['companyDetails', 'position'],
          message: 'Position at company is required',
        });
      }
    }
  });

export const approveAuthorEnquirySchema = z.object({
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(64, 'Password is too long'),
});

export const rejectAuthorEnquirySchema = z.object({
  rejectionReason: z
    .string()
    .trim()
    .min(5, 'Rejection reason is required (min 5 characters)'),
});
