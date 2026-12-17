import type { ProductStatus } from "@/content/types";

interface StatusMeta {
  label: string;
  meaning: string;
  /** Currently being worked on (shown in "Currently building"). */
  active: boolean;
}

export const statusMeta: Record<ProductStatus, StatusMeta> = {
  exploring: { label: "Exploring", meaning: "Researching the problem. Nothing built yet.", active: true },
  validating: { label: "Validating", meaning: "Talking to potential users before building.", active: true },
  building: { label: "Building", meaning: "Under active development. Not public yet.", active: true },
  beta: { label: "Beta", meaning: "Usable, public, and still rough.", active: true },
  launched: { label: "Launched", meaning: "Live and open to everyone.", active: false },
  paused: { label: "Paused", meaning: "Set aside for now.", active: false },
  archived: { label: "Archived", meaning: "Stopped. Kept as a record of what was learned.", active: false },
};

export const statusOrder = Object.keys(statusMeta) as ProductStatus[];

export function isActive(status: ProductStatus): boolean {
  return statusMeta[status].active;
}
