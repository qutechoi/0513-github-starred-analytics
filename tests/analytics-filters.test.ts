import { describe, expect, it } from 'vitest';
import { filterRepos } from '../lib/analytics/filters';
import type { StarredRepo } from '../lib/github/types';

const repos: StarredRepo[] = [
  {
    id: 1,
    fullName: 'a/alpha',
    name: 'alpha',
    owner: 'a',
    htmlUrl: 'https://github.com/a/alpha',
    description: null,
    language: 'TypeScript',
    topics: ['react'],
    stargazersCount: 10,
    forksCount: 1,
    openIssuesCount: 0,
    license: 'MIT',
    archived: false,
    fork: false,
    pushedAt: null,
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-01-03T00:00:00Z',
    starredAt: '2026-01-01T00:00:00Z',
  },
  {
    id: 2,
    fullName: 'b/beta',
    name: 'beta',
    owner: 'b',
    htmlUrl: 'https://github.com/b/beta',
    description: null,
    language: 'Python',
    topics: ['ml'],
    stargazersCount: 50,
    forksCount: 2,
    openIssuesCount: 0,
    license: 'Apache-2.0',
    archived: true,
    fork: true,
    pushedAt: null,
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-01-02T00:00:00Z',
    starredAt: '2026-01-02T00:00:00Z',
  },
];

describe('filterRepos', () => {
  it('filters by language and topic', () => {
    expect(filterRepos(repos, { language: 'TypeScript', topic: 'react' }).map((r) => r.fullName)).toEqual(['a/alpha']);
  });

  it('can exclude archived repositories and forks', () => {
    expect(filterRepos(repos, { includeArchived: false, includeForks: false }).map((r) => r.fullName)).toEqual(['a/alpha']);
  });

  it('sorts repositories by stars by default', () => {
    expect(filterRepos(repos, {}).map((r) => r.fullName)).toEqual(['b/beta', 'a/alpha']);
  });
});
