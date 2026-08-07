import { Component, computed, inject } from '@angular/core';

import { RUNTIME_CONFIG } from '../../config/runtime-config';

@Component({
  selector: 'app-account-home',
  templateUrl: './account-home.html',
  styleUrl: './account-home.scss',
})
export class AccountHome {
  protected readonly runtimeConfig = inject(RUNTIME_CONFIG);
  protected readonly enabledConnectedApps = computed(() =>
    this.runtimeConfig.connectedApps.filter((app) => app.enabled),
  );
}
