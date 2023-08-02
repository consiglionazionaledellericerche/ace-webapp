import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';

import {GerarchiaTreeComponent} from './gerarchia-tree/gerarchia-tree.component';
import {PersonaService} from './persona/persona.service';
import {PersonaValoreAttributoService} from './persona/persona-valoreattributo.service';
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
import {PersonaEntitaOrganizzativaListComponent} from './personaentitaorganizzativa/personaentitaorganizzativa-list.component';
import {PersonaEntitaOrganizzativaEditComponent} from './personaentitaorganizzativa/personaentitaorganizzativa-edit.component';
import {PersonaEntitaOrganizzativaShowComponent} from './personaentitaorganizzativa/personaentitaorganizzativa-show.component';
import {PersonaEntitaOrganizzativaService} from './personaentitaorganizzativa/personaentitaorganizzativa.service';
import {FasciaEntitaOrganizzativaListComponent} from './fasciaentitaorganizzativa/fasciaentitaorganizzativa-list.component';
import {FasciaEntitaOrganizzativaEditComponent} from './fasciaentitaorganizzativa/fasciaentitaorganizzativa-edit.component';
import {FasciaEntitaOrganizzativaShowComponent} from './fasciaentitaorganizzativa/fasciaentitaorganizzativa-show.component';
import {FasciaEntitaOrganizzativaService} from './fasciaentitaorganizzativa/fasciaentitaorganizzativa.service';
import {PersonaEditComponent} from './persona/persona-edit.component';
import {PersonaEditValoreAttributoComponent} from './persona/persona-edit-valoreattributo.component';
import {EntitaLocaleService} from './entitalocale/entitalocale.service';
import {EntitaLocaleListComponent} from './entitalocale/entitalocale-list.component';
import {EntitaLocaleEditComponent} from './entitalocale/entitalocale-edit.component';
import {EntitaLocaleShowComponent} from './entitalocale/entitalocale-show.component';
import {GerarchiaTreeWizardComponent} from './gerarchia-tree/gerarchia-tree-wizard/gerarchia-tree-wizard.component';
import {GerarchiaTreeService} from './gerarchia-tree/gerarchia-tree.service';
import {GerarchiaTreeWizardService} from './gerarchia-tree/gerarchia-tree-wizard/gerarchia-tree-wizard.service';

import {RuoloPersonaListComponent} from './ruolopersona/ruolopersona-list.component';
import {RuoloPersonaEditComponent} from './ruolopersona/ruolopersona-edit.component';
import {RuoloPersonaShowComponent} from './ruolopersona/ruolopersona-show.component';
import {AnagraficaSectionComponent} from './anagrafica-section.component';
import {AuthGuard} from '../auth/auth-guard.service';
import {RuoloPersonaService} from './ruolopersona/ruolopersona.service';
import {ServiceReg} from '../auth/auth.module';
import {GerarchiaTreeEntitaOrganizzativaComponent
} from './gerarchia-tree/gerarchia-tree-entita-organizzativa/gerarchia-tree-entitaorganizzativa.component';
import {GerarchiaTreeCopiaAssociaComponent} from './gerarchia-tree/gerarchia-tree-copia-associa/gerarchia-tree-copiaassocia.component';
import {GerarchiaTreeDisassociazioneComponent
} from './gerarchia-tree/gerarchia-tree-disassociazione/gerarchia-tree-disassociazione.component';
import {GerarchiaTreeSpostamentoComponent
} from './gerarchia-tree/gerarchia-tree-spostamento/gerarchia-tree-spostamento.component';
import {EntitaOrganizzativaEditValiditaComponent} from './entitaorganizzativa/entitaorganizzativa-edit-validita.component';
import {GerarchiaEditValiditaComponent} from './gerarchia/gerarchia-edit-validita.component';
import { DelegaEditComponent } from './delega/delega-edit.component';
import { DelegaService } from './delega/delega.service';
import { DelegaListComponent } from './delega/delega-list.component';
import { DelegaShowComponent } from './delega/delega-show.component';
import { RuoloPersonaProvvService } from './ruolopersona/ruolopersona-provv.service';
import { environment } from '../../environments/environment';
import { AutoLoginAllRoutesGuard } from 'angular-auth-oidc-client';

