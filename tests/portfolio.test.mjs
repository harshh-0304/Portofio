import test from "node:test";
import assert from "node:assert/strict";
import {
  profile,
  experiences,
  projects,
  skills,
  metrics,
} from "../src/lib/data.ts";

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
