import Link from "next/link";
import type { Footer as FooterType } from "@/types";

interface FooterProps {
  footer: FooterType | null;
}

const SOCIAL_ICONS: Record<string, React.ReactNode> = {
  LinkedIn: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  ),
  "Twitter / X": (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  Instagram: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  ),
  YouTube: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58a2.78 2.78 0 0 0 1.95 1.95C5.12 20 12 20 12 20s6.88 0 8.59-.47a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
      <polygon fill="white" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
    </svg>
  ),
};

export function Footer({ footer }: FooterProps) {
  const year = new Date().getFullYear();
  const copyright = footer?.copyrightText ?? `© ${year} Summit. All rights reserved.`;

  return (
    <footer
      className="border-t border-[var(--color-border)] bg-[var(--color-ivory)]"
      aria-label="Site footer"
    >
      {/* Gold top accent line */}
      <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-[var(--color-gold)] to-transparent opacity-60" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {/* Left — Logo / Copyright */}
          <div className="flex flex-col gap-4">
            <span className="font-[family-name:var(--font-display)] text-base font-bold uppercase tracking-[0.15em] text-[var(--color-obsidian)]">
              4DX Summit
            </span>
            <p className="text-xs font-[family-name:var(--font-body)] leading-relaxed text-[var(--color-silver)]">
              {copyright}
            </p>
          </div>

          {/* Center — Footer links */}
          {footer?.links && footer.links.length > 0 && (
            <nav aria-label="Footer navigation">
              <ul className="flex flex-wrap gap-x-6 gap-y-3 md:flex-col md:gap-3">
                {footer.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-xs font-[family-name:var(--font-display)] font-semibold uppercase tracking-[0.1em] text-[var(--color-silver-dark)] transition-colors hover:text-[var(--color-gold)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {/* Right — Social links */}
          {footer?.socialLinks && footer.socialLinks.length > 0 && (
            <div className="flex flex-col gap-4 md:items-end">
              <p className="text-xs font-[family-name:var(--font-display)] font-bold uppercase tracking-[0.1em] text-[var(--color-obsidian)]">
                Follow
              </p>
              <ul className="flex items-center gap-4">
                {footer.socialLinks.map((social) => (
                  <li key={social.platform}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.platform}
                      className="flex h-9 w-9 items-center justify-center text-[var(--color-silver)] transition-colors hover:text-[var(--color-gold)]"
                    >
                      {SOCIAL_ICONS[social.platform] ?? (
                        <span className="text-xs font-bold">
                          {social.platform[0]}
                        </span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
