import { portfolio } from "~/portfolio.config";

/**
 * The homepage's sections, in page order.
 *
 * Shared by the right-hand index and the footer. It used to live only in
 * RightNavbar, which also drives the scroll-spy - so the order here is the
 * order on the page, and getting it wrong highlights the wrong entry.
 */
export const sectionLinks: { name: string; href: string }[] = [
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Hackathons", href: "#hackathons" },
  { name: "DSA / CP", href: "#dsa" },
  { name: "Skills", href: "#skills" },
  { name: "Education", href: "#education" },
  ...(portfolio.sections.blog ? [{ name: "Blog", href: "#blogs" }] : []),
  { name: "Anime & Music", href: "#anime" },
  { name: "Highlights", href: "#highlights" },
  { name: "Guestbook", href: "#guestbook" },
];
