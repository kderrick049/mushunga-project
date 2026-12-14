import { SiteText, ManagedImage, useWebsite } from "@/components/site-content";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Facebook,
  HeartHandshake,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Stethoscope,
  Utensils,
  X,
  Youtube,
} from "lucide-react";
import { useState, type ReactNode } from "react";

import { Button } from "@/components/ui/button";

const images = {
  hero: "https://static.wixstatic.com/media/62770a_f8b1c1d07eaa4e1eac1aee52b95354fb~mv2.jpg",
  children:
    "https://static.wixstatic.com/media/62770a_d1885837cd8c4b26a273501b3c7c6150~mv2.jpg/v1/fill/w_900,h_900,fp_0.49_0.38,q_90,enc_avif,quality_auto/62770a_d1885837cd8c4b26a273501b3c7c6150~mv2.jpg",
  school:
    "https://static.wixstatic.com/media/62770a_0288df705cff4a6bb5457ef6f185d0a4~mv2.jpg/v1/fill/w_1200,h_700,al_c,q_90,enc_avif,quality_auto/62770a_0288df705cff4a6bb5457ef6f185d0a4~mv2.jpg",
  farm: "https://static.wixstatic.com/media/62770a_a5c2d62ca4aa4709837f6ce3671a6133~mv2.jpg/v1/fill/w_800,h_900,fp_0.47_0.39,q_90,enc_avif,quality_auto/62770a_a5c2d62ca4aa4709837f6ce3671a6133~mv2.jpg",
  home: "https://static.wixstatic.com/media/62770a_2917ec649e354fccbef0fda5ee58ee1e~mv2.jpg/v1/fill/w_800,h_900,fp_0.54_0.39,q_90,enc_avif,quality_auto/62770a_2917ec649e354fccbef0fda5ee58ee1e~mv2.jpg",
  sponsor:
    "https://static.wixstatic.com/media/62770a_58217fef0db545aca6e1c84343f17458~mv2.jpg/v1/fill/w_900,h_1000,al_c,q_90,enc_avif,quality_auto/62770a_58217fef0db545aca6e1c84343f17458~mv2.jpg",
};

const navigation = [
  { label: "About", href: "#about" },
  { label: "What we do", href: "#what-we-do" },
  { label: "Projects", href: "#projects" },
  { label: "Sponsor a child", href: "#sponsor" },
  { label: "News", href: "#news" },
];

const programs = [
  {
    icon: BookOpen,
    title: "Education",
    text: "School tuition, supplies, and consistent encouragement help every child keep learning and dreaming.",
    number: "01",
  },
  {
    icon: Utensils,
    title: "Daily nutrition",
    text: "Reliable, nutritious meals give children the energy to learn, play, and grow without the burden of hunger.",
    number: "02",
  },
  {
    icon: Stethoscope,
    title: "Health & essentials",
    text: "Clothing, medical care, and everyday essentials provide comfort, dignity, and a stronger foundation.",
    number: "03",
  },
  {
    icon: HeartHandshake,
    title: "Emotional support",
    text: "Mentorship and a caring community help children feel seen, valued, and confident in their future.",
    number: "04",
  },
];

const projects = [
  {
    title: "Victorious Community School",
    category: "Education",
    description:
      "A safe, consistent place to learn, with committed teachers and a growing school community.",
    image: images.school,
    position: "object-center",
  },
  {
    title: "Merryfield Farm",
    category: "Self-reliance",
    description:
      "A growing farm and bumper harvests helping build a more sustainable future for the community.",
    image: images.farm,
    position: "object-center",
  },
  {
    title: "A place to call home",
    category: "Future plans",
    description:
      "Working toward safe housing, clean water, and essential infrastructure that uplifts everyone.",
    image: images.home,
    position: "object-center",
  },
];

