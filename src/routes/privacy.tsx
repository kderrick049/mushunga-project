import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { InnerPageShell, PageIntro } from "@/components/inner-page-shell";
import { createPageHead } from "@/lib/page-head";
import { CHARITY, ENQUIRY_RETENTION, SUPPORT_EMAIL } from "@/lib/site-info";

export const Route = createFileRoute("/privacy")({
  head: () =>
    createPageHead(
      "Privacy Policy | Mushunga Community Project",
      "How Mushunga uses the details you send through our sponsorship enquiry form, who sees them, how long we keep them, and how to ask for them to be deleted.",
    ),
  component: PrivacyPage,
});

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-primary/15 py-9">
      <h2 className="font-display text-2xl font-medium text-primary sm:text-3xl">{title}</h2>
      <div className="mt-4 space-y-4 text-base leading-8 text-muted-foreground">{children}</div>
    </section>
  );
}

const link = "font-semibold text-primary underline underline-offset-4 hover:text-clay";

function PrivacyPage() {
  const email = (
    <a href={`mailto:${SUPPORT_EMAIL}`} className={link}>
      {SUPPORT_EMAIL}
    </a>
  );
  return (
    <InnerPageShell>
      <PageIntro
        kicker="Privacy Policy"
        title="Your details, handled with care."
        text="This notice explains what we collect when you contact us through this website, why we collect it, and the choices you have under UK data protection law (UK GDPR)."
      />
      <div className="site-container max-w-3xl pb-20">
        <Block title="Who we are">
          <p>
            {CHARITY.name}, Registered Charity No. {CHARITY.number} ({CHARITY.jurisdiction}).
            Registered address: {CHARITY.address}. We work alongside {CHARITY.ugandaName},{" "}
            {CHARITY.ugandaAddress}.
          </p>
          <p>We are responsible for the personal details described here. Contact us at {email}.</p>
        </Block>
        <Block title="What the sponsorship enquiry form collects">
          <p>When you send a sponsorship enquiry we collect three things:</p>
          <ul className="list-disc space-y-1 pl-6">
            <li>your name</li>
            <li>your email address</li>
            <li>your message</li>
          </ul>
        </Block>
        <Block title="Why we collect it">
          <p>
            We use these details only to read your enquiry, reply to you, and help you take the next
            step if you decide to sponsor a child. We rely on our legitimate interest in answering
            people who get in touch with us. We do not add you to a mailing list.
          </p>
        </Block>
        <Block title="Who sees it">
          <p>
            Your enquiry is seen by Mushunga staff and trustees only. It is stored securely by the
            company that hosts this website and stores information on our behalf.
          </p>
          <p>We never sell your data, and we never share it for anyone else’s marketing.</p>
        </Block>
        <Block title="How long we keep it">
          <p>
            We keep sponsorship enquiries for up to {ENQUIRY_RETENTION} after our last contact with
            you, then delete them. If you ask us to delete yours sooner, we will.
          </p>
        </Block>
        <Block title="Asking for your data to be deleted, and your other rights">
          <p>
            To have your details deleted, email {email}. You can also ask to see the details we hold
            about you, have them corrected, or object to how we use them. We reply within one month.
          </p>
          <p>
            If you are unhappy with how we have handled your details, you can complain to the
            Information Commissioner’s Office at{" "}
            <a href="https://ico.org.uk" target="_blank" rel="noreferrer" className={link}>
              ico.org.uk
            </a>
            .
          </p>
        </Block>
        <Block title="Donations">
          <p>
            Donations and sponsorship payments are made on Donorbox’s website, not on this one.
            Donorbox’s own{" "}
            <a href="https://donorbox.org/privacy" target="_blank" rel="noreferrer" className={link}>
              privacy policy
            </a>{" "}
            covers the details you give there.
          </p>
        </Block>
        <Block title="Website statistics and cookies">
          <p>
            We use Lovable’s visitor analytics to understand how the website is used. It uses no
            cookies, stores nothing on your device, doesn’t keep IP addresses and doesn’t identify
            visitors. Lovable collects this data for us.{" "}
            <a href="https://lovable.dev/privacy" target="_blank" rel="noreferrer" className={link}>
              Lovable’s privacy policy
            </a>{" "}
            explains how it handles it.
          </p>
          <p>
            It records the pages visited, where visitors came from, their country, browser,
            operating system and device type, how long they stay, how fast pages load, errors, and
            which buttons and links are clicked. Detailed data is kept for 90 days and daily
            summaries for a year.
          </p>
          <p>
            We record clicks and other actions for every visitor, unless your browser sends a Global
            Privacy Control signal. We count basic visit statistics for every visitor: pages
            visited, time on page, page speed and errors. This uses no cookies and doesn’t identify
            you.
          </p>
          <p>
            Our hosting provider sets one strictly necessary cookie. It makes sure every page you
            load comes from the same version of the site. It holds no information about you and
            expires within 7 days.
          </p>
          <p>
            The typefaces on this site are loaded from Google Fonts, so your browser contacts
            Google’s servers to fetch them. Members of our team who sign in to manage the website
            have their sign-in kept in their own browser; this does not affect visitors.
          </p>
        </Block>
        <p className="border-t border-primary/15 pt-7 text-sm text-muted-foreground">
          Last updated December 2026.{" "}
          <Link to="/sponsor" className={link}>
            Back to sponsorship
          </Link>
        </p>
      </div>
    </InnerPageShell>
  );
}
