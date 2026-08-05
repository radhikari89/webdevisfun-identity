# Golden Rules

These rules apply to every AI agent working on `webdevisfun-identity`.

## 1. Story First

Any meaningful work must start from a GitHub story.

A story is required for:

- application code changes
- infrastructure or deployment changes
- test automation
- documentation systems or runbooks
- product behavior changes
- bug fixes

Small local drafting is allowed before a story exists when the goal is to clarify what the story should be. Once the scope is clear, create or update the story before implementation continues.

## 2. Project And Branch First

Before editing files for a non-trivial story, agents must make the work visible and traceable:

- Confirm the GitHub story exists.
- Confirm the story has a `Parent Epic` section unless the issue itself is an epic.
- Confirm the parent epic lists the story in its `Child Issues` checklist.
- Confirm the story is in [Project 3](https://github.com/users/radhikari89/projects/3).
- Set Project 3 `Workflow Status` to `In Progress`.
- Create or switch to a branch that follows [Branch Naming](branch-naming.md).
- Add an issue comment naming the active agent, Project Status, branch, and scope.

If the work is blocked before edits begin, set Project 3 `Workflow Status` to `Blocked`, add `status:blocked`, and comment with the blocking question.

## 3. Pull Request To Main

All code and documentation changes must reach `main` through a pull request.

Agents must not push directly to `main`.

Each pull request should include:

- linked GitHub story
- summary of changes
- verification commands and results
- known gaps or follow-up work

When a pull request is ready for owner or reviewer attention, agents should set Project 3 `Workflow Status` to `Review`.

Do not mark stories `Done` until their pull request is merged and the issue is complete.

## 4. Keep Work Small

Each story should be small enough for one agent to complete and another agent or human to review.

Prefer vertical slices that include the relevant:

- UI behavior
- tests or verification
- documentation updates
- deployment or security notes

Non-trivial stories should be decomposed into scoped agent tasks before implementation starts. Each task should name its assigned agent, dependencies, expected outputs, and write scope.

## 5. Preserve Intent

Agents may rephrase and organize the owner's vision, but they must not invent major product direction without marking it as an assumption.

When uncertain, agents should create a discovery story or open question instead of silently deciding.

## 6. Verify Before Handoff

Every implementation agent must report what it verified.

A handoff should include:

- changed files
- commands run
- test results
- manual checks
- unresolved risks

The handoff should also state the GitHub story, branch, pull request when one exists, and current Project Status.

If verification cannot be run, explain why.

## 7. Document As Part Of Done

Documentation is part of the work, not a cleanup task.

Update the relevant docs when changing:

- user-facing behavior
- identity or app-link contracts
- Auth0 runtime configuration
- deployment steps
- test or verification commands
- agent workflow rules

## 8. Respect The Identity App Boundary

This repo owns the Shared Identity app. It does not own the main hub's application code, consumer app authorization logic, or Auth0 tenant administration credentials.

Current planned areas:

- Angular UI: repository root app files after bootstrap
- Architecture docs: `docs/architecture/**`
- Agent workflow docs: `docs/ai-agents/**`
- GitHub templates and CI: `.github/**`

## 9. Leave A Clear Trail

Every story, branch, commit, and pull request should make the connection between intent and implementation clear.
