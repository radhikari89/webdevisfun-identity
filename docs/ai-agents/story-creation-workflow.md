# Story Creation Workflow

Use this workflow when converting owner vision, architecture decisions, or follow-up ideas into GitHub issues for `webdevisfun-identity`.

## Inputs

Read the relevant docs before creating stories:

- [Golden Rules](golden-rules.md)
- [Multi-Agent Coordination](multi-agent-coordination.md)
- [Branch Naming](branch-naming.md)
- architecture decisions under `docs/architecture/decisions/**`
- planning docs under `docs/architecture/planning/**`
- existing GitHub epics and Project 3 status

## Story Shape

Each non-epic issue should include:

```markdown
## Summary

## Parent Epic

## User Story

As a <user type>,
I want <capability>,
so that <outcome>.

## Acceptance Criteria

## Technical Notes

## Suggested Agent

## Dependencies

## Verification
```

Every non-epic issue must name a parent epic in `Parent Epic`.

The parent epic must also list the story in its `Child Issues` checklist.

## Discovery Versus Build

Create discovery stories when the answer is not known yet.

Use discovery for:

- Auth0 or OIDC decisions that affect multiple stories
- security-sensitive redirect, token, or identity-boundary choices
- deployment topology and cost choices
- consumer-app contracts
- unclear data ownership

Use build stories when expected behavior is clear enough to implement and verify.

## Project Placement

Create identity app delivery stories in:

- repository: `radhikari89/webdevisfun-identity`
- project: [Shared Identity App Project 3](https://github.com/users/radhikari89/projects/3)

Create hub-owned coordination work in `radhikari89/codex-demo` only when the change belongs to the main hub.

## Labels

Apply labels for routing, not project movement:

- `type:*` for issue shape
- `agent:*` for likely owner
- `area:*` for affected system area
- `risk:*` for review concerns
- `status:*` for readiness or blockage

After creating an issue, add it to Project 3 and set `Workflow Status` to `Backlog` or `Ready`.

## Quality Bar

Stories are ready when:

- the owner value is clear
- acceptance criteria are testable
- dependencies are explicit
- the parent epic relationship is visible both ways
- the suggested agent and write scope are obvious
- verification is possible without relying on chat history
