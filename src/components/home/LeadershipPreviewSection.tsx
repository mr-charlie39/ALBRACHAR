import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Award, ShieldCheck } from "lucide-react";
import { SectionShell } from "@/components/ui/section-shell";
import { Reveal } from "@/components/animations/Reveal";
import { SharpIcon3D } from "@/components/ui/SharpIcon3D";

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

  return (
    <SectionShell variant="default" id="leadership">
      <Reveal>
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#0A24B5]">
              FOUNDING LEADERSHIP
            </span>
            <h2 className="font-heading text-3xl font-bold text-[#0A194E] sm:text-4xl">
              Led Directly by the Founder &amp; Co-Founders
            </h2>
            <p className="text-base text-[#475569]">
              Every architecture review, AI pipeline, and enterprise delivery is
              guided hands-on by ALBRACHAR.DEV&apos;s founding leadership.
            </p>
          </div>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#0A24B5] hover:underline"
          >
            <span>Full Leadership Profiles</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Reveal>

      {/* Dedicated Whole Section for the Founder & CEO */}
      {ceo && (
        <Reveal className="mb-12">
          <div className="overflow-hidden rounded-3xl border-2 border-[#0A194E] bg-[#0B4646] text-white shadow-[8px_8px_0px_#0A194E]">
            <div className="grid items-stretch lg:grid-cols-12">
              {/* Left: CEO Portrait */}
              <div className="relative min-h-[360px] border-b-2 border-[#0A194E] bg-[#0A194E] lg:col-span-5 lg:min-h-[460px] lg:border-r-2 lg:border-b-0">
                <Image
                  src={ceo.avatarUrl}
                  alt={ceo.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover object-top"
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#0A194E] bg-[#F5B700] px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#0A194E] shadow-[2px_2px_0px_#0A194E]">
                    <Award className="h-3.5 w-3.5" />
                    FOUNDER &amp; CEO
                  </span>
                </div>
              </div>

              {/* Right: CEO Story, Academic Honors & Industry Exposure */}
              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
                <div className="space-y-5">
                  <div>
                    <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#00D4C8]">
                      EXECUTIVE &amp; TECHNICAL LEADERSHIP
                    </div>
                    <h3 className="mt-1 font-heading text-3xl font-bold text-white sm:text-4xl">
                      {ceo.name}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[#F5B700]">
                      {ceo.role}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-[#E2E8F0] sm:text-base">
                    {ceo.bio}
                  </p>

                  {/* Verified Academic & Leadership Highlights */}
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    <div className="rounded-xl border border-white/15 bg-[#0A194E] p-3 text-center">
                      <div className="font-heading text-lg font-bold text-[#00D4C8]">
                        4.00 / 4.00
                      </div>
                      <div className="font-mono text-[10px] uppercase text-[#CBD5E1]">
                        CGPA (UOG)
                      </div>
                    </div>
                    <div className="rounded-xl border border-white/15 bg-[#0A194E] p-3 text-center">
                      <div className="font-heading text-lg font-bold text-white">
                        91.38%
                      </div>
                      <div className="font-mono text-[10px] uppercase text-[#CBD5E1]">
                        Aggregate
                      </div>
                    </div>
                    <div className="rounded-xl border border-white/15 bg-[#0A194E] p-3 text-center">
                      <div className="font-heading text-lg font-bold text-[#F5B700]">
                        1st
                      </div>
                      <div className="font-mono text-[10px] uppercase text-[#CBD5E1]">
                        Batch Position
                      </div>
                    </div>
                    <div className="rounded-xl border border-white/15 bg-[#0A194E] p-3 text-center">
                      <div className="font-heading text-lg font-bold text-[#00D4C8]">
                        100%
                      </div>
                      <div className="font-mono text-[10px] uppercase text-[#CBD5E1]">
                        Merit Scholar
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {ceo.specialties.map((spec) => (
                      <span
                        key={spec}
                        className="rounded-md border border-white/20 bg-[#0A194E] px-2.5 py-1 font-mono text-[11px] text-white"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#00D4C8] hover:underline"
                  >
                    <span>Full Founder Bio</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      )}

      {/* Distinguished Co-Founders Section */}
      {coFounders.length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <SharpIcon3D icon={ShieldCheck} tone="royal" size="sm" />
            <h3 className="font-heading text-2xl font-bold text-[#0A194E]">
              Co-Founders
            </h3>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {coFounders.map((member, idx) => (
              <Reveal key={member.slug} delay={idx * 0.08}>
                <div className="grid h-full overflow-hidden rounded-2xl border-2 border-[#0A194E] bg-[#EBF6FF] shadow-[5px_5px_0px_#0A24B5] sm:grid-cols-12">
                  <div className="relative min-h-[260px] border-b-2 border-[#0A194E] bg-white sm:col-span-5 sm:border-r-2 sm:border-b-0">
                    <Image
                      src={member.avatarUrl}
                      alt={member.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 280px"
                      className="object-cover object-top"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="rounded-full border border-[#0A194E] bg-[#00D4C8] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#0A194E]">
                        CO-FOUNDER
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between p-6 sm:col-span-7">
                    <div className="space-y-3">
                      <div>
                        <h4 className="font-heading text-xl font-bold text-[#0A194E]">
                          {member.name}
                        </h4>
                        <p className="mt-0.5 font-mono text-xs font-bold text-[#0A24B5]">
                          {member.role}
                        </p>
                      </div>
                      <p className="text-sm leading-relaxed text-[#475569]">
                        {member.bio}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--color-border)] pt-4">
                      {member.specialties.slice(0, 3).map((spec) => (
                        <span
                          key={spec}
                          className="rounded-md border border-[#0A194E]/20 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-[#0A194E]"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      )}
    </SectionShell>
  );
}
