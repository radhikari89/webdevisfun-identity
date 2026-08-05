# Branch Naming

Use branch names that make the work type, GitHub issue, and intent clear.

## Format

```text
<type>/<issue-number>-<short-kebab-summary>
```

Examples:

```text
feature/11-auth0-login-flow
docs/6-identity-repo-workflow
task/7-angular-bootstrap
fix/12-profile-claim-display
chore/17-ci-pipeline
spike/15-url-topology
```

## Branch Types

| Type | Use For |
| --- | --- |
| `feature/` | User-facing feature work or feature-level planning. |
| `task/` | Scoped implementation or agent task under a larger feature. |
| `docs/` | Documentation-only changes. |
| `fix/` | Bug fixes. |
| `chore/` | Repo maintenance, labels, workflows, or cleanup. |
| `spike/` | Time-boxed discovery or experiments. |
| `release/` | Release preparation or deployment coordination. |
| `hotfix/` | Urgent production fixes. |

## Rules

- Include the GitHub issue number once an issue exists.
- Use lowercase kebab-case.
- Keep names short enough to scan in GitHub, ideally under 50 characters.
- Name the artifact or outcome, not the agent or person doing the work.
- Use `spike/` for discovery work that may not ship product changes.
- Use `docs/` when the pull request only changes documentation.
- Create or switch to the correctly named branch before editing files.
- Comment on the GitHub issue with the active branch name when work starts.
- Delete merged branches after the pull request is merged.

## Start-Work Checklist

Before editing files:

1. Identify the GitHub issue in `radhikari89/webdevisfun-identity`.
2. Confirm the issue is in [Project 3](https://github.com/users/radhikari89/projects/3).
3. Set Project 3 `Workflow Status` to `In Progress`.
4. Create or switch to the branch using this naming convention.
5. Comment on the issue with active agent, Project Status, branch, and scope.

Example issue comment:

```text
Agent active on this story.

Project Status: In Progress
Branch: docs/6-identity-repo-workflow
Scope: document repo workflow rules, branch naming, PR handoff, and issue templates.
```

## Parallel Worktrees

Use separate local directories for parallel identity and hub work. Do not run multiple agents against the same local checkout when their branches or write scopes may collide.

Recommended identity checkout:

```text
C:\Users\sendd\dev\AI\webdevisfun-identity
```

Recommended hub checkout:

```text
C:\Users\sendd\dev\codex-demo
```
