import { describe, expect, it } from 'vitest';
import { normalizeRepo, normalizeStarredRepo } from '../lib/github/normalize';

describe('normalizeRepo', () => {
  it('normalizes a GitHub repository response', () => {
    const repo = normalizeRepo({
      id: 1,
      name: 'react',
      full_name: 'facebook/react',
      html_url: 'https://github.com/facebook/react',
      description: 'UI library',
      language: 'JavaScript',
      topics: ['ui', 'frontend'],
      stargazers_count: 220000,
      forks_count: 45000,
      open_issues_count: 1000,
      license: { key: 'mit', name: 'MIT License' },
      archived: false,
      fork: false,
      pushed_at: '2026-01-01T00:00:00Z',
      created_at: '2013-05-24T00:00:00Z',
      updated_at: '2026-01-02T00:00:00Z',
      owner: { login: 'facebook' },
    });

    expect(repo.fullName).toBe('facebook/react');
    expect(repo.owner).toBe('facebook');
    expect(repo.license).toBe('MIT License');
    expect(repo.topics).toEqual(['ui', 'frontend']);
  });

  it('defaults missing topics and license to safe values', () => {
    const repo = normalizeRepo({
      id: 2,
      name: 'demo',
      full_name: 'octo/demo',
      html_url: 'https://github.com/octo/demo',
      description: null,
      language: null,
      stargazers_count: 0,
      forks_count: 0,
      open_issues_count: 0,
      license: null,
      archived: false,
      fork: false,
      pushed_at: null,
      created_at: '2026-01-01T00:00:00Z',
      updated_at: '2026-01-01T00:00:00Z',
      owner: { login: 'octo' },
    });

    expect(repo.topics).toEqual([]);
    expect(repo.license).toBeNull();
  });
});

describe('normalizeStarredRepo', () => {
  it('preserves starred_at from GitHub starred wrapper responses', () => {
    const repo = normalizeStarredRepo({
      starred_at: '2026-03-01T10:00:00Z',
      repo: {
        id: 3,
        name: 'next.js',
        full_name: 'vercel/next.js',
        html_url: 'https://github.com/vercel/next.js',
        description: 'Framework',
        language: 'TypeScript',
        topics: ['react'],
        stargazers_count: 130000,
        forks_count: 28000,
        open_issues_count: 3000,
        license: { key: 'mit', name: 'MIT License' },
        archived: false,
        fork: false,
        pushed_at: '2026-03-01T00:00:00Z',
        created_at: '2016-10-05T00:00:00Z',
        updated_at: '2026-03-02T00:00:00Z',
        owner: { login: 'vercel' },
      },
    });

    expect(repo.starredAt).toBe('2026-03-01T10:00:00Z');
  });
});
