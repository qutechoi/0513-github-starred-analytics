export type GitHubRepoResponse = {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  license: { key: string; name: string } | null;
  archived: boolean;
  fork: boolean;
  pushed_at: string | null;
  created_at: string;
  updated_at: string;
  owner: { login: string };
};

export type GitHubStarredResponse = {
  starred_at: string;
  repo: GitHubRepoResponse;
};

export type StarredRepo = {
  id: number;
  fullName: string;
  name: string;
  owner: string;
  htmlUrl: string;
  description: string | null;
  language: string | null;
  topics: string[];
  stargazersCount: number;
  forksCount: number;
  openIssuesCount: number;
  license: string | null;
  archived: boolean;
  fork: boolean;
  pushedAt: string | null;
  createdAt: string;
  updatedAt: string;
  starredAt?: string;
};

export type LanguageStat = {
  language: string;
  repoCount: number;
  totalStars: number;
};

export type TopicStat = {
  topic: string;
  repoCount: number;
};

export type TimelinePoint = {
  month: string;
  starredCount: number;
};

export type RepoFilters = {
  language?: string;
  topic?: string;
  includeArchived?: boolean;
  includeForks?: boolean;
  sortBy?: 'stars' | 'updated' | 'starred';
  query?: string;
};

export type AnalyticsSummary = {
  totalRepos: number;
  totalStars: number;
  languageCount: number;
  topicCount: number;
  archivedCount: number;
  forkCount: number;
  topLanguage: string | null;
  topTopic: string | null;
};
