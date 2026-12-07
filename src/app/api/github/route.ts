import { NextResponse } from "next/server";

const USERNAME = "harshh-0304";
export const revalidate = 3600;

interface RawRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  fork: boolean;
  archived?: boolean;
}

export async function GET() {
  const headers: HeadersInit = {
    Accept: "application/vnd.github.v3+json",
    "User-Agent": "HARSH-OS-Portfolio",
    ...(process.env.GITHUB_TOKEN
      ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
      : {}),
  };

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${USERNAME}`, {
        headers,
        signal: AbortSignal.timeout(5000),
        next: { revalidate: 3600 },
      }),
      fetch(
        `https://api.github.com/users/${USERNAME}/repos?sort=updated&per_page=30&type=owner`,
        {
          headers,
          signal: AbortSignal.timeout(5000),
          next: { revalidate: 3600 },
        }
      ),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return NextResponse.json(
        { error: "GitHub API unavailable" },
        { status: 502 }
      );
    }

    const user = await userRes.json();
    const rawRepos = await reposRes.json();
    const repos: RawRepo[] = Array.isArray(rawRepos)
      ? rawRepos.filter((r) => !r.fork && !r.archived)
      : [];

    const langCounts: Record<string, number> = {};
    let totalStars = 0;
    for (const r of repos) {
      totalStars += r.stargazers_count;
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

    return NextResponse.json(
      {
        user: {
          public_repos: user.public_repos ?? repos.length,
          followers: user.followers ?? 0,
          totalStars,
          languageCount: Object.keys(langCounts).length,
        },
        languages,
        repos: repos.slice(0, 6),
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        },
      }
    );
  } catch {
    return NextResponse.json({ error: "Failed to load GitHub telemetry" }, { status: 502 });
  }
}
