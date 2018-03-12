import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';
import {HomeComponent} from './core/home/home.component';
import {BadRequestComponent} from './core/badrequest/badrequest.component';
import {ConfigurazioneComponent} from './+configurazione/configurazione.component';

export const ROUTE_ANAGRAFICA = '+anagrafica';
export const ROUTE_CONFIGURAZIONE = '+configurazione';

const appRoutes: Routes = [

  { path: 'bad-request', component: BadRequestComponent },
  { path: '', component: HomeComponent },
  { path: ROUTE_ANAGRAFICA, loadChildren: './+anagrafica/+anagrafica.module#AnagraficaModule'},
  { path: ROUTE_CONFIGURAZIONE, loadChildren: './+configurazione/+configurazione.module#ConfigurazioneModule'}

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
