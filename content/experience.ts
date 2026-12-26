// Work experience, written to be safe to publish: no employer, product,
// customer, cost or internal figures.
export const experience = {
  heading: "Experience",
  intro:
    "About 7 years in DevOps and 8+ in software, starting in automation testing. These days I move applications to the cloud and build the pipelines that release them.",
  role: "Senior DevOps & Cloud Engineer",
  highlights: [
    {
      title: "Cloud migration to Azure",
      description:
        "Moved web applications, APIs and databases off on-premises servers with Terraform, App Service, Static Web Apps, Azure SQL and Front Door, plus the DNS and traffic routing that lets each app switch over on its own.",
    },
    {
      title: "Shared release pipelines",
      description:
        "Built reusable Azure DevOps pipeline templates: build, security scan, deploy and health check, with production promoting the exact image tested in staging after approval.",
    },
    {
      title: "Platform migrations",
      description:
        "Migrated about 100 repositories to GitHub with their history and pipelines, and rebuilt Jenkins jobs as Azure DevOps pipelines with guides for the teams switching.",
    },
    {
      title: "Observability and performance",
      description:
        "Built Dynatrace service-level dashboards to guide a migration, and k6 load tests that trace response time layer by layer.",
    },
  ],
};
