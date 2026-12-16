import Image from "next/image";
import Link from "next/link";
import { GraduationCap, Code2, ExternalLink } from "lucide-react";

export interface FounderProfileProps {
  slug: string;
  name: string;
  role: string;
  tagline: string;
  bio: string;
  avatarUrl: string;
  specialties: string[];
  education: string | null;
  experience: string[];
  linkedinUrl: string | null;
  githubUrl: string | null;
}

export function FounderProfileCard({ member }: { member: FounderProfileProps }) {
  const isCeo = member.slug === "muhammad-ali-abid";
  const badgeLabel = isCeo ? "FOUNDER & CEO" : "CO-FOUNDER";
  const eduHeading = isCeo
    ? "EDUCATION & ACHIEVEMENTS"
    : member.slug === "affan-tahir"
      ? "EDUCATION & LEADERSHIP"
      : "EDUCATION & EXPERTISE";

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-[#0A194E]/15 bg-white p-4 shadow-lg">
      {/* Top Portrait Frame with Dark Navy Corner Accent & Overlapping Blue Pill */}
      <div className="relative mb-5">
        <div
          aria-hidden="true"
          className="absolute top-2 -left-1.5 bottom-3 right-4 rounded-2xl bg-[#0A194E]"
        />
        <div className="relative aspect-[4/3.8] w-full overflow-hidden rounded-2xl border border-[#0A194E]/15 bg-[#EBF6FF]">
          <Image
            src={member.avatarUrl}
            alt={member.name}
            fill
            sizes="(max-width: 768px) 100vw, 380px"
            className="object-cover object-top"
          />

          {/* Top-right LinkedIn / Contact icon */}
          {member.linkedinUrl ? (
            <a
              href={member.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name} LinkedIn`}
              className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0A194E] text-xs font-bold text-white shadow hover:bg-[#0A24B5]"
            >
              in
            </a>
          ) : (
            <Link
              href="/contact"
              aria-label={`Connect with ${member.name}`}
              className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0A194E] text-xs font-bold text-white shadow hover:bg-[#0A24B5]"
            >
              in
            </Link>
          )}
        </div>

        {/* Overlapping Role Pill Badge */}
        <div className="relative z-10 -mt-3.5 ml-3 inline-block">
          <span className="inline-block rounded-full bg-[#0A24B5] px-4 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white shadow-md">
            {badgeLabel}
          </span>
        </div>
      </div>

      {/* Name, Bio & Two Soft Info Boxes */}
      <div className="flex flex-1 flex-col justify-between px-1.5 pb-2">
        <div className="space-y-3">
          <h3 className="font-heading text-2xl font-bold text-[#0A194E]">
            {member.name}
          </h3>
          <p className="text-xs leading-relaxed text-[#475569] sm:text-sm">
            {member.bio}
          </p>
        </div>

        <div className="mt-5 space-y-2.5">
          {member.education && (
            <div className="flex items-start gap-3 rounded-xl bg-[#F1F5F9] p-3.5">
              <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-[#0A24B5]" />
              <div>
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0A194E]">
                  {eduHeading}
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-[#475569]">
                  {member.education}
                </p>
              </div>
            </div>
          )}

          <div className="flex items-start gap-3 rounded-xl bg-[#F1F5F9] p-3.5">
            <Code2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0A24B5]" />
            <div>
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0A194E]">
                KEY EXPERTISE
              </div>
              <p className="mt-0.5 text-xs leading-relaxed text-[#475569]">
                {member.specialties.join(" • ")}
              </p>
            </div>
          </div>

          {member.githubUrl && (
            <div className="pt-1">
              <a
                href={member.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#0A24B5] hover:underline"
              >
                <span>GitHub Profile</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
