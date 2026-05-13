import { normalizeRepo, normalizeStarredRepo } from './normalize';
import type { GitHubRepoResponse, GitHubStarredResponse, StarredRepo } from './types';

type FetchStarredReposParams = {
  username?: string;
  token?: string;
  perPage?: number;
  maxPages?: number;
  includeStarredAt?: boolean;
  fetcher?: typeof fetch;
};

function isStarredWrapper(value: unknown): value is GitHubStarredResponse {
  return Boolean(
    value &&
      typeof value === 'object' &&
      'starred_at' in value &&
      'repo' in value,
  );
}

export async function fetchStarredRepos({
  username,
  token,
  perPage = 100,
  maxPages = 10,
  includeStarredAt = true,
  fetcher = fetch,
}: FetchStarredReposParams): Promise<StarredRepo[]> {
  if (!username && !token) {
    throw new Error('GitHub username or token is required.');
  }

  const endpoint = username
    ? `https://api.github.com/users/${encodeURIComponent(username)}/starred`
    : 'https://api.github.com/user/starred';
  const repos: StarredRepo[] = [];

  for (let page = 1; page <= maxPages; page += 1) {
    const url = `${endpoint}?per_page=${perPage}&page=${page}`;
    const requestInit: RequestInit & { next?: { revalidate: number } } = {
      headers: {
        Accept: includeStarredAt
          ? 'application/vnd.github.star+json'
          : 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      ...(token ? { cache: 'no-store' as const } : { next: { revalidate: 600 } }),
    };

    const response = await fetcher(url, requestInit);

    if (!response.ok) {
      const message = response.status === 403
        ? 'GitHub API rate limit에 도달했거나 접근 권한이 없습니다. 토큰을 넣고 다시 시도하세요.'
        : `GitHub API failed: ${response.status} ${response.statusText}`;
      throw new Error(message);
    }

    const batch = (await response.json()) as Array<GitHubRepoResponse | GitHubStarredResponse>;
    repos.push(
      ...batch.map((item) => (isStarredWrapper(item) ? normalizeStarredRepo(item) : normalizeRepo(item))),
    );

    if (batch.length < perPage) break;
  }

  return repos;
}
