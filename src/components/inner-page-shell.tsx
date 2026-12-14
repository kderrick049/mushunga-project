import { SiteText, ManagedImage } from "@/components/site-content";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail, Menu, X } from "lucide-react";
import { useState, type ReactNode } from "react";

import { Button } from "@/components/ui/button";

const nav = [
  { label: "Mission", to: "/mission" },
  { label: "Projects", to: "/projects" },
  { label: "Sponsor a child", to: "/sponsor" },
  { label: "News", to: "/news" },
] as const;

function InnerBrand() {
  return (
    <Link
      to="/"
      className="inline-flex items-center gap-3"
      aria-label="Mushunga Community Project home"
    >
      <svg viewBox="0 0 56 42" className="h-10 w-13 shrink-0" fill="none" aria-hidden="true">
        <path
          d="M3 34 17 10l12 19"
          className="stroke-clay"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path
          d="m16 34 14-25 13 25"
          className="stroke-primary"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path
          d="m32 34 9-15 12 15"
          className="stroke-accent"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col">
        <span className="font-display text-[1.35rem] font-semibold leading-none tracking-[-0.035em] text-primary">
          MUSHUNGA
        </span>
        <span className="mt-1.5 text-[0.54rem] font-bold uppercase tracking-[0.24em] text-muted-foreground">
          <SiteText original="Community Project" />
        </span>
      </span>
    </Link>
  );
}

export function InnerPageShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="bg-primary text-primary-foreground">
        <div className="site-container flex min-h-9 items-center justify-between gap-4 py-2 text-[0.68rem] font-semibold tracking-wide sm:text-xs">
          <p className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <SiteText original="100% of funds go directly to the community" />
          </p>
          <a
            href="mailto:support@mushungaproject.org"
            className="hidden items-center gap-2 opacity-80 hover:opacity-100 sm:flex"
          >
            <Mail className="h-3.5 w-3.5" />
            <SiteText original="support@mushungaproject.org" />
          </a>
        </div>
      </div>
      <header className="sticky top-0 z-50 border-b border-border/80 bg-background/95 backdrop-blur-md">
        <div className="site-container flex h-[4.75rem] items-center justify-between gap-5">
          <InnerBrand />
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-[0.78rem] font-bold text-foreground/80 transition-colors hover:text-clay"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild className="hidden rounded-full px-5 sm:inline-flex">
              <Link to="/donate">
                Donate now <ArrowUpRight />
              </Link>
            </Button>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {open && (
          <nav
            className="border-t border-border bg-background px-4 pb-6 pt-3 shadow-lg lg:hidden"
            aria-label="Mobile navigation"
          >
            <div className="mx-auto flex max-w-lg flex-col">
              <Link
                to="/"
                onClick={() => setOpen(false)}
                className="border-b border-border/70 py-4 font-display text-xl"
              >
                Home
              </Link>
              {nav.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="border-b border-border/70 py-4 font-display text-xl"
                >
                  {item.label}
                </Link>
              ))}
              <Button asChild className="mt-5 h-12 rounded-full">
                <Link to="/donate" onClick={() => setOpen(false)}>
                  Donate now <ArrowUpRight />
                </Link>
              </Button>
            </div>
          </nav>
        )}
      </header>
      <main>{children}</main>
      <footer className="bg-primary py-10 text-primary-foreground">
        <div className="site-container flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-2xl font-medium">
              <SiteText original="Every act of care helps a story change." />
            </p>
            <p className="mt-2 text-xs text-primary-foreground/55">
              © {new Date().getFullYear()}
              <SiteText original=" Mushunga Community Project" />
            </p>
          </div>
          <div className="flex flex-wrap gap-5 text-xs font-bold">
            <Link to="/" className="text-primary-foreground/70 hover:text-accent">
              Homepage
            </Link>
            <a
              href="mailto:support@mushungaproject.org"
              className="text-primary-foreground/70 hover:text-accent"
            >
              Contact us
            </a>
            <Link to="/donate" className="text-accent hover:text-sun">
              Donate
            </Link>
            <Link to="/admin" className="text-primary-foreground/70">
              Team access
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export function PageIntro({
  kicker,
  title,
  text,
}: {
  kicker: string;
  title: string;
  text: string;
}) {
  return (
    <div className="site-container max-w-5xl py-16 text-center sm:py-24">
      <p className="section-kicker justify-center before:hidden">{kicker}</p>
      <h1 className="display-heading mx-auto mt-6 max-w-4xl text-[clamp(3.2rem,7vw,6.5rem)] text-primary">
        <SiteText original={title} />
      </h1>
      <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
        <SiteText original={text} />
      </p>
    </div>
  );
}
