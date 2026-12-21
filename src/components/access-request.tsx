import { useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  decideAccessRequest,
  getAccessStatus,
  listAccessRequests,
  redeemAccessCode,
  requestAccess,
} from "@/lib/access.functions";
import { CODE_VALID_HOURS } from "@/lib/access-rules";
import { SUPPORT_EMAIL } from "@/lib/site-info";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

/** Shown to a signed-in account that is not yet an approved administrator. */
export function AccessGate({ userId, onApproved }: { userId: string; onApproved: () => void }) {
  const queries = useQueryClient();
  const [code, setCode] = useState("");
  const [note, setNote] = useState("");
  const statusCall = useServerFn(getAccessStatus);
  const askCall = useServerFn(requestAccess);
  const redeemCall = useServerFn(redeemAccessCode);
  const key = ["access-status", userId];
  const status = useQuery({ queryKey: key, queryFn: () => statusCall(), retry: false });
  const ask = useMutation({
    mutationFn: () => askCall(),
    onSuccess: (result) => queries.setQueryData(key, result),
  });
  const redeem = useMutation({
    mutationFn: (value: string) => redeemCall({ data: { code: value } }),
    onSuccess: (result) => {
      queries.setQueryData(key, { state: result.state });
      setCode("");
      if (result.ok) onApproved();
      else if (result.state === "pending")
        setNote(`That code is not right. Attempts left: ${result.remaining}.`);
    },
  });
  const state = status.data?.state;
  const failure = status.error ?? ask.error ?? redeem.error;
  function submit(e: FormEvent) {
    e.preventDefault();
    setNote("");
    redeem.mutate(code.trim());
  }
  return (
    <div className="site-container max-w-xl py-20">
      <h2 className="font-display text-4xl text-primary">Administrator approval needed</h2>
      {status.isPending ? (
        <p role="status" className="my-5 text-muted-foreground">
          Checking your access…
        </p>
      ) : state === "admin" ? (
        <>
          <p className="my-5 text-muted-foreground">Your account is approved.</p>
          <Button onClick={onApproved}>Open Website Management</Button>
        </>
      ) : state === "pending" ? (
        <>
          <p className="my-5 text-muted-foreground">
            Your request is waiting for the admin manager. If they approve it, they will give you a
            6-digit approval code. Enter it here within {CODE_VALID_HOURS} hours.
          </p>
          <form onSubmit={submit} className="space-y-4">
            <label className="block text-sm font-semibold">
              Approval code
              <Input
                inputMode="numeric"
                autoComplete="one-time-code"
                pattern="\d{6}"
                maxLength={6}
                required
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                className="mt-2 h-12 max-w-48 text-lg tracking-widest"
              />
            </label>
            <Button disabled={redeem.isPending || code.length !== 6}>
              {redeem.isPending ? "Checking…" : "Confirm code"}
            </Button>
          </form>
        </>
      ) : state === "locked" ? (
        <p className="my-5 text-muted-foreground">
          Too many wrong codes were entered, so this request is closed. You can ask again{" "}
          {CODE_VALID_HOURS} hours after your request, or contact the admin manager at{" "}
          <a className="underline" href={`mailto:${SUPPORT_EMAIL}`}>
            {SUPPORT_EMAIL}
          </a>
          .
        </p>
      ) : state === "declined" ? (
        <p className="my-5 text-muted-foreground">
          Your request was not approved. If you think this is a mistake, contact the admin manager
          at{" "}
          <a className="underline" href={`mailto:${SUPPORT_EMAIL}`}>
            {SUPPORT_EMAIL}
          </a>
          .
        </p>
      ) : (
        <>
          <p className="my-5 text-muted-foreground">
            Website Management is open only to people the admin manager has approved. Ask for
            approval and the admin manager will receive your request with an approval code.
          </p>
          <Button disabled={ask.isPending || !state} onClick={() => ask.mutate()}>
            {ask.isPending ? "Sending request…" : "Ask for approval"}
          </Button>
        </>
      )}
      {note && (
        <p role="status" className="mt-4 text-sm">
          {note}
        </p>
      )}
      {failure && (
        <p role="alert" className="mt-4 text-sm">
          {failure.message}
        </p>
      )}
    </div>
  );
}

/** The Access tab: approved administrators decide on waiting requests. */
export function AccessRequests({ userId }: { userId: string }) {
  const queries = useQueryClient();
  const listCall = useServerFn(listAccessRequests);
  const decideCall = useServerFn(decideAccessRequest);
  const key = ["admin", "access-requests", userId];
  const list = useQuery({ queryKey: key, queryFn: () => listCall() });
  const decide = useMutation({
    mutationFn: (input: { id: string; approve: boolean }) => decideCall({ data: input }),
    onSettled: () => queries.invalidateQueries({ queryKey: key }),
  });
  return (
    <div>
      <p className="text-sm leading-6 text-muted-foreground">
        People who sign in without approval can ask for access. Approve only people you know should
        manage the website: approval gives full access to every section here.
      </p>
      {list.isPending ? (
        <p role="status" className="mt-6 text-sm">
          Loading requests…
        </p>
      ) : list.error ? (
        <p role="alert" className="mt-6 text-sm">
          {list.error.message}
        </p>
      ) : list.data.length === 0 ? (
        <p className="mt-6 text-sm">No one is waiting for approval.</p>
      ) : (
        <ul className="mt-6 space-y-3">
          {list.data.map((r) => (
            <li
              key={r.id}
              className="grid gap-4 rounded-xl border border-border p-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center"
            >
              <div className="min-w-0">
                <p className="break-all font-semibold">{r.email}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Asked on {new Date(r.created_at).toLocaleString("en-GB")}
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <Button
                  disabled={decide.isPending}
                  onClick={() => decide.mutate({ id: r.id, approve: true })}
                  aria-label={`Approve ${r.email}`}
                >
                  Approve
                </Button>
                <Button
                  variant="outline"
                  disabled={decide.isPending}
                  onClick={() => decide.mutate({ id: r.id, approve: false })}
                  aria-label={`Decline ${r.email}`}
                >
                  Decline
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
      {decide.error && (
        <p role="alert" className="mt-4 text-sm">
          {decide.error.message}
        </p>
      )}
    </div>
  );
}
