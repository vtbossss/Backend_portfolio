/** Site-wide identity and navigation. The single source for name, URLs and links. */

export const site = {
  name: "Vaibhav Tiwari",
  handle: "vtbossss",
  url: "https://vtbossss.com",
  title: "Vaibhav Tiwari — Software developer & independent product builder",
  description:
    "Software developer at Target working on backend and ML platform infrastructure. Building and shipping one independent software product a month.",
  role: "Software Developer",
  company: "Target",
  location: "Bengaluru, India",
  email: "tiwarijivaibhav@gmail.com",
  /** Opens a mail client with a subject already filled in. */
  mailto: "mailto:tiwarijivaibhav@gmail.com?subject=Hello%20Vaibhav",
  links: {
    github: "https://github.com/vtbossss",
    linkedin: "https://www.linkedin.com/in/vtbossss/",
    leetcode: "https://leetcode.com/u/vtboss/",
    // Temporary: swap for a hosted PDF when one exists.
    resume:
      "https://drive.google.com/file/d/18DcmTg_A3ogECgDAJ1hk6OYk0xPY-8j3/view?usp=sharing",
  },
} as const;

export interface NavItem {
  href: string;
  label: string;
}

export const nav: NavItem[] = [
  { href: "/products", label: "Products" },
  { href: "/experience", label: "Engineering" },
  { href: "/projects", label: "Projects" },
  { href: "/now", label: "Now" },
  { href: "/about", label: "About" },
];
