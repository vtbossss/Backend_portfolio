import type { Product } from "./types";

/**
 * The 12-month product challenge. One entry per product, newest last.
 * See docs/content-guide.md.
 */
export const products: Product[] = [
  {
    slug: "repplier",
    name: "Repplier",
    tagline: "An AI copilot that drafts replies to Google reviews. A person approves every one.",
    description:
      "Repplier reads the Google reviews for a business location and drafts a reply in the business's tone. The owner reviews and approves each reply before it is posted. Reviews that need care, such as complaints or legal threats, are flagged for human review.",
    problem:
      "Small businesses get Google reviews that deserve a reply, and writing each one takes time. Repplier drafts them so the owner only reviews and approves.",
    audience:
      "Today, one business: Mozo Momos, a restaurant in Bhopal, India, whose Google Business Profile I own and manage. Later, possibly other small businesses that reply to their own reviews.",
    status: "building",
    month: 1,
    // Explainer pages for Google's API access review; the product itself is not public yet.
    url: "/repplier",
    stack: ["Google Business Profile API", "Google OAuth", "Groq"],
  },
];
