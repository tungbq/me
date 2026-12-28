import Image from "next/image";
import { DeliveryMap } from "@/components/sections/delivery-map";
import { Stat } from "@/components/ui/stat";
import { siteConfig } from "@/lib/site-config";
import type { ProfileStats } from "@/types/github";

const PROFILE_LINKS = [
  { href: siteConfig.socials.github, label: "GitHub" },
  { href: siteConfig.socials.linkedin, label: "LinkedIn" },
];

export function HeroSection({ stats }: { stats: ProfileStats }) {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-12 sm:py-16 lg:grid-cols-[5fr_6fr] lg:gap-14">
      <div>
        <div className="flex items-center gap-5">
          <Image
            src={`${stats.avatarUrl}&s=256`}
            alt={`${siteConfig.author} avatar`}
            width={96}
            height={96}
            priority
            className="size-20 shrink-0 rounded-full ring-4 ring-accent ring-offset-4 ring-offset-background sm:size-24"
          />
          <div>
            <h1 className="text-4xl font-bold text-foreground sm:text-5xl">{siteConfig.author}</h1>
            <p className="mt-1 text-lg font-medium text-accent">Senior DevOps &amp; Cloud Engineer</p>
          </div>
        </div>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">{siteConfig.tagline}</p>

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="#projects"
            data-line="cloud"
            className="inline-flex min-h-11 items-center rounded-md bg-fill px-4 sm:px-5 text-sm font-semibold text-white transition-colors hover:bg-fill/85"
          >
            View projects
          </a>
          {PROFILE_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center rounded-md border border-border px-4 sm:px-5 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              {link.label}
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          ))}
        </div>

        <div className="mt-9 flex gap-9">
          <Stat label="Public repos" value={stats.publicRepos} line="iac" />
          <Stat label="Followers" value={stats.followers} line="cicd" />
          <Stat label="Total stars" value={stats.totalStars} line="containers" />
        </div>
      </div>
      <DeliveryMap />
    </section>
  );
}
