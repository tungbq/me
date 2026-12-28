// Work experience, written to be safe to publish: no employer, product,
// customer, cost or internal figures.
export const experience = {
  heading: "Experience",
  intro:
    "About 7 years in DevOps and 8+ in software, starting in automation testing. I have built delivery for cloud web platforms, 5G, and embedded and IoT products. These days I move applications to the cloud and build the pipelines that release them.",
  role: "Senior DevOps & Cloud Engineer",
  highlights: [
    {
      title: "Cloud migration to Azure",
      line: "cloud",
      icon: "cloud",
      description:
        "Moved web applications, APIs and databases off on-premises servers with Terraform, App Service, Static Web Apps, Azure SQL and Front Door, plus the DNS and traffic routing that lets each app switch over on its own.",
    },
    {
      title: "Kubernetes on Azure",
      line: "containers",
      icon: "containers",
      description:
        "Provisioned and ran AKS clusters, with Azure DevOps pipelines that build, test and release microservices through development, staging and production.",
    },
    {
      title: "Shared release pipelines",
      line: "cicd",
      icon: "pipeline",
      description:
        "Built reusable Azure DevOps pipeline templates: build, security scan, deploy and health check, with production promoting the exact image tested in staging after approval.",
    },
    {
      title: "Platform migrations",
      line: "iac",
      icon: "migration",
      description:
        "Migrated about 100 repositories to GitHub with their history and pipelines, and rebuilt Jenkins jobs as Azure DevOps pipelines with guides for the teams switching.",
    },
    {
      title: "Observability and performance",
      line: "observability",
      icon: "observability",
      description:
        "Built Dynatrace service-level dashboards to guide a migration, ELK monitoring and alerting, and k6 load tests that trace response time layer by layer.",
    },
    {
      title: "Quality and security in CI",
      line: "security",
      icon: "security",
      description:
        "Added code analysis and dependency scanning to pipelines with Snyk, SonarQube, Coverity and Black Duck.",
    },
    {
      title: "On-premises platforms",
      line: "platforms",
      icon: "servers",
      description:
        "Infrastructure and release pipelines for .NET, Java and desktop applications on company servers: Windows Server with IIS, and Linux with Tomcat and Apache.",
    },
    {
      title: "AI and automation",
      line: "ai",
      icon: "ai",
      description:
        "Work with AI agents that follow my own rules and workflows, run them in isolated containers, and automate tasks with n8n, a self-hosted Hermes agent and AI services on Azure.",
    },
  ],
  timelineHeading: "Career",
  timeline: [
    {
      period: "2024 – now",
      role: "Senior DevOps Engineer",
      focus: "Cloud migration and enterprise delivery",
      line: "cloud",
      summary:
        "Infrastructure and CI/CD on Azure and on-premises for .NET, IIS, desktop, Java and microservice applications. Moving applications to Azure with infrastructure as code, and Jenkins pipelines to Azure DevOps.",
      tools: ["Azure", "AKS", "Terraform", "Azure DevOps", "Dynatrace", "Snyk", "IIS", "PowerShell"],
    },
    {
      period: "2024",
      role: "Senior DevOps Engineer",
      focus: "Cloud web platform",
      line: "containers",
      summary:
        "Azure infrastructure and AKS for a microservice web application, with release pipelines across environments and resource provisioning through ARM templates and Azure CLI.",
      tools: ["AKS", "Azure DevOps", "ARM templates", "Azure CLI"],
    },
    {
      period: "2021 – 2024",
      role: "Senior DevOps Engineer",
      focus: "5G application delivery",
      line: "cicd",
      summary:
        "End-to-end Jenkins pipelines, Python and Groovy libraries that connect CI to issue tracking and test management, Ansible-provisioned build agents, faster builds with Incredibuild, and a new branching strategy.",
      tools: ["Jenkins", "Groovy", "Python", "Ansible", "Docker", "Podman", "Artifactory", "ELK"],
    },
    {
      period: "2020 – 2021",
      role: "DevOps Engineer",
      focus: "Embedded and IoT platform",
      line: "iac",
      summary:
        "Build, test and release pipelines for embedded and IoT products, Azure infrastructure through Terraform, lower build server cost by scaling VMs with the workload, and services run around the clock.",
      tools: ["Jenkins", "Gerrit", "Terraform", "Azure", "SonarQube", "Coverity"],
    },
    {
      period: "2018 – 2020",
      role: "Software Engineer, test automation",
      focus: "Telecom devices",
      line: "scripting",
      summary:
        "Automated test frameworks and scripts, scheduled through Jenkins, and Jenkins and Gerrit set up with LDAP sign-in for the team.",
      tools: ["Java", "Python", "Robot Framework", "Groovy", "Bash"],
    },
  ],
} as const;
