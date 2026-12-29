import { z } from "zod";

export const serviceOptions = [
  "Website & Web Application Development",
  "Mobile App Development",
  "AI Solutions & AI Agent Development",
  "Business Process Automation",
  "ERP & CRM Development",
  "UI/UX & Product Design",
  "Cloud Solutions & DevOps",
  "Search Engine Optimization (SEO)",
  "Digital Marketing & Social Media Management",
  "B2B Lead Generation & Sales Automation",
  "Branding & Graphic Design",
  "Video Editing & Motion Graphics",
] as const;

export const budgetOptions = [
  "Under $2,500",
  "$2,500 \u2013 $7,500",
  "$7,500 \u2013 $20,000",
  "$20,000+",
  "Not sure yet / Need scoping",
] as const;

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(100),
  email: z.string().trim().email("Please enter a valid work email address."),
  organization: z.string().trim().max(120).optional().or(z.literal("")),
  serviceInterest: z.enum(serviceOptions, {
    message: "Please select a service of interest.",
  }),
  budgetRange: z.enum(budgetOptions).optional().or(z.literal("")),
  projectDetails: z
    .string()
    .trim()
    .min(20, "Please share at least 20 characters about your project.")
    .max(3000),
  consentAccepted: z.literal(true, {
    message: "Please accept the privacy notice to submit.",
  }),
  // Honeypot: accept any string here so the route can silently drop bots
  // instead of returning a tell-tale 400.
  website: z.string().max(200).optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
