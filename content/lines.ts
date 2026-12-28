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
  | "platforms";

export const categoryLine: Record<ProjectCategory, Line> = {
  Basics: "cloud",
  Hubs: "iac",
  Toolkit: "containers",
  Labs: "cicd",
  Practice: "scripting",
  Tools: "security",
};

// The lines and stations of the map at the top of the page
export const deliveryMap: { line: Line; label: string; stations: string[] }[] = [
  { line: "cloud", label: "Cloud", stations: ["Azure", "AWS"] },
  { line: "iac", label: "Infrastructure", stations: ["Terraform", "Ansible"] },
  { line: "cicd", label: "CI/CD", stations: ["Jenkins", "GitHub Actions", "Azure DevOps"] },
  { line: "containers", label: "Containers", stations: ["Docker", "Kubernetes", "Helm"] },
  { line: "observability", label: "Observability", stations: ["Dynatrace", "ELK"] },
  { line: "security", label: "Security", stations: ["Snyk", "SonarQube"] },
];
