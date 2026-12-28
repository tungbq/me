import type { ProjectCategory } from "@/types/github";

// Every discipline has one color on the whole site, like the lines of a transit
// map. The colors themselves are in app/globals.css under [data-line].
export type Line =
  | "cloud"
  | "iac"
  | "cicd"
  | "containers"
  | "observability"
  | "security"
  | "scripting"
  | "platforms"
  | "ai"
  | "more";

export const categoryLine: Record<ProjectCategory, Line> = {
  Basics: "cloud",
  Hubs: "iac",
  Toolkit: "containers",
  Labs: "cicd",
  Practice: "scripting",
  Tools: "security",
};

// The lines and stations of the map at the top of the page. Every station is also
// in content/tech-stack.ts. The fourth name on a line has to be short, because the
// line above it bends down next to it.
export const deliveryMap: { line: Line; label: string; stations: string[] }[] = [
  { line: "cloud", label: "Cloud", stations: ["Azure", "App Service", "AKS", "AWS"] },
  { line: "platforms", label: "On-premises", stations: ["RHEL", "Windows Server", "IIS", "Tomcat"] },
  { line: "iac", label: "Infrastructure", stations: ["Terraform", "Ansible", "ARM templates", "Azure CLI"] },
  { line: "cicd", label: "CI/CD", stations: ["Azure DevOps", "Jenkins", "GitHub Actions", "Gerrit"] },
  { line: "ai", label: "AI & Automation", stations: ["Azure AI", "n8n", "Hermes Agent", "Claude Code"] },
  { line: "containers", label: "Containers", stations: ["Docker", "Kubernetes", "Helm", "Podman"] },
  { line: "observability", label: "Observability", stations: ["Dynatrace", "ELK", "Azure Monitor"] },
  { line: "security", label: "Security", stations: ["Snyk", "SonarQube", "Coverity", "Black Duck"] },
  { line: "scripting", label: "Scripting", stations: ["Python", "Bash", "PowerShell", "Groovy"] },
  { line: "more", label: "More DevOps", stations: ["GitOps", "Migration", "Networking", "and more"] },
];
