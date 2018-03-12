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
import {AssegnazioneRuoloPersonaService} from './assegnazioneruolopersona/assegnazioneruolopersona.service';
import {AssegnazioneRuoloPersonaListComponent} from './assegnazioneruolopersona/assegnazioneruolopersona-list.component';
import {AssegnazioneRuoloPersonaEditComponent} from './assegnazioneruolopersona/assegnazioneruolopersona-edit.component';
import {AssegnazioneRuoloPersonaShowComponent} from './assegnazioneruolopersona/assegnazioneruolopersona-show.component';
import {PersonaEntitaOrganizzativaListComponent} from './personaentitaorganizzativa/personaentitaorganizzativa-list.component';
import {PersonaEntitaOrganizzativaEditComponent} from './personaentitaorganizzativa/personaentitaorganizzativa-edit.component';
import {PersonaEntitaOrganizzativaShowComponent} from './personaentitaorganizzativa/personaentitaorganizzativa-show.component';
import {PersonaEntitaOrganizzativaService} from './personaentitaorganizzativa/personaentitaorganizzativa.service';
import {PersonaEditComponent} from './persona/persona-edit.component';
import {EntitaLocaleService} from './entitalocale/entitalocale.service';
import {EntitaLocaleListComponent} from './entitalocale/entitalocale-list.component';
import {EntitaLocaleEditComponent} from './entitalocale/entitalocale-edit.component';
import {EntitaLocaleShowComponent} from './entitalocale/entitalocale-show.component';

const adminRoutes: Routes = [

  { path: PersonaService.ROUTE, component: PersonaListComponent },
  { path: PersonaService.ROUTE + '/create', component: PersonaEditComponent },
  { path: PersonaService.ROUTE + '/edit/:id', component: PersonaEditComponent },
  { path: PersonaService.ROUTE + '/show/:id', component: PersonaShowComponent },

  { path: EntitaOrganizzativaService.ROUTE, component: EntitaOrganizzativaListComponent },
  { path: EntitaOrganizzativaService.ROUTE + '/create', component: EntitaOrganizzativaEditComponent },
  { path: EntitaOrganizzativaService.ROUTE + '/edit/:id', component: EntitaOrganizzativaEditComponent },
  { path: EntitaOrganizzativaService.ROUTE + '/show/:id', component: EntitaOrganizzativaShowComponent },

  { path: EntitaLocaleService.ROUTE, component: EntitaLocaleListComponent },
  { path: EntitaLocaleService.ROUTE + '/create', component: EntitaLocaleEditComponent },
  { path: EntitaLocaleService.ROUTE + '/edit/:id', component: EntitaLocaleEditComponent },
  { path: EntitaLocaleService.ROUTE + '/show/:id', component: EntitaLocaleShowComponent },

  { path: GerarchiaService.ROUTE, component: GerarchiaListComponent },
  { path: GerarchiaService.ROUTE + '/create', component: GerarchiaEditComponent },
  { path: GerarchiaService.ROUTE + '/edit/:id', component: GerarchiaEditComponent },
  { path: GerarchiaService.ROUTE + '/show/:id', component: GerarchiaShowComponent },

  { path: AssegnazioneRuoloPersonaService.ROUTE, component: AssegnazioneRuoloPersonaListComponent },
  { path: AssegnazioneRuoloPersonaService.ROUTE + '/create', component: AssegnazioneRuoloPersonaEditComponent },
  { path: AssegnazioneRuoloPersonaService.ROUTE + '/edit/:id', component: AssegnazioneRuoloPersonaEditComponent },
  { path: AssegnazioneRuoloPersonaService.ROUTE + '/show/:id', component: AssegnazioneRuoloPersonaShowComponent },

  { path: PersonaEntitaOrganizzativaService.ROUTE, component: PersonaEntitaOrganizzativaListComponent },
  { path: PersonaEntitaOrganizzativaService.ROUTE + '/create', component: PersonaEntitaOrganizzativaEditComponent },
  { path: PersonaEntitaOrganizzativaService.ROUTE + '/edit/:id', component: PersonaEntitaOrganizzativaEditComponent },
  { path: PersonaEntitaOrganizzativaService.ROUTE + '/show/:id', component: PersonaEntitaOrganizzativaShowComponent },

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
