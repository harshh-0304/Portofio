import test from "node:test";
import assert from "node:assert/strict";
import {
  profile,
  experiences,
  projects,
  skills,
  metrics,
} from "../src/lib/data.ts";
import { transformGitHubData } from "../src/lib/github.ts";

test("profile has valid external links and contact info", () => {
  assert.match(profile.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  assert.ok(profile.github.startsWith("https://github.com/"));
  assert.ok(profile.website.startsWith("https://"));
  assert.equal(profile.resumeUrl, "/resume.pdf");
});

test("experiences and projects have unique IDs and non-empty domains", () => {
  const expIds = new Set(experiences.map((e) => e.id));
  assert.equal(expIds.size, experiences.length);
  assert.ok(experiences.some((e) => e.status === "ACTIVE"));

  const projIds = new Set(projects.map((p) => p.id));
  assert.equal(projIds.size, projects.length);
  for (const project of projects) {
    assert.ok(Array.isArray(project.domains) && project.domains.length > 0);
    assert.ok(project.tech.length > 0);
  }
});

test("skills and metrics match expected bounds", () => {
  assert.ok(skills.length >= 4);
  for (const group of skills) {
    for (const item of group.items) {
      assert.ok(item.level >= 1 && item.level <= 100);
    }
  }
  assert.equal(metrics.length, 4);
});

test("transformGitHubData filters forks/archived, caps 6 repos, and projects 7 fields", () => {
  const sampleRepos = [
    { id: 1, name: "forked", html_url: "u", description: null, stargazers_count: 99, forks_count: 0, language: "Go", fork: true, owner: { login: "x" } },
    { id: 2, name: "old", html_url: "u", description: null, stargazers_count: 50, forks_count: 0, language: "Ruby", fork: false, archived: true },
    ...Array.from({ length: 7 }, (_, i) => ({
      id: i + 10,
      name: `repo-${i}`,
      description: `desc-${i}`,
      html_url: `https://github.com/u/repo-${i}`,
      stargazers_count: i + 1,
      forks_count: 1,
      language: i < 5 ? "TypeScript" : i === 5 ? "Python" : null,
      fork: false,
      owner: { login: "harsh" },
      license: { key: "mit" },
    })),
  ];

  const payload = transformGitHubData({ public_repos: 9, followers: 4 }, sampleRepos);
  assert.equal(payload.user.public_repos, 9);
  assert.equal(payload.user.followers, 4);
  assert.equal(payload.user.totalStars, 28);
  assert.equal(payload.user.languageCount, 2);
  assert.equal(payload.languages[0].name, "TypeScript");
  assert.equal(payload.repos.length, 6);
  assert.deepEqual(Object.keys(payload.repos[0]).sort(), [
    "description",
    "forks_count",
    "html_url",
    "id",
    "language",
    "name",
    "stargazers_count",
  ]);

  const emptyPayload = transformGitHubData({}, null);
  assert.equal(emptyPayload.repos.length, 0);
  assert.equal(emptyPayload.languages.length, 0);
});

test("profile status reflects remote and freelance availability", () => {
  assert.match(profile.status, /remote/i);
  assert.match(profile.status, /freelance/i);
});
