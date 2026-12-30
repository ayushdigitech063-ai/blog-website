import { z } from 'zod';

export const createPackageSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Package name is required (min 2 characters)')
    .max(100, 'Package name cannot exceed 100 characters'),
  slug: z.string().trim().optional().default(''),
  description: z
    .string()
    .trim()
    .min(5, 'Description is required (min 5 characters)')
    .max(500, 'Description cannot exceed 500 characters'),
  planType: z.enum(['one_time', 'subscription']),
  price: z.coerce.number().min(0, 'Price must be 0 or greater'),
  yearlyPrice: z.preprocess(
    (v) => (v === '' || v === null || v === undefined ? null : v),
    z.coerce.number().min(0, 'Yearly price must be 0 or greater').nullable().optional()
  ),
  billingCycle: z
    .enum(['one_time', 'monthly', 'yearly'])
    .optional()
    .default('one_time'),
  postLimit: z.coerce
    .number()
    .int('Post limit must be a whole number')
    .min(1, 'Post limit must be at least 1'),
  features: z.array(z.string().trim().min(1)).optional().default([]),
  badgeText: z
    .string()
    .trim()
    .max(40, 'Badge text cannot exceed 40 characters')
    .optional()
    .default(''),
  isPopular: z.boolean().optional().default(false),
  displayOrder: z.coerce.number().int().optional().default(0),
  isActive: z.boolean().optional().default(true),
});

export const updatePackageSchema = z.object({
  name: z.string().trim().min(2, 'Package name must be at least 2 characters').max(100).optional(),
  slug: z.string().trim().optional(),
  description: z.string().trim().min(5, 'Description must be at least 5 characters').max(500).optional(),
  planType: z.enum(['one_time', 'subscription']).optional(),
  price: z.coerce.number().min(0, 'Price must be 0 or greater').optional(),
  yearlyPrice: z.preprocess(
    (v) => (v === '' || v === null || v === undefined ? null : v),
    z.coerce.number().min(0, 'Yearly price must be 0 or greater').nullable().optional()
  ),
  billingCycle: z.enum(['one_time', 'monthly', 'yearly']).optional(),
  postLimit: z.coerce.number().int().min(1, 'Post limit must be at least 1').optional(),
  features: z.array(z.string().trim().min(1)).optional(),
  badgeText: z.string().trim().max(40).optional(),
  isPopular: z.boolean().optional(),
  displayOrder: z.coerce.number().int().optional(),
  isActive: z.boolean().optional(),
});

export const togglePackageStatusSchema = z.object({
  isActive: z.boolean(),
});

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

export const assignPackageSchema = z.object({
  authorId: z.string().trim().regex(objectIdRegex, 'Invalid author ID'),
  packageId: z.string().trim().regex(objectIdRegex, 'Invalid package ID'),
  billingCycle: z.enum(['one_time', 'monthly', 'yearly']).optional(),
  pricePaid: z.coerce.number().min(0).optional(),
  allowAddOn: z.boolean().optional().default(false),
  notes: z.string().trim().max(500).optional().default(''),
});
