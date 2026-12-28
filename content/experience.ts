// Work experience, written to be safe to publish: no employer, product,
// customer, cost or internal figures.
export const experience = {
  heading: "Experience",
  intro:
    "About 7 years in DevOps and 8+ in software, starting in automation testing. I have built delivery for cloud web platforms, telecom, and embedded and IoT products. These days I move applications to the cloud and build the pipelines that release them.",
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
        "Managed and maintained AKS infrastructure for a microservice application: releases, storage and backups, cost reviews, and the pipelines that rebuild a full environment in an emergency.",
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
        "Moved repositories to GitHub with their history, pull requests and pipelines, and rebuilt Jenkins jobs as Azure DevOps pipelines with guides for the teams switching.",
    },
    {
      title: "Observability and performance",
      line: "observability",
      icon: "observability",
      description:
        "Built Dynatrace service-level dashboards to guide a migration, Prometheus, Grafana and Elastic Stack monitoring with alerts, and k6 load tests that trace response time layer by layer.",
    },
    {
      title: "Quality and security in CI",
      line: "security",
      icon: "security",
      description:
        "Added code analysis and dependency scanning to pipelines with Snyk, SonarQube, Coverity and Black Duck, and a pipeline that builds and scans service images every day.",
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
      tools: ["Azure", "Container Apps", "Terraform", "Azure DevOps", "Dynatrace", "Snyk", "IIS", "PowerShell"],
    },
    {
      period: "2024",
      role: "Senior DevOps Engineer",
      focus: "Cloud web platforms",
      line: "containers",
      summary:
        "Three client projects. Managed and maintained Azure and AKS infrastructure for a microservice application, set up monitoring and HTTPS access for a web application's test environment, and introduced versioned release branches for a platform with many services.",
      tools: ["AKS", "Azure DevOps", "GitLab CI", "Prometheus", "Grafana", "HAProxy", "ARM templates"],
    },
    {
      period: "2021 – 2024",
      role: "Senior DevOps Engineer",
      focus: "Telecom product",
      line: "cicd",
      summary:
        "Jenkins pipelines in a shared Groovy library, testing across several release streams, Ansible-provisioned build agents, faster builds with Incredibuild, and Elastic Stack monitoring for build servers. Reviewed code and helped lead the DevOps team.",
      tools: ["Jenkins", "Groovy", "Python", "Ansible", "Docker", "Podman", "Artifactory", "Elastic Stack"],
    },
    {
      period: "2019 – 2022",
      role: "DevOps Engineer",
      focus: "Embedded and IoT products",
      line: "iac",
      summary:
        "Supported a large Jenkins build and release system for IoT firmware in an international team: jobs as code, automatic code review checks, and Docker build environments on Azure created with Terraform. Also wrote Python and C tests that ran every night on real devices.",
      tools: ["Jenkins", "Gerrit", "Terraform", "Azure", "Docker", "SonarQube", "Coverity", "Python"],
    },
    {
      period: "2018 – 2019",
      role: "Software Engineer, test automation",
      focus: "Telecom devices",
      line: "scripting",
      summary:
        "Automated tests for VoIP desk phones, connected to Jenkins, and Jenkins and Gerrit set up with LDAP sign-in for the team.",
      tools: ["Java", "Groovy", "Python", "Robot Framework", "Selenium", "Bash"],
    },
  ],
} as const;
