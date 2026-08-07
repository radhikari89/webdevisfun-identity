# webdevisfun-identity

Shared Identity app for webdevisfun independent apps.

## Purpose

This app owns shared identity and account-facing user experience that can be reused by future independent apps while Auth0 remains the identity provider and login authority.

The app is intended to support workflows such as profile/account entry points, connected-app visibility, logout/account settings navigation, and future access-request or role-management UX.

## Boundary

| Field | Value |
| --- | --- |
| App type | Independent UI-only app initially; backend/database added only when app-owned identity or account data is needed. |
| Repository | `radhikari89/webdevisfun-identity` |
| GitHub Project | `https://github.com/users/radhikari89/projects/3` |
| Identity source of truth | Auth0/OIDC tenant or security profile shared with other webdevisfun apps. |
| Database | None initially. Add a separate app-owned database only for identity/account metadata that should not live in Auth0. |
| Backend dependency | None initially. Add a dedicated backend only for server-side account workflows, app access, audit, or metadata. |
| Hub relationship | The hub may link users here for identity/account workflows, but this app owns its own backlog and delivery work. |
| Portability | Must remain portable to a different domain, brand, or umbrella later. |

## Identity Model

Auth0 is the source of truth for authentication and provider identity. Independent apps should map local users/resources by issuer and subject, not by email alone.

Recommended app-local identity fields:

- `auth_issuer`
- `auth_subject`
- optional local user id
- optional app-specific role, preferences, and resource ownership

## Agent Workflow Notes

- [AI Agent Workflow](docs/ai-agents/README.md)
- [Golden Rules](docs/ai-agents/golden-rules.md)
- [Branch Naming](docs/ai-agents/branch-naming.md)
- [Multi-Agent Coordination](docs/ai-agents/multi-agent-coordination.md)
- [Story Creation Workflow](docs/ai-agents/story-creation-workflow.md)

## Initial Local Run

The app is bootstrapped as a strict Angular SPA.

Prerequisites:

- Node.js `22.22.3` or newer in the Angular-supported range.
- npm `10.9.4` or newer.

Commands:

```powershell
npm install
npm start
npm run build
npm run test:ci
```

## Runtime Configuration

The Angular app loads non-secret runtime values from `public/app-config.json` before bootstrap. This keeps one build artifact portable across local and deployed environments.

Source examples:

- `public/app-config.local.json`
- `public/app-config.prod.json`

Active local file:

- `public/app-config.json`

Runtime config includes:

- Auth0 domain
- Identity SPA client ID
- API audience when this app has a backend
- callback and logout URLs
- public app URL
- connected app launcher entries

These values are public browser configuration. Do not put Auth0 client secrets, management API tokens, private keys, tenant admin credentials, or AWS credentials in these files.

Placeholder values that start with `replace-with-` are treated as missing and shown in the app as a runtime configuration warning.

## Initial Verification Checklist

- [ ] Auth0 remains the login authority.
- [ ] No custom OAuth/OIDC provider is introduced.
- [ ] Identity/account UI can run independently from the hub.
- [ ] Identity/account UI can be deployed independently from the hub.
- [ ] Future backend, if added, validates Auth0-issued tokens independently.
- [ ] Future database, if added, is owned by this app.

## Project Workflow

Delivery stories for this app should be tracked in the dedicated project board:

- `https://github.com/users/radhikari89/projects/3`

The original hub coordination epic is:

- `https://github.com/radhikari89/codex-demo/issues/78`

## Architecture Notes

- [ADR-0001: Identity App MVP Architecture](docs/architecture/decisions/ADR-0001-identity-app-mvp-architecture.md)
- [Hub Extraction Plan](docs/architecture/planning/hub-extraction-plan.md)
