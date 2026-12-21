import mushungaLogo from "@/assets/mushunga-logo.png.asset.json";
import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Youtube } from "lucide-react";

import { CHARITY, MOTTO, SUPPORT_EMAIL } from "@/lib/site-info";

const pages = [
  { label: "Home", to: "/" },
  { label: "Mission", to: "/mission" },
  { label: "Projects", to: "/projects" },
  { label: "Sponsor a child", to: "/sponsor" },
  { label: "News", to: "/news" },
  { label: "Donate", to: "/donate" },
  { label: "Privacy Policy", to: "/privacy" },
] as const;

const socials = [
  { label: "Instagram", href: "https://instagram.com/mushunga_project", icon: Instagram },
  { label: "Facebook", href: "https://www.facebook.com/mushungaproject.org", icon: Facebook },
  { label: "YouTube", href: "https://www.youtube.com/@MushungaCommunityProject", icon: Youtube },
  { label: "LinkedIn", href: "https://linkedin.com/mushunga-community-project", icon: Linkedin },
];

const heading = "text-xs font-extrabold uppercase tracking-[0.16em] text-accent";

export function SiteFooter() {
  return (
    <footer id="contact" className="bg-primary text-primary-foreground">
      <div className="site-container py-14 sm:py-16">
        <div className="grid gap-10 border-b border-primary-foreground/15 pb-12 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.7fr_1.1fr_1.1fr]">
          <div>
            <Link
              to="/"
              className="inline-flex rounded-lg bg-background px-3 py-2"
              aria-label="Mushunga Community Project home"
            >
              <img
                src={mushungaLogo.url}
                alt="Mushunga Community Project"
                width={1052}
                height={145}
                loading="lazy"
                className="h-auto w-[190px]"
              />
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-7 text-primary-foreground/65">
              A faith-driven community project for a future where every child can thrive.
            </p>
            <p className="mt-3 font-display text-lg italic text-accent">{MOTTO}</p>
            <div className="mt-6 flex gap-2">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-primary-foreground/20 text-primary-foreground/75 transition-colors hover:border-accent hover:text-accent"
                  >
                    <span className="sr-only">{social.label}</span>
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>
          <div>
            <h2 className={heading}>Explore</h2>
            <nav className="mt-5 flex flex-col items-start gap-3" aria-label="Footer navigation">
              {pages.map((page) => (
                <Link
                  key={page.to}
                  to={page.to}
                  {...(page.to === "/sponsor"
                    ? { search: { status: "seeking", gender: "all", page: 1 }, hash: "children" }
                    : {})}
                  className="text-sm text-primary-foreground/70 transition-colors hover:text-accent"
                >
                  {page.label}
                </Link>
              ))}
              <Link to="/admin" className="text-sm text-primary-foreground/45 hover:text-accent">
                Team access
              </Link>
            </nav>
          </div>
          <div>
            <h2 className={heading}>UK charity</h2>
            <div className="mt-5 space-y-3 text-sm leading-6 text-primary-foreground/70">
              <p className="font-bold text-primary-foreground">{CHARITY.name}</p>
              <p>
                Registered Charity No. {CHARITY.number} ({CHARITY.jurisdiction})
              </p>
              <p>Registered address: {CHARITY.address}</p>
            </div>
          </div>
          <div>
            <h2 className={heading}>In Uganda</h2>
            <div className="mt-5 space-y-4 text-sm leading-6 text-primary-foreground/70">
              <p className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                <MapPin className="mt-1 h-4 w-4 text-accent" />
                <span>
                  <span className="block font-bold text-primary-foreground">
                    {CHARITY.ugandaName}
                  </span>
                  {CHARITY.ugandaAddress}
                </span>
              </p>
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 transition-colors hover:text-accent"
              >
                <Mail className="h-4 w-4 text-accent" />
                <span className="break-all">Email: {SUPPORT_EMAIL}</span>
              </a>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-7 text-[0.68rem] font-medium text-primary-foreground/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Mushunga Community Project. All rights reserved.</p>
          <Link to="/privacy" className="hover:text-accent">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
