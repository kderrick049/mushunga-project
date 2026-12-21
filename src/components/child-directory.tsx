import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { getRouteApi, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { childrenQuery } from "@/lib/children-query";
import { publicChildFilters, childStatusLabel } from "@/lib/children-schema";
import { DONORBOX_URL } from "@/lib/site-info";
import { Button } from "./ui/button";
const route = getRouteApi("/sponsor");
export function ChildDirectory() {
  const search = route.useSearch();
  const navigate = route.useNavigate();
  const filters = publicChildFilters(search.page, search.status, search.gender);
  // "Updating" means the previous cards are still on screen while a new filter loads. A plain
  // isFetching is also true while the page first becomes interactive, which made the browser
  // redraw the whole page and jump.
  const {
    data,
    isPlaceholderData: isFetching,
    error,
  } = useQuery({
    ...childrenQuery(filters),
    placeholderData: keepPreviousData,
  });
  return (
    <section
      id="children"
      aria-label="Child sponsorship directory"
      className="site-container scroll-mt-24 py-10 sm:py-16"
    >
      <p className="section-kicker">Child sponsorship</p>
      <h2 className="display-heading mt-4 text-4xl text-primary sm:text-5xl">Meet our children</h2>
      <p className="mt-5 max-w-2xl text-muted-foreground leading-7">
        A personal connection. A lasting opportunity. Browse the children’s cards and see who is
        seeking a sponsor.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button asChild variant="outline" className="rounded-full">
          <Link
            to="/sponsor"
            search={{ status: "seeking", gender: "all", page: 1 }}
            resetScroll={false}
            hashScrollIntoView={false}
          >
            Show all children seeking sponsors
          </Link>
        </Button>
      </div>
      <div className="my-8 flex flex-wrap gap-3">
        <label className="text-sm font-semibold">
          Sponsorship status
          <select
            className="ml-3 rounded-lg border border-border bg-background p-3"
            value={filters.status}
            onChange={(e) =>
              navigate({
                search: (prev) => ({ ...prev, status: e.target.value, page: 1 }),
                resetScroll: false,
                hashScrollIntoView: false,
              })
            }
          >
            <option value="all">All Children</option>
            <option value="seeking">Seeking Sponsor</option>
            <option value="sponsored">Sponsored</option>
          </select>
        </label>
        <label className="text-sm font-semibold">
          Show children
          <select
            className="ml-3 rounded-lg border border-border bg-background p-3"
            value={filters.gender}
            onChange={(e) =>
              navigate({
                search: (prev) => ({ ...prev, gender: e.target.value, page: 1 }),
                resetScroll: false,
                hashScrollIntoView: false,
              })
            }
          >
            <option value="all">Girls and boys</option>
            <option value="female">Girls</option>
            <option value="male">Boys</option>
          </select>
        </label>
      </div>
      {isFetching && (
        <p role="status" className="mb-4 text-sm">
          Updating children…
        </p>
      )}
      {error && (
        <p role="alert" className="mb-4">
          Children could not be loaded. Please try again.
        </p>
      )}
      <div
        aria-busy={isFetching}
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        {data?.children.map((child) => (
          <article
            key={child.id}
            aria-label={`Child ${child.reference}: ${child.first_name}`}
            className="overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-soft)]"
          >
            {child.image && (
              <img
                src={child.image}
                alt={child.first_name}
                loading="lazy"
                width={400}
                height={400}
                className="aspect-square w-full object-cover"
              />
            )}
            <div className="p-5">
              <span
                className={
                  child.status === "seeking"
                    ? "rounded-full bg-clay px-3 py-1 text-xs font-bold text-primary-foreground"
                    : "rounded-full bg-secondary px-3 py-1 text-xs font-bold text-primary"
                }
              >
                {childStatusLabel(child.status)}
              </span>
              <div className="mt-4 flex items-center justify-between gap-2">
                <h3 className="font-display text-2xl text-primary">{child.first_name}</h3>
                <span className="text-xs text-muted-foreground">#{child.reference}</span>
              </div>
              {child.status === "seeking" && (
                <Button asChild className="mt-5 w-full rounded-full">
                  <a href={DONORBOX_URL} target="_blank" rel="noreferrer">
                    Sponsor {child.first_name}
                    <ArrowUpRight className="size-4" />
                  </a>
                </Button>
              )}
            </div>
          </article>
        ))}
      </div>
      {data && !data.children.length && (
        <p role="status" className="rounded-xl border border-border p-8">
          No children match these filters. Try All Children or an earlier page.
        </p>
      )}
      <nav aria-label="Child directory pages" className="mt-8 flex gap-3">
        <Button
          variant="outline"
          disabled={isFetching || filters.page === 1}
          onClick={() =>
            navigate({
              search: (prev) => ({ ...prev, page: filters.page - 1 }),
              resetScroll: false,
              hashScrollIntoView: false,
            })
          }
        >
          Previous children
        </Button>
        <Button
          variant="outline"
          disabled={isFetching || !data?.hasNext}
          onClick={() =>
            navigate({
              search: (prev) => ({ ...prev, page: filters.page + 1 }),
              resetScroll: false,
              hashScrollIntoView: false,
            })
          }
        >
          Next children
        </Button>
      </nav>
      <p className="mt-6 text-sm leading-6 text-muted-foreground">
        Giving opens Donorbox in a new tab. To sponsor a particular child, contact our team with
        their first name and reference so we can confirm the arrangement. Statuses are updated by
        the Mushunga team.
      </p>
    </section>
  );
}
