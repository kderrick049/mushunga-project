import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { articleSchema, projectSchema, contentSchema, enquirySchema } from "./cms-schema";
import { publicClient, assertAdmin, photoResolver } from "./cms.server";
import { layoutPhotos, readSettings, withPhotos } from "./design.server";
export const getWebsiteContent = createServerFn({ method: "GET" }).handler(async () => {
  const client = publicClient();
  const [content, projects, news, settings] = await Promise.all([
    client.from("site_content").select("*").limit(300),
    client
      .from("community_projects")
      .select("*")
      .eq("published", true)
      .order("sort_order")
      .limit(60),
    client
      .from("news_articles")
      .select("id,slug,title,summary,cover,created_at")
      .eq("published", true)
      .order("created_at", { ascending: false })
      .limit(50),
    readSettings(client),
  ]);
  if (content.error || projects.error || news.error)
    throw new Error("Website content could not be loaded. Please try again.");
  const resolve = await photoResolver(client, [
    ...(content.data ?? []).filter((r) => r.kind === "image").map((r) => r.value),
    ...(projects.data ?? []).map((r) => r.image),
    ...(news.data ?? []).map((r) => r.cover),
    ...layoutPhotos(settings.layouts),
  ]);
  return {
    theme: settings.theme,
    layouts: withPhotos(settings.layouts, resolve),
    content: (content.data ?? []).map((r) => ({
      ...r,
      value: r.kind === "image" ? resolve(r.value) : r.value,
    })),
    projects: (projects.data ?? []).map((r) => ({ ...r, image: resolve(r.image) })),
    news: (news.data ?? []).map((r) => ({ ...r, cover: resolve(r.cover) })),
  };
});
export const getArticle = createServerFn({ method: "GET" })
  .inputValidator(z.object({ slug: z.string().max(120) }))
  .handler(async ({ data }) => {
    const client = publicClient();
    const result = await client
      .from("news_articles")
      .select("*")
      .eq("slug", data.slug)
      .eq("published", true)
      .maybeSingle();
    if (result.error) throw new Error("Story could not be loaded.");
    if (!result.data) return null;
    const parsed = articleSchema.parse(result.data);
    const resolve = await photoResolver(client, [
      parsed.cover,
      ...parsed.gallery.map((i) => i.src),
    ]);
    return {
      ...parsed,
      cover: resolve(parsed.cover),
      gallery: parsed.gallery.map((i) => ({ ...i, src: resolve(i.src) })),
    };
  });
export const getAdminData = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertAdmin(context.supabase, context.userId);
    const [news, projects, content, enquiries, settings] = await Promise.all([
      context.supabase
        .from("news_articles")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(50),
      context.supabase.from("community_projects").select("*").order("sort_order").limit(60),
      context.supabase.from("site_content").select("*").order("group_name").limit(300),
      context.supabase
        .from("sponsorship_enquiries")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(100),
      readSettings(context.supabase),
    ]);
    if (news.error || projects.error || content.error || enquiries.error)
      throw new Error("Management data could not be loaded.");
    return {
      email: context.claims["email"] as string,
      news: (news.data ?? []).map((r) => articleSchema.parse(r)),
      projects: projects.data ?? [],
      content: content.data ?? [],
      enquiries: enquiries.data ?? [],
      settings,
    };
  });
export const saveArticle = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(articleSchema)
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    const { id, ...row } = data;
    let error;
    if (id) {
      const { slug, ...update } = row;
      ({ error } = await context.supabase.from("news_articles").update(update).eq("id", id));
    } else {
      ({ error } = await context.supabase.from("news_articles").insert(row));
    }
    if (error) throw new Error("Story could not be saved. Check that its address is unique.");
    return { ok: true };
  });
export const saveProject = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(projectSchema)
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    const { id, ...row } = data;
    const result = id
      ? await context.supabase.from("community_projects").update(row).eq("id", id)
      : await context.supabase.from("community_projects").insert(row);
    if (result.error) throw new Error("Project could not be saved.");
    return { ok: true };
  });
export const saveContent = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(contentSchema)
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    const result = await context.supabase
      .from("site_content")
      .update({ value: data.value })
      .eq("key", data.key)
      .eq("kind", data.kind);
    if (result.error) throw new Error("Website content could not be saved.");
    return { ok: true };
  });
export const updateEnquiry = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(
    z.object({ id: z.string().uuid(), status: z.enum(["new", "contacted", "closed"]) }),
  )
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    const result = await context.supabase
      .from("sponsorship_enquiries")
      .update({ status: data.status })
      .eq("id", data.id);
    if (result.error) throw new Error("Enquiry status could not be saved.");
    return { ok: true };
  });
export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator(enquirySchema)
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const id = crypto.randomUUID();
    const result = await supabaseAdmin
      .from("sponsorship_enquiries")
      .insert({ id, name: data.name, email: data.email, message: data.message });
    if (result.error) throw new Error("Your enquiry could not be saved. Please try again.");
    if (!data.trap) {
      const { notifyOwner } = await import("@lovable.dev/email-js");
      await notifyOwner(
        {
          subject: "New Mushunga sponsorship enquiry",
          text: `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`,
          replyTo: data.email,
        },
        { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `sponsorship-${id}` },
      );
    }
    return { ok: true };
  });
