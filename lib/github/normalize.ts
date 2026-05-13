import type { GitHubRepoResponse, GitHubStarredResponse, StarredRepo } from './types';

export function normalizeRepo(repo: GitHubRepoResponse): StarredRepo {
  return {
    id: repo.id,
    fullName: repo.full_name,
    name: repo.name,
    owner: repo.owner.login,
    htmlUrl: repo.html_url,
    description: repo.description,
    language: repo.language,
    topics: repo.topics ?? [],
    stargazersCount: repo.stargazers_count,
    forksCount: repo.forks_count,
    openIssuesCount: repo.open_issues_count,
    license: repo.license?.name ?? null,
    archived: repo.archived,
    fork: repo.fork,
    pushedAt: repo.pushed_at,
    createdAt: repo.created_at,
    updatedAt: repo.updated_at,
  };
}

export function normalizeStarredRepo(item: GitHubStarredResponse): StarredRepo {
  return {
    ...normalizeRepo(item.repo),
    starredAt: item.starred_at,
  };
}
