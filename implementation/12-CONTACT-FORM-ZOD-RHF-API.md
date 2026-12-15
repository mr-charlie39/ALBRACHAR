# 12 — Contact Form (React Hook Form + Zod + Prisma API) & Legal Pages

> **Loop Goal:** Build the `/contact` consultation page using **React Hook Form + Zod** for shared client/server validation, honeypot spam protection, and a Next.js Route Handler (`/api/contact`) that persists submissions to PostgreSQL via Prisma, plus `/privacy` and `/terms`.

---

## 1. PLAN

### Files to Create
- `src/lib/validations/contact.ts` — Shared Zod schema used by both the React Hook Form client and the `/api/contact` server route.
- `src/app/api/contact/route.ts` — `POST` handler validating payload with Zod, checking honeypot, and writing to `prisma.contactSubmission`.
- `src/components/contact/ContactForm.tsx` — Accessible form with inline errors, loading spinner, success confirmation, and `?service=` URL pre-fill.
- `src/app/contact/page.tsx` — Contact page with direct email (`contact@albrachar.dev`), Gujrat, Punjab, Pakistan location, and `ContactForm`.
- `src/app/privacy/page.tsx` & `src/app/terms/page.tsx` — Clean legal templates.

---

## 2. BUILD

### Step 2.1 — Shared Zod Schema (`src/lib/validations/contact.ts`)
```ts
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
    errorMap: () => ({ message: "Please accept the privacy notice to submit." }),
  }),
  website: z.string().max(0).optional(), // Honeypot field — must stay empty
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
```

### Step 2.2 — Server Route Handler (`src/app/api/contact/route.ts`)
```ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { contactFormSchema } from "@/lib/validations/contact";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactFormSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", issues: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    // Silent drop if honeypot triggered
    if (parsed.data.website && parsed.data.website.length > 0) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    const submission = await prisma.contactSubmission.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        organization: parsed.data.organization || null,
        serviceInterest: parsed.data.serviceInterest,
        budgetRange: parsed.data.budgetRange || null,
        projectDetails: parsed.data.projectDetails,
        consentAccepted: parsed.data.consentAccepted,
      },
    });

    return NextResponse.json({ ok: true, id: submission.id }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to submit your inquiry right now. Please try again." },
      { status: 500 }
    );
  }
}
```

### Step 2.3 — React Hook Form Client (`src/components/contact/ContactForm.tsx`)
- Wire `useForm<ContactFormValues>({ resolver: zodResolver(contactFormSchema) })`.
- Read `useSearchParams().get("service")` to pre-select `serviceInterest`.
- Render hidden/off-screen `website` input (`tabIndex={-1}`, `aria-hidden="true"`, `autoComplete="off"`) for spam protection.
- Associate every `<label htmlFor="...">` with its input and `aria-describedby` for inline Zod error messages.
- Show clear loading state (`isSubmitting`), error alert banner on failure, and clean confirmation card on `201 Created`.

---

## 3. CHECK

1. Submit empty form → verify inline Zod validation messages appear next to required fields.
2. Submit valid form → verify `POST /api/contact` returns `201` and a new row appears in `ContactSubmission` via `npx prisma studio`.
3. Test honeypot: send `POST /api/contact` with `website: "spam"` → verify `200 OK` without inserting a DB row.
4. Visit `/privacy` and `/terms` and verify links from the form consent checkbox work.

---

## 4. SOLVE

- **`useSearchParams()` Suspense boundary:** Wrap `ContactForm` in `<Suspense>` inside `src/app/contact/page.tsx` so Next.js static generation doesn't fail during `npm run build`.

---

## 5. EXIT GATE

- [ ] React Hook Form + Zod validation works identically on client and server.
- [ ] Valid submissions persist to PostgreSQL `ContactSubmission` table.
- [ ] Honeypot spam check and Suspense boundary pass `npm run build`.
- [ ] `/privacy` and `/terms` routes render cleanly.
