import type { Line } from "@/content/lines";

export interface TechStackItem {
  name: string;
  // Curated project tags that must ALL be present (AND) for a project to
  // count toward this item. Empty array = no count shown (no curated
  // project tagged with it yet, e.g. Helm) rather than a misleading "0".
  tagMatch: string[];
}

export interface TechStackGroup {
  label: string;
  line: Line;
  items: TechStackItem[];
}

export const techStack: TechStackGroup[] = [
  {
    label: "Cloud",
    line: "cloud",
    items: [
      { name: "Azure", tagMatch: ["azure"] },
      { name: "AWS", tagMatch: ["aws"] },
    ],
  },
  {
    label: "CI/CD",
    line: "cicd",
    items: [
      { name: "Azure DevOps Pipelines", tagMatch: ["azure-pipelines"] },
      { name: "Jenkins", tagMatch: [] },
      { name: "GitHub Actions", tagMatch: ["github-actions"] },
      { name: "Gerrit", tagMatch: [] },
      { name: "Artifactory", tagMatch: [] },
    ],
  },
  {
    label: "Infrastructure as Code",
    line: "iac",
    items: [
      { name: "Terraform", tagMatch: ["terraform"] },
      { name: "Ansible", tagMatch: ["ansible"] },
      { name: "ARM templates", tagMatch: [] },
    ],
  },
  {
    label: "Orchestration & Containers",
    line: "containers",
    items: [
      { name: "Kubernetes", tagMatch: ["kubernetes"] },
      { name: "AKS", tagMatch: [] },
      { name: "Docker", tagMatch: ["docker"] },
      { name: "Podman", tagMatch: [] },
      { name: "Helm", tagMatch: [] },
    ],
  },
  {
    label: "Observability & Performance",
    line: "observability",
    items: [
      { name: "Monitoring & Alerting", tagMatch: ["monitoring"] },
      { name: "Dynatrace", tagMatch: [] },
      { name: "Azure Monitor", tagMatch: [] },
      { name: "ELK", tagMatch: [] },
      { name: "k6", tagMatch: [] },
    ],
  },
  {
    label: "Code Quality & Security",
    line: "security",
    items: [
      { name: "Snyk", tagMatch: [] },
      { name: "SonarQube", tagMatch: [] },
      { name: "Coverity", tagMatch: [] },
      { name: "Black Duck", tagMatch: [] },
    ],
  },
  {
    label: "Scripting",
    line: "scripting",
    items: [
      { name: "Python", tagMatch: [] },
      { name: "Bash", tagMatch: [] },
      { name: "PowerShell", tagMatch: [] },
      { name: "Groovy", tagMatch: [] },
    ],
  },
  {
    label: "On-premises & Servers",
    line: "platforms",
    items: [
      { name: "Linux (RHEL)", tagMatch: [] },
      { name: "Windows Server & IIS", tagMatch: [] },
      { name: "Tomcat", tagMatch: [] },
      { name: "Apache httpd", tagMatch: [] },
    ],
  },
  {
    label: "AI & Automation",
    line: "ai",
    items: [
      { name: "Azure AI", tagMatch: [] },
      { name: "n8n", tagMatch: [] },
      { name: "Hermes Agent", tagMatch: [] },
      { name: "Claude Code", tagMatch: ["claude-code"] },
      { name: "Custom agent workflows", tagMatch: [] },
    ],
  },
];
