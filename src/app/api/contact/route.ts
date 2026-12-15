import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { contactFormSchema } from "@/lib/validations/contact";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactFormSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          issues: parsed.error.flatten().fieldErrors,
        },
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
