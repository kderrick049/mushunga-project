import { z } from "zod";
import { imageValue } from "./cms-schema";

// Every page's built-in sections, in their original order. Administrators can reorder and hide
// them and add their own sections between them; the ids are stored, so never rename one.
export const PAGES = {
  home: {
    label: "Home",
    path: "/",
    sections: [
      ["hero", "Opening banner"],
      ["stats", "Charity facts band"],
      ["about", "Who we are"],
      ["programmes", "What we do"],
      ["projects", "Projects preview"],
      ["sponsor", "Sponsor a child panel"],
      ["commitment", "Our commitment"],
      ["news", "Latest news"],
      ["give", "Donation banner"],
    ],
  },
  mission: {
    label: "Mission",
    path: "/mission",
    sections: [
      ["intro", "Page heading"],
      ["photo", "Large photo"],
      ["statements", "Mission and vision"],
      ["motto", "Faith and motto"],
      ["values", "Our values"],
      ["action", "Sponsor invitation"],
    ],
  },
  projects: {
    label: "Projects",
    path: "/projects",
    sections: [
      ["intro", "Page heading"],
      ["list", "Project cards"],
      ["fund", "Project fund banner"],
    ],
  },
  sponsor: {
    label: "Sponsor a child",
    path: "/sponsor",
    sections: [
      ["intro", "Page heading and buttons"],
      ["children", "Children directory"],
      ["prices", "Sponsorship prices"],
      ["photo", "Large photo"],
      ["benefits", "What sponsorship provides"],
      ["questions", "Questions box"],
      ["enquiry", "Enquiry form"],
    ],
  },
  donate: {
    label: "Donate",
    path: "/donate",
    sections: [
      ["intro", "Page heading"],
      ["appeal", "Donation appeal"],
      ["ways", "Ways to give"],
      ["quote", "Closing quote"],
    ],
  },
  news: {
    label: "News",
    path: "/news",
    sections: [
      ["intro", "Page heading"],
      ["stories", "Story cards"],
    ],
  },
} as const;
export type PageKey = keyof typeof PAGES;
export const pageKeys = Object.keys(PAGES) as PageKey[];

export const SECTION_STYLES = {
  text: "Text only",
  "photo-left": "Photo on the left, text on the right",
  "photo-right": "Text on the left, photo on the right",
  gallery: "Photo gallery",
  banner: "Large centred banner",
  quote: "Quote",
} as const;
export const SECTION_BACKGROUNDS = {
  cream: "Page background",
  sand: "Soft panel",
  green: "Main colour",
  rust: "Highlight colour",
  yellow: "Bright accent",
} as const;

export const linkValue = z
  .string()
  .max(500)
  .refine(
    (v) => v === "" || /^\/(?!\/)/.test(v) || /^https:\/\//.test(v) || /^mailto:[^\s]+@/.test(v),
    "Button links start with / for a page on this website, or with https:// or mailto:.",
  );
export const customSectionSchema = z.object({
  id: z.string().regex(/^c-[a-z0-9]{6,24}$/),
  style: z.enum(Object.keys(SECTION_STYLES) as [keyof typeof SECTION_STYLES]),
  background: z.enum(Object.keys(SECTION_BACKGROUNDS) as [keyof typeof SECTION_BACKGROUNDS]),
  kicker: z.string().max(120),
  heading: z.string().max(250),
  body: z.string().max(6000),
  image: imageValue,
  imageAlt: z.string().max(300),
  photos: z.array(z.object({ src: imageValue, alt: z.string().max(300) })).max(12),
  buttonLabel: z.string().max(80),
  buttonLink: linkValue,
});
export const layoutSchema = z.object({
  order: z.array(z.string().max(40)).max(60),
  hidden: z.array(z.string().max(40)).max(60),
  custom: z.array(customSectionSchema).max(20),
});
export type CustomSection = z.infer<typeof customSectionSchema>;
export type PageLayout = z.infer<typeof layoutSchema>;
export const EMPTY_LAYOUT: PageLayout = { order: [], hidden: [], custom: [] };

/** The sections of a page in display order: saved order first, new built-in sections slotted
 * in after the section that precedes them originally, unknown ids dropped. */
