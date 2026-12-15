import { NextResponse } from "next/server";
import { transformGitHubData } from "@/lib/github";

const USERNAME = "harshh-0304";
export const revalidate = 3600;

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

    return NextResponse.json(transformGitHubData(user, rawRepos), {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch {
    return NextResponse.json({ error: "Failed to load GitHub telemetry" }, { status: 502 });
  }
}
