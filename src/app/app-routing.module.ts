import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';
import {HomeComponent} from './core/home/home.component';
import {BadRequestComponent} from './core/badrequest/badrequest.component';
import { environment } from '../environments/environment';
import { MODULE_ANAGRAFICA, MODULE_CONFIGURAZIONE } from './app-modules';
import { AutoLoginAllRoutesGuard } from 'angular-auth-oidc-client';
import { ServizioNonDisponibileComponent } from './core/backend-status/servizio-non-disponibile.component';
import { SERVIZIO_NON_DISPONIBILE } from './core/backend-status/backend-status.service';


const appRoutes: Routes = [

  { path: 'bad-request', component: BadRequestComponent },
  { path: SERVIZIO_NON_DISPONIBILE, component: ServizioNonDisponibileComponent },
  { 
    path: '', 
    component: HomeComponent,
    canActivate: (environment.oidc.enable === 'true')?[AutoLoginAllRoutesGuard]:[] 
  },
  { path: MODULE_ANAGRAFICA, loadChildren: () => import('./+anagrafica/anagrafica.module').then(m => m.AnagraficaModule)},
  { path: MODULE_CONFIGURAZIONE, loadChildren: () => import('./+configurazione/configurazione.module').then(m => m.ConfigurazioneModule)}

];

@NgModule({
  imports: [
    // RouterModule.forRoot(appRoutes, {preloadingStrategy: PreloadAllModules})
    RouterModule.forRoot(appRoutes)
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {

}
