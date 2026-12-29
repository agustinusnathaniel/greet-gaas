import { occasions } from 'lib/components/GreetingsTemplates/types';
import { z } from 'zod';

const optionalText = (label: string, max: number) =>
  z
    .string()
    .trim()
    .max(max, `${label} must be ${max} characters or fewer`)
    .optional();

export const createFormRequestScheme = z.object({
  name: z
    .string('Name must be filled')
    .trim()
    .min(1, 'Name must be filled')
    .max(100, 'Name must be 100 characters or fewer'),
  occasion: z.enum(occasions, 'Please select occasion'),
  customMessage: optionalText('Custom message', 1000),
  from: optionalText('From', 100),
});

export type CreateFormType = z.infer<typeof createFormRequestScheme>;