const adminRoutes: Routes = [

  { path: PersonaService.ROUTE, component: AnagraficaSectionComponent, children: [
    { path: '', component: PersonaListComponent },
    { path: 'create', component: PersonaEditComponent },
    { path: 'edit/:id', component: PersonaEditComponent },
    { path: 'edit-valoreattributo/:id', component: PersonaEditValoreAttributoComponent },
    { path: 'show/:id', component: PersonaShowComponent },
  ], canActivate: (environment.oidc.enable === 'true')?[AutoLoginAllRoutesGuard,AuthGuard]:[AuthGuard], data: {service: ServiceReg.PERSONA} },

  { path: EntitaOrganizzativaService.ROUTE, component: AnagraficaSectionComponent, children: [
    { path: '', component: EntitaOrganizzativaListComponent },
    { path: 'create', component: EntitaOrganizzativaEditComponent },
    { path: 'edit/:id', component: EntitaOrganizzativaEditComponent },
    { path: 'editvalidita/:id', component: EntitaOrganizzativaEditValiditaComponent },
    { path: 'show/:id', component: EntitaOrganizzativaShowComponent },
  ], canActivate: (environment.oidc.enable === 'true')?[AutoLoginAllRoutesGuard,AuthGuard]:[AuthGuard], data: {service: ServiceReg.ENTITA_ORGANIZZATIVA} },

  { path: EntitaLocaleService.ROUTE, component: AnagraficaSectionComponent, children: [
    { path: '', component: EntitaLocaleListComponent },
    { path: 'create', component: EntitaLocaleEditComponent },
    { path: 'edit/:id', component: EntitaLocaleEditComponent },
    { path: 'show/:id', component: EntitaLocaleShowComponent },
  ], canActivate: (environment.oidc.enable === 'true')?[AutoLoginAllRoutesGuard,AuthGuard]:[AuthGuard], data: {service: ServiceReg.ENTITA_LOCALE} },

  { path: GerarchiaService.ROUTE, component: AnagraficaSectionComponent, children: [
    { path: '', component: GerarchiaListComponent },
    { path: 'create', component: GerarchiaEditComponent },
    { path: 'edit/:id', component: GerarchiaEditComponent },
    { path: 'editvalidita/:id', component: GerarchiaEditValiditaComponent },
    { path: 'show/:id', component: GerarchiaShowComponent },
  ], canActivate: (environment.oidc.enable === 'true')?[AutoLoginAllRoutesGuard,AuthGuard]:[AuthGuard], data: {service: ServiceReg.GERARCHIA} },

  { path: RuoloPersonaService.ROUTE, component: AnagraficaSectionComponent, children: [
    { path: '', component: RuoloPersonaListComponent },
    { path: 'create', component: RuoloPersonaEditComponent },
    { path: 'edit/:id', component: RuoloPersonaEditComponent },
    { path: 'show/:id', component: RuoloPersonaShowComponent },
  ], canActivate: (environment.oidc.enable === 'true')?[AutoLoginAllRoutesGuard,AuthGuard]:[AuthGuard], data: {service: ServiceReg.RUOLO_PERSONA} },

  { path: RuoloPersonaProvvService.ROUTE, component: AnagraficaSectionComponent, children: [
    { path: '', component: RuoloPersonaListComponent },
    { path: 'edit/:id', component: RuoloPersonaEditComponent },
    { path: 'show/:id', component: RuoloPersonaShowComponent },
  ], canActivate: (environment.oidc.enable === 'true')?[AutoLoginAllRoutesGuard,AuthGuard]:[AuthGuard], data: {service: ServiceReg.RUOLO_PERSONA_PROVV} },

  { path: PersonaEntitaOrganizzativaService.ROUTE, component: AnagraficaSectionComponent, children: [
    { path: '', component: PersonaEntitaOrganizzativaListComponent },
    { path: 'create', component: PersonaEntitaOrganizzativaEditComponent },
    { path: 'edit/:id', component: PersonaEntitaOrganizzativaEditComponent },
    { path: 'show/:id', component: PersonaEntitaOrganizzativaShowComponent },
  ], canActivate: (environment.oidc.enable === 'true')?[AutoLoginAllRoutesGuard,AuthGuard]:[AuthGuard], data: {service: ServiceReg.PERSONA_ENTITA_ORGANIZZATIVA} },

  { path: FasciaEntitaOrganizzativaService.ROUTE, component: AnagraficaSectionComponent, children: [
    { path: '', component: FasciaEntitaOrganizzativaListComponent },
    { path: 'create', component: FasciaEntitaOrganizzativaEditComponent },
    { path: 'edit/:id', component: FasciaEntitaOrganizzativaEditComponent },
    { path: 'show/:id', component: FasciaEntitaOrganizzativaShowComponent },
  ], canActivate: (environment.oidc.enable === 'true')?[AutoLoginAllRoutesGuard,AuthGuard]:[AuthGuard], data: {service: ServiceReg.FASCIA_ENTITA_ORGANIZZATIVA} },

  { path: GerarchiaTreeService.INTERNAL_ROUTE, component: AnagraficaSectionComponent, children: [
    { path: '', component: GerarchiaTreeComponent },
    { path: GerarchiaTreeWizardService.INTERNAL_ROUTE, component: GerarchiaTreeWizardComponent },
    { path: GerarchiaTreeWizardService.RUOTE_ENTITA_ORGANIZZATIVA, component: GerarchiaTreeEntitaOrganizzativaComponent},
    { path: GerarchiaTreeWizardService.RUOTE_COPIA_ASSOCIA, component: GerarchiaTreeCopiaAssociaComponent},
    { path: 'disassociazione', component: GerarchiaTreeDisassociazioneComponent},
    { path: 'spostamento', component: GerarchiaTreeSpostamentoComponent}
  ], canActivate: (environment.oidc.enable === 'true')?[AutoLoginAllRoutesGuard,AuthGuard]:[AuthGuard], data: {service: ServiceReg.GERARCHIA_TREE} },

  { path: DelegaService.ROUTE, component: AnagraficaSectionComponent, children: [
      { path: '', component: DelegaListComponent },
      { path: 'create', component: DelegaEditComponent },
      { path: 'edit/:id', component: DelegaEditComponent },
      { path: 'show/:id', component: DelegaShowComponent },
    ], canActivate: (environment.oidc.enable === 'true')?[AutoLoginAllRoutesGuard,AuthGuard]:[AuthGuard], data: {service: ServiceReg.DELEGA} },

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
