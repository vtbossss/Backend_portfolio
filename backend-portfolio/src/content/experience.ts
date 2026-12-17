import type { Credential, ExperienceTheme, Role } from "./types";

/**
 * Engineering experience at Target. High-level on purpose: no internal tool names,
 * URLs, repositories or architecture. Only statements that are safe to publish.
 */

export const roles: Role[] = [
  { title: "Software Developer", period: "Aug 2025 – Present" },
  { title: "Apprentice Tech", period: "Feb 2025 – Aug 2025" },
];

export const education = {
  degree: "B.E. in Computer Science & Design",
  school: "Dayananda Sagar College of Engineering",
  period: "2021 – 2025",
} as const;

export const themes: ExperienceTheme[] = [
  {
    id: "backend-sdks",
    title: "Backend systems and Python SDKs",
    focus: "Libraries other engineers depend on, where performance and clear documentation matter.",
    work: [
      "Developed an Activity Logging Python SDK.",
      "Improved asynchronous logging performance by roughly 5×.",
      "Wrote the SDK documentation with MkDocs.",
    ],
    tools: ["Python", "MkDocs"],
  },
  {
    id: "ml-platform",
    title: "ML platform infrastructure",
    focus: "The platform layer that lets ML teams manage features and models without rebuilding plumbing.",
    work: [
      "Contributed to feature store versioning, sharing, deletion and production promotion workflows.",
      "Worked on materialization to online feature stores.",
      "Worked on model operations and ML infrastructure.",
    ],
    tools: ["Python", "PySpark"],
  },
  {
    id: "tooling",
    title: "Automation and developer tooling",
    focus: "Replacing manual, error-prone steps with commands engineers can run and trust.",
    work: [
      "Built Click-based CLI functionality involving PySpark.",
      "Worked on a Streamlit-based CLI for ML platform workflows.",
    ],
    tools: ["Python", "Click", "Streamlit", "PySpark"],
  },
  {
    id: "cloud-data",
    title: "Cloud and data engineering",
    focus: "Connecting ML workflows to cloud data and logging services.",
    work: [
      "Worked on BigQuery, Terraform and Dataproc-related engineering workflows.",
      "Worked with Kubeflow Pipelines events and cloud logging integrations.",
    ],
    tools: ["BigQuery", "Terraform", "Dataproc", "Kubeflow Pipelines"],
  },
  {
    id: "cicd",
    title: "CI/CD and operational workflows",
    focus: "Getting changes from a commit to production reliably.",
    work: ["Worked on CI/CD workflows for ML platform tooling."],
    tools: ["CI/CD"],
  },
];

export const credentials: Credential[] = [
  {
    name: "ServiceNow Certified Application Developer",
    url: "https://drive.google.com/file/d/1gRZfnvsyFU2K-lICWomZP8Yt6gyzGaLm/view?usp=sharing",
  },
  {
    name: "ServiceNow Certified System Administrator",
    url: "https://drive.google.com/file/d/1zFgrjSuLZTlbjfeyOwKAz5ZvYdynLxcv/view?usp=sharing",
  },
];
