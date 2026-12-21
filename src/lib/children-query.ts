import { queryOptions } from "@tanstack/react-query";
import { getChildren } from "./children.functions";
import type { ChildFilters } from "./children-schema";
export const childrenQuery = (filters: ChildFilters) =>
  queryOptions({
    queryKey: ["children", filters],
    queryFn: () => getChildren({ data: filters }),
    staleTime: 30_000,
  });
