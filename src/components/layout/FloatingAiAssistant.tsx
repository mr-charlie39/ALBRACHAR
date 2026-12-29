"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  X,
  Minus,
  Send,
  ChevronRight,
  Box,
  Cpu,
  Rocket,
  FileText,
  Users,
  RotateCcw,
  Loader2,
} from "lucide-react";

interface ChatMessage {
  role: "assistant" | "user";
  text: string;
}

const quickActions = [
  { label: "What services do you build?", icon: Box },
  { label: "Tell me about Ghost AI", icon: Cpu },
  { label: "How do I start a project?", icon: Rocket },
  { label: "Our capabilities", icon: FileText },
];

export function FloatingAiAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const nextMessages: ChatMessage[] = [
      ...messages,
      { role: "user", text: trimmed },
    ];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });
      const data = await res.json().catch(() => null);
      const reply =
        data?.reply ??
        "You can explore our services at /services or connect with our founders at /contact.";
      setMessages((prev) => [...prev, { role: "assistant", text: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "I'm having trouble connecting right now. Feel free to visit /contact or email contact@albrachar.dev.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-5 sm:right-5">
      {open && (
        <div
          role="dialog"
          aria-label="ALBRACHAR Assistant"
          className="flex w-[calc(100vw-2rem)] max-w-[390px] flex-col overflow-hidden rounded-3xl border border-[#0A194E]/15 bg-white shadow-2xl"
        >
          {/* Dark Midnight Navy Header */}
          <div className="flex items-center justify-between bg-[#0A194E] px-4 py-3.5 text-white">
            <div className="flex items-center gap-3">
              <Image
                src="/brand/albrachar-logo-horizontal-dark-transparent.svg"
                alt="ALBRACHAR"
                width={108}
                height={24}
                className="h-5 w-auto"
              />
              <span className="h-6 w-px bg-white/20" />
              <div className="leading-tight">
                <div className="font-heading text-xs font-bold text-white">
                  Assistant
                </div>
                <div className="text-[10px] text-[#CBD5E1]">
                  Your AI Project Guide
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#E2E8F0]">
                <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                Online
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Minimize assistant"
                className="rounded p-1 text-white/80 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <Minus className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  setMessages([]);
                }}
                aria-label="Close assistant"
                className="rounded p-1 text-white/80 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Scrollable Body */}
          <div
            ref={scrollRef}
            className="max-h-[380px] min-h-[270px] space-y-4 overflow-y-auto bg-[#F8FAFC] p-4"
          >
            {/* Mascot Welcome Hero + Quick Actions */}
            <div className="flex items-center gap-3">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-[#0A194E]/10 bg-white shadow-xs">
                <Image
                  src="/images/albrachar-bot.jpg"
                  alt="ALBRACHAR AI Mascot"
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <div className="rounded-2xl border border-[#0A194E]/10 bg-white px-3.5 py-3 text-xs leading-relaxed text-[#0A194E] shadow-xs">
                Hi! I&apos;m the{" "}
                <strong className="text-[#0A194E]">ALBRACHAR</strong>{" "}
                Assistant. Ask about our services,{" "}
                <strong className="text-[#0A24B5]">Ghost AI</strong>, or how to
                start a project.
              </div>
            </div>

            {messages.length === 0 ? (
              <div className="space-y-3 pt-1">
                <div className="flex items-center gap-3">
                  <span className="h-px flex-1 bg-[#0A194E]/15" />
                  <span className="text-[11px] font-bold text-[#0A194E]">
                    Quick Actions
                  </span>
                  <span className="h-px flex-1 bg-[#0A194E]/15" />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {quickActions.map((action) => {
                    const Icon = action.icon;
                    return (
                      <button
                        key={action.label}
                        type="button"
                        onClick={() => sendMessage(action.label)}
                        className="group flex items-center justify-between gap-2 rounded-xl border border-[#0A194E]/12 bg-white px-3 py-2.5 text-left text-[11px] font-semibold text-[#0A194E] shadow-xs transition-all hover:border-[#0A24B5] hover:shadow-sm cursor-pointer"
                      >
                        <div className="flex items-center gap-2">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EBF6FF] text-[#0A24B5]">
                            <Icon className="h-3.5 w-3.5" />
                          </span>
                          <span className="leading-tight">{action.label}</span>
                        </div>
                        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#475569] group-hover:text-[#0A24B5]" />
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="space-y-3 pt-1">
                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={
                      msg.role === "user"
                        ? "flex justify-end"
                        : "flex justify-start"
                    }
                  >
                    <div
                      className={
                        msg.role === "user"
                          ? "max-w-[85%] rounded-2xl bg-[#0A24B5] px-3.5 py-2.5 text-xs leading-relaxed text-white shadow-xs"
                          : "max-w-[88%] rounded-2xl border border-[#0A194E]/12 bg-white px-3.5 py-2.5 text-xs leading-relaxed text-[#0A194E] shadow-xs whitespace-pre-line"
                      }
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}

                {loading && (
                  <div className="flex justify-start">
                    <div className="inline-flex items-center gap-2 rounded-2xl border border-[#0A194E]/12 bg-white px-3.5 py-2.5 text-xs text-[#475569] shadow-xs">
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-[#0A24B5]" />
                      <span>Thinking...</span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Pill Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="border-t border-[#0A194E]/10 bg-white px-3.5 py-3"
          >
            <div className="flex items-center gap-2 rounded-full border border-[#0A194E]/15 bg-[#F8FAFC] p-1 pl-3 focus-within:border-[#0A24B5]">
              <button
                type="button"
                onClick={() => setMessages([])}
                title="Reset conversation"
                aria-label="Reset conversation"
                className="text-[#475569] hover:text-[#0A24B5] cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <span className="h-4 w-px bg-[#0A194E]/15" />
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about services, projects..."
                aria-label="Ask ALBRACHAR Assistant"
                className="flex-1 bg-transparent text-xs text-[#0A194E] placeholder:text-[#64748B] focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading}
                aria-label="Send message"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0A24B5] text-white transition-colors hover:bg-[#0A194E] disabled:opacity-50 cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
          </form>

          {/* Bottom Connect with Founders Strip */}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="flex items-center justify-center gap-2 border-t border-[#0A194E]/10 bg-[#EBF6FF] py-2.5 text-xs font-bold text-[#0A194E] transition-colors hover:bg-[#DBEAFE]"
          >
            <Users className="h-4 w-4 text-[#0A24B5]" />
            <span>Connect with our Founders</span>
            <ChevronRight className="h-3.5 w-3.5 text-[#0A24B5]" />
          </Link>
        </div>
      )}

      {/* Circular Navy Monogram Launcher with Green Online Dot */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Toggle ALBRACHAR Assistant"
        className="relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-[#0A194E] shadow-xl transition-transform hover:scale-105 cursor-pointer"
      >
        <Image
          src="/brand/albrachar-monogram-mono-white.svg"
          alt="ALBRACHAR Assistant"
          width={28}
          height={28}
          className="animate-logo3d-sway h-7 w-7"
        />
        <span className="absolute right-0 bottom-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#10B981]" />
      </button>
    </div>
  );
}
