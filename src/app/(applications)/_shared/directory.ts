import { routes } from "@/app/components/site/routes";

export const equipment = {
  transformers: {
    name: "Transformers",
    detail: "Connect design requirements, winding hours, material availability, and test bay schedules.",
  },
  switchgear: {
    name: "Switchgear",
    detail: "See which sections, breakers, and delivery dates a single change to the one-line affects.",
  },
  motors: {
    name: "Electric motors",
    detail: "Compare a new duty cycle with past builds, winding hours, and test results.",
  },
  panels: {
    name: "Control panels",
    detail: "Keep I/O lists, parts orders, wiring hours, and checkout plans in step as drawings change.",
  },
  other: {
    name: "Custom electrical assemblies",
    detail: "Plan harness and cable assembly work across plants and find proven slip ring and reel designs.",
  },
};
export const processes = {
  fabrication: {
    name: "Metal fabrication",
    detail: "See which sheets are already cut, which programs need review, and where a drawing change could cause rework.",
  },
  machining: {
    name: "Precision machining",
    detail: "Plan short runs around the machines, fixtures, and inspection time they actually need.",
  },
  machinery: {
    name: "Custom machinery",
    detail: "Bring field fixes and commissioning notes back to the engineers designing the next machine.",
  },
};
export const guides = [
  ["Manufacturing data platform", routes.dataPlatform, "Connect the records behind each job."],
  ["Implementation", routes.implementation, "Compare a full rollout with Aerium Accelerate."],
] as const;
