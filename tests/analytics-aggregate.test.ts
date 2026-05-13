import { describe, expect, it } from 'vitest';
import {
  getLanguageStats,
  getLicenseStats,
  getRepoStateStats,
  getStarredTimeline,
  getSummary,
  getTopicStats,
} from '../lib/analytics/aggregate';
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
    topics: ['react', 'dashboard'],
    stargazersCount: 10,
    forksCount: 1,
    openIssuesCount: 0,
    license: 'MIT License',
    archived: false,
    fork: false,
    pushedAt: null,
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-01-02T00:00:00Z',
    starredAt: '2026-02-15T00:00:00Z',
  },
  {
    id: 2,
    fullName: 'b/beta',
    name: 'beta',
    owner: 'b',
    htmlUrl: 'https://github.com/b/beta',
    description: null,
    language: null,
    topics: ['react'],
    stargazersCount: 5,
    forksCount: 2,
    openIssuesCount: 1,
    license: null,
    archived: true,
    fork: true,
    pushedAt: null,
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-01-03T00:00:00Z',
    starredAt: '2026-02-20T00:00:00Z',
  },
];

describe('aggregate analytics', () => {
  it('groups language stats and uses Unknown for null languages', () => {
    expect(getLanguageStats(repos)).toEqual([
      { language: 'TypeScript', repoCount: 1, totalStars: 10 },
      { language: 'Unknown', repoCount: 1, totalStars: 5 },
    ]);
  });

  it('counts topics across repositories by frequency', () => {
    expect(getTopicStats(repos)).toEqual([
      { topic: 'react', repoCount: 2 },
      { topic: 'dashboard', repoCount: 1 },
    ]);
  });

  it('builds a monthly starred timeline from starredAt values', () => {
    expect(getStarredTimeline(repos)).toEqual([{ month: '2026-02', starredCount: 2 }]);
  });

  it('summarizes licenses and repo state', () => {
    expect(getLicenseStats(repos)).toEqual([
      { license: 'MIT License', repoCount: 1 },
      { license: 'Unknown', repoCount: 1 },
    ]);
    expect(getRepoStateStats(repos)).toEqual([
      { label: 'Active', repoCount: 1 },
      { label: 'Archived', repoCount: 1 },
      { label: 'Fork', repoCount: 1 },
      { label: 'Source', repoCount: 1 },
    ]);
  });

  it('returns dashboard summary metrics', () => {
    expect(getSummary(repos)).toMatchObject({
      totalRepos: 2,
      totalStars: 15,
      languageCount: 2,
      topicCount: 2,
      archivedCount: 1,
      forkCount: 1,
      topLanguage: 'TypeScript',
      topTopic: 'react',
    });
  });
});