export function resolveLayout(page: PageKey, layout: PageLayout) {
  const builtin: readonly (readonly [string, string])[] = PAGES[page].sections;
  const ids = builtin.map(([id]) => id);
  const customIds = layout.custom.map((c) => c.id);
  const known = new Set([...ids, ...customIds]);
  const order: string[] = [];
  for (const id of layout.order) if (known.has(id) && !order.includes(id)) order.push(id);
  ids.forEach((id, index) => {
    if (order.includes(id)) return;
    const before = ids
      .slice(0, index)
      .reverse()
      .find((p) => order.includes(p));
    order.splice(before ? order.indexOf(before) + 1 : 0, 0, id);
  });
  for (const id of customIds) if (!order.includes(id)) order.push(id);
  const hidden = new Set(layout.hidden);
  return order.map((id) => {
    const custom = layout.custom.find((c) => c.id === id);
    const label = custom
      ? custom.heading.trim() || "Added section"
      : (builtin.find(([b]) => b === id)?.[1] ?? id);
    return { id, label, hidden: hidden.has(id), custom };
  });
}

export const HEADING_FONTS = {
  Fraunces: {
    css: '"Fraunces", ui-serif, Georgia, serif',
    google:
      "Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400;1,9..144,500",
  },
  "Playfair Display": {
    css: '"Playfair Display", ui-serif, Georgia, serif',
    google: "Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500",
  },
  Lora: {
    css: '"Lora", ui-serif, Georgia, serif',
    google: "Lora:ital,wght@0,400;0,500;0,600;1,400;1,500",
  },
  "DM Serif Display": {
    css: '"DM Serif Display", ui-serif, Georgia, serif',
    google: "DM+Serif+Display:ital@0;1",
  },
} as const;
export const BODY_FONTS = {
  Manrope: {
    css: '"Manrope", ui-sans-serif, system-ui, sans-serif',
    google: "Manrope:wght@400;500;600;700;800",
  },
  Inter: {
    css: '"Inter", ui-sans-serif, system-ui, sans-serif',
    google: "Inter:wght@400;500;600;700;800",
  },
  Nunito: {
    css: '"Nunito", ui-sans-serif, system-ui, sans-serif',
    google: "Nunito:wght@400;500;600;700;800",
  },
  "Source Sans 3": {
    css: '"Source Sans 3", ui-sans-serif, system-ui, sans-serif',
    google: "Source+Sans+3:wght@400;500;600;700;800",
  },
} as const;

export const COLOR_FIELDS = [
  ["background", "Page background"],
  ["primary", "Main colour — headings, buttons and dark bands"],
  ["highlight", "Highlight colour — small labels and key buttons"],
  ["accent", "Bright accent — badges and banners"],
  ["panel", "Soft panels"],
  ["text", "Text"],
  ["softText", "Lighter text"],
] as const;
export type ColorKey = (typeof COLOR_FIELDS)[number][0];

