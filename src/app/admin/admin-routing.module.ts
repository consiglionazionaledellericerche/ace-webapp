import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';

import {EntitaOrganizzativeListComponent} from './entita-organizzative/list/entita-organizzative-list.component';
import {EntitaOrganizzativeShowComponent} from './entita-organizzative/show/entita-organizzative-show.component';
import {GerarchiaComponent} from './entita-organizzative/gerarchia/gerarchia.component';

const adminRoutes: Routes = [

  { path: 'entitaorganizzative', component: EntitaOrganizzativeListComponent },
  { path: 'entitaorganizzative/gerarchia', component: GerarchiaComponent },
  { path: 'entitaorganizzative/show/:id', component: EntitaOrganizzativeShowComponent },

];

@NgModule({
  imports: [
    RouterModule.forChild(adminRoutes)
  ],
  exports: [RouterModule],
  providers: [
    // AuthGuard //credo sia già importato perchè condiviso
  ]
})
export class AdminRoutingModule {}
