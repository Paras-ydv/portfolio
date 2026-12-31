import Link from "next/link";
import { SiGithub, SiLeetcode, SiCodeforces, SiCodechef } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";
import { ArrowUpRight, Calendar, Coffee, Download, Mail, MessageSquare } from "lucide-react";
import { portfolio } from "~/portfolio.config";
import { buyMeACoffeeLink } from "@/data/links";
import { sectionLinks } from "@/data/sections";
import { CurrentTime } from "@/components/CurrentTime";

/**
 * The page used to stop at a 300px decorative grid. This fills it with the
 * things people actually look for at the bottom of a portfolio - where else to
 * find him, and how to get in touch - in the same blueprint language as the
 * rest of the page: dashed rules, corner dots, mono labels.
 *
 * Server component. `CurrentTime` is the only client piece.
 */

const h = portfolio.handles;

const elsewhere = [
  { label: "GitHub", href: `https://github.com/${h.github}`, Icon: SiGithub },
  { label: "X", href: `https://x.com/${h.x}`, Icon: null },
  { label: "LinkedIn", href: `https://www.linkedin.com/in/${h.linkedin}/`, Icon: FaLinkedin },
  { label: "LeetCode", href: `https://leetcode.com/u/${h.leetcode}`, Icon: SiLeetcode },
  { label: "Codeforces", href: `https://codeforces.com/profile/${h.codeforces}`, Icon: SiCodeforces },
  { label: "CodeChef", href: `https://www.codechef.com/users/${h.codechef}`, Icon: SiCodechef },
].filter((l) => !l.href.endsWith("/") && !l.href.endsWith("undefined"));

const Dashed = ({ className = "" }: { className?: string }) => (
  <div
    className={`h-px bg-black/30 dark:bg-white/[0.15] ${className}`}
    style={{
      maskImage: "repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)",
      WebkitMaskImage: "repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)",
    }}
  />
);

const Heading = ({ children }: { children: React.ReactNode }) => (
  <h3 className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-600">
    {children}
  </h3>
);

const itemClass =
  "group inline-flex items-center gap-1.5 text-[12.5px] text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-zinc-200";

export function SiteFooter({ visitors }: { visitors?: number }) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 w-full">
      <Dashed />

      <div className="grid gap-8 px-1 py-9 sm:grid-cols-2 lg:grid-cols-4">
        {/* Identity */}
        <div className="flex flex-col gap-3">
          <div>
            <p className="text-[15px] font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
              {portfolio.name}
            </p>
            <p className="mt-1.5 max-w-[26ch] text-[12.5px] leading-relaxed text-zinc-500 dark:text-zinc-500">
              {portfolio.tagline}
            </p>
          </div>
          <div className="mt-1 flex flex-col gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400 dark:text-zinc-600">
            <span>{portfolio.location}</span>
            <CurrentTime />
          </div>
        </div>

        {/* On this page */}
        <nav aria-label="Page sections">
          <Heading>On this page</Heading>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 lg:grid-cols-1">
            {sectionLinks.map((s) => (
              <li key={s.href}>
                <Link href={`/${s.href}`} className={itemClass}>
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Elsewhere */}
        <nav aria-label="Profiles">
          <Heading>Elsewhere</Heading>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 lg:grid-cols-1">
            {elsewhere.map(({ label, href, Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" className={itemClass}>
                  {Icon ? (
                    <Icon className="h-3 w-3 shrink-0 opacity-60 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                  ) : (
                    <svg viewBox="0 0 24 24" className="h-3 w-3 shrink-0 opacity-60 transition-opacity group-hover:opacity-100" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                      <path d="M4 4l11.733 16h4.267l-11.733 -16zM4 20l6.768 -6.768M20 4l-6.768 6.768" />
                    </svg>
                  )}
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Get in touch */}
        <nav aria-label="Contact">
          <Heading>Get in touch</Heading>
          <ul className="flex flex-col gap-1.5">
            <li>
              <a href={`mailto:${portfolio.email}`} className={itemClass}>
                <Mail className="h-3 w-3 shrink-0 opacity-60 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                Email
              </a>
            </li>
            {portfolio.bookingLink && (
              <li>
                <a href={portfolio.bookingLink} target="_blank" rel="noopener noreferrer" className={itemClass}>
                  <Calendar className="h-3 w-3 shrink-0 opacity-60 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                  Book an intro call
                </a>
              </li>
            )}
            {portfolio.resume && (
              <li>
                <a href={portfolio.resume} target="_blank" rel="noopener noreferrer" className={itemClass}>
                  <Download className="h-3 w-3 shrink-0 opacity-60 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                  Résumé
                </a>
              </li>
            )}
            {portfolio.giscus.repoId && (
              <li>
                <Link href="/guestbook" className={itemClass}>
                  <MessageSquare className="h-3 w-3 shrink-0 opacity-60 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                  Sign the guestbook
                </Link>
              </li>
            )}
            {buyMeACoffeeLink && (
              <li>
                <a href={buyMeACoffeeLink} target="_blank" rel="noopener noreferrer" className={itemClass}>
                  <Coffee className="h-3 w-3 shrink-0 opacity-60 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                  Buy me a coffee
                </a>
              </li>
            )}
          </ul>
        </nav>
      </div>

      <Dashed />

      {/* Colophon */}
      <div className="flex flex-col items-center justify-between gap-2 py-4 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400 dark:text-zinc-600 sm:flex-row">
        <p>
          &copy; {year} {portfolio.name}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
          {visitors ? <span className="tabular-nums">{visitors.toLocaleString("en-US")} visitors</span> : null}
          <span>Built with Next.js</span>
          {portfolio.repo && (
            <a
              href={portfolio.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-zinc-700 dark:hover:text-zinc-300"
            >
              Source
              <ArrowUpRight className="h-2.5 w-2.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
