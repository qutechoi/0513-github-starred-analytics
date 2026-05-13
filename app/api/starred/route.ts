import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getLanguageStats, getLicenseStats, getRepoStateStats, getStarredTimeline, getSummary, getTopicStats } from '@/lib/analytics/aggregate';
import { getCache, setCache } from '@/lib/cache/memory-cache';
import { fetchStarredRepos } from '@/lib/github/client';
import type { StarredRepo } from '@/lib/github/types';

export const runtime = 'nodejs';

const githubUsername = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/;

const querySchema = z.object({
  username: z.string().trim().min(1).max(39).regex(githubUsername).optional(),
  maxPages: z.coerce.number().int().min(1).max(20).optional(),
});

async function tokenCacheKey(token: string): Promise<string> {
  const bytes = new TextEncoder().encode(token);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const parsed = querySchema.safeParse({
    username: url.searchParams.get('username') || undefined,
    maxPages: url.searchParams.get('maxPages') || undefined,
  });

  if (!parsed.success) {
    return NextResponse.json({ error: '올바른 GitHub username을 입력하세요.' }, { status: 400 });
  }

  const authHeader = request.headers.get('authorization');
  const token = authHeader?.startsWith('Bearer ') ? authHeader.slice('Bearer '.length).trim() : undefined;
  const username = parsed.data.username;

  if (!username && !token) {
    return NextResponse.json({ error: 'username 또는 GitHub token이 필요합니다.' }, { status: 400 });
  }

  const tokenScope = token ? `auth:${await tokenCacheKey(token)}` : 'public';
  const cacheKey = username
    ? `${tokenScope}:user:${username}:${parsed.data.maxPages ?? 10}`
    : `${tokenScope}:viewer:${parsed.data.maxPages ?? 10}`;
  const cached = getCache<StarredRepo[]>(cacheKey);
  const repos = cached ?? await fetchStarredRepos({ username, token, maxPages: parsed.data.maxPages ?? 10 });
  if (!cached) setCache(cacheKey, repos, 10 * 60 * 1000);

  return NextResponse.json({
    repos,
    summary: getSummary(repos),
    analytics: {
      languages: getLanguageStats(repos),
      topics: getTopicStats(repos),
      timeline: getStarredTimeline(repos),
      licenses: getLicenseStats(repos),
      states: getRepoStateStats(repos),
    },
    cached: Boolean(cached),
  });
}
