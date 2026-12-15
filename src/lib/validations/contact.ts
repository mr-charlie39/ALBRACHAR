import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(100),
  email: z.string().trim().email("Please enter a valid work email address."),
  organization: z.string().trim().max(120).optional().or(z.literal("")),
  serviceInterest: z.string().min(1, "Please select a service of interest."),
  budgetRange: z.string().optional().or(z.literal("")),
  projectDetails: z
    .string()
    .trim()
    .min(20, "Please share at least 20 characters about your project.")
    .max(3000),
  consentAccepted: z.literal(true, {
    message: "Please accept the privacy notice to submit.",
  }),
  website: z.string().max(0).optional(), // Honeypot field — must stay empty
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
