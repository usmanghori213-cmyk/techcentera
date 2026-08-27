import { z } from 'zod';

export const serviceInterestEnum = z.enum(
  [
    'ai-receptionist',
    'ai-customer-support',
    'ai-workflow-automation',
    'custom-crm-erp',
    'something-else'
  ],
  { error: 'Please select a service of interest' }
);

export const budgetRangeEnum = z.enum(
  [
    '10k-25k',
    '25k-50k',
    '50k-100k',
    '100k-plus'
  ],
  { error: 'Please select an estimated budget range' }
);

export const contactFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100, 'Name is too long'),
  email: z.string().email('Please enter a valid work email address'),
  company: z.string().min(2, 'Company name is required').max(100, 'Company name is too long'),
  service: serviceInterestEnum,
  budget: budgetRangeEnum,
  message: z.string().min(10, 'Please provide a brief description (at least 10 characters)').max(2000, 'Message is too long'),
  honeypot: z.string().max(0, 'Bot detected').optional(),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
