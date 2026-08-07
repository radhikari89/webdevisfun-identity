import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { RUNTIME_CONFIG, RuntimeConfig } from './config/runtime-config';

const testRuntimeConfig: RuntimeConfig = {
  app: {
    publicUrl: 'http://localhost:4200',
    environmentName: 'test',
  },
  auth0: {
    domain: 'test.auth0.com',
    clientId: 'test-client-id',
    audience: 'urn:webdevisfun:identity-api',
    redirectUri: 'http://localhost:4200/callback',
    logoutReturnTo: 'http://localhost:4200',
  },
  routes: {
    homePath: '/',
    loginCallbackPath: '/callback',
    postLogoutPath: '/',
  },
  connectedApps: [],
};

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter([]),
        {
          provide: RUNTIME_CONFIG,
          useValue: testRuntimeConfig,
        },
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the identity shell navigation', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.brand')?.textContent).toContain('Web Dev Is Fun');
    expect(compiled.querySelector('nav')?.textContent).toContain('Overview');
  });
});
