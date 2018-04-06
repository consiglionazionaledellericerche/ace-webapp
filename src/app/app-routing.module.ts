import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';
import {HomeComponent} from './core/home/home.component';
import {BadRequestComponent} from './core/badrequest/badrequest.component';

export const MODULE_ANAGRAFICA = 'anagrafica';
export const MODULE_CONFIGURAZIONE = 'configurazione';
export const MODULE_GEO = 'geo';

const appRoutes: Routes = [

  { path: 'bad-request', component: BadRequestComponent },
  { path: '', component: HomeComponent },
  { path: MODULE_ANAGRAFICA, loadChildren: './+anagrafica/anagrafica.module#AnagraficaModule'},
  { path: MODULE_CONFIGURAZIONE, loadChildren: './+configurazione/configurazione.module#ConfigurazioneModule'}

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
