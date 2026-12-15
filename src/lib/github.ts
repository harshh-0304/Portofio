export interface RawGitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at?: string;
  fork: boolean;
  archived?: boolean;
}

export interface GitHubUserSummary {
  public_repos?: number;
  followers?: number;
}

export function transformGitHubData(user: GitHubUserSummary, rawRepos: unknown) {
  const repos: RawGitHubRepo[] = Array.isArray(rawRepos)
    ? (rawRepos as RawGitHubRepo[]).filter((r) => !r.fork && !r.archived)
    : [];

  const langCounts: Record<string, number> = {};
  let totalStars = 0;
  for (const r of repos) {
    totalStars += r.stargazers_count || 0;
    if (r.language) langCounts[r.language] = (langCounts[r.language] ?? 0) + 1;
  }

  const langTotal = Object.values(langCounts).reduce((a, b) => a + b, 0) || 1;
  const languages = Object.entries(langCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, count]) => ({
      name,
      pct: Math.round((count / langTotal) * 100),
    }));

  const projectedRepos = repos.slice(0, 6).map((r) => ({
    id: r.id,
    name: r.name,
    description: r.description ?? null,
    html_url: r.html_url,
    stargazers_count: r.stargazers_count,
    forks_count: r.forks_count,
    language: r.language ?? null,
  }));

  return {
    user: {
      public_repos: user.public_repos ?? repos.length,
      followers: user.followers ?? 0,
      totalStars,
      languageCount: Object.keys(langCounts).length,
    },
    languages,
    repos: projectedRepos,
  };
}
