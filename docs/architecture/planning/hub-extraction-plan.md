# Hub Extraction Plan

Status: Draft for story [#5](https://github.com/radhikari89/webdevisfun-identity/issues/5)

Source reference: [`radhikari89/codex-demo`](https://github.com/radhikari89/codex-demo)

## Purpose

Define what the identity app should adapt from the main hub and what it should leave behind.

The goal is to reuse proven Auth0, runtime-config, routing, and testing patterns without inheriting hub-specific pages, API contracts, database assumptions, or temporary legacy auth code.

## Target Architecture

- Independent Angular SPA.
- Latest stable Angular major at bootstrap time, with matching Angular CLI/Core versions and compatible TypeScript, Node.js, and RxJS versions.
- `@auth0/auth0-angular` package version selected during bootstrap based on compatibility with the chosen Angular major.
- Auth0/OIDC login with authorization code plus PKCE.
- Public runtime config for non-secret Auth0 values.
- Protected account routes based on Auth0 session state.
- Account UI derived from trusted claims.
- Connected-app directory from app-owned static or runtime config.
- No backend or database in the MVP.

## Source Inventory

| Hub Area | Source Pattern | Identity App Treatment |
| --- | --- | --- |
| Auth0 provider decision | `docs/architecture/decisions/ADR-0002-authentication-strategy.md` | Adapt as identity app ADR-0001 with narrower app boundary. |
| Auth0 configuration notes | `docs/architecture/knowledge/security-and-auth/auth0-oidc-configuration.md` | Adapt terminology and environment model; use identity app callback/logout URLs. |
| Auth provider notes | `docs/architecture/knowledge/security-and-auth/auth-provider-notes.md` | Reference concepts; do not duplicate the whole knowledge base unless needed. |
| Angular Auth0 service | `ui/src/app/auth/*` | Adapt login/logout/session/guard patterns after Angular app bootstrap. |
| Runtime config | `ui/public/app-config*.json` and startup config loader | Adapt; keep values public and environment-specific. |
| Protected routing | `ui/src/app/app.routes.ts` and auth guard usage | Adapt for `/account`, `/apps`, and `/settings`. |
| Login page | `ui/src/app/pages/login-page/*` | Rewrite for identity app language and layout. |
| Current user API | `/api/v1/auth/me` and backend profile mapping | Exclude from MVP; revisit only if a backend is added. |
| User CRUD and database | `services/userservice` user/profile persistence | Exclude from MVP. App-specific backends keep their own authorization data. |
| Temporary password bridge | Any old passwordHash or local mock auth behavior | Exclude. Do not recreate first-party password handling. |
| Hub navigation/dashboard | Hub pages and prototype navigation | Exclude. Identity app gets its own account shell and connected-app launcher. |
| Backend JWT resource server | Spring Boot security configuration | Exclude from UI MVP; useful reference if an identity backend is added later. |
| Auth smoke tests | Auth0 smoke-test runbook and UI patterns | Adapt to identity app login, callback, logout, and protected-route smoke tests. |

## Target Files To Create

| Target Area | Likely Files |
| --- | --- |
| Angular app bootstrap | `package.json`, Angular workspace files, `src/main.ts`, `src/app/app.routes.ts` |
| Auth integration | `src/app/auth/auth.service.ts`, `src/app/auth/auth.guard.ts`, callback handling |
| Runtime config | `public/app-config.local.json`, `public/app-config.prod.json`, `public/app-config.json` |
| Account UI | `src/app/pages/account-*`, `src/app/pages/connected-apps-*`, `src/app/pages/settings-*` |
| Local docs | `README.md`, `docs/architecture/*`, deployment runbooks |
| Tests | unit/component tests for auth shell and route behavior; smoke tests after app bootstrap |

## Backend And Database Criteria

Do not add a backend or database for the MVP just to mirror the hub.

Add an identity backend only when one of these becomes real:

- Store app-owned account metadata that should not live in Auth0.
- Manage access requests or app assignments across independent apps.
- Produce an auditable identity/account activity trail.
- Call Auth0 Management API from a trusted server.
- Enforce server-side authorization for identity-owned resources.

Add an identity database only after the backend has durable app-owned data to store.

## Environment And Domain Assumptions

- Local app origin is expected to be an Angular dev origin such as `http://localhost:4200` or another configured local port.
- Production origin is decided in the deployment story.
- Auth0 application settings must list every real callback, logout, web origin, and CORS origin.
- Keep domain names configurable until deployment topology is accepted.

## Verification For This Plan

- ADR exists for identity app architecture and Auth0 responsibility boundaries.
- This inventory maps hub source patterns to target identity app choices.
- The plan explicitly excludes hub-only user APIs, database behavior, temporary password flows, and hub navigation.
- The next build stories can start without re-deciding provider, app boundary, or extraction scope.
