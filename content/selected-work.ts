import type { Line } from "@/content/lines";

// Paid projects, written to be safe to publish: tasks and tools only. No
// employer, client or product names, no internal figures and no architecture
// details. Say plainly when work was shared, or tested but not released.
export interface WorkItem {
  title: string;
  period: string;
  line: Line;
  summary: string;
  need: string;
  did: string[];
  /** The steps of the work in order, drawn as stations on a line. */
  route: string[];
  tools: string[];
}

export interface WorkGroup {
  label: string;
  items: WorkItem[];
}

export const selectedWork: { heading: string; intro: string; groups: WorkGroup[] } = {
  heading: "Selected work",
  intro: "Paid projects, described by the task and the tools. Clients and figures stay private. Open one to see how it went.",
  groups: [
    {
      label: "Moving to the cloud",
      items: [
        {
          title: "Web apps to Azure, one at a time",
          period: "2025",
          line: "cloud",
          summary: "A group of public web applications moved from company servers without downtime.",
          need: "The applications shared one repository and one set of servers, but each had to move without affecting the others.",
          did: [
            "Wrote most of the Terraform for the hosting",
            "Built the deployment pipelines for every environment",
            "Set up routing and redirects so each application could switch over separately",
          ],
          route: ["Shared repository", "Pipeline per app", "Terraform hosting", "Front Door routing", "Switch one app"],
          tools: ["Static Web Apps", "Front Door", "Terraform", "Azure DevOps"],
        },
        {
          title: "Web app, API and database to Azure",
          period: "2025 – 2026",
          line: "cloud",
          summary: "All environments moved, with private networking, monitoring and recovery runbooks.",
          need: "The application had to stay private where needed and be easy to recover.",
          did: [
            "Built and maintained the pipelines, and shared the Terraform work with a teammate",
            "Set up DNS, monitoring and alerts, and resized the production database and app plan",
            "Wrote the runbooks for backup, rollback and VPN certificates",
          ],
          route: ["Web app", "API", "Private network", "SQL database", "Monitoring"],
          tools: ["App Service", "Azure SQL", "Private endpoints", "Application Insights", "Terraform"],
        },
        {
          title: "Repositories from Bitbucket to GitHub",
          period: "2026",
          line: "iac",
          summary: "History, pull requests and working pipelines carried over, with access managed as code.",
          need: "Teams could not lose their history or reviews, and their pipelines had to keep running.",
          did: [
            "Planned and migrated my share of the repositories in waves",
            "Wrote scripts that carried old pull requests over",
            "Managed teams, permissions and branch rules in Terraform",
          ],
          route: ["Plan a wave", "Copy history", "Recreate pull requests", "Repoint pipelines", "Rules in Terraform"],
          tools: ["GitHub", "Bitbucket", "Terraform", "Python", "Azure DevOps"],
        },
      ],
    },
    {
      label: "Build and release",
      items: [
        {
          title: "Shared pipelines for container services",
          period: "2026",
          line: "cicd",
          summary: "One safe way to build, scan and deploy many backend services.",
          need: "Many services were moving to containers, and each needed the same safe path to production.",
          did: [
            "Built the cloud part of a shared pipeline template and rolled it out to the service repositories",
            "Added security scanning, approvals and health checks",
            "Designed the production step to promote the exact image tested in staging, never a rebuilt one",
          ],
          route: ["Build image", "Security scan", "Test in staging", "Approval", "Promote same image"],
          tools: ["Azure DevOps", "Container Apps", "Container Registry", "Snyk", "Docker"],
        },
        {
          title: "Jenkins pipelines for a telecom product",
          period: "2021 – 2024",
          line: "cicd",
          summary: "Three years of pipelines, code review and helping to lead a DevOps team.",
          need: "Many components had to build and pass tests together, later in several release streams at once.",
          did: [
            "Built and maintained pipelines in a shared Groovy library, and extended testing to several release streams",
            "Made builds faster with Incredibuild and set up build agents with Ansible",
            "Helped build Elastic Stack monitoring that warns before a build server runs out of disk or memory",
          ],
          route: ["Code change", "Pre-check and build", "Tests per stream", "Results by email", "Dashboards"],
          tools: ["Jenkins", "Groovy", "Python", "Ansible", "Incredibuild", "Elastic Stack"],
        },
        {
          title: "One standard way to deploy to IIS",
          period: "2024 – 2026",
          line: "platforms",
          summary: "A restricted deployment pipeline for Windows applications that several teams adopted.",
          need: "Each team deployed its Windows web applications in its own way.",
          did: [
            "Proposed and built a common pipeline that deploys over SSH with a restricted account",
            "Proved it in a sample project before any team used it",
            "Added a shared code-signing step for desktop installers",
          ],
          route: ["Build", "Sign installers", "Connect over SSH", "Deploy to IIS", "Check the site"],
          tools: ["Azure DevOps", "IIS", "PowerShell", "MSBuild", "SignTool"],
        },
      ],
    },
    {
      label: "Keeping it running",
      items: [
        {
          title: "Service-level dashboards",
          period: "2025 – 2026",
          line: "observability",
          summary: "Dashboards that show if services meet their targets, and which ones are really used.",
          need: "Services had no service-level reporting, and the team needed usage data before a cloud move.",
          did: [
            "Built service-level and one-year usage dashboards",
            "Sent problem alerts to the team chat and fixed false alarms",
            "Used the data to show which services had no real traffic before migration",
          ],
          route: ["Gateway traffic", "Query a year", "Service-level view", "Alert to chat", "Decide what to move"],
          tools: ["Dynatrace", "Dynatrace Query Language", "Microsoft Teams"],
        },
        {
          title: "Load testing and response time",
          period: "2026",
          line: "observability",
          summary: "Response time traced layer by layer until the slow part was found.",
          need: "An API was too slow in testing, and nobody knew how much capacity it needed.",
          did: [
            "Built k6 tests and a pipeline to run them, with a load based on real traffic patterns",
            "Timed each layer from the client to the application",
            "Found a service with too little CPU, which was then corrected",
          ],
          route: ["Realistic load", "k6 pipeline", "Time each layer", "Find the slow part", "Resize and retest"],
          tools: ["k6", "Grafana", "Azure Monitor", "Dynatrace", "Front Door"],
        },
        {
          title: "Self-healing for a Tomcat service",
          period: "2025 – 2026",
          line: "platforms",
          summary: "A monitor that restarts one server at a time before the service hangs.",
          need: "Java memory grew until the service hung, and the fix was a manual restart.",
          did: [
            "Wrote a monitor that checks memory, and the health of the other server, before it acts",
            "Made it restart one server at a time, confirm recovery and notify the team",
            "Tested it in a container lab with a load balancer and two servers",
          ],
          route: ["Check memory", "Check other server", "Take one out", "Restart and verify", "Notify the team"],
          tools: ["Bash", "systemd", "Tomcat", "Apache httpd", "Docker Compose"],
        },
      ],
    },
  ],
};
