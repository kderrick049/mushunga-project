import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { saveLayout, saveTheme } from "@/lib/design.functions";
import {
  BODY_FONTS,
  COLOR_FIELDS,
  DEFAULT_THEME,
  HEADING_FONTS,
  PAGES,
  SECTION_BACKGROUNDS,
  SECTION_STYLES,
  THEME_PRESETS,
  layoutSchema,
  pageKeys,
  resolveLayout,
  themeCss,
  themeSchema,
  themeWarnings,
  type CustomSection,
  type PageKey,
  type PageLayout,
  type Theme,
} from "@/lib/site-design";
import { PhotoField } from "./admin-editors";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";

const selectClass = "mt-2 block w-full rounded-lg border border-border bg-background p-2 text-sm";

export function DesignEditor({ theme, onSaved }: { theme: Theme; onSaved: () => Promise<void> }) {
  const [draft, setDraft] = useState(theme);
  const [problem, setProblem] = useState("");
  const call = useServerFn(saveTheme);
  const save = useMutation({ mutationFn: call, onSuccess: onSaved });
  const warnings = themeSchema.safeParse(draft).success ? themeWarnings(draft) : [];
  const preview = themeSchema.safeParse(draft);
  function submit() {
    const parsed = themeSchema.safeParse(draft);
    if (!parsed.success) {
      setProblem(parsed.error.issues[0]?.message ?? "Check the colours and try again.");
      return;
    }
    setProblem("");
    save.mutate({ data: parsed.data });
  }
  return (
    <form
      className="space-y-8"
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      {/* Shows the unsaved choices on this screen only, so they can be judged before saving. */}
      {preview.success && <style dangerouslySetInnerHTML={{ __html: themeCss(preview.data) }} />}
      <p className="text-sm leading-7 text-muted-foreground">
        Choose the colours and fonts used on every page. This screen previews your choices as you
        make them; visitors see them only after you save.
      </p>
      <div>
        <h3 className="font-display text-2xl text-primary">Ready-made palettes</h3>
        <div className="mt-4 flex flex-wrap gap-3">
          {THEME_PRESETS.map((preset) => (
            <Button
              key={preset.name}
              type="button"
              variant="outline"
              onClick={() => setDraft(preset.theme)}
            >
              <span className="flex gap-1" aria-hidden="true">
                {[
                  preset.theme.colors.primary,
                  preset.theme.colors.highlight,
                  preset.theme.colors.accent,
                ].map((color) => (
                  <span
                    key={color}
                    className="h-4 w-4 rounded-full border border-border"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </span>
              {preset.name}
            </Button>
          ))}
        </div>
      </div>
      <div>
        <h3 className="font-display text-2xl text-primary">Colours</h3>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          {COLOR_FIELDS.map(([key, label]) => (
            <div key={key} className="rounded-xl border border-border p-4">
              <label htmlFor={`colour-${key}`} className="block text-sm font-semibold">
                {label}
              </label>
              <div className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3">
                <input
                  type="color"
                  aria-label={`${label} picker`}
                  value={
                    /^#[0-9a-fA-F]{6}$/.test(draft.colors[key]) ? draft.colors[key] : "#000000"
                  }
                  onChange={(e) =>
                    setDraft({ ...draft, colors: { ...draft.colors, [key]: e.target.value } })
                  }
                  className="h-10 w-14 cursor-pointer rounded-md border border-border bg-background"
                />
                <Input
                  id={`colour-${key}`}
                  value={draft.colors[key]}
                  maxLength={7}
                  onChange={(e) =>
                    setDraft({ ...draft, colors: { ...draft.colors, [key]: e.target.value } })
                  }
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h3 className="font-display text-2xl text-primary">Fonts</h3>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <label className="block text-sm font-semibold">
            Heading font
            <select
              className={selectClass}
              value={draft.headingFont}
              onChange={(e) =>
                setDraft({ ...draft, headingFont: e.target.value as Theme["headingFont"] })
              }
            >
              {Object.keys(HEADING_FONTS).map((font) => (
                <option key={font}>{font}</option>
              ))}
            </select>
          </label>
          <label className="block text-sm font-semibold">
            Text font
            <select
              className={selectClass}
              value={draft.bodyFont}
              onChange={(e) =>
                setDraft({ ...draft, bodyFont: e.target.value as Theme["bodyFont"] })
              }
            >
              {Object.keys(BODY_FONTS).map((font) => (
                <option key={font}>{font}</option>
              ))}
            </select>
          </label>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          A newly chosen font appears on this screen after you save.
        </p>
      </div>
      <div
        className="overflow-hidden rounded-2xl border border-border"
        data-testid="design-preview"
      >
        <div className="bg-background p-6">
          <p className="section-kicker">Preview</p>
          <p className="display-heading mt-4 text-4xl text-primary">
            Every child deserves to <span className="italic text-clay">thrive.</span>
          </p>
          <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">
            This is how headings, labels, text and buttons look together with your choices.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <span className="rounded-full bg-primary px-5 py-2 text-sm font-bold text-primary-foreground">
              Main button
            </span>
            <span className="rounded-full bg-clay px-5 py-2 text-sm font-bold text-clay-foreground">
              Highlight button
            </span>
            <span className="rounded-full bg-accent px-5 py-2 text-sm font-bold text-accent-foreground">
              Bright accent
            </span>
            <span className="rounded-full bg-secondary px-5 py-2 text-sm font-bold text-secondary-foreground">
              Soft panel
            </span>
          </div>
        </div>
      </div>
      {warnings.map((warning) => (
        <p key={warning} role="alert" className="rounded-xl border border-clay p-4 text-sm">
          {warning}
        </p>
      ))}
      {(problem || save.error) && (
        <p role="alert" className="text-sm">
          {problem || save.error?.message}
        </p>
      )}
      <div className="flex flex-wrap gap-3">
        <Button disabled={save.isPending}>Save design</Button>
        <Button type="button" variant="outline" onClick={() => setDraft(DEFAULT_THEME)}>
          Back to original design
        </Button>
      </div>
    </form>
  );
}

const blankSection = (id: string): CustomSection => ({
  id,
  style: "text",
  background: "cream",
  kicker: "",
  heading: "",
  body: "",
  image: "",
  imageAlt: "",
  photos: [],
  buttonLabel: "",
  buttonLink: "",
});
const complete = (page: PageKey, layout: PageLayout): PageLayout => ({
  ...layout,
  order: resolveLayout(page, layout).map((item) => item.id),
});

function SectionFields({
  section,
  onChange,
}: {
  section: CustomSection;
  onChange: (section: CustomSection) => void;
}) {
  const patch = (p: Partial<CustomSection>) => onChange({ ...section, ...p });
  const sideBySide = section.style === "photo-left" || section.style === "photo-right";
  return (
    <div className="mt-4 space-y-4 border-t border-border pt-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold">
          Section style
          <select
            className={selectClass}
            value={section.style}
            onChange={(e) => patch({ style: e.target.value as CustomSection["style"] })}
          >
            {Object.entries(SECTION_STYLES).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-semibold">
          Background
          <select
            className={selectClass}
            value={section.background}
            onChange={(e) => patch({ background: e.target.value as CustomSection["background"] })}
          >
            {Object.entries(SECTION_BACKGROUNDS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="block text-sm font-semibold">
        Small label above the heading
        <Input
          className="mt-2"
          maxLength={120}
          value={section.kicker}
          onChange={(e) => patch({ kicker: e.target.value })}
        />
      </label>
      <label className="block text-sm font-semibold">
        {section.style === "quote" ? "Who said it" : "Heading"}
        <Input
          className="mt-2"
          maxLength={250}
          value={section.heading}
          onChange={(e) => patch({ heading: e.target.value })}
        />
      </label>
      <label className="block text-sm font-semibold">
        {section.style === "quote" ? "Quote" : "Text — separate paragraphs with a blank line"}
        <Textarea
          className="mt-2"
          rows={5}
          maxLength={6000}
          value={section.body}
          onChange={(e) => patch({ body: e.target.value })}
        />
      </label>
      {sideBySide && (
        <>
          <PhotoField label="Photo" value={section.image} onChange={(image) => patch({ image })} />
          <label className="block text-sm font-semibold">
            Photo description (read aloud to visitors who cannot see it)
            <Input
              className="mt-2"
              maxLength={300}
              value={section.imageAlt}
              onChange={(e) => patch({ imageAlt: e.target.value })}
            />
          </label>
        </>
      )}
      {section.style === "gallery" && (
        <div className="space-y-4">
          {section.photos.map((photo, index) => (
            <div key={index} className="space-y-3 rounded-xl border border-border p-4">
              <PhotoField
                label={`Gallery photo ${index + 1}`}
                value={photo.src}
                onChange={(src) =>
                  patch({ photos: section.photos.map((p, i) => (i === index ? { ...p, src } : p)) })
                }
              />
              <label className="block text-sm">
                Caption
                <Input
                  maxLength={300}
                  value={photo.alt}
                  onChange={(e) =>
                    patch({
                      photos: section.photos.map((p, i) =>
                        i === index ? { ...p, alt: e.target.value } : p,
                      ),
                    })
                  }
                />
              </label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => patch({ photos: section.photos.filter((_, i) => i !== index) })}
              >
                Remove gallery photo {index + 1}
              </Button>
            </div>
          ))}
          {section.photos.length < 12 && (
            <Button
              type="button"
              variant="outline"
              onClick={() => patch({ photos: [...section.photos, { src: "", alt: "" }] })}
            >
              Add gallery photo
            </Button>
          )}
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold">
          Button words (optional)
          <Input
            className="mt-2"
            maxLength={80}
            value={section.buttonLabel}
            onChange={(e) => patch({ buttonLabel: e.target.value })}
          />
        </label>
        <label className="block text-sm font-semibold">
          Button link
          <Input
            className="mt-2"
            maxLength={500}
            placeholder="/donate or https://…"
            value={section.buttonLink}
            onChange={(e) => patch({ buttonLink: e.target.value })}
          />
        </label>
      </div>
    </div>
  );
}

export function PagesEditor({
  layouts,
  onSaved,
}: {
  layouts: Record<PageKey, PageLayout>;
  onSaved: () => Promise<void>;
}) {
  const [page, setPage] = useState<PageKey>("home");
  const [draft, setDraft] = useState(() => complete("home", layouts.home));
  const [dirty, setDirty] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [problem, setProblem] = useState("");
  const call = useServerFn(saveLayout);
  const save = useMutation({
    mutationFn: call,
    onSuccess: async () => {
      setDirty(false);
      await onSaved();
    },
  });
  const items = resolveLayout(page, draft);
  const change = (next: PageLayout) => {
    setDraft(next);
    setDirty(true);
    setProblem("");
  };
  function choosePage(next: PageKey) {
    if (next === page) return;
    if (dirty && !window.confirm("Leave this page without saving your changes to it?")) return;
    setPage(next);
    setDraft(complete(next, layouts[next]));
    setDirty(false);
    setOpen(null);
    setProblem("");
  }
  function move(index: number, by: number) {
    const order = items.map((item) => item.id);
    const a = order[index];
    const b = order[index + by];
    if (a === undefined || b === undefined) return;
    order[index] = b;
    order[index + by] = a;
    change({ ...draft, order });
  }
  function toggle(id: string, hidden: boolean) {
    change({
      ...draft,
      hidden: hidden ? draft.hidden.filter((h) => h !== id) : [...draft.hidden, id],
    });
  }
  function add() {
    const id = `c-${crypto.randomUUID().replace(/-/g, "").slice(0, 12)}`;
    change({
      ...draft,
      order: [...items.map((item) => item.id), id],
      custom: [...draft.custom, blankSection(id)],
    });
    setOpen(id);
  }
  function remove(id: string) {
    if (!window.confirm("Delete this added section? This cannot be undone after saving.")) return;
    change({
      order: draft.order.filter((o) => o !== id),
      hidden: draft.hidden.filter((h) => h !== id),
      custom: draft.custom.filter((c) => c.id !== id),
    });
  }
  function submit() {
    const parsed = layoutSchema.safeParse(draft);
    if (!parsed.success) {
      setProblem(parsed.error.issues[0]?.message ?? "Check the added sections and try again.");
      return;
    }
    save.mutate({ data: { page, layout: parsed.data } });
  }
  return (
    <div>
      <p className="text-sm leading-7 text-muted-foreground">
        Choose a page, then move its sections up or down, hide the ones you do not want, or add your
        own sections with text, photos and a button. Visitors see the changes after you save. The
        wording and photos inside the original sections are edited under Website text and Photos.
      </p>
      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Page to edit">
        {pageKeys.map((key) => (
          <Button
            key={key}
            type="button"
            size="sm"
            variant={key === page ? "default" : "outline"}
            aria-pressed={key === page}
            onClick={() => choosePage(key)}
          >
            {PAGES[key].label}
          </Button>
        ))}
      </div>
      <ol className="mt-6 space-y-3" aria-label={`${PAGES[page].label} page sections`}>
        {items.map((item, index) => (
          <li
            key={item.id}
            className={`rounded-xl border border-border p-4 ${item.hidden ? "bg-muted/60" : ""}`}
          >
            <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
              <div className="min-w-0">
                <p className="font-semibold">
                  {index + 1}. {item.label}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {item.custom ? "Added section" : "Original section"}
                  {item.hidden ? " · Hidden from visitors" : ""}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={index === 0}
                  aria-label={`Move ${item.label} up`}
                  onClick={() => move(index, -1)}
                >
                  ↑ Up
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={index === items.length - 1}
                  aria-label={`Move ${item.label} down`}
                  onClick={() => move(index, 1)}
                >
                  ↓ Down
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  aria-label={`${item.hidden ? "Show" : "Hide"} ${item.label}`}
                  onClick={() => toggle(item.id, item.hidden)}
                >
                  {item.hidden ? "Show" : "Hide"}
                </Button>
                {item.custom && (
                  <>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      aria-label={`${open === item.id ? "Close" : "Edit"} ${item.label}`}
                      onClick={() => setOpen(open === item.id ? null : item.id)}
                    >
                      {open === item.id ? "Close" : "Edit"}
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      aria-label={`Delete ${item.label}`}
                      onClick={() => remove(item.id)}
                    >
                      Delete
                    </Button>
                  </>
                )}
              </div>
            </div>
            {item.custom && open === item.id && (
              <SectionFields
                section={item.custom}
                onChange={(section) =>
                  change({
                    ...draft,
                    custom: draft.custom.map((c) => (c.id === section.id ? section : c)),
                  })
                }
              />
            )}
          </li>
        ))}
      </ol>
      <Button
        type="button"
        variant="outline"
        className="mt-5"
        disabled={draft.custom.length >= 20}
        onClick={add}
      >
        Add a section
      </Button>
      {dirty && (
        <p role="status" className="mt-5 text-sm font-semibold text-clay">
          You have unsaved changes to this page.
        </p>
      )}
      {(problem || save.error) && (
        <p role="alert" className="mt-5 text-sm">
          {problem || save.error?.message}
        </p>
      )}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Button type="button" disabled={save.isPending || !dirty} onClick={submit}>
          Save page layout
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() =>
            change({ ...draft, order: complete(page, { ...draft, order: [] }).order, hidden: [] })
          }
        >
          Original order, nothing hidden
        </Button>
        <a href={PAGES[page].path} target="_blank" rel="noreferrer" className="text-link text-sm">
          View this page
        </a>
      </div>
    </div>
  );
}
