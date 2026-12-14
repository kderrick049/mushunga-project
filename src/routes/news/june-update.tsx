import { createFileRoute } from "@tanstack/react-router";
import { articleQuery } from "@/lib/cms-query";
import { createPageHead } from "@/lib/page-head";
import { ManagedArticle } from "@/components/managed-article";
import { ContentError, ContentNotFound } from "@/components/route-feedback";
export const Route = createFileRoute("/news/june-update")({
  loader: ({ context }) => context.queryClient.ensureQueryData(articleQuery("june-update")),
  head: ({ loaderData }) =>
    createPageHead(
      `${loaderData?.title ?? "Community story"} | Mushunga`,
      loaderData?.summary ?? "Community stories from Mushunga.",
      loaderData?.cover ?? "",
    ),
  component: () => <ManagedArticle slug="june-update" />,
  errorComponent: ContentError,
  notFoundComponent: ContentNotFound,
});
