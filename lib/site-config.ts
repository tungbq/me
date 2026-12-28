export const siteConfig = {
  name: "tungbq",
  title: "tungbq | Senior DevOps & Cloud Engineer",
  // Third-person, keyword-bearing -- this one feeds <meta description>, OG,
  // and JSON-LD, where search engines read it. The hero uses `tagline`.
  description:
    "Portfolio of tungbq, a senior DevOps and cloud engineer in Ho Chi Minh City working with Azure, AWS, on-premises platforms, Terraform, CI/CD and AI automation.",
  // First-person, human-facing -- what a visitor reads at the top of the page.
  tagline:
    "I build infrastructure that's reproducible, observable, and safe to change — then write down how it works, so the next person doesn't have to reverse-engineer it.",
  url: (process.env.SITE_URL ?? "https://tungbq.dev").replace(/^http:/, "https:"),
  author: "Tung Leo",
  email: "tung.bquang@gmail.com",
  location: {
    addressLocality: "Ho Chi Minh City",
    addressCountry: "VN",
  },
  keywords: [
    "DevOps",
    "Kubernetes",
    "Terraform",
    "AWS",
    "Azure",
    "Infrastructure as Code",
    "CI/CD",
    "AI automation",
    "Portfolio",
  ],
  socials: {
    github: "https://github.com/tungbq",
    linkedin: "https://www.linkedin.com/in/tungbq/",
    x: "https://twitter.com/tunggbui",
  },
} as const;
