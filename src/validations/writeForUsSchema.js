import { z } from 'zod';

export const updateSectionSchema = z
  .object({
    heading: z.string().trim().min(1, 'Heading is required').optional(),
    subHeading: z.string().trim().optional(),
    description: z.string().trim().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  });

export const createKeywordSchema = z.object({
  keyword: z.string().trim().min(1, 'Keyword is required'),
  phrases: z.array(z.string().trim().min(1)).default([]),
  order: z.coerce.number().int().min(0).optional(),
  isActive: z.boolean().optional(),
});

export const updateKeywordSchema = z
  .object({
    keyword: z.string().trim().min(1, 'Keyword is required').optional(),
    phrases: z.array(z.string().trim().min(1)).optional(),
    order: z.coerce.number().int().min(0).optional(),
    isActive: z.boolean().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  });

export const toggleKeywordStatusSchema = z.object({
  isActive: z.boolean(),
});

export const addPhrasesSchema = z.object({
  phrases: z
    .array(z.string().trim().min(1))
    .min(1, 'At least one phrase is required'),
});

export const editPhraseSchema = z.object({
  oldPhrase: z.string().trim().min(1, 'oldPhrase is required'),
  newPhrase: z.string().trim().min(1, 'newPhrase is required'),
});

export const deletePhraseSchema = z.object({
  phrase: z.string().trim().min(1, 'phrase is required'),
});
