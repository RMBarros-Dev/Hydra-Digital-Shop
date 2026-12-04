# Engineering governance — proposal

Status: draft; no settings activated. Default branch: `main`. Use short-lived branches, conventional commits, PRs and manual squash merges. No force pushes or deletion of the default branch. Zero mandatory external approvals for a solo maintainer; document review and resolve discussions. Verify actual check contexts and GitHub App identity before enabling the draft ruleset. Never bypass failed checks.

## Release policy

SemVer MAJOR (breaking public contract), MINOR (compatible functionality), PATCH (compatible fixes). Candidate `v0.9.0-beta.1` is provisional: inspect existing tags and manifests first. Keep CHANGELOG Unreleased until approved; tag the verified default-branch commit only after post-merge checks. Publish release notes manually; rollback via revert and a new patch, never rewrite tags.

## Workflows

- CI: build/test or quality checks.
- CodeQL: static analysis; review alerts separately.
- Dependency audit: fail on reported vulnerabilities or scan errors; NuGet includes transitive dependencies and npm audit gates low or higher.
- Metrics runtime validation: live read-only API generation and fixture idempotence.
- Repository engineering metrics: weekly Monday 04:17 UTC or manual dispatch on default branch only; opens a PR, never merges or pushes to default. Configure a narrowly scoped fine-grained token or GitHub App token as METRICS_PR_TOKEN (contents and pull requests write, metadata read); ordinary GITHUB_TOKEN PR events may not trigger checks. No secret is configured by this change. Existing open metrics PRs are left for review. Test publishing only after authorization.
- Router regression: Chromium on Ubuntu 24.04, simulated checkout; not production payment validation.

## Proposed required checks

- Build .NET solution and validate frontend
- Analyze csharp
- Analyze javascript-typescript
- audit
- nuget
- browser
- validate

Draft JSON is not applied. Verify check names, alert dashboards, tags, token permissions and post-merge CI before activation/release.
