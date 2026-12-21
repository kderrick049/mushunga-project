import { useState, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { ArticleInput, ProjectInput } from "@/lib/cms-schema";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
export function PhotoField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function upload(file: File | undefined) {
    if (!file) return;
    if (!file.type.startsWith("image/") || file.size > 10 * 1024 * 1024) {
      setError("Choose an image no larger than 10 MB.");
      return;
    }
    setBusy(true);
    setError("");
    const path = `${crypto.randomUUID()}.${
      file.name
        .split(".")
        .pop()
        ?.replace(/[^a-zA-Z0-9]/g, "") || "jpg"
    }`;
    const result = await supabase.storage.from("website-photos").upload(path, file);
    if (result.error)
      setError("Photo upload failed. Check your administrator access and try again.");
    else onChange(`storage:${path}`);
    setBusy(false);
  }
  return (
    <div>
      <label className="block text-sm font-semibold">
        {label}
        <Input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://…"
          className="mt-2"
        />
      </label>
      <label className="mt-2 block text-xs text-muted-foreground">
        Upload an image (up to 10 MB)
        <input
          type="file"
          accept="image/*"
          disabled={busy}
          onChange={(e) => upload(e.target.files?.[0])}
          className="mt-2 block max-w-full"
        />
      </label>
      {busy && (
        <p role="status" className="mt-2 text-xs">
          Uploading…
        </p>
      )}
      {error && (
        <p role="alert" className="mt-2 text-xs">
          {error}
        </p>
      )}
    </div>
  );
}
export const slugFromTitle = (title: string) =>
  title
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 100)
    .replace(/-+$/, "");