const news = [
  {
    title: "Four Years of VCS, a Growing Farm & New Grants",
    summary:
      "Celebrating four years of learning, a bumper bean harvest, classroom plans, and new grants for teachers and solar power.",
    image:
      "https://static.wixstatic.com/media/62770a_1e80b463259a406dbf71dee2da3d2123~mv2.jpg/v1/fill/w_700,h_500,fp_0.50_0.50,q_90,enc_avif,quality_auto/62770a_1e80b463259a406dbf71dee2da3d2123~mv2.jpg",
    href: "/news/four-years",
  },
  {
    title: "A New Term, New Opportunities & Important Milestones",
    summary:
      "A new school term, four newly sponsored children, and two Senior Four candidates reaching an important milestone.",
    image:
      "https://static.wixstatic.com/media/62770a_1067a501caff4dfa978f3d9d636ac498~mv2.jpeg/v1/fill/w_700,h_500,fp_0.50_0.50,q_90,enc_avif,quality_auto/62770a_1067a501caff4dfa978f3d9d636ac498~mv2.jpeg",
    href: "/news/september-update",
  },
  {
    title: "A New Teacher, New Opportunity, and Hope for Every Child",
    summary:
      "Meet Teacher Robert and discover how child sponsorship is changing lives across the Mushunga community.",
    image:
      "https://static.wixstatic.com/media/62770a_7e186f766b0e4a389001b55a927fd90a~mv2.jpg/v1/fill/w_700,h_500,fp_0.50_0.50,q_90,enc_avif,quality_auto/62770a_7e186f766b0e4a389001b55a927fd90a~mv2.jpg",
    href: "/news/june-update",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mushunga Community Project | Helping Every Child Thrive" },
      {
        name: "description",
        content:
          "Mushunga Community Project supports children in Ibanda, Uganda with education, daily meals, healthcare, and emotional support. Discover the work and help a child thrive.",
      },
      { property: "og:title", content: "Mushunga Community Project | Helping Every Child Thrive" },
      {
        property: "og:description",
        content:
          "Community-led care, education, and opportunity for children in Ibanda, Uganda. See the work and be part of a child's story.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: images.hero },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: images.hero },
    ],
  }),
  component: HomePage,
});

function Brand({ light = false }: { light?: boolean }) {
  return (
    <a
      href="#top"
      className="group inline-flex items-center gap-3"
      aria-label="Mushunga Community Project home"
    >
      <svg viewBox="0 0 56 42" className="h-10 w-13 shrink-0" fill="none" aria-hidden="true">
        <g
          className={light ? "text-clay-foreground" : "text-clay"}
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinejoin="round"
        >
          <path d="M3 34 17 10l12 19" />
        </g>
        <g
          className={light ? "text-accent" : "text-primary"}
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinejoin="round"
        >
          <path d="m16 34 14-25 13 25" />
        </g>
        <g className="text-accent" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round">
          <path d="m32 34 9-15 12 15" />
        </g>
      </svg>
      <span className="flex flex-col">
        <span
          className={`font-display text-[1.35rem] font-semibold leading-none tracking-[-0.035em] ${light ? "text-primary-foreground" : "text-primary"}`}
        >
          MUSHUNGA
        </span>
        <span
          className={`mt-1.5 text-[0.54rem] font-bold uppercase tracking-[0.24em] ${light ? "text-primary-foreground/70" : "text-muted-foreground"}`}
        >
          <SiteText original="Community Project" />
        </span>
      </span>
    </a>
  );
}

