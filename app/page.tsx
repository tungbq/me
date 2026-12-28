import { HeroSection } from "@/components/sections/hero-section";
import { LiveSitesSection } from "@/components/sections/live-sites-section";
import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { TechStackSection } from "@/components/sections/tech-stack-section";
import { GithubStatsSection } from "@/components/sections/github-stats-section";
import { ProjectsExplorer } from "@/components/projects/projects-explorer";
import { Section } from "@/components/ui/section";
import { sections } from "@/content/sections";
import {
  getAllProjects,
  getCategories,
  getLanguages,
  getProfileStats,
  getTopics,
} from "@/lib/projects";

export default function Home() {
  const stats = getProfileStats();
  const allProjects = getAllProjects();
  const categories = getCategories();
  const languages = getLanguages();
  const topics = getTopics();

  return (
    <>
      <HeroSection stats={stats} />
      <LiveSitesSection />
      <AboutSection />
      <ExperienceSection />
      <TechStackSection />
      <Section
        id="projects"
        headingId="projects-heading"
        heading={sections.projects.heading}
        intro={sections.projects.intro}
        followsPlain
      >
        <ProjectsExplorer
          projects={allProjects}
          categories={categories}
          languages={languages}
          topics={topics}
        />
      </Section>
      <GithubStatsSection projects={allProjects} />
      <ContactSection />
    </>
  );
}
