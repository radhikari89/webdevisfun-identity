import { normalizeRuntimeConfig } from './runtime-config';

describe('runtime config', () => {
  it('marks required missing values as a visible load error', () => {
    const config = normalizeRuntimeConfig({});

    expect(config.loadError).toContain('app.publicUrl');
    expect(config.loadError).toContain('auth0.domain');
    expect(config.connectedApps).toEqual([]);
  });

  it('marks placeholder values as missing', () => {
    const config = normalizeRuntimeConfig({
      app: {
        publicUrl: 'http://localhost:4200',
        environmentName: 'local',
      },
      auth0: {
        domain: 'replace-with-local-auth0-domain',
        clientId: 'replace-with-local-client-id',
        audience: '',
        redirectUri: 'http://localhost:4200/callback',
        logoutReturnTo: 'http://localhost:4200',
      },
    });

    expect(config.loadError).toContain('auth0.domain');
    expect(config.loadError).toContain('auth0.clientId');
  });

  it('normalizes a complete runtime config', () => {
    const config = normalizeRuntimeConfig({
      app: {
        publicUrl: 'http://localhost:4200',
        environmentName: 'local',
      },
      auth0: {
        domain: 'webdevisfun-dev.us.auth0.com',
        clientId: 'local-client-id',
        audience: 'urn:webdevisfun:identity-api',
        redirectUri: 'http://localhost:4200/callback',
        logoutReturnTo: 'http://localhost:4200',
      },
      routes: {
        homePath: '/',
        loginCallbackPath: '/callback',
        postLogoutPath: '/',
      },
      connectedApps: [
        {
          id: 'hub',
          name: 'Main Hub',
          description: 'Main Web Dev Is Fun prototype hub.',
          url: 'http://localhost:4200',
          enabled: true,
        },
      ],
    });

    expect(config.loadError).toBeUndefined();
    expect(config.connectedApps[0].id).toBe('hub');
  });
});
