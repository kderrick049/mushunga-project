import { z } from "zod";
import { ChildManagement } from "@/components/child-management";
import { DesignEditor, PagesEditor } from "@/components/design-management";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import {
  getAdminData,
  saveArticle,
  saveProject,
  saveContent,
  updateEnquiry,
} from "@/lib/cms.functions";
import type { ArticleInput, ProjectInput } from "@/lib/cms-schema";
import { supabase } from "@/integrations/supabase/client";
import { useTeamSession } from "@/components/team-session";
import { ArticleEditor, ProjectEditor, ContentEditor } from "@/components/admin-editors";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
export const Route = createFileRoute("/admin")({
  validateSearch: z.object({
    childPage: z.number().optional(),
    childStatus: z.string().optional(),
  }),
  head: () => ({
    meta: [
      { title: "Website management | Mushunga" },
      { name: "description", content: "Private team management for the Mushunga website." },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: AdminPage,
});
function AdminPage() {
  const session = useTeamSession();
  const queries = useQueryClient();
  const navigate = useNavigate();
  const [tab, setTab] = useState<
    "News" | "Projects" | "Children" | "Pages" | "Website text" | "Photos" | "Design" | "Enquiries"
  >("News");
  const [filter, setFilter] = useState("");
  const [article, setArticle] = useState<ArticleInput | null>(null);
  const [project, setProject] = useState<ProjectInput | null>(null);
  const [notice, setNotice] = useState("");
  const fetchData = useServerFn(getAdminData);
  const data = useQuery({
    queryKey: ["admin", session.user?.id],
    queryFn: () => fetchData(),
    enabled: session.ready && Boolean(session.user),
    retry: false,
  });
  const refresh = async () => {
    await Promise.all([
      queries.invalidateQueries({ queryKey: ["admin"] }),
      queries.invalidateQueries({ queryKey: ["website-content"] }),
      queries.invalidateQueries({ queryKey: ["article"] }),
    ]);
    setNotice("Saved. Published changes are now available on the website.");
  };
  const articleCall = useServerFn(saveArticle),
    projectCall = useServerFn(saveProject),
    contentCall = useServerFn(saveContent),
    enquiryCall = useServerFn(updateEnquiry);
  const a = useMutation({
      mutationFn: articleCall,
      onSuccess: async () => {
        setArticle(null);
        await refresh();
      },
    }),
    p = useMutation({
      mutationFn: projectCall,
      onSuccess: async () => {
        setProject(null);
        await refresh();
      },
    }),
    c = useMutation({ mutationFn: contentCall, onSuccess: refresh }),
    q = useMutation({ mutationFn: enquiryCall, onSuccess: refresh });
  const error = a.error ?? p.error ?? c.error ?? q.error;
  async function signOut() {
    await queries.cancelQueries();
    queries.clear();
    await supabase.auth.signOut();
    await navigate({ to: "/auth", replace: true });
  }
  return (
    <div className="min-h-screen bg-secondary/30">
      <header className="border-b border-border bg-background">
        <div className="site-container grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-5">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-widest text-clay">Mushunga</p>
            <h1 className="font-display text-2xl text-primary sm:text-3xl">Website management</h1>
          </div>
          <div className="flex shrink-0 gap-3">
            <Link to="/" className="text-link text-xs sm:text-sm">
              View website
            </Link>
            {session.user && (
              <Button variant="outline" size="sm" onClick={signOut}>
                Sign out
              </Button>
            )}
          </div>
        </div>
      </header>
      {!session.ready ? (
        <p className="site-container py-20" role="status">
          Checking your session…
        </p>
      ) : !session.user ? (
        <div className="site-container max-w-xl py-20">
          <h2 className="font-display text-4xl text-primary">Team access only</h2>
          <p className="my-5 text-muted-foreground">
            Sign in with an approved administrator account to manage website content and enquiries.
          </p>
          <Button asChild>
            <Link to="/auth">Team sign-in</Link>
          </Button>
        </div>
      ) : data.isPending ? (
        <p role="status" className="site-container py-20">
          Loading management…
        </p>
      ) : data.error ? (
        <div className="site-container max-w-xl py-20">
          <h2 className="font-display text-4xl text-primary">Administrator approval needed</h2>
          <p className="my-5 text-muted-foreground">
            Your account is signed in, but management access could not be verified. Ask the project
            owner to approve your account, or retry if you already have access.
          </p>
          <Button onClick={() => data.refetch()}>Retry access check</Button>
        </div>
      ) : (
        data.data && (
          <main className="site-container py-8 sm:py-12">
            <p className="mb-6 text-sm text-muted-foreground">Signed in as {data.data.email}</p>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-border bg-background p-5">
                <p className="text-xs uppercase tracking-widest">Stories</p>
                <p className="mt-2 font-display text-4xl text-primary">{data.data.news.length}</p>
              </div>
              <div className="rounded-xl border border-border bg-background p-5">
                <p className="text-xs uppercase tracking-widest">Projects</p>
                <p className="mt-2 font-display text-4xl text-primary">
                  {data.data.projects.length}
                </p>
              </div>
              <div className="rounded-xl border border-border bg-background p-5">
                <p className="text-xs uppercase tracking-widest">New enquiries</p>
                <p className="mt-2 font-display text-4xl text-primary">
                  {data.data.enquiries.filter((e) => e.status === "new").length}
                </p>
              </div>
            </div>
            <nav aria-label="Management sections" className="my-8 flex flex-wrap gap-2">
              {(
                [
                  "News",
                  "Projects",
                  "Children",
                  "Pages",
                  "Website text",
                  "Photos",
                  "Design",
                  "Enquiries",
                ] as const
              ).map((t) => (
                <Button
                  key={t}
                  variant={tab === t ? "default" : "outline"}
                  onClick={() => {
                    setTab(t);
                    setArticle(null);
                    setProject(null);
                    setNotice("");
                    setFilter("");
                  }}
                >
                  {t}
                </Button>
              ))}
            </nav>
            {notice && (
              <p role="status" className="mb-6 rounded-xl bg-accent/40 p-4 text-sm">
                {notice}
              </p>
            )}
            {error && (
              <p role="alert" className="mb-6 text-sm">
                {error.message}
              </p>
            )}
            <section className="rounded-2xl border border-border bg-background p-5 sm:p-8">
              <h2 className="mb-6 font-display text-3xl text-primary">{tab}</h2>
              {tab === "Children" && session.user && <ChildManagement userId={session.user.id} />}
              {tab === "Pages" && (
                <PagesEditor layouts={data.data.settings.layouts} onSaved={refresh} />
              )}
              {tab === "Design" && (
                <DesignEditor theme={data.data.settings.theme} onSaved={refresh} />
              )}
              {tab === "News" &&
                (article ? (
                  <ArticleEditor
                    key={article.id ?? "new"}
                    initial={article}
                    busy={a.isPending}
                    onCancel={() => setArticle(null)}
                    onSave={(value) => a.mutate({ data: value })}
                  />
                ) : (
                  <>
                    <Button
                      onClick={() =>
                        setArticle({
                          slug: "",
                          title: "",
                          summary: "",
                          cover: "",
                          sections: [{ title: "", paragraphs: [""] }],
                          gallery: [],
                          published: false,
                        })
                      }
                    >
                      Add story
                    </Button>
                    <p className="mt-4 text-xs text-muted-foreground">
                      Latest 50 stories. Uncheck Published to archive a story without deleting it.
                    </p>
                    <div className="mt-6 space-y-3">
                      {data.data.news.map((n) => (
                        <div
                          key={n.id}
                          className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-xl border border-border p-4"
                        >
                          <div className="min-w-0">
                            <h3 className="font-semibold">{n.title}</h3>
                            <p className="mt-2 text-xs text-muted-foreground">
                              {n.published ? "Published" : "Draft / archived"} · /news/{n.slug}
                            </p>
                          </div>
                          <Button
                            variant="outline"
                            onClick={() => setArticle(n)}
                            aria-label={`Edit ${n.title}`}
                          >
                            Edit
                          </Button>
                        </div>
                      ))}
                    </div>
                  </>
                ))}
              {tab === "Projects" &&
                (project ? (
                  <ProjectEditor
                    key={project.id ?? "new"}
                    initial={project}
                    busy={p.isPending}
                    onCancel={() => setProject(null)}
                    onSave={(value) => p.mutate({ data: value })}
                  />
                ) : (
                  <>
                    <Button
                      onClick={() =>
                        setProject({
                          title: "",
                          category: "",
                          description: "",
                          image: "",
                          sort_order: data.data.projects.length,
                          published: false,
                        })
                      }
                    >
                      Add project
                    </Button>
                    <div className="mt-6 space-y-3">
                      {data.data.projects.map((item) => (
                        <div
                          key={item.id}
                          className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 rounded-xl border border-border p-4"
                        >
                          <div className="min-w-0">
                            <h3 className="font-semibold">{item.title}</h3>
                            <p className="mt-2 text-xs text-muted-foreground">
                              {item.published ? "Published" : "Draft / archived"} · {item.category}
                            </p>
                          </div>
                          <Button
                            variant="outline"
                            aria-label={`Edit ${item.title}`}
                            onClick={() => setProject(item)}
                          >
                            Edit
                          </Button>
                        </div>
                      ))}
                    </div>
                  </>
                ))}
              {(tab === "Website text" || tab === "Photos") && (
                <>
                  <label className="block text-sm">
                    Find a field
                    <Input
                      value={filter}
                      onChange={(e) => setFilter(e.target.value)}
                      className="mt-2"
                    />
                  </label>
                  <p className="my-5 text-xs leading-6 text-muted-foreground">
                    {tab === "Photos"
                      ? "Replace website photos here. Project and story photos are edited in their own sections."
                      : "Edit existing page text without changing the design. Project descriptions and news are edited in their own sections."}
                  </p>
                  <div className="grid gap-5 lg:grid-cols-2">
                    {data.data.content
                      .filter(
                        (r) =>
                          r.kind === (tab === "Photos" ? "image" : "text") &&
                          (r.key + " " + r.value + " " + r.group_name)
                            .toLowerCase()
                            .includes(filter.toLowerCase()),
                      )
                      .map((row) => (
                        <ContentEditor
                          key={row.key}
                          row={row}
                          busy={c.isPending}
                          onSave={(value) =>
                            c.mutate({
                              data: {
                                key: row.key,
                                value,
                                kind: row.kind === "image" ? "image" : "text",
                              },
                            })
                          }
                        />
                      ))}
                  </div>
                </>
              )}
              {tab === "Enquiries" && (
                <>
                  <p className="mb-5 text-sm text-muted-foreground">
                    Newest 100 enquiries. Messages are private to administrators.
                  </p>
                  {data.data.enquiries.length === 0 ? (
                    <p>No sponsorship enquiries yet.</p>
                  ) : (
                    <div className="space-y-5">
                      {data.data.enquiries.map((e) => (
                        <article key={e.id} className="rounded-xl border border-border p-5">
                          <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
                            <div className="min-w-0">
                              <h3 className="font-display text-2xl">{e.name}</h3>
                              <a href={`mailto:${e.email}`} className="break-all text-sm underline">
                                {e.email}
                              </a>
                              <p className="mt-2 text-xs text-muted-foreground">
                                {new Date(e.created_at).toLocaleDateString()}
                              </p>
                            </div>
                            <label className="text-sm">
                              Status
                              <select
                                className="ml-2 rounded-lg border border-border bg-background p-2"
                                value={e.status}
                                disabled={q.isPending}
                                onChange={(event) =>
                                  q.mutate({
                                    data: {
                                      id: e.id,
                                      status: event.target.value as "new" | "contacted" | "closed",
                                    },
                                  })
                                }
                              >
                                <option value="new">New</option>
                                <option value="contacted">Contacted</option>
                                <option value="closed">Closed</option>
                              </select>
                            </label>
                          </div>
                          <p className="mt-5 whitespace-pre-wrap text-sm leading-7">{e.message}</p>
                        </article>
                      ))}
                    </div>
                  )}
                </>
              )}
            </section>
          </main>
        )
      )}
    </div>
  );
}
