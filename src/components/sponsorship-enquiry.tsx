import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { submitEnquiry } from "@/lib/cms.functions";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
export function SponsorshipEnquiry() {
  const [sent, setSent] = useState(false);
  const send = useServerFn(submitEnquiry);
  const mutation = useMutation({ mutationFn: send, onSuccess: () => setSent(true) });
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const values = new FormData(e.currentTarget);
    mutation.mutate({
      data: {
        name: String(values.get("name")),
        email: String(values.get("email")),
        message: String(values.get("message")),
        trap: String(values.get("company") ?? ""),
      },
    });
  }
  return (
    <section className="site-container mb-20 max-w-3xl rounded-2xl border border-border p-7 sm:p-10">
      <p className="section-kicker">Let’s talk</p>
      <h2 className="mt-4 font-display text-3xl text-primary">Ask about sponsoring a child</h2>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        Your message is shared privately with the Mushunga team.
      </p>
      {sent ? (
        <p role="status" className="mt-8 rounded-xl bg-secondary p-6">
          Thank you. Your enquiry has been saved for the team.
        </p>
      ) : (
        <form onSubmit={submit} className="mt-7 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-sm font-semibold">
              Your name
              <Input
                name="name"
                autoComplete="name"
                required
                minLength={2}
                maxLength={120}
                className="mt-2 h-12"
              />
            </label>
            <label className="block text-sm font-semibold">
              Your email
              <Input
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                className="mt-2 h-12"
              />
            </label>
          </div>
          <label className="block text-sm font-semibold">
            Your message
            <Textarea
              name="message"
              required
              minLength={10}
              maxLength={4000}
              rows={5}
              className="mt-2"
            />
          </label>
          <div className="hidden" aria-hidden="true">
            <input name="company" tabIndex={-1} autoComplete="off" />
          </div>
          <Button disabled={mutation.isPending} className="h-12 rounded-full px-7">
            {mutation.isPending ? "Sending…" : "Send enquiry"}
          </Button>
          {mutation.error && (
            <p role="alert" className="text-sm">
              Your message could not be saved. Please try again.
            </p>
          )}
        </form>
      )}
      <p className="mt-6 text-xs leading-5 text-muted-foreground">
        We use your name, email and message only to reply to your enquiry. Read our{" "}
        <Link to="/privacy" className="font-semibold text-primary underline underline-offset-4">
          Privacy Policy
        </Link>
        .
      </p>
    </section>
  );
}
