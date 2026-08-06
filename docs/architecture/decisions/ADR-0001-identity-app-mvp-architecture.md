# ADR-0001: Identity App MVP Architecture

Status: Accepted

Related story: [#5 Define Identity app MVP architecture and hub extraction plan](https://github.com/radhikari89/webdevisfun-identity/issues/5)

Related hub decision: [codex-demo ADR-0002 Authentication Strategy](https://github.com/radhikari89/codex-demo/blob/main/docs/architecture/decisions/ADR-0002-authentication-strategy.md)

## Context

`webdevisfun-identity` is a shared identity and account-facing application for the webdevisfun app family. The main hub already selected Auth0/OIDC as the first real login provider. This app should reuse that direction without becoming a copy of the hub.

The identity app must support current account workflows and future independent apps, while staying portable to a different domain or umbrella brand later.

## Decision

Build the MVP as an independent Angular single-page application that uses Auth0 Universal Login through OIDC.

Auth0 remains the identity provider and login authority. The identity app owns the account-facing UI experience, not credentials or password storage.

Initial MVP boundary:

- UI-only Angular SPA.
- No backend service.
- No identity database.
- No first-party password handling.
- No custom OAuth/OIDC provider.
- Runtime Auth0 configuration served as public, non-secret browser config.
- User identity is represented by trusted OIDC claims, especially issuer and subject.

Add a dedicated backend only when the app needs server-side account workflows such as access requests, audit trails, app assignment state, or account metadata that should not live in Auth0.

Add a database only when the app owns identity/account metadata that cannot be derived from Auth0 claims or static app configuration.

## Responsibilities

| Responsibility | Owner |
| --- | --- |
| Hosted login, signup, logout session, credentials, MFA, social connections | Auth0 |
| OIDC authorization code with PKCE flow | Auth0 plus Angular Auth0 SDK |
| Account shell, profile display, connected apps, account navigation | Identity app |
| Stable user identity key | Auth0 issuer plus subject |
| App-specific authorization enforcement | Each consuming app backend |
| Future shared account metadata, audit, access requests | Identity app backend, if added |

## Initial Routes

| Route | Purpose |
| --- | --- |
| `/` | Account home or redirect to account overview. |
| `/login` | Starts Auth0 Universal Login. |
| `/callback` | Handles Auth0 redirect after login. |
| `/account` | Protected account overview from trusted claims. |
| `/apps` | Protected connected applications directory. |
| `/settings` | Protected account settings and Auth0 handoff area. |

## Runtime Configuration

The Angular app should load environment-specific, non-secret Auth0 values at runtime:

| Value | Purpose |
| --- | --- |
| Auth0 domain | Tenant domain used to start login and discover OIDC metadata. |
| SPA client ID | Public Auth0 application identifier. |
| API audience | Optional audience for future API tokens. |
| Redirect URI | Full callback URL for the active environment. |
| Logout return URL | Full post-logout URL for the active environment. |
| Connected apps | List of apps shown in the identity launcher. |

Browser config is public by design. Do not put client secrets, management API tokens, private keys, or tenant admin credentials in the identity app.

## Multi-App SSO Model

The Shared Identity app should use the same Auth0 tenant or security profile as the other webdevisfun apps so users can get single sign-on across apps.

SSO is created by the shared Auth0 tenant session, not by sharing one SPA client ID or one API audience.

| Auth0 Concept | Meaning For This App Family |
| --- | --- |
| Auth0 tenant/domain | Shared identity home. This gives Auth0 one browser login session for SSO across apps. |
| Issuer URI | Trusted token issuer derived from the tenant domain. Backends validate this value. |
| SPA client ID | App-specific browser application registration. The Shared Identity app should have its own client ID. |
| Audience | API/resource identifier. It says which backend API an access token is meant for, not which apps belong to the same SSO group. |

Expected cross-app login behavior:

1. The user signs in to one app, such as the hub.
2. The user opens another app, such as the Shared Identity app.
3. The second app starts its own OIDC login flow with its own Auth0 SPA client.
4. Auth0 sees the existing tenant session.
5. Auth0 redirects the user back to the second app without asking for credentials again, unless session policy, expiration, MFA, or consent requires it.

Example configuration shape:

| App | Tenant / Issuer | SPA Client ID | Audience |
| --- | --- | --- | --- |
| Hub | Same shared Auth0 tenant | `hub-spa-client-id` | `urn:webdevisfun:hub-api` |
| Shared Identity | Same shared Auth0 tenant | `identity-spa-client-id` | None for UI-only MVP, or `urn:webdevisfun:identity-api` later |
| Future app | Same shared Auth0 tenant | app-specific client ID | app-specific API audience when it has a backend |

Multiple apps may request the same audience only when they intentionally call the same backend API with the same authorization boundary. The default is shared tenant/issuer for SSO, separate SPA client IDs per app, and app-specific audiences per backend API.

## Package And Implementation Strategy

- Use the latest stable Angular major available at bootstrap time, with matching Angular CLI/Core versions.
- Use the TypeScript, Node.js, and RxJS versions supported by the official Angular compatibility table for that Angular major.
- Use `@auth0/auth0-angular` `2.9.x` for Auth0 SPA integration unless the bootstrap story finds a compatibility reason to upgrade.
- Adapt the hub Auth0 runtime-config pattern instead of hardcoding environment values into source.
- Use the Auth0 Angular SDK for login, callback, session state, route protection, and logout.
- Keep Auth0 token cache in memory unless a later security decision accepts a different browser-session tradeoff.
- Keep identity UI independent from hub navigation and hub API contracts.

## Deployment Assumptions

- The app deploys independently from the main hub.
- Static hosting is sufficient for the MVP.
- The public URL is decided by the deployment discovery story, not this ADR.
- Auth0 allowed callback, logout, web-origin, and CORS settings must include each real environment origin.

## Consequences

- The identity app can start quickly by adapting proven hub Auth0 patterns.
- The app avoids unnecessary backend and database scope until a real account workflow needs them.
- Consuming apps must still enforce authorization in their own backend or resource layer.
- The stable cross-app identity key is issuer plus subject, not email alone.

## Follow-Up Work

- Bootstrap the Angular SPA and local developer experience.
- Add runtime Auth0 configuration and connected-app configuration.
- Implement Auth0 login, callback, protected routes, and logout.
- Build account overview, connected apps, and settings handoff screens.
- Define the consuming-app identity contract before hub integration.
