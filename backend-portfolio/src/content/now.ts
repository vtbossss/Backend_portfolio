import type { NowData } from "./types";

/** Drives the home page "Currently building" section and `/now`. Update monthly. */
export const now: NowData = {
  updatedOn: "2026-12-18",
  currentProductSlug: "repplier",
  placeholder:
    "The 12-month challenge is about to start. The first product has not been announced yet. It will appear here once there is a real problem and something to build.",
  learning: [
    // TODO(vaibhav): add what you're learning right now. Leave empty to hide the section.
  ],
  atWork: [
    "Backend engineering and ML platform infrastructure at Target.",
  ],
};
