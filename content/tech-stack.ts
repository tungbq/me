export interface TechStackItem {
  name: string;
  // Curated project tags that must ALL be present (AND) for a project to
  // count toward this item. Empty array = no count shown (no curated
  // project tagged with it yet, e.g. Helm) rather than a misleading "0".
  tagMatch: string[];
}

export interface TechStackGroup {
  label: string;
  items: TechStackItem[];
}

export const techStack: TechStackGroup[] = [
  {
    label: "Cloud",
    items: [
      { name: "Azure", tagMatch: ["azure"] },
      { name: "AWS", tagMatch: ["aws"] },
    ],
  },
  {
    label: "CI/CD",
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
    items: [
      { name: "Terraform", tagMatch: ["terraform"] },
      { name: "Ansible", tagMatch: ["ansible"] },
      { name: "ARM templates", tagMatch: [] },
    ],
  },
  {
    label: "Orchestration & Containers",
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
    items: [
      { name: "Monitoring & Alerting", tagMatch: ["monitoring"] },
      { name: "Dynatrace", tagMatch: [] },
      { name: "ELK", tagMatch: [] },
      { name: "k6", tagMatch: [] },
    ],
  },
  {
    label: "Code Quality & Security",
    items: [
      { name: "Snyk", tagMatch: [] },
      { name: "SonarQube", tagMatch: [] },
      { name: "Coverity", tagMatch: [] },
      { name: "Black Duck", tagMatch: [] },
    ],
  },
  {
    label: "Scripting",
    items: [
      { name: "Python", tagMatch: [] },
      { name: "Bash", tagMatch: [] },
      { name: "PowerShell", tagMatch: [] },
      { name: "Groovy", tagMatch: [] },
    ],
  },
  {
    label: "Platforms & Servers",
    items: [
      { name: "Linux (RHEL)", tagMatch: [] },
      { name: "Windows Server & IIS", tagMatch: [] },
      { name: "Tomcat", tagMatch: [] },
      { name: "Apache httpd", tagMatch: [] },
    ],
  },
];
