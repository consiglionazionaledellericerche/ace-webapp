import { BrowserModule } from '@angular/platform-browser';
import { ErrorHandler, Injector, LOCALE_ID, NgModule, isDevMode, provideZoneChangeDetection } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localeIt from '@angular/common/locales/it';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ServiceWorkerModule } from '@angular/service-worker';
import { PwaUpdateToastComponent } from './core/pwa/pwa-update-toast.component';
import { BackendStatusInterceptor } from './core/backend-status/backend-status.interceptor';
import { TranslateModule } from '@ngx-translate/core';
import { AuthModule, LogLevel, OidcSecurityService } from 'angular-auth-oidc-client';
import { provideDesignAngularKit } from 'design-angular-kit';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { AuthInterceptor } from './auth/auth.interceptor';
import { ErrorHandlerInterceptor } from './auth/errorhandler.interceptor';
import { CoreModule } from './core/core.module';
import { GlobalErrorHandler } from './core/global-error-handler.service';
import { ApiMessageService } from './core/api-message.service';
import { mergedTranslateLoader } from './core/i18n-loader';
import { HeaderComponent } from './layout/header.component';
import { FooterComponent } from './layout/footer.component';
import { environment } from '../environments/environment';

registerLocaleData(localeIt);

/**
 * angular-auth-oidc-client vuole l'indirizzo del realm: se in env.js c'è l'URL completo della configurazione
 * (.../.well-known/openid-configuration) lo si riduce al realm.
 */
export function oidcAuthority(value: string): string {
  const authority = (value || '').trim().replace(/\/\.well-known\/openid-configuration\/?$/, '').replace(/\/$/, '');
  return authority || window.location.origin;
}

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AuthModule.forRoot({
      config: {
        authority: oidcAuthority(environment.oidc.authority),
        redirectUrl: environment.oidc.redirectUrl || window.location.origin,
        postLogoutRedirectUri: environment.oidc.postLogoutRedirectUri || window.location.origin,
        clientId: environment.oidc.clientId || 'clientId',
        scope: 'openid profile email offline_access',
        responseType: 'code',
        silentRenew: true,
        useRefreshToken: true,
        ignoreNonceAfterRefresh: true,
        autoUserInfo: false,
        disableIatOffsetValidation: true,
        // se lo scambio del codice fallisce la libreria naviga qui (il default '/unauthorized' non esiste):
        // la home, protetta da AutoLoginAllRoutesGuard, riavvia il login
        unauthorizedRoute: '/',
        forbiddenRoute: '/',
        logLevel: LogLevel.None,
      },
    }),
    TranslateModule,
    AppRoutingModule, // Routing
    CoreModule,       // Componenti moduli e servizi non Lazy
    HeaderComponent,
    FooterComponent,
    // PWA: cache dell'applicazione per l'installazione e l'avvio rapido (solo nelle build di produzione)
    ServiceWorkerModule.register('ngsw-worker.js', {
      enabled: !isDevMode(),
      registrationStrategy: 'registerWhenStable:30000'
    }),
    PwaUpdateToastComponent,
  ],
  providers: [
    // Il codice dell'applicazione aggiorna la vista dentro subscribe(): serve il change detection basato su zone.js
    // (da Angular 21 il default è zoneless).
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideHttpClient(withInterceptorsFromDi()),
    // design-angular-kit (Bootstrap Italia): font, animazioni e traduzioni del kit + dell'applicazione
    provideDesignAngularKit({ translateLoader: mergedTranslateLoader }),
    { provide: LOCALE_ID, useValue: 'it-IT' },
    { provide: ErrorHandler, useClass: GlobalErrorHandler },
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true, deps: [Injector, OidcSecurityService] },
    { provide: HTTP_INTERCEPTORS, useClass: ErrorHandlerInterceptor, multi: true, deps: [OidcSecurityService, ApiMessageService] },
    { provide: HTTP_INTERCEPTORS, useClass: BackendStatusInterceptor, multi: true, deps: [Injector] },
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
