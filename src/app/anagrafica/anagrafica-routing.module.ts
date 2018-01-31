import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';

import {GerarchiaTreeComponent} from './gerarchia-tree/gerarchia-tree.component';
import {PersonaService} from './persona/persona.service';
import {PersonaListComponent} from './persona/persona-list.component';
import {PersonaShowComponent} from './persona/persona-show.component';
import {EntitaOrganizzativaService} from './entitaorganizzativa/entitaorganizzativa.service';
import {EntitaOrganizzativaListComponent} from './entitaorganizzativa/entitaorganizzativa-list.component';
import {EntitaOrganizzativaShowComponent} from './entitaorganizzativa/entitaorganizzativa-show.component';
import {EntitaOrganizzativaEditComponent} from './entitaorganizzativa/entitaorganizzativa-edit.component';
import {GerarchiaService} from './gerarchia/gerarchia.service';
import {GerarchiaListComponent} from './gerarchia/gerarchia-list.component';
import {GerarchiaEditComponent} from './gerarchia/gerarchia-edit.component';
import {GerarchiaShowComponent} from './gerarchia/gerarchia-show.component';

const adminRoutes: Routes = [

  { path: PersonaService.ROUTE, component: PersonaListComponent },
  { path: PersonaService.ROUTE + '/show/:id', component: PersonaShowComponent },

  { path: EntitaOrganizzativaService.ROUTE, component: EntitaOrganizzativaListComponent },
  { path: EntitaOrganizzativaService.ROUTE + '/create', component: EntitaOrganizzativaEditComponent },
  { path: EntitaOrganizzativaService.ROUTE + '/edit/:id', component: EntitaOrganizzativaEditComponent },
  { path: EntitaOrganizzativaService.ROUTE + '/show/:id', component: EntitaOrganizzativaShowComponent },

  { path: GerarchiaService.ROUTE, component: GerarchiaListComponent },
  { path: GerarchiaService.ROUTE + '/create', component: GerarchiaEditComponent },
  { path: GerarchiaService.ROUTE + '/edit/:id', component: GerarchiaEditComponent },
  { path: GerarchiaService.ROUTE + '/show/:id', component: GerarchiaShowComponent },

  { path: 'gerarchia-tree', component: GerarchiaTreeComponent },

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
export class AnagraficaRoutingModule {}
