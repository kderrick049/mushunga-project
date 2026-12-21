import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getRouteApi } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { getAdminChildren, saveChild } from "@/lib/children.functions";
import {
  childSchema,
  childStatusLabel,
  normalizeChildFilters,
  type ChildInput,
} from "@/lib/children-schema";
import { PhotoField } from "./admin-editors";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
const route = getRouteApi("/admin");
export function ChildManagement({ userId }: { userId: string }) {
  const search = route.useSearch();
  const navigate = route.useNavigate();
  const filters = normalizeChildFilters(search.childPage, search.childStatus);
  const [editing, setEditing] = useState<ChildInput | null>(null);
  const [notice, setNotice] = useState("");
  const queries = useQueryClient();
  const fetch = useServerFn(getAdminChildren);
  const save = useServerFn(saveChild);
  const data = useQuery({
    queryKey: ["admin", "children", userId, filters],
    queryFn: () => fetch({ data: filters }),
    retry: false,
  });
  const mutation = useMutation({
    mutationFn: save,
    onSuccess: async () => {
      setEditing(null);
      await Promise.all([
        queries.invalidateQueries({ queryKey: ["admin", "children"] }),
        queries.invalidateQueries({ queryKey: ["children"] }),
      ]);
      setNotice("Saved. Published child cards are now available on the website.");
    },
  });
  return (
    <div className="space-y-5">
      <p className="text-sm text-muted-foreground">
        Use first names only. No surnames, schools, exact locations or sponsor details. Confirm
        guardian consent before publishing; uncheck Published to hide a card.
      </p>
      {notice && <p role="status">{notice}</p>}
      {mutation.error && <p role="alert">{mutation.error.message}</p>}
      {editing ? (
        <ChildEditor
          key={editing.id ?? "new"}
          initial={editing}
          busy={mutation.isPending}
          onSave={(child) => mutation.mutate({ data: child })}
          onCancel={() => setEditing(null)}
        />
      ) : (
        <>
          <Button
            onClick={() => {
              setNotice("");
              setEditing({
                reference: "",
                first_name: "",
                image: "",
                gender: "unspecified",
                status: "seeking",
                photo_consent: false,
                published: false,
              });
            }}
          >
            Add child
          </Button>
          <label className="block text-sm">
            Child status filter
            <select
              className="ml-3 rounded-lg border border-border bg-background p-2"
              value={filters.status}
              onChange={(e) =>
                navigate({
                  search: (prev) => ({ ...prev, childStatus: e.target.value, childPage: 1 }),
                })
              }
            >
              <option value="all">All Children</option>
              <option value="seeking">Seeking Sponsor</option>
              <option value="sponsored">Sponsored</option>
            </select>
          </label>
          {data.isPending && <p role="status">Loading children…</p>}
          {data.error && (
            <div role="alert">
              <p>{data.error.message}</p>
              <Button onClick={() => data.refetch()}>Retry children</Button>
            </div>
          )}
          {data.data?.children.map((child) => (
            <div
              key={child.id}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-border p-4"
            >
              <div className="min-w-0">
                <p className="font-semibold">
                  {child.first_name} · #{child.reference}
                </p>
                <p className="text-sm text-muted-foreground">
                  {childStatusLabel(child.status)} · {child.published ? "Published" : "Hidden"}
                </p>
              </div>
              <Button
                variant="outline"
                onClick={() => {
                  setNotice("");
                  setEditing(childSchema.parse(child));
                }}
              >
                Edit {child.first_name} #{child.reference}
              </Button>
            </div>
          ))}
          {data.data && !data.data.children.length && <p>No children match this page.</p>}
          <div className="flex gap-3">
            <Button
              variant="outline"
              disabled={filters.page === 1}
              onClick={() =>
                navigate({ search: (prev) => ({ ...prev, childPage: filters.page - 1 }) })
              }
            >
              Previous children
            </Button>
            <Button
              variant="outline"
              disabled={!data.data?.hasNext}
              onClick={() =>
                navigate({ search: (prev) => ({ ...prev, childPage: filters.page + 1 }) })
              }
            >
              Next children
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
function ChildEditor({
  initial,
  busy,
  onSave,
  onCancel,
}: {
  initial: ChildInput;
  busy: boolean;
  onSave: (child: ChildInput) => void;
  onCancel: () => void;
}) {
  const [child, setChild] = useState(initial);
  const [error, setError] = useState("");
  const patch = (p: Partial<ChildInput>) => setChild((v) => ({ ...v, ...p }));
  return (
    <form
      className="space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        const parsed = childSchema.safeParse(child);
        if (!parsed.success) {
          setError(parsed.error.issues[0]?.message ?? "Check the child’s details.");
          return;
        }
        setError("");
        onSave(parsed.data);
      }}
    >
      <label className="block text-sm font-semibold">
        First name only
        <Input
          required
          value={child.first_name}
          onChange={(e) => patch({ first_name: e.target.value })}
        />
      </label>
      <label className="block text-sm font-semibold">
        Child reference
        <Input
          required
          pattern="[0-9]{3,6}"
          value={child.reference}
          onChange={(e) => patch({ reference: e.target.value })}
        />
      </label>
      <PhotoField label="Child photo" value={child.image} onChange={(image) => patch({ image })} />
      <label className="block text-sm font-semibold">
        Gender
        <select
          className="ml-3 rounded-lg border border-border bg-background p-3"
          value={child.gender}
          onChange={(e) => patch({ gender: e.target.value as ChildInput["gender"] })}
        >
          <option value="unspecified">Not shown</option>
          <option value="female">Girl</option>
          <option value="male">Boy</option>
        </select>
      </label>
      <label className="block text-sm font-semibold">
        Sponsorship status
        <select
          className="ml-3 rounded-lg border border-border bg-background p-3"
          value={child.status}
          onChange={(e) => patch({ status: e.target.value as ChildInput["status"] })}
        >
          <option value="seeking">Seeking Sponsor</option>
          <option value="sponsored">Sponsored</option>
        </select>
      </label>
      <label className="flex items-center gap-3 text-sm">
        <input
          type="checkbox"
          checked={child.photo_consent}
          onChange={(e) =>
            patch({
              photo_consent: e.target.checked,
              ...(!e.target.checked ? { published: false } : {}),
            })
          }
        />
        Guardian consent confirmed for this website
      </label>
      <label className="flex items-center gap-3 text-sm">
        <input
          type="checkbox"
          disabled={!child.photo_consent}
          checked={child.published}
          onChange={(e) => patch({ published: e.target.checked })}
        />
        Published — visible on the website
      </label>
      {error && <p role="alert">{error}</p>}
      <div className="flex gap-3">
        <Button disabled={busy}>Save child</Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
