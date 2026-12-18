import type { ProductSiteContent } from "./types";

/**
 * Public pages for Repplier, linked from Google's API access form and OAuth consent screen.
 * Every statement here must match the product's real behaviour. Source: the owner's brief.
 * Do not add claims about customers, certification, Google approval or numbers.
 *
 * OWNER CHECKLIST before the Google submission (also in docs/STATE.md):
 *  - set `supportEmail`
 *  - confirm the 30-day purge is implemented before real Google data is stored
 *  - confirm the AI provider's Zero Data Retention setting (deliberately not claimed here)
 *  - verify the Limited Use wording in `privacy` against Google's current policy
 */
export const repplier: ProductSiteContent = {
  name: "Repplier",
  supportEmail: null,
  legalUpdatedOn: "2026-12-18",

  steps: [
    {
      title: "Connect",
      body: "Sign in with your Google account and choose the business location you want Repplier to use.",
    },
    {
      title: "Draft",
      body: "Repplier reads the reviews for that location and uses AI to draft a reply in your business's tone.",
    },
    {
      title: "Approve",
      body: "You review each draft and approve it. Nothing is posted until you press the approve button.",
    },
  ],

  accessReasons: [
    "List the locations in the connected Google account, so the owner can choose one.",
    "Read the reviews for the chosen location.",
    "Post a reply that the owner has approved.",
  ],
  notDone: "Repplier does not edit the business listing, change business information, or delete anything.",

  connect: [
    "Connection uses Google OAuth. You sign in with your own Google account and grant permission. Repplier never sees your Google password.",
    "You choose which location Repplier uses.",
    "You can disconnect at any time from Settings. Disconnecting revokes Repplier's access and deletes the stored token.",
  ],

  dataUse: [
    "Reviews are used only to show them in the dashboard and to draft replies.",
    "Review text is sent to an AI provider (Groq) only to generate the draft reply.",
    "Google data is not sold, not shared with third parties for advertising, and not used to train AI models.",
    "Google review data is stored for at most 30 days. Connection tokens are stored encrypted.",
  ],

  humanControl: [
    "A person approves every reply. Repplier does not post on its own.",
    "Reviews that need care, such as complaints, health or safety claims, legal threats and refunds, are flagged for human review. They are never posted without an explicit acknowledgement.",
  ],

  privacy: [
    {
      id: "who",
      title: "Who runs Repplier",
      paragraphs: [
        "Repplier is an independent product built and operated by Vaibhav Tiwari. It is not affiliated with, endorsed by, or approved by Google.",
      ],
    },
    {
      id: "collect",
      title: "What data Repplier collects",
      paragraphs: ["When you connect a Google account, Repplier receives and stores:"],
      items: [
        "Your Google account email address.",
        "The names of the Business Profile locations in the account.",
        "Reviews for the location you connect: reviewer names, ratings and review text.",
        "The reply text: drafts that Repplier generates and replies you approve.",
        "OAuth access tokens for the connection, stored encrypted.",
      ],
    },
    {
      id: "use",
      title: "Why Repplier uses it",
      items: [
        "To show your reviews in the dashboard.",
        "To draft replies to those reviews.",
        "To post a reply to Google, only after you have approved it.",
      ],
      paragraphs: ["Repplier does not edit your business listing, change business information, or delete anything on Google."],
    },
    {
      id: "sharing",
      title: "Who receives the data",
      paragraphs: [
        "Review text is sent to an AI provider, Groq, only to generate the draft reply.",
        "Google user data is not sold, is not shared with third parties for advertising, and is not used to train AI models.",
      ],
    },
    {
      id: "google-policy",
      title: "Google API Services User Data Policy",
      paragraphs: [
        "Repplier's use and transfer to any other app of information received from Google APIs will adhere to the Google API Services User Data Policy, including the Limited Use requirements.",
      ],
      link: {
        label: "Google API Services User Data Policy",
        href: "https://developers.google.com/terms/api-services-user-data-policy",
      },
    },
    {
      id: "retention",
      title: "How long data is kept",
      items: [
        "Google review data is kept for at most 30 days.",
        "Connection tokens are stored encrypted.",
        "Disconnecting revokes Repplier's access and deletes the stored token.",
      ],
    },
    {
      id: "disconnect",
      title: "Disconnecting and deleting your data",
      paragraphs: [
        "You can disconnect from Settings in Repplier at any time. You can also remove Repplier's access from your Google account's third-party access page.",
        "To ask for your data to be deleted, contact the address below.",
      ],
      link: { label: "Google account permissions", href: "https://myaccount.google.com/permissions" },
    },
  ],

  terms: [
    {
      id: "service",
      title: "The service",
      paragraphs: [
        "Repplier helps a business draft replies to its Google reviews using AI. It is currently used by a single business and is not yet open to the public.",
      ],
    },
    {
      id: "responsibility",
      title: "Your responsibility",
      paragraphs: [
        "AI drafts can be wrong or poorly worded. You are responsible for every reply you approve and for what it says. Read each draft before approving it.",
        "You must have the right to manage the Google Business Profile you connect.",
      ],
    },
    {
      id: "asis",
      title: "No warranty",
      paragraphs: [
        "Repplier is provided as is, without warranties of any kind. Availability and features may change.",
      ],
    },
    {
      id: "google",
      title: "Relationship with Google",
      paragraphs: [
        "Repplier is independent and is not affiliated with, endorsed by, or approved by Google. Your use of Google services remains subject to Google's own terms.",
      ],
    },
  ],
};
