import {NgModule} from '@angular/core';
import {HomeComponent} from './home/home.component';
import {AppRoutingModule} from '../app-routing.module';
import {PwaInstallBannerComponent} from './pwa/pwa-install-banner.component';
import {SharedModule} from '../shared/shared.module';
import {ApiMessageService} from './api-message.service';
import {BadRequestComponent} from './badrequest/badrequest.component';
import {ConfigService} from './config.service';
import {NavigationService} from './navigation.service';
import {AuthModule} from '../auth/auth.module';
import {MenuService} from './header/menu.service';


/**
 * Nel core module inserisco tutti i components necessari all'avvio dell'applicazione.
 * Esempio Pagina Iniziale ed Header.
 * Deve essere importato esclusivamente da AppModule.
 *
 * Questo modulo inoltre fornisce l'istanza di tutti quei servizi singleton necessari all'applicazione
 * Esempio: notificationService, apiMessageService.
 */
@NgModule({

  declarations: [
    HomeComponent,
    BadRequestComponent
  ],

  imports: [
    AppRoutingModule,
    SharedModule,                       // Componenti condivisi da tutta l'applicazione (ex. Tags).
    AuthModule,
    PwaInstallBannerComponent,
  ],

  exports: [
    AuthModule,
    SharedModule,

    HomeComponent,
    BadRequestComponent
  ],

  providers: [
    // Capire il discorso del root-injector e child-injector.
    ApiMessageService,
    ConfigService,
    NavigationService,
    MenuService
  ]
})
export class CoreModule {}