function ExternalAnchor({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  const isInternal = href.startsWith("/");

  return (
    <a
      href={href}
      target={isInternal ? undefined : "_blank"}
      rel={isInternal ? undefined : "noreferrer"}
      className={className}
    >
      {children}
    </a>
  );
}

function HomePage() {
  const site = useWebsite();
  const projects = site.projects.slice(0, 3).map((p) => ({ ...p, position: "object-center" }));
  const news = site.news
    .slice(0, 3)
    .map((n) => ({ ...n, image: n.cover, href: `/news/${n.slug}` }));
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-background text-foreground">
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-md bg-accent px-4 py-2 text-sm font-bold text-accent-foreground transition-transform focus:translate-y-0"
      >
        <SiteText original="Skip to content" />
      </a>

      <div className="bg-primary text-primary-foreground">
        <div className="site-container flex min-h-9 items-center justify-between gap-4 py-2 text-[0.68rem] font-semibold tracking-wide sm:text-xs">
          <p className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <SiteText original="100% of funds go directly to the community" />
          </p>
          <a
            href="mailto:support@mushungaproject.org"
            className="hidden items-center gap-2 opacity-80 transition-opacity hover:opacity-100 sm:flex"
          >
            <Mail className="h-3.5 w-3.5" />
            <SiteText original=" support@mushungaproject.org" />
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-border/80 bg-background/95 backdrop-blur-md">
        <div className="site-container flex h-[4.75rem] items-center justify-between gap-6">
          <Brand />
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[0.77rem] font-bold text-foreground/80 transition-colors hover:text-clay"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild className="hidden rounded-full px-5 sm:inline-flex">
              <ExternalAnchor href="/donate">
                Donate now <ArrowUpRight />
              </ExternalAnchor>
            </Button>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground lg:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav
            className="border-t border-border bg-background px-4 pb-6 pt-3 shadow-lg lg:hidden"
            aria-label="Mobile navigation"
          >
            <div className="mx-auto flex max-w-lg flex-col">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between border-b border-border/70 py-4 font-display text-xl font-medium"
                >
                  {item.label} <ArrowRight className="h-4 w-4 text-clay" />
                </a>
              ))}
              <Button asChild className="mt-5 h-12 rounded-full">
                <ExternalAnchor href="/donate">
                  Donate now <ArrowUpRight />
                </ExternalAnchor>
              </Button>
            </div>
          </nav>
        )}
      </header>

      <main id="main-content">
        <section className="contour-lines relative">
          <div className="site-container grid items-center gap-12 pb-16 pt-12 sm:pt-16 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:pb-24 lg:pt-20">
            <div className="hero-enter relative z-10">
              <p className="section-kicker">
                <SiteText original="Ibanda, Uganda" />
              </p>
              <h1 className="display-heading mt-6 max-w-3xl text-[clamp(3.6rem,8.7vw,7.25rem)] text-primary">
                <SiteText original="Every child deserves to " />
                <span className="italic text-clay">thrive.</span>
              </h1>
              <p className="mt-7 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
                <SiteText original="Together, we surround children with education, nourishing meals, healthcare, and the steady love they need to build a brighter future." />
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Button
                  asChild
                  size="lg"
                  className="h-13 rounded-full bg-clay px-6 text-clay-foreground shadow-sm hover:bg-clay/90"
                >
                  <ExternalAnchor href="/sponsor">
                    <SiteText original="Sponsor a child " />
                    <ArrowUpRight />
                  </ExternalAnchor>
                </Button>
                <a href="#about" className="text-link text-primary">
                  <SiteText original="Discover our work " />
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
              <div className="mt-10 flex items-center gap-4 border-t border-border pt-6">
                <div className="flex -space-x-2" aria-hidden="true">
                  {[images.children, images.farm, images.home].map((image, index) => (
                    <ManagedImage
                      key={image}
                      src={image}
                      alt=""
                      className="h-10 w-10 rounded-full border-2 border-background object-cover"
                      style={{ objectPosition: index === 0 ? "50% 30%" : "center" }}
                    />
                  ))}
                </div>
                <p className="max-w-xs text-xs font-semibold leading-5 text-muted-foreground">
                  <SiteText original="Community-led care. Lasting opportunity. One child at a time." />
                </p>
              </div>
            </div>

            <div className="hero-enter-delay relative mx-auto w-full max-w-[35rem] lg:mx-0">
              <div
                className="absolute -left-5 -top-5 h-28 w-28 rounded-full bg-accent/80 sm:-left-8 sm:-top-8 sm:h-36 sm:w-36"
                aria-hidden="true"
              />
              <div className="hero-arch image-frame relative aspect-[4/5] max-h-[43rem] w-full">
                <ManagedImage
                  src={images.hero}
                  alt="Children from the Mushunga community standing together"
                  className="h-full w-full object-cover object-[53%_center]"
                  fetchPriority="high"
                />
              </div>
              <div className="absolute -bottom-5 -left-2 max-w-[15rem] rounded-xl bg-card p-5 shadow-[var(--shadow-lift)] sm:-left-8 sm:p-6">
                <HeartHandshake className="h-7 w-7 text-clay" strokeWidth={1.6} />
                <p className="mt-3 font-display text-xl font-medium leading-tight text-primary">
                  <SiteText original="Not just survive." />
                  <br />
                  <SiteText original="Truly thrive." />
                </p>
              </div>
              <svg
                className="absolute -right-4 bottom-14 h-20 w-20 text-clay sm:-right-8"
                viewBox="0 0 80 80"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M40 4v16M40 60v16M4 40h16M60 40h16M14.5 14.5l11.3 11.3M54.2 54.2l11.3 11.3M65.5 14.5 54.2 25.8M25.8 54.2 14.5 65.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="40" cy="40" r="10" fill="currentColor" />
              </svg>
            </div>
          </div>
        </section>

        <section className="bg-primary text-primary-foreground" aria-label="Our impact at a glance">
          <div className="site-container grid divide-y divide-primary-foreground/15 py-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:py-0">
            {[
              { value: "100%", label: "of funds support the community" },
              { value: "4 years", label: "of learning at Victorious Community School" },
              { value: "4 countries", label: "represented on our international board" },
            ].map((stat) => (
              <div
                key={stat.value}
                className="flex items-center gap-5 py-7 sm:block sm:px-8 sm:py-9 sm:text-center first:sm:pl-0 last:sm:pr-0"
              >
                <p className="min-w-28 font-display text-4xl font-medium tracking-tight text-accent sm:min-w-0 sm:text-5xl">
                  {stat.value}
                </p>
                <p className="text-xs font-medium leading-5 text-primary-foreground/70 sm:mx-auto sm:mt-2 sm:max-w-52">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="py-20 sm:py-28 lg:py-36">
          <div className="site-container grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
            <div className="relative mx-auto w-full max-w-xl pb-14 pr-8 sm:pr-16">
              <div className="image-frame aspect-[4/4.6] rounded-2xl">
                <ManagedImage
                  src={images.children}
                  alt="Two smiling children in the Mushunga community"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="image-frame absolute bottom-0 right-0 aspect-[4/3] w-[58%] rounded-xl border-[6px] border-background shadow-lg">
                <ManagedImage
                  src={images.school}
                  alt="Students and teachers outside Victorious Community School"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute left-0 top-0 -translate-x-2 -translate-y-5 rounded-full bg-accent px-5 py-2 text-[0.65rem] font-extrabold uppercase tracking-[0.14em] text-accent-foreground sm:-translate-x-5">
                <SiteText original="Love in action" />
              </div>
            </div>
            <div>
              <p className="section-kicker">Who we are</p>
              <h2 className="display-heading mt-5 text-[clamp(2.8rem,5.4vw,4.9rem)] text-primary">
                <SiteText original="A community wrapped around " />
                <span className="italic text-clay">every child.</span>
              </h2>
              <p className="mt-7 text-base leading-8 text-muted-foreground">
                <SiteText original="Mushunga Project exists to serve orphans with consistent access to education, nutrition, healthcare, and emotional support—empowering them to live with dignity, hope, and opportunity." />
              </p>
              <p className="mt-4 text-base leading-8 text-muted-foreground">
                <SiteText original="Our vision is a future where every child thrives, families are empowered, and poverty no longer defines opportunity." />
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  "Local leadership",
                  "Radical transparency",
                  "Long-term impact",
                  "Shared responsibility",
                ].map((value) => (
                  <div
                    key={value}
                    className="flex items-center gap-3 text-sm font-bold text-primary"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondary">
                      <Check className="h-3.5 w-3.5 text-clay" strokeWidth={3} />
                    </span>
                    {value}
                  </div>
                ))}
              </div>
              <Button
                asChild
                variant="outline"
                className="mt-9 rounded-full border-primary/25 px-5 text-primary hover:bg-secondary"
              >
                <ExternalAnchor href="/mission">
                  <SiteText original="Our mission & values " />
                  <ArrowUpRight />
                </ExternalAnchor>
              </Button>
            </div>
          </div>
        </section>

        <section id="what-we-do" className="bg-secondary/55 py-20 sm:py-28">
          <div className="site-container">
            <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
              <div>
                <p className="section-kicker">What we do</p>
                <h2 className="display-heading mt-5 max-w-xl text-[clamp(2.8rem,5vw,4.5rem)] text-primary">
                  <SiteText original="Care for the whole child." />
                </h2>
              </div>
              <p className="max-w-xl text-base leading-8 text-muted-foreground lg:justify-self-end">
                <SiteText original="Real change begins with consistent, practical care. Our work meets children’s everyday needs while building the confidence and opportunity that last a lifetime." />
              </p>
            </div>
            <div className="mt-12 grid border-t border-primary/15 md:grid-cols-2">
              {programs.map((program) => {
                const Icon = program.icon;
                return (
                  <article
                    key={program.title}
                    className="group grid grid-cols-[3rem_1fr] gap-4 border-b border-primary/15 py-8 md:odd:pr-10 md:even:border-l md:even:pl-10 md:even:pr-0 sm:grid-cols-[4rem_1fr] sm:gap-5"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105 sm:h-14 sm:w-14">
                      <Icon className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.6} />
                    </div>
                    <div>
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-display text-2xl font-medium text-primary sm:text-3xl">
                          {program.title}
                        </h3>
                        <span className="text-xs font-bold tracking-widest text-clay">
                          {program.number}
                        </span>
                      </div>
                      <p className="mt-3 max-w-md text-sm leading-7 text-muted-foreground">
                        {program.text}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="projects" className="py-20 sm:py-28 lg:py-32">
          <div className="site-container">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="section-kicker">Our projects</p>
                <h2 className="display-heading mt-5 max-w-2xl text-[clamp(2.8rem,5vw,4.5rem)] text-primary">
                  <SiteText original="Growing opportunity, together." />
                </h2>
              </div>
              <Button
                asChild
                variant="outline"
                className="w-fit rounded-full border-primary/25 px-5 text-primary hover:bg-secondary"
              >
                <ExternalAnchor href="/projects">
                  <SiteText original="Explore all projects " />
                  <ArrowUpRight />
                </ExternalAnchor>
              </Button>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-6 lg:gap-8">
              {projects.map((project, index) => (
                <article key={project.title} className={`group ${index === 1 ? "md:pt-12" : ""}`}>
                  <div className="image-frame aspect-[4/4.6] rounded-xl">
                    <ManagedImage
                      src={project.image}
                      alt={project.title}
                      className={`h-full w-full object-cover ${project.position}`}
                      loading="lazy"
                    />
                  </div>
                  <p className="mt-6 text-[0.65rem] font-extrabold uppercase tracking-[0.17em] text-clay">
                    {project.category}
                  </p>
                  <h3 className="mt-2 font-display text-[1.65rem] font-medium leading-tight text-primary">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {project.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="sponsor" className="site-container pb-20 sm:pb-28 lg:pb-32">
          <div className="grid overflow-hidden rounded-2xl bg-accent lg:grid-cols-2">
            <div className="image-frame min-h-[25rem] lg:min-h-[40rem]">
              <ManagedImage
                src={images.sponsor}
                alt="A child supported through Mushunga Community Project"
                className="h-full w-full object-cover object-center"
                loading="lazy"
              />
            </div>
            <div className="flex items-center p-7 sm:p-12 lg:p-16">
              <div>
                <p className="section-kicker text-primary">
                  <SiteText original="Sponsor a child" />
                </p>
                <h2 className="display-heading mt-5 text-[clamp(2.8rem,5vw,4.8rem)] text-primary">
                  <SiteText original="Be a steady part of their story." />
                </h2>
                <p className="mt-6 max-w-lg text-base leading-8 text-primary/75">
                  <SiteText original="Your monthly support provides meals, school fees, and essential care. More than support, sponsorship gives a child stability, belonging, and hope." />
                </p>
                <blockquote className="mt-8 border-l-2 border-clay pl-5 font-display text-xl italic leading-relaxed text-primary">
                  <SiteText original="“With my sponsor’s help, I go to school every day and no longer worry about missing meals.”" />
                  <footer className="mt-3 font-sans text-xs font-bold not-italic uppercase tracking-widest text-primary/65">
                    <SiteText original="Philmon, age 8" />
                  </footer>
                </blockquote>
                <div className="mt-9 flex flex-wrap items-center gap-5">
                  <Button asChild size="lg" className="h-13 rounded-full px-6">
                    <ExternalAnchor href="/sponsor">
                      <SiteText original="Start sponsoring " />
                      <ArrowUpRight />
                    </ExternalAnchor>
                  </Button>
                  <ExternalAnchor href="/donate#ways-to-give" className="text-link text-primary">
                    <SiteText original="Other ways to give " />
                    <ArrowRight className="h-4 w-4" />
                  </ExternalAnchor>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-primary py-20 text-primary-foreground sm:py-28">
          <div className="contour-lines absolute inset-0 opacity-30" aria-hidden="true" />
          <div className="site-container relative grid items-center gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-24">
            <div className="flex items-center justify-center lg:justify-start">
              <p className="font-display text-[9rem] font-medium leading-none tracking-[-0.08em] text-accent sm:text-[12rem]">
                100<span className="text-[0.45em]">%</span>
              </p>
            </div>
            <div>
              <p className="section-kicker section-kicker-light">
                <SiteText original="Our commitment" />
              </p>
              <h2 className="display-heading mt-5 max-w-2xl text-[clamp(2.8rem,5vw,4.7rem)]">
                <SiteText original="Transparency is not a promise. It’s how we work." />
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-8 text-primary-foreground/70">
                <SiteText original="Every resource is used wisely. Your funds go directly to supporting children, while our international board and local community work together with honesty and accountability." />
              </p>
              <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm font-bold text-primary-foreground">
                <span className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-accent" />
                  <SiteText original=" Registered NGO" />
                </span>
                <span className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-accent" />
                  <SiteText original=" International board since 2022" />
                </span>
              </div>
            </div>
          </div>
        </section>

        <section id="news" className="py-20 sm:py-28 lg:py-32">
          <div className="site-container">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="section-kicker">
                  <SiteText original="From Mushunga" />
                </p>
                <h2 className="display-heading mt-5 text-[clamp(2.8rem,5vw,4.5rem)] text-primary">
                  <SiteText original="The latest good news." />
                </h2>
              </div>
              <ExternalAnchor href="/news" className="text-link w-fit text-primary">
                <SiteText original="Read all updates " />
                <ArrowUpRight className="h-4 w-4" />
              </ExternalAnchor>
            </div>
            <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-6 lg:gap-8">
              {news.map((article) => (
                <article key={article.href} className="group">
                  <ExternalAnchor href={article.href} className="block">
                    <div className="image-frame aspect-[4/3] rounded-xl">
                      <ManagedImage
                        src={article.image}
                        alt=""
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <p className="mt-5 text-[0.65rem] font-extrabold uppercase tracking-[0.17em] text-clay">
                      <SiteText original="Community update" />
                    </p>
                    <h3 className="mt-3 font-display text-2xl font-medium leading-[1.15] text-primary transition-colors group-hover:text-clay">
                      {article.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      {article.summary}
                    </p>
                    <span className="text-link mt-5 text-primary">
                      <SiteText original="Read the story " />
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </ExternalAnchor>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="site-container pb-20 sm:pb-28">
          <div className="relative overflow-hidden rounded-2xl bg-clay px-6 py-14 text-clay-foreground sm:px-12 sm:py-20 lg:px-20">
            <svg
              className="absolute -right-12 -top-20 h-72 w-72 text-clay-foreground/10"
              viewBox="0 0 200 200"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="100" cy="100" r="96" stroke="currentColor" strokeWidth="2" />
              <circle cx="100" cy="100" r="72" stroke="currentColor" strokeWidth="2" />
              <circle cx="100" cy="100" r="48" stroke="currentColor" strokeWidth="2" />
            </svg>
            <div className="relative max-w-3xl">
              <p className="section-kicker text-clay-foreground/80">
                <SiteText original="Your kindness matters" />
              </p>
              <h2 className="display-heading mt-5 text-[clamp(2.9rem,6vw,5.5rem)]">
                <SiteText original="Help a child not just survive, but " />
                <span className="italic text-accent">thrive.</span>
              </h2>
              <p className="mt-6 max-w-xl text-base leading-8 text-clay-foreground/75">
                <SiteText original="No matter how small your contribution, it can make a huge difference—in this generation and generations to come." />
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button
                  asChild
                  size="lg"
                  className="h-13 rounded-full bg-accent px-6 text-accent-foreground hover:bg-sun"
                >
                  <ExternalAnchor href="/donate">
                    <SiteText original="Make a donation " />
                    <ArrowUpRight />
                  </ExternalAnchor>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-13 rounded-full border-clay-foreground/35 bg-transparent px-6 text-clay-foreground hover:bg-clay-foreground/10 hover:text-clay-foreground"
                >
                  <a href="mailto:support@mushungaproject.org">
                    <SiteText original="Talk to our team " />
                    <Mail />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="bg-primary text-primary-foreground">
        <div className="site-container py-14 sm:py-16">
          <div className="grid gap-12 border-b border-primary-foreground/15 pb-12 md:grid-cols-2 lg:grid-cols-[1.35fr_0.65fr_1fr]">
            <div>
              <Brand light />
              <p className="mt-6 max-w-sm text-sm leading-7 text-primary-foreground/65">
                <SiteText original="Compassion, education, and shared responsibility for a future where every child can thrive." />
              </p>
              <div className="mt-6 flex gap-2">
                {[
                  {
                    label: "Instagram",
                    href: "https://instagram.com/mushunga_project",
                    icon: Instagram,
                  },
                  {
                    label: "Facebook",
                    href: "https://www.facebook.com/mushungaproject.org",
                    icon: Facebook,
                  },
                  {
                    label: "YouTube",
                    href: "https://www.youtube.com/@MushungaCommunityProject",
                    icon: Youtube,
                  },
                  {
                    label: "LinkedIn",
                    href: "https://linkedin.com/mushunga-community-project",
                    icon: Linkedin,
                  },
                ].map((social) => {
                  const Icon = social.icon;
                  return (
                    <ExternalAnchor
                      key={social.label}
                      href={social.href}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-primary-foreground/20 text-primary-foreground/75 transition-colors hover:border-accent hover:text-accent"
                    >
                      <span className="sr-only">{social.label}</span>
                      <Icon className="h-4 w-4" />
                    </ExternalAnchor>
                  );
                })}
              </div>
            </div>
            <div>
              <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-accent">
                Explore
              </h2>
              <nav className="mt-5 flex flex-col items-start gap-3" aria-label="Footer navigation">
                {navigation.slice(0, 4).map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="text-sm text-primary-foreground/70 transition-colors hover:text-accent"
                  >
                    {item.label}
                  </a>
                ))}
                <ExternalAnchor
                  href="/donate"
                  className="text-sm text-primary-foreground/70 transition-colors hover:text-accent"
                >
                  Donate
                </ExternalAnchor>
                <ExternalAnchor href="/admin" className="text-sm text-primary-foreground/70">
                  Team access
                </ExternalAnchor>
              </nav>
            </div>
            <div>
              <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-accent">
                Get in touch
              </h2>
              <div className="mt-5 space-y-5 text-sm leading-6 text-primary-foreground/70">
                <p className="flex gap-3">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-accent" />
                  P.O. Box 273
                  <br />
                  <SiteText original="Ishongororo, Ibanda, Uganda" />
                </p>
                <a
                  href="mailto:support@mushungaproject.org"
                  className="flex items-center gap-3 break-all transition-colors hover:text-accent"
                >
                  <Mail className="h-4 w-4 shrink-0 text-accent" />
                  <SiteText original="support@mushungaproject.org" />
                </a>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-3 pt-7 text-[0.68rem] font-medium text-primary-foreground/45 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()}
              <SiteText original=" Mushunga Community Project. All rights reserved." />
            </p>
            <p>
              <SiteText original="Every act of care helps a story change." />
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
