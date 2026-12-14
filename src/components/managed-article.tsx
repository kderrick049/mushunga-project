import { useSuspenseQuery } from "@tanstack/react-query";
import { articleQuery } from "@/lib/cms-query";
import { ArticlePage } from "./article-page";
export function ManagedArticle({ slug }: { slug: string }) {
  const { data } = useSuspenseQuery(articleQuery(slug));
  return (
    <ArticlePage
      title={data.title}
      summary={data.summary}
      cover={data.cover}
      sections={data.sections}
      gallery={data.gallery}
    />
  );
}
