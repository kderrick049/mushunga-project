import { createFileRoute } from "@tanstack/react-router";
import { articleQuery } from "@/lib/cms-query";
import { createPageHead } from "@/lib/page-head";
import { ManagedArticle } from "@/components/managed-article";
import { ContentError, ContentNotFound } from "@/components/route-feedback";
export const Route = createFileRoute("/news/$slug")({
  loader: ({ context, params }) => context.queryClient.ensureQueryData(articleQuery(params.slug)),
  head: ({ loaderData }) =>
    createPageHead(
      `${loaderData?.title ?? "Community story"} | Mushunga`,
      loaderData?.summary ?? "Community stories from Mushunga.",
      loaderData?.cover ?? "",
    ),
  component: Story,
  errorComponent: ContentError,
  notFoundComponent: ContentNotFound,
});
function Story() {
  const { slug } = Route.useParams();
  return <ManagedArticle slug={slug} />;
}
