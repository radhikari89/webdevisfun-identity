import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { RUNTIME_CONFIG, RuntimeConfig } from './config/runtime-config';

export const appConfig = (runtimeConfig: RuntimeConfig): ApplicationConfig => ({
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    {
      provide: RUNTIME_CONFIG,
      useValue: runtimeConfig,
    },
  ],
});
