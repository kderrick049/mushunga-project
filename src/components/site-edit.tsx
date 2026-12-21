import { createContext, useContext, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useLocation } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { getAccessStatus } from "@/lib/access.functions";
import { saveContent } from "@/lib/cms.functions";
import { useTeamSession } from "@/components/team-session";
import { PhotoField } from "@/components/admin-editors";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type Target = { key: string; kind: "text" | "image"; value: string };
const EditContext = createContext<{
  editing: boolean;
  admin: boolean;
  open: (target: Target) => void;
}>({
  editing: false,
  admin: false,
  open: () => {},
});
export const useSiteEdit = () => useContext(EditContext);
/** Outline shown around words and photos an administrator can change in place. */
// Words take their own colour so the outline shows on every background; photos are outlined
// inside their edge because many sit in frames that clip anything outside.
export const EDITABLE_CLASS =
  "cursor-pointer rounded-xs outline-2 outline-dashed outline-offset-2 outline-current";
export const EDITABLE_PHOTO_CLASS =
  "cursor-pointer outline-4 outline-dashed -outline-offset-8 outline-accent";
const PRIVATE_PAGES = ["/admin", "/auth", "/reset-password"];

/** Lets approved administrators change wording and photos directly on the public pages. */
export function SiteEdit({ children }: { children: ReactNode }) {
  const session = useTeamSession();
  const path = useLocation({ select: (l) => l.pathname });
  const statusCall = useServerFn(getAccessStatus);
  const status = useQuery({
    queryKey: ["access-status", session.user?.id],
    queryFn: () => statusCall(),
    enabled: session.ready && Boolean(session.user),
    retry: false,
    staleTime: 60_000,
  });
  const admin = Boolean(session.user) && status.data?.state === "admin";
  const allowed = admin && !PRIVATE_PAGES.includes(path);
  const [wanted, setWanted] = useState(false);
  const [target, setTarget] = useState<Target | null>(null);
  const editing = allowed && wanted;
  const value = useMemo(() => ({ editing, admin, open: setTarget }), [editing, admin]);
  return (
    <EditContext.Provider value={value}>
      {children}
      {allowed && (
        <div
          role="region"
          aria-label="Page editing"
          className="fixed inset-x-3 bottom-3 z-50 mx-auto flex max-w-xl flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-background p-3 shadow-lg"
        >
          <p className="min-w-0 flex-1 text-xs leading-5 text-muted-foreground">
            {editing
              ? "Click any outlined words or photo to change it."
              : "You are signed in as an administrator."}
          </p>
          <div className="flex shrink-0 items-center gap-2">
            {!editing && (
              <Button asChild variant="outline" size="sm">
                <Link to="/admin">Management</Link>
              </Button>
            )}
            <Button size="sm" onClick={() => setWanted(!editing)}>
              {editing ? "Finish editing" : "Edit this page"}
            </Button>
          </div>
        </div>
      )}
      {target && <EditDialog key={target.key} target={target} onClose={() => setTarget(null)} />}
    </EditContext.Provider>
  );
}

function EditDialog({ target, onClose }: { target: Target; onClose: () => void }) {
  const queries = useQueryClient();
  const isPhoto = target.kind === "image";
  // A photo starts empty: the address shown to visitors is a temporary viewing link, never saved.
  const [value, setValue] = useState(isPhoto ? "" : target.value);
  const saveCall = useServerFn(saveContent);
  const save = useMutation({
    mutationFn: () => saveCall({ data: { key: target.key, kind: target.kind, value } }),
    onSuccess: async () => {
      await Promise.all([
        queries.invalidateQueries({ queryKey: ["website-content"] }),
        queries.invalidateQueries({ queryKey: ["admin"] }),
      ]);
      onClose();
    },
  });
  function submit(e: FormEvent) {
    e.preventDefault();
    save.mutate();
  }
  const unchanged = isPhoto ? !value.trim() : value === target.value;
  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{isPhoto ? "Change this photo" : "Change these words"}</DialogTitle>
          <DialogDescription>
            {isPhoto
              ? "Upload a new photo or paste a photo address. It replaces this photo wherever it appears."
              : "Your change appears on the website as soon as you save."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-4">
          {isPhoto ? (
            <>
              <img
                src={target.value}
                alt="Current website photo"
                className="max-h-40 rounded-lg object-cover"
              />
              <PhotoField label="New photo" value={value} onChange={setValue} />
            </>
          ) : (
            <label className="block text-sm font-semibold">
              Website text
              <Textarea
                rows={5}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="mt-2"
              />
            </label>
          )}
          {save.error && (
            <p role="alert" className="text-sm">
              {save.error.message}
            </p>
          )}
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button disabled={save.isPending || unchanged}>
              {save.isPending ? "Saving…" : "Save"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
