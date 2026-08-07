import { InjectionToken } from '@angular/core';

export interface Auth0RuntimeConfig {
  domain: string;
  clientId: string;
  audience: string;
  redirectUri: string;
  logoutReturnTo: string;
}

export interface AppRoutesConfig {
  homePath: string;
  loginCallbackPath: string;
  postLogoutPath: string;
}

export interface ConnectedAppConfig {
  id: string;
  name: string;
  description: string;
  url: string;
  enabled: boolean;
}

export interface RuntimeConfig {
  app: {
    publicUrl: string;
    environmentName: string;
  };
  auth0: Auth0RuntimeConfig;
  routes: AppRoutesConfig;
  connectedApps: ConnectedAppConfig[];
  loadError?: string;
}

export const RUNTIME_CONFIG = new InjectionToken<RuntimeConfig>('RUNTIME_CONFIG');

const defaultConfig: RuntimeConfig = {
  app: {
    publicUrl: '',
    environmentName: 'unconfigured',
  },
  auth0: {
    domain: '',
    clientId: '',
    audience: '',
    redirectUri: '',
    logoutReturnTo: '',
  },
  routes: {
    homePath: '/',
    loginCallbackPath: '/callback',
    postLogoutPath: '/',
  },
  connectedApps: [],
};

export async function loadRuntimeConfig(configUrl = '/app-config.json'): Promise<RuntimeConfig> {
  try {
    const response = await fetch(configUrl, {
      cache: 'no-cache',
    });

    if (!response.ok) {
      return withLoadError(`Runtime config request failed with HTTP ${response.status}.`);
    }

    const loadedConfig = (await response.json()) as Partial<RuntimeConfig>;
    return normalizeRuntimeConfig(loadedConfig);
  } catch {
    return withLoadError('Runtime config could not be loaded.');
  }
}

export function normalizeRuntimeConfig(config: Partial<RuntimeConfig>): RuntimeConfig {
  const normalizedConfig: RuntimeConfig = {
    app: {
      ...defaultConfig.app,
      ...config.app,
    },
    auth0: {
      ...defaultConfig.auth0,
      ...config.auth0,
    },
    routes: {
      ...defaultConfig.routes,
      ...config.routes,
    },
    connectedApps: Array.isArray(config.connectedApps) ? config.connectedApps : [],
  };

  const missingFields = requiredConfigFields(normalizedConfig);

  if (missingFields.length > 0) {
    return {
      ...normalizedConfig,
      loadError: `Runtime config is missing: ${missingFields.join(', ')}.`,
    };
  }

  return normalizedConfig;
}

function withLoadError(loadError: string): RuntimeConfig {
  return {
    ...defaultConfig,
    loadError,
  };
}

function requiredConfigFields(config: RuntimeConfig): string[] {
  const missingFields: string[] = [];

  if (!isConfiguredValue(config.app.publicUrl)) {
    missingFields.push('app.publicUrl');
  }

  if (!isConfiguredValue(config.auth0.domain)) {
    missingFields.push('auth0.domain');
  }

  if (!isConfiguredValue(config.auth0.clientId)) {
    missingFields.push('auth0.clientId');
  }

  if (!isConfiguredValue(config.auth0.redirectUri)) {
    missingFields.push('auth0.redirectUri');
  }

  if (!isConfiguredValue(config.auth0.logoutReturnTo)) {
    missingFields.push('auth0.logoutReturnTo');
  }

  return missingFields;
}

function isConfiguredValue(value: string): boolean {
  const normalizedValue = value.trim();

  return normalizedValue.length > 0 && !normalizedValue.startsWith('replace-with-');
}
