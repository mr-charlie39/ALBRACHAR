"use client";

import { useState } from "react";
import Link from "next/link";
import { MessageSquare, X, Send, ArrowRight, Bot } from "lucide-react";

interface ChatMessage {
  role: "assistant" | "user";
  text: string;
  link?: { label: string; href: string };
}

const quickPrompts = [
  "What services do you build?",
  "Tell me about Ghost AI",
  "How do I start a project?",
];

function getReply(input: string): ChatMessage {
  const q = input.toLowerCase();
  if (q.includes("ghost") || q.includes("project") || q.includes("portfolio")) {
    return {
      role: "assistant",
      text: "Ghost AI is our live collaborative AI workflow canvas built with Next.js, React Flow, Liveblocks, Prisma, Trigger.dev, and Google Gemini. We also have 10 other projects across AI, ERP, mobile, and R&D.",
      link: { label: "View Ghost AI Case Study →", href: "/work/ghost-ai" },
    };
  }
  if (q.includes("start") || q.includes("contact") || q.includes("price") || q.includes("cost")) {
    return {
      role: "assistant",
      text: "You can scope your project directly with our founding team via our Consultation form or email contact@albrachar.dev. We respond within 1–2 business days.",
      link: { label: "Go to Contact Form →", href: "/contact" },
    };
  }
  return {
    role: "assistant",
    text: "ALBRACHAR.DEV specializes in 12 core capabilities across Software & Web Development, AI Agents & RAG, Custom ERP/CRM, and Digital Growth.",
    link: { label: "Explore All 12 Services →", href: "/services" },
  };
}

export function FloatingAiAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      text: "Hi! I'm the ALBRACHAR.DEV Assistant. Ask about our services, Ghost AI, or how to start a project.",
    },
  ]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = getReply(trimmed);
    setMessages((prev) => [
      ...prev,
      { role: "user", text: trimmed },
      reply,
    ]);
    setInput("");
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {open ? (
        <div
          role="dialog"
          aria-label="ALBRACHAR Assistant"
          className="flex w-[340px] sm:w-[370px] flex-col overflow-hidden rounded-2xl border-2 border-[#101827] bg-white shadow-[6px_6px_0px_#101827]"
        >
          {/* Solid Electric Blue Header */}
          <div className="flex items-center justify-between border-b-2 border-[#101827] bg-[#2563EB] px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/30 bg-[#101827]">
                <Bot className="h-4 w-4 text-[#F59E0B]" />
              </div>
              <div>
                <div className="font-heading text-sm font-bold">
                  ALBRACHAR Assistant
                </div>
                <div className="font-mono text-[10px] text-white/90">
                  ● Project &amp; Capability Guide
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="rounded-md p-1 hover:bg-white/15 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="max-h-72 space-y-3 overflow-y-auto bg-[#F8FAFC] p-4">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={
                  msg.role === "user" ? "flex justify-end" : "flex justify-start"
                }
              >
                <div
                  className={
                    msg.role === "user"
                      ? "max-w-[85%] rounded-xl border border-[#101827] bg-[#101827] px-3.5 py-2.5 text-xs text-white"
                      : "max-w-[88%] rounded-xl border border-[var(--color-border)] bg-white px-3.5 py-2.5 text-xs leading-relaxed text-[#101827]"
                  }
                >
                  <p>{msg.text}</p>
                  {msg.link && (
                    <Link
                      href={msg.link.href}
                      onClick={() => setOpen(false)}
                      className="mt-2 inline-flex items-center gap-1 font-semibold text-[#2563EB] hover:underline"
                    >
                      <span>{msg.link.label}</span>
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Prompts */}
          <div className="flex flex-wrap gap-1.5 border-t border-[var(--color-border)] bg-white px-3 py-2.5">
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendMessage(prompt)}
                className="rounded-full border border-[var(--color-border-strong)] bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-medium text-[#101827] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-[var(--color-border)] bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about services or projects..."
              aria-label="Ask ALBRACHAR Assistant"
              className="flex-1 rounded-lg border border-[var(--color-border-strong)] bg-[#F8FAFC] px-3 py-2 text-xs text-[#101827] placeholder:text-[#475569] focus:border-[#2563EB] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB] text-white hover:bg-[#1D4ED8] cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>

          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="flex items-center justify-center gap-1.5 border-t border-[var(--color-border)] bg-[#101827] py-2 text-[11px] font-semibold text-white hover:bg-[#1E293B]"
          >
            <span>Connect with our Founders</span>
            <ArrowRight className="h-3 w-3 text-[#F59E0B]" />
          </Link>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open ALBRACHAR Assistant"
          className="group inline-flex items-center gap-2.5 rounded-full border-2 border-[#101827] bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white shadow-[4px_4px_0px_#101827] transition-all hover:-translate-y-0.5 hover:bg-[#1D4ED8] cursor-pointer"
        >
          <MessageSquare className="h-4 w-4" />
          <span className="hidden sm:inline">Ask ALBRACHAR</span>
        </button>
      )}
    </div>
  );
}
