import type {
  AnalyticsSummary,
  LanguageStat,
  StarredRepo,
  TimelinePoint,
  TopicStat,
} from '../github/types';

function sortByCountThenName<T extends { repoCount: number }>(items: T[], nameOf: (item: T) => string): T[] {
  return [...items].sort((a, b) => b.repoCount - a.repoCount || nameOf(a).localeCompare(nameOf(b)));
}

export function getLanguageStats(repos: StarredRepo[]): LanguageStat[] {
  const map = new Map<string, LanguageStat>();
  for (const repo of repos) {
    const language = repo.language ?? 'Unknown';
    const current = map.get(language) ?? { language, repoCount: 0, totalStars: 0 };
    current.repoCount += 1;
    current.totalStars += repo.stargazersCount;
    map.set(language, current);
  }
  return [...map.values()].sort((a, b) => b.repoCount - a.repoCount || b.totalStars - a.totalStars || a.language.localeCompare(b.language));
}

export function getTopicStats(repos: StarredRepo[], limit = 20): TopicStat[] {
  const map = new Map<string, TopicStat>();
  for (const repo of repos) {
    for (const topic of repo.topics) {
      const current = map.get(topic) ?? { topic, repoCount: 0 };
      current.repoCount += 1;
      map.set(topic, current);
    }
  }
  return sortByCountThenName([...map.values()], (item) => item.topic).slice(0, limit);
}

export function getStarredTimeline(repos: StarredRepo[]): TimelinePoint[] {
  const map = new Map<string, number>();
  for (const repo of repos) {
    if (!repo.starredAt) continue;
    const month = repo.starredAt.slice(0, 7);
    map.set(month, (map.get(month) ?? 0) + 1);
  }
  return [...map.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, starredCount]) => ({ month, starredCount }));
}

export function getLicenseStats(repos: StarredRepo[]): { license: string; repoCount: number }[] {
  const map = new Map<string, number>();
  for (const repo of repos) {
    const license = repo.license ?? 'Unknown';
    map.set(license, (map.get(license) ?? 0) + 1);
  }
  return sortByCountThenName(
    [...map.entries()].map(([license, repoCount]) => ({ license, repoCount })),
    (item) => item.license,
  );
}

export function getRepoStateStats(repos: StarredRepo[]): { label: string; repoCount: number }[] {
  const archived = repos.filter((repo) => repo.archived).length;
  const forks = repos.filter((repo) => repo.fork).length;
  return [
    { label: 'Active', repoCount: repos.length - archived },
    { label: 'Archived', repoCount: archived },
    { label: 'Fork', repoCount: forks },
    { label: 'Source', repoCount: repos.length - forks },
  ];
}

export function getSummary(repos: StarredRepo[]): AnalyticsSummary {
  const languages = getLanguageStats(repos);
  const topics = getTopicStats(repos, Number.MAX_SAFE_INTEGER);
  return {
    totalRepos: repos.length,
    totalStars: repos.reduce((sum, repo) => sum + repo.stargazersCount, 0),
    languageCount: languages.length,
    topicCount: topics.length,
    archivedCount: repos.filter((repo) => repo.archived).length,
    forkCount: repos.filter((repo) => repo.fork).length,
    topLanguage: languages[0]?.language ?? null,
    topTopic: topics[0]?.topic ?? null,
  };
}
