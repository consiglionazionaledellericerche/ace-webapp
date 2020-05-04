import { NgModule } from '@angular/core';
import { NativeScriptRouterModule } from 'nativescript-angular/router';
import { Routes } from '@angular/router';
import { HomeComponent } from './core/home/home.component';

export const MODULE_ANAGRAFICA = 'anagrafica';
export const MODULE_CONFIGURAZIONE = 'configurazione';
export const MODULE_GEO = 'geo';

export const routes: Routes = [
  { path: "", redirectTo: "/auth/signin", pathMatch: "full" },  
  { path: 'home', component: HomeComponent },
  { path: MODULE_ANAGRAFICA, loadChildren: () => import('./+anagrafica/anagrafica.module').then(m => m.AnagraficaModule)},
  { path: MODULE_CONFIGURAZIONE, loadChildren: () => import('./+configurazione/configurazione.module').then(m => m.ConfigurazioneModule)}
];

@NgModule({
  imports: [NativeScriptRouterModule.forRoot(routes)],
  exports: [NativeScriptRouterModule]
})
export class AppRoutingModule { }
