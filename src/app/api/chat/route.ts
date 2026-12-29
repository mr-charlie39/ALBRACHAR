import { NextResponse } from "next/server";
import { rateLimit, assertSameOrigin, readJsonBody } from "@/lib/rate-limit";
import { z } from "zod";
import {
  fallbackServices,
  fallbackProjects,
  fallbackTeamMembers,
} from "@/data/fallback-catalog";

const chatRequestSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        text: z.string().trim().min(1).max(2000),
      })
    )
    .min(1)
    .max(20),
});

const systemPrompt = `You are the official ALBRACHAR AI Assistant ("ALBRACHAR Assistant — Your AI Project Guide").
Answer concisely, warmly, and accurately using ONLY verified ALBRACHAR information below. Never invent pricing, fake client counts, or unverified metrics.

COMPANY OVERVIEW:
- Name: ALBRACHAR
- Tagline: "Building technology. Empowering businesses. Creating the future." / "Engineering Intelligence. Empowering Innovation."
- Headquarters: Gujrat, Punjab, Pakistan
- Contact Email: contact@albrachar.dev
- Website: ${process.env.NEXT_PUBLIC_SITE_URL || "https://albrachar.dev"} (Consultation form at /contact)

FOUNDING LEADERSHIP:
${fallbackTeamMembers
  .map((m) => `- ${m.name} (${m.role}): ${m.bio}`)
  .join("\n")}

12 CORE SERVICES (at /services and /services/[slug]):
${fallbackServices
  .map((s) => `- ${s.title} (/services/${s.slug}): ${s.shortOutcome}`)
  .join("\n")}

KEY PROJECTS (at /work and /work/[slug]):
${fallbackProjects
  .slice(0, 12)
  .map(
    (p) =>
      `- ${p.title} [${p.status}] (/work/${p.slug}): ${p.shortDescription}${
        p.demoUrl ? ` | Live: ${p.demoUrl}` : ""
      }`
  )
  .join("\n")}

GUIDELINES:
- Keep answers crisp (2–4 sentences or short bullet points).
- Mention relevant ALBRACHAR routes (/services, /work/ghost-ai, /solutions, /industries, /about, /contact) when helpful.
- For project quotes, timelines, or custom scoping, invite the user to visit /contact or email contact@albrachar.dev.`;

function fallbackReply(userText: string): string {
  const q = userText.toLowerCase();
  if (q.includes("ghost")) {
    return "Ghost AI is our live collaborative AI architecture workspace built with Next.js 16, React Flow, Liveblocks, Prisma, Trigger.dev, and Google Gemini. You can explore the case study at /work/ghost-ai or try it at https://ghost-ai-design.vercel.app/.";
  }
  if (q.includes("service") || q.includes("capabilit") || q.includes("build")) {
    return "ALBRACHAR builds across 12 core capabilities in 4 pillars: Software & Web Development, AI Solutions & Automation (RAG & Agents), Enterprise Business Solutions (Custom ERP/CRM & Cloud), and Digital Growth. Explore them at /services.";
  }
  if (q.includes("start") || q.includes("contact") || q.includes("founder") || q.includes("price")) {
    return "You can start a project by submitting your scope at /contact or emailing contact@albrachar.dev. Our founding team (Muhammad Ali Abid, Affan Tahir, and Muhammad Abdullah) reviews every inquiry directly.";
  }
  return "ALBRACHAR specializes in custom software, AI/RAG agents, enterprise ERP/CRM systems, and cloud engineering. Ask me about our services, Ghost AI, Mubarak Group of Hostels, Quillum AI, or visit /contact to start a project.";
}

export async function POST(request: Request) {
  const limited = rateLimit(request, "chat", 10, 60_000);
  if (limited) return limited;
  const originError = assertSameOrigin(request);
  if (originError) return originError;
  try {
    const { body, error } = await readJsonBody(request, 32_768);
    if (error) return error;
    const parsed = chatRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid chat request" },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    const latestUserMsg =
      parsed.data.messages[parsed.data.messages.length - 1]?.text ?? "";

    if (!apiKey) {
      return NextResponse.json({ reply: fallbackReply(latestUserMsg) });
    }

    // Only forward user turns: client-supplied "assistant" history can be
    // forged for prompt injection, so it never reaches the model.
    const contents = parsed.data.messages
      .filter((m) => m.role === "user")
      .slice(-10)
      .map((m) => ({ role: "user", parts: [{ text: m.text }] }));

    const res = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: systemPrompt }],
          },
          contents,
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 350,
          },
        }),
      }
    );

    if (!res.ok) {
      return NextResponse.json({ reply: fallbackReply(latestUserMsg) });
    }

    const data = await res.json();
    const replyText =
      data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
      fallbackReply(latestUserMsg);

    return NextResponse.json({ reply: replyText });
  } catch {
    return NextResponse.json({
      reply:
        "I'm having trouble connecting right now. You can explore /services, /work, or reach our founders directly at /contact.",
    });
  }
}
