import { contact } from "@/content/contact";
import { devopsHub } from "@/content/devops-hub";
import { siteConfig } from "@/lib/site-config";

const PROFILE_LINKS = [
  { href: siteConfig.socials.linkedin, label: "LinkedIn" },
  { href: siteConfig.socials.x, label: "X" },
  { href: siteConfig.socials.github, label: "GitHub" },
];

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-heading" data-line="cloud" className="bg-fill text-white">
      <div className="mx-auto max-w-6xl px-6 py-14 sm:py-20">
        <h2 id="contact-heading" className="text-3xl font-bold sm:text-4xl">
          {contact.heading}
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed">{contact.blurb}</p>
        <ul className="mt-8 flex flex-wrap gap-3">
          <li>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex min-h-11 items-center rounded-md bg-white px-5 text-sm font-semibold text-[#1d4ed8] transition-colors hover:bg-white/90 focus-visible:outline-white"
            >
              {siteConfig.email}
            </a>
          </li>
          {PROFILE_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-md border border-white/60 px-5 text-sm font-semibold transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-white"
              >
                {link.label}
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-10">
          {devopsHub.description}{" "}
          <a
            href={devopsHub.links.home}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline underline-offset-4 focus-visible:outline-white"
          >
            {devopsHub.title}
            <span className="sr-only"> (opens in new tab)</span>
          </a>
        </p>
      </div>
    </section>
  );
}
