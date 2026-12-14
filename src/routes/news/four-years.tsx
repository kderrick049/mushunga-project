import { createFileRoute } from "@tanstack/react-router";
import { articleQuery } from "@/lib/cms-query";
import { createPageHead } from "@/lib/page-head";
import { ManagedArticle } from "@/components/managed-article";
import { ContentError, ContentNotFound } from "@/components/route-feedback";
export const Route = createFileRoute("/news/four-years")({
  loader: ({ context }) => context.queryClient.ensureQueryData(articleQuery("four-years")),
  head: ({ loaderData }) =>
    createPageHead(
      `${loaderData?.title ?? "Community story"} | Mushunga`,
      loaderData?.summary ?? "Community stories from Mushunga.",
      loaderData?.cover ?? "",
    ),
  component: () => <ManagedArticle slug="four-years" />,
  errorComponent: ContentError,
  notFoundComponent: ContentNotFound,
});
