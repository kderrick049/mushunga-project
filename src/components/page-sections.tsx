import { ArrowUpRight } from "lucide-react";
import { Fragment, type ReactNode } from "react";
import { resolveLayout, type CustomSection, type PageKey } from "@/lib/site-design";
import { cn } from "@/lib/utils";
import { useWebsite } from "./site-content";
import { Button } from "./ui/button";

const surfaces = {
  cream: { box: "bg-background text-foreground", dark: false },
  sand: { box: "bg-secondary/55 text-foreground", dark: false },
  green: { box: "bg-primary text-primary-foreground", dark: true },
  rust: { box: "bg-clay text-clay-foreground", dark: true },
  yellow: { box: "bg-accent text-accent-foreground", dark: false },
} as const;

/** A section an administrator added in Website Management. */
export function CustomSectionView({ section }: { section: CustomSection }) {
  const surface = surfaces[section.background];
  const centred = section.style === "banner" || section.style === "quote";
  const paragraphs = section.body
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  const external = /^https:/.test(section.buttonLink);
  const words = (
    <div className={cn("min-w-0", centred && "mx-auto max-w-3xl text-center")}>
      {section.kicker && (
        <p
          className={cn(
            "section-kicker",
            surface.dark && "section-kicker-light",
            section.background === "yellow" && "text-primary",
            centred && "justify-center before:hidden",
          )}
        >
          {section.kicker}
        </p>
      )}
      {section.style === "quote" ? (
        <>
          <blockquote
            className={cn(
              "mt-5 font-display text-3xl italic leading-snug sm:text-4xl",
              !surface.dark && "text-primary",
            )}
          >
            {paragraphs.map((p) => (
              <p key={p} className="mt-4 first:mt-0">
                {p}
              </p>
            ))}
          </blockquote>
          {section.heading && (
            <p className="mt-6 text-xs font-bold uppercase tracking-widest opacity-70">
              {section.heading}
            </p>
          )}
        </>
      ) : (
        <>
          {section.heading && (
            <h2
              className={cn(
                "display-heading mt-5",
                section.style === "banner" ? "text-4xl sm:text-6xl" : "text-4xl sm:text-5xl",
                !surface.dark && "text-primary",
              )}
            >
              {section.heading}
            </h2>
          )}
          {paragraphs.map((p) => (
            <p
              key={p}
              className={cn(
                "mt-5 whitespace-pre-line text-base leading-8",
                surface.dark || section.background === "yellow"
                  ? "opacity-80"
                  : "text-muted-foreground",
              )}
            >
              {p}
            </p>
          ))}
        </>
      )}
      {section.buttonLabel && section.buttonLink && (
        <Button
          asChild
          size="lg"
          className={cn(
            "mt-8 rounded-full px-6",
            surface.dark && "bg-accent text-accent-foreground hover:bg-sun",
          )}
        >
          <a
            href={section.buttonLink}
            {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
          >
            {section.buttonLabel}
            <ArrowUpRight />
          </a>
        </Button>
      )}
    </div>
  );
  const photo = section.image && (
    <div className="image-frame aspect-[4/3] rounded-2xl">
      <img
        src={section.image}
        alt={section.imageAlt}
        loading="lazy"
        className="h-full w-full object-cover"
      />
    </div>
  );
  const sideBySide = section.style === "photo-left" || section.style === "photo-right";
  return (
    <section className={cn("py-16 sm:py-24", surface.box)} data-added-section={section.id}>
      <div
        className={cn(
          "site-container",
          sideBySide && photo && "grid items-center gap-10 lg:grid-cols-2 lg:gap-20",
          section.style === "text" && "max-w-4xl",
        )}
      >
        {section.style === "photo-left" && photo}
        {words}
        {section.style === "photo-right" && photo}
        {section.style === "gallery" && section.photos.some((p) => p.src) && (
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
            {section.photos
              .filter((p) => p.src)
              .map((p) => (
                <figure key={p.src}>
                  <div className="image-frame aspect-square rounded-xl">
                    <img
                      src={p.src}
                      alt={p.alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  {p.alt && (
                    <figcaption className="mt-3 text-xs leading-5 opacity-75">{p.alt}</figcaption>
                  )}
                </figure>
              ))}
          </div>
        )}
      </div>
    </section>
  );
}

/** Renders a page's sections in the order saved in Website Management, leaving out hidden ones
 * and placing added sections between the built-in ones. */
export function PageSections({ page, parts }: { page: PageKey; parts: Record<string, ReactNode> }) {
  const site = useWebsite();
  return (
    <>
      {resolveLayout(page, site.layouts[page])
        .filter((item) => !item.hidden)
        .map((item) => (
          <Fragment key={item.id}>
            {item.custom ? <CustomSectionView section={item.custom} /> : parts[item.id]}
          </Fragment>
        ))}
    </>
  );
}
