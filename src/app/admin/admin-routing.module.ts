import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';

import {EntitaOrganizzativeListComponent} from './entita-organizzative/list/entita-organizzative-list.component';
import {EntitaOrganizzativeShowComponent} from './entita-organizzative/show/entita-organizzative-show.component';
import {RuoloListComponent} from './ruolo/ruolo-list.component';
import {RuoloEditComponent} from './ruolo/ruolo-edit.component';
import {RuoloShowComponent} from './ruolo/ruolo-show.component';
import {GerarchiaComponent} from './entita-organizzative/gerarchia/gerarchia.component';
import {TipoGerarchiaListComponent} from './tipo-gerarchia/list/tipo-gerarchia-list.component';
import {TipoGerarchiaCreateComponent} from './tipo-gerarchia/create/tipo-gerarchia-create.component';
import {TipoGerarchiaShowComponent} from './tipo-gerarchia/show/tipo-gerarchia-show.component';

const adminRoutes: Routes = [

  { path: 'entitaorganizzative', component: EntitaOrganizzativeListComponent },
  { path: 'entitaorganizzative/gerarchia', component: GerarchiaComponent },
  { path: 'entitaorganizzative/show/:id', component: EntitaOrganizzativeShowComponent },

  { path: 'ruoli', component: RuoloListComponent },
  { path: 'ruoli/create', component: RuoloEditComponent },
  { path: 'ruoli/edit/:id', component: RuoloEditComponent },
  { path: 'ruoli/show/:id', component: RuoloShowComponent },

  { path: 'tipigerarchia', component: TipoGerarchiaListComponent },
  { path: 'tipigerarchia/save', component: TipoGerarchiaCreateComponent },
  { path: 'tipigerarchia/show/:id', component: TipoGerarchiaShowComponent },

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
