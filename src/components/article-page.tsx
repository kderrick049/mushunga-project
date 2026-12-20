import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { InnerPageShell } from "@/components/inner-page-shell";
import { Button } from "@/components/ui/button";
import { DONORBOX_URL } from "@/lib/site-info";

type ArticleSection = { title: string; paragraphs: string[] };
type GalleryImage = { src: string; alt: string };

export function ArticlePage({ title, summary, cover, sections, gallery = [] }: { title: string; summary: string; cover: string; sections: ArticleSection[]; gallery?: GalleryImage[] }) {
  return (
    <InnerPageShell>
      <article>
        <header className="site-container max-w-5xl py-12 text-center sm:py-20">
          <div className="flex justify-center"><Link to="/news" className="text-link text-primary"><ArrowLeft className="h-4 w-4" />All news</Link></div>
          <p className="section-kicker mt-8 justify-center before:hidden">Community update</p>
          <h1 className="display-heading mx-auto mt-5 max-w-4xl text-[clamp(2.8rem,6vw,5.5rem)] text-primary">{title}</h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">{summary}</p>
        </header>
        <div className="site-container image-frame aspect-[16/9] max-h-[38rem] rounded-2xl">
          <img src={cover} alt="Mushunga Community Project update" className="h-full w-full object-cover" />
        </div>
        {sections.length > 0 && <div className="site-container max-w-3xl py-14 sm:py-20">
          {sections.map((section) => <section key={section.title} className="mb-12 last:mb-0">
            <h2 className="font-display text-3xl font-medium leading-tight text-primary sm:text-4xl">{section.title}</h2>
            {section.paragraphs.map((paragraph) => <p key={paragraph} className="mt-5 text-base leading-8 text-muted-foreground">{paragraph}</p>)}
          </section>)}
        </div>}
        {gallery.length > 0 && <div className="site-container max-w-5xl py-14 sm:py-20">
          <h2 className="display-heading text-center text-4xl text-primary sm:text-5xl">Inside this update</h2>
          <div className="mt-10 grid items-start gap-6 sm:grid-cols-2">
            {gallery.map((image, index) => <figure key={image.src} className={index % 3 === 0 ? "sm:col-span-2 sm:mx-auto sm:max-w-2xl" : ""}>
              <img src={image.src} alt={image.alt} className="w-full rounded-xl shadow-sm" loading="lazy" />
              <figcaption className="mt-3 text-xs leading-5 text-muted-foreground">{image.alt}</figcaption>
            </figure>)}
          </div>
        </div>}
        <div className="site-container pb-20">
          <div className="rounded-2xl bg-secondary p-7 text-center sm:p-12">
            <h2 className="display-heading text-4xl text-primary sm:text-5xl">Be part of the next story.</h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-muted-foreground">Your support helps create more opportunities, more milestones, and more reasons to hope.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <Button asChild className="rounded-full px-6"><a href={DONORBOX_URL} target="_blank" rel="noreferrer">Sponsor a child <ArrowUpRight /></a></Button>
              <Button asChild variant="outline" className="rounded-full border-primary/25 text-primary"><a href={DONORBOX_URL} target="_blank" rel="noreferrer">Make a donation</a></Button>
            </div>
          </div>
        </div>
      </article>
    </InnerPageShell>
  );
}
