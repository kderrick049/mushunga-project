import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTeamSession } from "@/components/team-session";
export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Team sign-in | Mushunga" },
      { name: "description", content: "Sign in to manage Mushunga Community Project." },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: AuthPage,
});
function AuthPage() {
  const [mode, setMode] = useState<"login" | "signup" | "forgot">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const session = useTeamSession();
  const navigate = useNavigate();
  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      if (mode === "forgot") {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) throw error;
        setMessage("If an account exists, a password reset link will be sent to this email.");
      } else if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: window.location.origin },
        });
        if (error) throw error;
        setMessage(
          "Check your email to confirm your account. After you sign in, you can ask the admin manager to approve your access.",
        );
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        await navigate({ to: "/admin" });
      }
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Sign-in could not be completed.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="min-h-screen bg-secondary/40 px-5 py-16">
      <div className="mx-auto max-w-md rounded-2xl border border-border bg-background p-7 shadow-sm sm:p-10">
        <Link to="/" className="text-xs font-bold uppercase tracking-widest text-clay">
          Mushunga Community Project
        </Link>
        <h1 className="mt-6 font-display text-4xl text-primary">
          {mode === "forgot"
            ? "Reset your password"
            : mode === "signup"
              ? "Create a team account"
              : "Welcome back."}
        </h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          A private workspace for the people behind the project.
        </p>
        {session.user && (
          <p className="mt-5 text-sm">
            You’re signed in.{" "}
            <Link to="/admin" className="underline">
              Open management
            </Link>
          </p>
        )}
        <form onSubmit={submit} className="mt-8 space-y-5">
          <label className="block text-sm font-semibold">
            Email
            <Input
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 h-12"
            />
          </label>
          {mode !== "forgot" && (
            <label className="block text-sm font-semibold">
              Password
              <Input
                type="password"
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                minLength={8}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 h-12"
              />
            </label>
          )}
          <Button disabled={busy} className="h-12 w-full rounded-full">
            {busy
              ? "Please wait…"
              : mode === "forgot"
                ? "Send reset link"
                : mode === "signup"
                  ? "Create account"
                  : "Sign in"}
          </Button>
          {message && (
            <p role="status" className="text-sm leading-6">
              {message}
            </p>
          )}
        </form>
        <div className="mt-6 flex flex-col items-start gap-3 text-sm">
          <button
            onClick={() => {
              setMode(mode === "login" ? "forgot" : "login");
              setMessage("");
            }}
            className="underline"
          >
            {mode === "login" ? "Forgot password?" : "Back to sign-in"}
          </button>
          {mode === "login" && (
            <button onClick={() => setMode("signup")} className="text-muted-foreground underline">
              Create an account (approval required)
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
