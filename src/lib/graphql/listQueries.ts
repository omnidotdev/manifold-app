import {
  NamespacesDocument,
  RepositoriesByNamespaceDocument,
  RepositoryArtifactsDocument,
  RepositoryTagsDocument,
  useNamespacesQuery,
  useRepositoriesByNamespaceQuery,
  useRepositoryArtifactsQuery,
  useRepositoryTagsQuery,
} from "@/generated/graphql";
import { fetchAllPages } from "@/lib/graphql/fetchAllPages";
import { graphqlFetch } from "@/lib/graphql/graphqlFetch";

import type { UseQueryOptions } from "@tanstack/react-query";
import type {
  NamespacesQuery,
  NamespacesQueryVariables,
  RepositoriesByNamespaceQuery,
  RepositoriesByNamespaceQueryVariables,
  RepositoryArtifactsQuery,
  RepositoryArtifactsQueryVariables,
  RepositoryTagsQuery,
  RepositoryTagsQueryVariables,
} from "@/generated/graphql";

/**
 * Lists read in full
 * The API serves at most 100 rows per connection request, so these hooks wrap
 * the generated ones with a query function that follows every page. Query keys
 * are unchanged, so `use*Query.getKey` still matches them
 */

/** Query options the hooks accept; they supply the key and query function */
type ListOptions<TQuery> = Omit<
  UseQueryOptions<TQuery, unknown, TQuery>,
  "queryKey" | "queryFn"
>;

/** Every namespace the viewer can see, optionally narrowed by `condition` */
export const useNamespaces = (
  variables?: NamespacesQueryVariables,
  options?: ListOptions<NamespacesQuery>,
) =>
  useNamespacesQuery<NamespacesQuery>(variables, {
    ...options,
    queryFn: async (): Promise<NamespacesQuery> => ({
      namespaces: await fetchAllPages(async (page) => {
        const data = await graphqlFetch<
          NamespacesQuery,
          NamespacesQueryVariables
        >(NamespacesDocument.toString(), { ...variables, ...page })();
        return data.namespaces;
      }),
    }),
  });

/** Every repository in a namespace */
export const useRepositoriesByNamespace = (
  variables: RepositoriesByNamespaceQueryVariables,
  options?: ListOptions<RepositoriesByNamespaceQuery>,
) =>
  useRepositoriesByNamespaceQuery<RepositoriesByNamespaceQuery>(variables, {
    ...options,
    queryFn: async (): Promise<RepositoriesByNamespaceQuery> => ({
      repositories: await fetchAllPages(async (page) => {
        const data = await graphqlFetch<
          RepositoriesByNamespaceQuery,
          RepositoriesByNamespaceQueryVariables
        >(RepositoriesByNamespaceDocument.toString(), {
          ...variables,
          ...page,
        })();
        return data.repositories;
      }),
    }),
  });

/** Every artifact in a repository, newest first */
export const useRepositoryArtifacts = (
  variables: RepositoryArtifactsQueryVariables,
  options?: ListOptions<RepositoryArtifactsQuery>,
) =>
  useRepositoryArtifactsQuery<RepositoryArtifactsQuery>(variables, {
    ...options,
    queryFn: async (): Promise<RepositoryArtifactsQuery> => {
      const artifacts = await fetchAllPages(async (page) => {
        const data = await graphqlFetch<
          RepositoryArtifactsQuery,
          RepositoryArtifactsQueryVariables
        >(RepositoryArtifactsDocument.toString(), {
          ...variables,
          ...page,
        })();
        return data.repository?.artifacts;
      });

      return { repository: artifacts ? { artifacts } : null };
    },
  });

/** Every tag in a repository */
export const useRepositoryTags = (
  variables: RepositoryTagsQueryVariables,
  options?: ListOptions<RepositoryTagsQuery>,
) =>
  useRepositoryTagsQuery<RepositoryTagsQuery>(variables, {
    ...options,
    queryFn: async (): Promise<RepositoryTagsQuery> => {
      const tags = await fetchAllPages(async (page) => {
        const data = await graphqlFetch<
          RepositoryTagsQuery,
          RepositoryTagsQueryVariables
        >(RepositoryTagsDocument.toString(), { ...variables, ...page })();
        return data.repository?.tags;
      });

      return { repository: tags ? { tags } : null };
    },
  });
