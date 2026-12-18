/**
 * Content schemas. Every file in `src/content/` is typed against these.
 * Components receive these types as props and never hold content themselves.
 */

export type ProductStatus =
  | "exploring"
  | "validating"
  | "building"
  | "beta"
  | "launched"
  | "paused"
  | "archived";

export interface Image {
  /** Path under `/public`, e.g. `/images/products/foo/home.png`. */
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ChangelogEntry {
  /** ISO date, `YYYY-MM-DD`. */
  date: string;
  title: string;
  body?: string;
}

/** A verified, dated claim (users, revenue, ...). Never add one that is not verified. */
export interface TractionFact {
  label: string;
  value: string;
  /** ISO date on which you checked this number. Required on purpose. */
  verifiedOn: string;
}

export interface Product {
  /** URL segment: `/products/<slug>`. Lowercase, hyphenated, unique. */
  slug: string;
  name: string;
  /** One line, shown in lists. */
  tagline: string;
  /** Short paragraph. */
  description: string;
  problem: string;
  audience: string;
  status: ProductStatus;
  /** Public URL. Can be a subdomain of vtbossss.com or a standalone domain. */
  url?: string;
  repoUrl?: string;
  /** Logo path under `/public`. */
  logo?: string;
  /** ISO date, `YYYY-MM-DD`. */
  launchDate?: string;
  /** 1-based position in the 12-month challenge. */
  month?: number;
  screenshots?: Image[];
  stack?: string[];
  pricing?: string;
  changelog?: ChangelogEntry[];
  /** What failed / what was learned. Especially useful for paused and archived products. */
  lessons?: string;
  traction?: TractionFact[];
}

export interface Project {
  slug: string;
  name: string;
  /** One line, shown on the home page. */
  summary: string;
  description: string;
  repoUrl: string;
  liveUrl?: string;
  image: Image;
  stack: string[];
}

export interface ExperienceTheme {
  id: string;
  title: string;
  /** What the problem space is. */
  focus: string;
  /** What was built or worked on. Only verified, non-confidential statements. */
  work: string[];
  tools: string[];
}

export interface Role {
  title: string;
  /** Display range, e.g. `Feb 2025 – Aug 2025`. */
  period: string;
  note?: string;
}

export interface Credential {
  name: string;
  url: string;
}

export interface NowData {
  /** ISO date this page was last reviewed. */
  updatedOn: string;
  /** Slug of an entry in `products.ts`, or null while nothing is announced. */
  currentProductSlug: string | null;
  /** Shown when `currentProductSlug` is null. */
  placeholder: string;
  learning: string[];
  /** Work-side focus, written without confidential detail. */
  atWork: string[];
}

/** One block of a legal-style page (privacy policy, terms). */
export interface LegalSection {
  id: string;
  title: string;
  paragraphs?: string[];
  items?: string[];
  link?: { label: string; href: string };
}

/** Content for the public explainer pages of a product (`/repplier`, ...). */
export interface ProductSiteContent {
  name: string;
  /** Operator-supplied support address. `null` renders a clearly marked placeholder. */
  supportEmail: string | null;
  /** Public Google link for the first business (shown in the hero so reviewers can see it is real). */
  firstBusinessUrl: string;
  /** ISO date of the last substantive change to the privacy policy and terms. */
  legalUpdatedOn: string;
  steps: { title: string; body: string }[];
  accessReasons: string[];
  /** Who can use the product right now. */
  scopeToday: string[];
  /** What would change before anyone else could use it. */
  scopeLater: string[];
  notDone: string;
  connect: string[];
  dataUse: string[];
  humanControl: string[];
  privacy: LegalSection[];
  terms: LegalSection[];
}
