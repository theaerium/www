export const ACCELERATE_TIMEFRAMES = [
  "This month",
  "Next month",
  "Next quarter",
  "Not sure yet",
] as const;

export const ACCELERATE_FIELD_LIMITS = {
  company: 200,
  site: 200,
  workflow: 2000,
} as const;

export type AccelerateAnswers = {
  company: string;
  site: string;
  workflow: string;
  when: string;
};
