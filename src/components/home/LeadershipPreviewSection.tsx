import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  GraduationCap,
  Trophy,
  Star,
  Cpu,
  Zap,
  Layers,
  Quote,
} from "lucide-react";
import { SectionShell } from "@/components/ui/section-shell";
import { Reveal } from "@/components/animations/Reveal";

export interface TeamMemberPreview {
  id: string;
  slug: string;
  name: string;
  role: string;
  bio: string;
  avatarUrl: string;
  specialties: string[];
  education?: string | null;
  experience?: string[];
}

export function LeadershipPreviewSection({
  members,
}: {
  members: TeamMemberPreview[];
}) {
  const ceo =
    members.find((m) => m.slug === "muhammad-ali-abid") ?? members[0];
  const coFounders = members.filter((m) => m.slug !== ceo?.slug);

  const ceoNameParts = ceo ? ceo.name.split(" ") : ["Muhammad", "Ali", "Abid"];
  const ceoFirstNames = ceoNameParts.slice(0, -1).join(" ");
  const ceoLastName = ceoNameParts[ceoNameParts.length - 1];

  return (
    <SectionShell
      variant="default"
      id="leadership"
      className="relative overflow-hidden border-b border-[var(--color-border)] bg-white"
    >
      {/* Subtle Geometric Corner Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-8 left-8 hidden h-20 w-20 opacity-20 lg:block"
        style={{
          backgroundImage:
            "radial-gradient(#0A24B5 1.5px, transparent 1.5px)",
          backgroundSize: "10px 10px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-8 hidden h-20 w-20 opacity-20 lg:block"
        style={{
          backgroundImage:
            "radial-gradient(#0A24B5 1.5px, transparent 1.5px)",
          backgroundSize: "10px 10px",
        }}
      />

      {/* 1. Dedicated Whole Section for Founder & CEO */}
      {ceo && (
        <Reveal className="mb-16">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: Framed Portrait with Signature Dark Navy Angled Backing */}
            <div className="relative mx-auto w-full max-w-[340px] lg:col-span-4 lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -left-3 top-6 right-8 rounded-3xl bg-[#0A194E]"
              />
              <div className="relative aspect-[4/4.6] overflow-hidden rounded-2xl border-2 border-[#0A194E] bg-[#EBF6FF] shadow-lg">
                <Image
                  src={ceo.avatarUrl}
                  alt={ceo.name}
                  fill
                  sizes="(max-width: 1024px) 340px, 380px"
                  className="object-cover object-top"
                />
              </div>
            </div>

            {/* Center: CEO Identity, Bio, 4 Stat Cards & Bio CTA */}
            <div className="space-y-5 lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0A194E] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                <Star className="h-3 w-3 fill-[#F5B700] text-[#F5B700]" />
                <span>FOUNDER &amp; CEO</span>
              </span>

              <div>
                <h2 className="font-heading text-3xl font-bold tracking-tight text-[#0A194E] sm:text-4xl">
                  {ceoFirstNames}{" "}
                  <span className="text-[#0A24B5]">{ceoLastName}</span>
                </h2>
                <p className="mt-1 text-sm font-bold text-[#0A194E]">
                  {ceo.role}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-[#475569]">
                {ceo.bio}
              </p>

              {/* 4 Crisp White Academic & Merit Stat Cards */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-xl border border-[#0A194E]/15 bg-[#F8FAFC] p-3 text-center shadow-xs">
                  <GraduationCap className="mx-auto mb-1.5 h-5 w-5 text-[#0A24B5]" />
                  <div className="font-heading text-sm font-bold text-[#0A194E]">
                    4.00 / 4.00
                  </div>
                  <div className="text-[10px] font-medium text-[#475569]">
                    CGPA (UOG)
                  </div>
                </div>

                <div className="rounded-xl border border-[#0A194E]/15 bg-[#F8FAFC] p-3 text-center shadow-xs">
                  <Trophy className="mx-auto mb-1.5 h-5 w-5 text-[#0A24B5]" />
                  <div className="font-heading text-sm font-bold text-[#0A194E]">
                    91.38%
                  </div>
                  <div className="text-[10px] font-medium text-[#475569]">
                    Aggregate
                  </div>
                </div>

                <div className="rounded-xl border border-[#0A194E]/15 bg-[#F8FAFC] p-3 text-center shadow-xs">
                  <Award className="mx-auto mb-1.5 h-5 w-5 text-[#0A24B5]" />
                  <div className="font-heading text-sm font-bold text-[#0A194E]">
                    1st
                  </div>
                  <div className="text-[10px] font-medium text-[#475569]">
                    Batch Position
                  </div>
                </div>

                <div className="rounded-xl border border-[#0A194E]/15 bg-[#F8FAFC] p-3 text-center shadow-xs">
                  <Star className="mx-auto mb-1.5 h-5 w-5 text-[#0A24B5]" />
                  <div className="font-heading text-sm font-bold text-[#0A194E]">
                    100%
                  </div>
                  <div className="text-[10px] font-medium text-[#475569]">
                    Merit Scholar
                  </div>
                </div>
              </div>

              <div className="pt-1">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0A194E] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#0A24B5]"
                >
                  <span>Full Founder Bio</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Right: Editorial Quote Column */}
            <div className="space-y-3 border-t border-[#0A194E]/15 pt-6 lg:col-span-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-7">
              <Quote className="h-8 w-8 text-[#0A24B5]/35" />
              <blockquote className="font-heading text-xl font-bold italic leading-snug text-[#0A194E] sm:text-2xl">
                Innovating for a Smarter Tomorrow
              </blockquote>
              <p className="text-xs leading-relaxed text-[#475569] sm:text-sm">
                Building cutting-edge solutions with the power of AI and modern
                software engineering.
              </p>
            </div>
          </div>
        </Reveal>
      )}

      {/* 2. Centered Header + 2-Column Co-Founders Cards */}
      {coFounders.length > 0 && (
        <div className="space-y-8 border-t border-[var(--color-border)] pt-12">
          <div className="text-center space-y-2.5">
            <span className="inline-block rounded-full bg-[#0A194E] px-4 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-white">
              OUR CO-FOUNDERS
            </span>
            <h3 className="font-heading text-2xl font-bold text-[#0A194E] sm:text-3xl">
              Building the Future{" "}
              <span className="text-[#0A24B5]">Together</span>
            </h3>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {coFounders.map((member, idx) => {
              const specIcons = [Cpu, Zap, Layers];
              return (
                <Reveal key={member.slug} delay={idx * 0.08}>
                  <div className="relative grid h-full items-stretch gap-5 overflow-hidden rounded-2xl border border-[#0A194E]/15 bg-white p-5 shadow-md sm:grid-cols-12">
                    {/* Portrait with Dark Navy Left Accent */}
                    <div className="relative min-h-[240px] sm:col-span-5">
                      <div
                        aria-hidden="true"
                        className="absolute top-3 -left-2 bottom-3 right-3 rounded-2xl bg-[#0A194E]"
                      />
                      <div className="relative h-full min-h-[240px] w-full overflow-hidden rounded-xl border border-[#0A194E]/20 bg-[#EBF6FF]">
                        <Image
                          src={member.avatarUrl}
                          alt={member.name}
                          fill
                          sizes="(max-width: 768px) 100vw, 240px"
                          className="object-cover object-top"
                        />
                      </div>
                    </div>

                    {/* Right Details */}
                    <div className="flex flex-col justify-between space-y-4 sm:col-span-7">
                      <div className="space-y-2.5">
                        <span className="inline-block rounded-full bg-[#0A24B5] px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                          CO-FOUNDER
                        </span>
                        <h4 className="font-heading text-xl font-bold text-[#0A194E]">
                          {member.name}
                        </h4>
                        <p className="text-xs font-bold leading-snug text-[#0A24B5]">
                          {member.role}
                        </p>
                        <p className="text-xs leading-relaxed text-[#475569]">
                          {member.bio}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {member.specialties.slice(0, 3).map((spec, sIdx) => {
                          const SpecIcon = specIcons[sIdx % specIcons.length];
                          return (
                            <span
                              key={spec}
                              className="inline-flex items-center gap-1 rounded-full border border-[#0A194E]/15 bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-semibold text-[#0A194E]"
                            >
                              <SpecIcon className="h-3 w-3 text-[#0A24B5]" />
                              <span>{spec}</span>
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      )}
    </SectionShell>
  );
}
