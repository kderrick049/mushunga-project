import mushungaLogo from "@/assets/mushunga-logo.png.asset.json";
import { SiteText } from "@/components/site-content";
import { DONORBOX_URL } from "@/lib/site-info";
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
      <img
        src={mushungaLogo.url}
        alt="Mushunga Community Project"
        width={1052}
        height={145}
        className="h-auto w-[210px] shrink-0 sm:w-[250px]"
      />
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
            <SiteText original="Registered UK Charity No. 1215211" />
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
                {...(item.to === "/sponsor"
                  ? { search: { status: "seeking", gender: "all", page: 1 }, hash: "children" }
                  : {})}
                className="text-[0.78rem] font-bold text-foreground/80 transition-colors hover:text-clay"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild className="hidden rounded-full px-5 sm:inline-flex">
              <a href={DONORBOX_URL} target="_blank" rel="noreferrer">
                Donate now <ArrowUpRight />
              </a>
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
                  {...(item.to === "/sponsor"
                    ? { search: { status: "seeking", gender: "all", page: 1 }, hash: "children" }
                    : {})}
                  onClick={() => setOpen(false)}
                  className="border-b border-border/70 py-4 font-display text-xl"
                >
                  {item.label}
                </Link>
              ))}
              <Button asChild className="mt-5 h-12 rounded-full">
                <a
                  href={DONORBOX_URL}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setOpen(false)}
                >
                  Donate now <ArrowUpRight />
                </a>
              </Button>
            </div>
          </nav>
        )}
      </header>
      <main>{children}</main>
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
      <p className="section-kicker justify-center before:hidden">
        <SiteText original={kicker} />
      </p>
      <h1 className="display-heading mx-auto mt-6 max-w-4xl text-[clamp(3.2rem,7vw,6.5rem)] text-primary">
        <SiteText original={title} />
      </h1>
      <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
        <SiteText original={text} />
      </p>
    </div>
  );
}