export function ArticleEditor({
  initial,
  onSave,
  onCancel,
  busy,
}: {
  initial: ArticleInput;
  onSave: (a: ArticleInput) => void;
  onCancel: () => void;
  busy: boolean;
}) {
  const [article, setArticle] = useState(initial);
  const patch = (p: Partial<ArticleInput>) => setArticle({ ...article, ...p });
  return (
    <form
      className="space-y-5"
      onSubmit={(e: FormEvent) => {
        e.preventDefault();
        onSave(article);
      }}
    >
      <label className="block text-sm font-semibold">
        Story title
        <Input
          required
          value={article.title}
          onChange={(e) => {
            // A new story's address follows its title until the address is typed by hand.
            const title = e.target.value;
            const follows = !article.id && article.slug === slugFromTitle(article.title);
            patch(follows ? { title, slug: slugFromTitle(title) } : { title });
          }}
          className="mt-2"
        />
      </label>
      <label className="block text-sm font-semibold">
        Story address
        <Input
          aria-label="Story address"
          required
          pattern="[a-z0-9]+(-[a-z0-9]+)*"
          disabled={Boolean(article.id)}
          value={article.slug}
          onChange={(e) => patch({ slug: e.target.value })}
          className="mt-2"
        />
        <span className="text-xs font-normal text-muted-foreground">
          Lowercase words with hyphens. Existing addresses stay unchanged.
        </span>
      </label>
      <label className="block text-sm font-semibold">
        Summary
        <Textarea
          value={article.summary}
          onChange={(e) => patch({ summary: e.target.value })}
          className="mt-2"
        />
      </label>
      <PhotoField
        label="Cover photo"
        value={article.cover}
        onChange={(cover) => patch({ cover })}
      />
      <h3 className="font-display text-2xl">Story sections</h3>
      {article.sections.map((section, index) => (
        <div key={index} className="space-y-3 rounded-xl border border-border p-4">
          <label className="block text-sm">
            Section heading
            <Input
              value={section.title}
              onChange={(e) =>
                patch({
                  sections: article.sections.map((s, i) =>
                    i === index ? { ...s, title: e.target.value } : s,
                  ),
                })
              }
            />
          </label>
          <label className="block text-sm">
            Section text — separate paragraphs with a blank line
            <Textarea
              rows={6}
              value={section.paragraphs.join("\n\n")}
              onChange={(e) =>
                patch({
                  sections: article.sections.map((s, i) =>
                    i === index ? { ...s, paragraphs: e.target.value.split("\n\n") } : s,
                  ),
                })
              }
            />
          </label>
          <Button
            type="button"
            variant="outline"
            onClick={() => patch({ sections: article.sections.filter((_, i) => i !== index) })}
          >
            Remove section {index + 1}
          </Button>
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        onClick={() => patch({ sections: [...article.sections, { title: "", paragraphs: [""] }] })}
      >
        Add section
      </Button>
      <h3 className="font-display text-2xl">Story gallery</h3>
      {article.gallery.map((photo, index) => (
        <div key={index} className="space-y-3 rounded-xl border border-border p-4">
          <PhotoField
            label={`Gallery photo ${index + 1}`}
            value={photo.src}
            onChange={(src) =>
              patch({ gallery: article.gallery.map((p, i) => (i === index ? { ...p, src } : p)) })
            }
          />
          <label className="block text-sm">
            Photo caption
            <Input
              value={photo.alt}
              onChange={(e) =>
                patch({
                  gallery: article.gallery.map((p, i) =>
                    i === index ? { ...p, alt: e.target.value } : p,
                  ),
                })
              }
            />
          </label>
          <Button
            type="button"
            variant="outline"
            onClick={() => patch({ gallery: article.gallery.filter((_, i) => i !== index) })}
          >
            Remove gallery photo {index + 1}
          </Button>
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        onClick={() => patch({ gallery: [...article.gallery, { src: "", alt: "" }] })}
      >
        Add gallery photo
      </Button>
      <label className="flex items-center gap-3 text-sm font-semibold">
        <input
          type="checkbox"
          checked={article.published}
          onChange={(e) => patch({ published: e.target.checked })}
        />
        Published — visible on the website
      </label>
      <div className="flex gap-3">
        <Button disabled={busy}>Save story</Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
export function ProjectEditor({
  initial,
  onSave,
  onCancel,
  busy,
}: {
  initial: ProjectInput;
  onSave: (a: ProjectInput) => void;
  onCancel: () => void;
  busy: boolean;
}) {
  const [project, setProject] = useState(initial);
  const patch = (p: Partial<ProjectInput>) => setProject({ ...project, ...p });
  return (
    <form
      className="space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        onSave(project);
      }}
    >
      <label className="block text-sm">
        Project title
        <Input required value={project.title} onChange={(e) => patch({ title: e.target.value })} />
      </label>
      <label className="block text-sm">
        Category
        <Input value={project.category} onChange={(e) => patch({ category: e.target.value })} />
      </label>
      <label className="block text-sm">
        Description
        <Textarea
          rows={5}
          value={project.description}
          onChange={(e) => patch({ description: e.target.value })}
        />
      </label>
      <PhotoField
        label="Project photo"
        value={project.image}
        onChange={(image) => patch({ image })}
      />
      <label className="block text-sm">
        Display order
        <Input
          type="number"
          min={0}
          max={10000}
          value={project.sort_order}
          onChange={(e) => patch({ sort_order: Number(e.target.value) })}
        />
      </label>
      <label className="flex items-center gap-3 text-sm">
        <input
          type="checkbox"
          checked={project.published}
          onChange={(e) => patch({ published: e.target.checked })}
        />
        Published — visible on the website
      </label>
      <div className="flex gap-3">
        <Button disabled={busy}>Save project</Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
export function ContentEditor({
  row,
  onSave,
  busy,
}: {
  row: { key: string; value: string; kind: string; group_name: string };
  onSave: (value: string) => void;
  busy: boolean;
}) {
  const [value, setValue] = useState(row.value);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave(value);
      }}
      className="rounded-xl border border-border p-5"
    >
      <p className="text-xs font-bold uppercase tracking-wider text-clay">
        {{ index: "Home page", "inner-page-shell": "Top of every page" }[row.group_name] ??
          `${row.group_name} page`}
      </p>
      {row.kind === "image" ? (
        <PhotoField label="Website photo" value={value} onChange={setValue} />
      ) : (
        <>
          <p className="my-3 text-xs leading-6 text-muted-foreground">Original: {row.key}</p>
          <label className="block text-sm">
            Website text
            <Textarea rows={3} value={value} onChange={(e) => setValue(e.target.value)} />
          </label>
        </>
      )}
      <Button className="mt-4" disabled={busy} size="sm">
        Save {row.kind === "image" ? "photo" : "text"}
      </Button>
    </form>
  );
}
