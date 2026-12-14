import { createFileRoute } from "@tanstack/react-router";
import { articleQuery } from "@/lib/cms-query";
import { createPageHead } from "@/lib/page-head";
import { ManagedArticle } from "@/components/managed-article";
import { ContentError, ContentNotFound } from "@/components/route-feedback";
export const Route = createFileRoute("/news/september-update")({
  loader: ({ context }) => context.queryClient.ensureQueryData(articleQuery("september-update")),
  head: ({ loaderData }) =>
    createPageHead(
      `${loaderData?.title ?? "Community story"} | Mushunga`,
      loaderData?.summary ?? "Community stories from Mushunga.",
      loaderData?.cover ?? "",
    ),
  component: () => <ManagedArticle slug="september-update" />,
  errorComponent: ContentError,
  notFoundComponent: ContentNotFound,
});
