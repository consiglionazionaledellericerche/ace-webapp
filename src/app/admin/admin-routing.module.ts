import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';

import {EntitaOrganizzativeListComponent} from './entita-organizzative/list/entita-organizzative-list.component';
import {EntitaOrganizzativeShowComponent} from './entita-organizzative/show/entita-organizzative-show.component';
import {RuoliListComponent} from './ruoli/list/ruoli-list.component';
import {RuoliCreateComponent} from './ruoli/create/ruoli-create.component';
import {RuoliShowComponent} from './ruoli/show/ruoli-show.component';
import {GerarchiaComponent} from './entita-organizzative/gerarchia/gerarchia.component';
import {TipiGerarchiaListComponent} from './tipi-gerarchia/list/tipi-gerarchia-list.component';
import {TipiGerarchiaCreateComponent} from './tipi-gerarchia/create/tipi-gerarchia-create.component';

const adminRoutes: Routes = [

  { path: 'entitaorganizzative', component: EntitaOrganizzativeListComponent },
  { path: 'entitaorganizzative/gerarchia', component: GerarchiaComponent },
  { path: 'entitaorganizzative/show/:id', component: EntitaOrganizzativeShowComponent },

  { path: 'ruoli', component: RuoliListComponent },
  { path: 'ruoli/create', component: RuoliCreateComponent },
  { path: 'ruoli/show/:id', component: RuoliShowComponent },

  { path: 'tipigerarchia', component: TipiGerarchiaListComponent },
  { path: 'tipigerarchia/create', component: TipiGerarchiaCreateComponent },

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
