import type { RepoFilters, StarredRepo } from '../github/types';

function dateValue(value?: string | null): number {
  return value ? new Date(value).getTime() : 0;
}

function compareRepos(a: StarredRepo, b: StarredRepo, sortBy: RepoFilters['sortBy']): number {
  if (sortBy === 'updated') return dateValue(b.updatedAt) - dateValue(a.updatedAt);
  if (sortBy === 'starred') return dateValue(b.starredAt) - dateValue(a.starredAt);
  return b.stargazersCount - a.stargazersCount;
}

export function filterRepos(repos: StarredRepo[], filters: RepoFilters): StarredRepo[] {
  const query = filters.query?.trim().toLowerCase();
  return [...repos]
    .filter((repo) => !filters.language || repo.language === filters.language)
    .filter((repo) => !filters.topic || repo.topics.includes(filters.topic))
    .filter((repo) => (filters.includeArchived ?? true) || !repo.archived)
    .filter((repo) => (filters.includeForks ?? true) || !repo.fork)
    .filter((repo) => {
      if (!query) return true;
      return [repo.fullName, repo.description ?? '', repo.language ?? '', ...repo.topics]
        .join(' ')
        .toLowerCase()
        .includes(query);
    })
    .sort((a, b) => compareRepos(a, b, filters.sortBy ?? 'stars'));
}
