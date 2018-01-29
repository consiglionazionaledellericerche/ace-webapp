import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';
import {HomeComponent} from './core/home/home.component';

export const ROUTE_ADMIN = 'admin';
export const ROUTE_CONFIGURAZIONE = 'configurazione';

const appRoutes: Routes = [

  { path: '', component: HomeComponent },
  { path: ROUTE_ADMIN, loadChildren: './admin/admin.module#AdminModule'},
  { path: ROUTE_CONFIGURAZIONE, loadChildren: './configurazione/configurazione.module#ConfigurazioneModule'}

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
