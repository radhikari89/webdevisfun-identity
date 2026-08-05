# Multi-Agent Coordination

Use this workflow when one GitHub story needs more than one agent.

The goal is to keep each agent narrow, auditable, and easy to review.

## Activation Rule

Start from a GitHub story in `radhikari89/webdevisfun-identity`.

Before any agent edits files, complete the project and branch start checklist:

1. Identify the GitHub story that owns the work.
2. Confirm the story has a `Parent Epic` section unless the issue itself is an epic.
3. Confirm the parent epic lists the story in its `Child Issues` checklist.
4. Confirm the story is in [Project 3](https://github.com/users/radhikari89/projects/3).
5. Set Project 3 `Workflow Status` to `In Progress`.
6. Create or switch to a branch that follows [Branch Naming](branch-naming.md).
7. Add an issue comment naming the active agent, Project Status, branch, and scope.

Use Project 3 for delivery stories in this repo. Use the hub project only for hub-owned coordination issues that link to this app.

If a story is missing a parent epic, add or identify the parent epic before starting work. If the parent epic is missing the child story, update the epic before starting work. If a story is missing from Project 3, add it before starting work.

## Project Board Sync

GitHub issue labels and GitHub Project Status are separate. A `status:*` label helps with routing, but it does not move the card on the project board.

Use this Project 3 `Workflow Status` mapping:

| Work State | Project Status | Label Guidance |
| --- | --- | --- |
| New idea or unprioritized work | `Backlog` | Use the relevant `type:*`, `agent:*`, and `area:*` labels. |
| Ready for an agent but not started | `Ready` | Use `status:needs-product`, `status:ready-for-architecture`, or `status:ready-for-build` as appropriate. |
| Agent is actively working | `In Progress` | Comment with active agent, branch, and scope. |
| Pull request or owner review is needed | `Review` | Link the PR and summarize verification. |
| Verification is active | `Testing` | Use when QA or deployed smoke testing is the current blocker. |
| Work is completed or merged | `Done` | Close the issue or comment why it remains open. |
| Work cannot proceed | `Blocked` | Add `status:blocked` and state the decision needed. |

Minimum sync points:

- Start work: add to Project 3 if missing and set `Workflow Status` to `In Progress`.
- Open PR or request review: set `Workflow Status` to `Review`.
- Start QA-only validation: set `Workflow Status` to `Testing`.
- Complete merged work: set `Workflow Status` to `Done`.
- Hit a blocker: set `Workflow Status` to `Blocked`, add `status:blocked`, and comment with the blocker.

Do not move a story to `Done` before its PR is merged.

If GitHub CLI or permissions cannot update Project Status, the agent must say so in the issue comment and final handoff.

## Parallel Work

Agents can run in parallel when:

- dependencies are satisfied
- write scopes do not overlap
- an agreed contract exists for shared boundaries
- one integration owner is named if shared files must change

If write scopes overlap, serialize the tasks or assign one integration owner.

Use separate worktrees or clones for parallel work. Do not have multiple agents mutate the same checkout from different branches.

## Default Write Scopes

| Agent | Default Write Scope |
| --- | --- |
| Product Analyst | feature/story docs, issue text, acceptance criteria |
| Solution Architect | `docs/architecture/**`, contracts, decisions, sequencing |
| Orchestrator | `docs/ai-agents/**`, issue/project sync, story/task breakdown |
| UI Agent | Angular app files after bootstrap, UI docs |
| DevOps Agent | `.github/workflows/**`, deployment docs, hosting config |
| QA Agent | test plans, verification reports, test harnesses |
| Security Reviewer | security review docs, threat models, policy recommendations |
| Release Manager | release notes, deployment checklist, rollback notes |

## Handoff Contract

Every PR handoff should include:

```yaml
implementation_summary:
  files_changed:
    - path:
      reason:
  tests_added:
    - name:
      command:
  manual_verification:
    - step:
      result:
  known_gaps:
    - gap:
      follow_up:
  tracking:
    issue:
    branch:
    pull_request:
    project_status:
```

## Label Usage

Use labels to communicate routing and state:

- `agent:*` labels identify the next specialist agent.
- `area:*` labels identify the affected system area.
- `risk:*` labels identify cross-cutting review concerns.
- `status:*` labels identify current workflow state.
- `type:*` labels identify issue shape.

Labels do not replace Project 3 `Workflow Status`.
