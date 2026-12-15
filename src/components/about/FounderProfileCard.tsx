import Image from "next/image";
import { ExternalLink } from "lucide-react";

export interface FounderProfileProps {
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
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border-2 border-[#101827] bg-white shadow-[5px_5px_0px_#101827]">
      <div className="relative aspect-[4/5] w-full overflow-hidden border-b-2 border-[#101827] bg-[#F8FAFC]">
        <Image
          src={member.avatarUrl}
          alt={member.name}
          fill
          sizes="(max-width: 768px) 100vw, 380px"
          className="object-cover object-top"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div className="space-y-4">
          <div>
            <h3 className="font-heading text-2xl font-bold text-[var(--color-text)]">
              {member.name}
            </h3>
            <p className="mt-1 font-mono text-xs text-[var(--color-primary-bright)]">
              {member.role}
            </p>
            <p className="mt-1 text-xs text-[var(--color-muted)]">
              {member.tagline}
            </p>
          </div>

          <p className="text-sm leading-relaxed text-[var(--color-muted)]">
            {member.bio}
          </p>

          {member.education && (
            <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-3.5">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-accent)]">
                EDUCATION &amp; HONORS
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[var(--color-text)]">
                {member.education}
              </p>
            </div>
          )}

          {member.experience.length > 0 && (
            <div className="space-y-1.5">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-muted)]">
                EXPERIENCE &amp; LEADERSHIP
              </div>
              <ul className="space-y-1 text-xs text-[var(--color-text)]">
                {member.experience.map((exp) => (
                  <li key={exp} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--color-primary-bright)]" />
                    <span>{exp}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="mt-6 space-y-4 border-t border-[var(--color-border)] pt-4">
          <div className="flex flex-wrap gap-1.5">
            {member.specialties.map((spec) => (
              <span
                key={spec}
                className="rounded-md border border-[var(--color-border)] bg-[var(--color-bg-soft)] px-2.5 py-1 font-mono text-[11px] text-[var(--color-text)]"
              >
                {spec}
              </span>
            ))}
          </div>

          {(member.linkedinUrl || member.githubUrl) && (
            <div className="flex items-center gap-4 pt-1">
              {member.linkedinUrl && (
                <a
                  href={member.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-primary-bright)] hover:underline"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
              {member.githubUrl && (
                <a
                  href={member.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-primary-bright)] hover:underline"
                >
                  <span>GitHub</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
