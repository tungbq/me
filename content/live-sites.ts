import type { Line } from "@/content/lines";

// Sites of mine that are published on tungbq.dev. Only released projects belong here.
export const liveSites: {
  heading: string;
  intro: string;
  sites: { name: string; url: string; host: string; line: Line; description: string }[];
} = {
  heading: "Live sites",
  intro: "Things I built that you can use right now.",
  sites: [
    {
      name: "DevOps Basics",
      url: "https://devops.tungbq.dev",
      host: "devops.tungbq.dev",
      line: "cloud",
      description:
        "Hands-on guides across the DevOps toolchain, with diagrams and practice exercises. Open source.",
    },
    {
      name: "cmd",
      url: "https://cmd.tungbq.dev",
      host: "cmd.tungbq.dev",
      line: "scripting",
      description:
        "A one-page reference of the command line snippets I reach for: Linux, Git, Docker, Kubernetes, cloud CLIs and more.",
    },
    {
      name: "The DevOps Hub",
      url: "https://devopshub.tungbq.dev",
      host: "devopshub.tungbq.dev",
      line: "iac",
      description:
        "One place to find my open source DevOps projects and learning paths.",
    },
    {
      name: "DevOps Projects",
      url: "https://devopsproject.tungbq.dev",
      host: "devopsproject.tungbq.dev",
      line: "cicd",
      description:
        "Case studies you can run yourself: GitOps on Kubernetes, a web app on one server, and AWS with Terraform.",
    },
    {
      name: "DevOps Toolkit",
      url: "https://devopstoolkit.tungbq.dev",
      host: "devopstoolkit.tungbq.dev",
      line: "containers",
      description:
        "Terraform, kubectl, Helm, Ansible and the big cloud CLIs in one container image.",
    },
  ],
};