// Only six-digit hex colours are stored, so a saved value can never carry other CSS.
const hex = z
  .string()
  .regex(/^#[0-9a-fA-F]{6}$/, "Choose a colour such as #134225.")
  .transform((v) => v.toLowerCase());
export const themeSchema = z.object({
  colors: z.object({
    background: hex,
    primary: hex,
    highlight: hex,
    accent: hex,
    panel: hex,
    text: hex,
    softText: hex,
  }),
  headingFont: z.enum(Object.keys(HEADING_FONTS) as [keyof typeof HEADING_FONTS]),
  bodyFont: z.enum(Object.keys(BODY_FONTS) as [keyof typeof BODY_FONTS]),
});
export type Theme = z.infer<typeof themeSchema>;
export const DEFAULT_THEME: Theme = {
  colors: {
    background: "#fbf5e8",
    primary: "#134225",
    highlight: "#bb512f",
    accent: "#fecb3c",
    panel: "#f0e7ca",
    text: "#112919",
    softText: "#516555",
  },
  headingFont: "Fraunces",
  bodyFont: "Manrope",
};
export const THEME_PRESETS: { name: string; theme: Theme }[] = [
  { name: "Original Mushunga", theme: DEFAULT_THEME },
  {
    name: "Deep blue",
    theme: {
      colors: {
        background: "#f7f4ec",
        primary: "#1e3a5f",
        highlight: "#c2552d",
        accent: "#f2c14e",
        panel: "#e6eaf0",
        text: "#14243a",
        softText: "#56657a",
      },
      headingFont: "Playfair Display",
      bodyFont: "Inter",
    },
  },
  {
    name: "Warm earth",
    theme: {
      colors: {
        background: "#faf3e7",
        primary: "#5a3a22",
        highlight: "#a8482a",
        accent: "#e9b949",
        panel: "#efe2cc",
        text: "#2e2015",
        softText: "#6b5847",
      },
      headingFont: "Lora",
      bodyFont: "Nunito",
    },
  },
];

function luminance(color: string) {
  const channel = (start: number) => {
    const v = parseInt(color.slice(start, start + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5);
}
/** WCAG contrast ratio between two hex colours, from 1 (identical) to 21 (black on white). */
export function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}
const LIGHT_INK = "#fffaf0";
const DARK_INK = "#14261b";
/** The text colour that stays readable on top of a chosen colour. */
export const readableOn = (color: string) =>
  contrast(color, LIGHT_INK) >= contrast(color, DARK_INK) ? LIGHT_INK : DARK_INK;

export function themeWarnings(theme: Theme) {
  const c = theme.colors;
  const out: string[] = [];
  if (contrast(c.text, c.background) < 4.5)
    out.push(
      "Text is hard to read on the page background. Choose a darker text or lighter background.",
    );
  if (contrast(c.softText, c.background) < 3)
    out.push("Lighter text is hard to read on the page background.");
  if (contrast(c.primary, c.background) < 3)
    out.push("Headings in the main colour are hard to read on the page background.");
  return out;
}

/** CSS overriding the stylesheet's defaults, only for the values an administrator changed. */
export function themeCss(theme: Theme) {
  const c = theme.colors;
  const d = DEFAULT_THEME.colors;
  const vars: string[] = [];
  const set = (names: string[], value: string) =>
    names.forEach((n) => vars.push(`--${n}:${value}`));
  if (c.background !== d.background) {
    set(["background", "sidebar"], c.background);
    set(["card", "popover"], `color-mix(in oklab, ${c.background} 70%, white)`);
  }
  if (c.primary !== d.primary || c.background !== d.background) {
    set(["primary", "sidebar-primary", "chart-2"], c.primary);
    set(["primary-foreground", "sidebar-primary-foreground"], readableOn(c.primary));
  }
  if (c.highlight !== d.highlight) {
    set(["clay", "ring", "chart-1", "sidebar-ring"], c.highlight);
    set(["clay-foreground"], readableOn(c.highlight));
  }
  if (c.accent !== d.accent) {
    set(["accent", "chart-3"], c.accent);
    set(["accent-foreground"], readableOn(c.accent));
    set(["sun"], `color-mix(in oklab, ${c.accent} 80%, white)`);
  }
  if (c.panel !== d.panel || c.text !== d.text) {
    set(["secondary", "muted", "sidebar-accent"], c.panel);
    set(["border", "input", "sidebar-border"], `color-mix(in oklab, ${c.panel} 82%, ${c.text})`);
  }
  if (c.text !== d.text)
    set(
      [
        "foreground",
        "card-foreground",
        "popover-foreground",
        "secondary-foreground",
        "sidebar-foreground",
        "sidebar-accent-foreground",
      ],
      c.text,
    );
  if (c.softText !== d.softText) set(["muted-foreground"], c.softText);
  if (theme.headingFont !== DEFAULT_THEME.headingFont)
    set(["app-font-display"], HEADING_FONTS[theme.headingFont].css);
  if (theme.bodyFont !== DEFAULT_THEME.bodyFont)
    set(["app-font-sans"], BODY_FONTS[theme.bodyFont].css);
  return vars.length ? `:root{${vars.join(";")}}` : "";
}
export const fontsHref = (theme: Theme) =>
  `https://fonts.googleapis.com/css2?family=${HEADING_FONTS[theme.headingFont].google}&family=${BODY_FONTS[theme.bodyFont].google}&display=swap`;
