import { queryOptions } from "@tanstack/react-query";
import { notFound } from "@tanstack/react-router";
import { getWebsiteContent, getArticle } from "./cms.functions";
export const websiteQuery = () =>
  queryOptions({
    queryKey: ["website-content"],
    queryFn: () => getWebsiteContent(),
    staleTime: 30_000,
  });
export const articleQuery = (slug: string) =>
  queryOptions({
    queryKey: ["article", slug],
    queryFn: async () => {
      const data = await getArticle({ data: { slug } });
      if (!data) throw notFound();
      return data;
    },
    staleTime: 30_000,
  });
