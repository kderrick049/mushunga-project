import { useTeamSession } from "@/components/team-session";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [{ title: "Reset password | Mushunga" }, { name: "robots", content: "noindex,nofollow" }],
  }),
  component: ResetPassword,
});
function ResetPassword() {
  const team = useTeamSession();
  const [ready, setReady] = useState(false);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    const hash = new URLSearchParams(window.location.hash.slice(1));
    if (hash.get("type") !== "recovery" && !team.recovery) {
      setMessage("Open this page from the password reset link in your email.");
      return;
    }
    supabase.auth.getSession().then(({ data }) => {
      setReady(Boolean(data.session));
      if (!data.session) setMessage("This reset link is invalid or expired. Request a new link.");
    });
  }, [team.recovery, team.user]);
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (password !== confirm) {
      setMessage("Passwords must match.");
      return;
    }
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    setMessage(error ? error.message : "Your password has been updated. You can now sign in.");
    if (!error) {
      setReady(false);
    }
    setBusy(false);
  }
  return (
    <div className="site-container max-w-lg py-20">
      <h1 className="font-display text-4xl text-primary">Choose a new password</h1>
      {ready && (
        <form className="mt-8 space-y-5" onSubmit={submit}>
          <label className="block">
            New password
            <Input
              type="password"
              autoComplete="new-password"
              minLength={8}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          <label className="block">
            Confirm new password
            <Input
              type="password"
              autoComplete="new-password"
              minLength={8}
              required
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
            />
          </label>
          <Button disabled={busy}>Update password</Button>
        </form>
      )}
      {message && (
        <p role="status" className="my-6">
          {message}
        </p>
      )}
      <Link to="/auth" className="text-link mt-6">
        Back to sign-in
      </Link>
    </div>
  );
}
