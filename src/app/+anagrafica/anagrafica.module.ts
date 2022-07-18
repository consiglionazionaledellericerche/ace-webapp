import {NgModule} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';

import {AnagraficaRoutingModule} from './anagrafica-routing.module';
import {GerarchiaTreeService} from './gerarchia-tree/gerarchia-tree.service';
import {GerarchiaTreeComponent} from './gerarchia-tree/gerarchia-tree.component';
import {SharedModule} from '../shared/shared.module';
import {RuoloService} from '../+configurazione/ruolo/ruolo.service';
import {TipoGerarchiaService} from '../+configurazione/tipogerarchia/tipogerarchia.service';
import {PersonaService} from './persona/persona.service';
import { PersonaValoreAttributoService } from './persona/persona-valoreattributo.service';
import {PersonaListComponent} from './persona/persona-list.component';
import {PersonaShowComponent} from './persona/persona-show.component';
import {EntitaOrganizzativaListComponent} from './entitaorganizzativa/entitaorganizzativa-list.component';
import {EntitaOrganizzativaEditComponent} from './entitaorganizzativa/entitaorganizzativa-edit.component';
import {EntitaOrganizzativaShowComponent} from './entitaorganizzativa/entitaorganizzativa-show.component';
import {EntitaOrganizzativaService} from './entitaorganizzativa/entitaorganizzativa.service';
import {TipoEntitaOrganizzativaService} from '../+configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.service';
import {GerarchiaListComponent} from './gerarchia/gerarchia-list.component';
import {GerarchiaService} from './gerarchia/gerarchia.service';
import {GerarchiaEditComponent} from './gerarchia/gerarchia-edit.component';
import {GerarchiaShowComponent} from './gerarchia/gerarchia-show.component';
import {EntitaOrganizzativaLabelComponent} from './entitaorganizzativa/entitaorganizzativa-label.component';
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
import {EntitaLocaleListComponent} from './entitalocale/entitalocale-list.component';
import {EntitaLocaleEditComponent} from './entitalocale/entitalocale-edit.component';
import {EntitaLocaleShowComponent} from './entitalocale/entitalocale-show.component';
import {EntitaLocaleService} from './entitalocale/entitalocale.service';
import {TipoEntitaLocaleService} from '../+configurazione/tipoentitalocale/tipoentitalocale.service';
import {GeoModule} from '../+geo/geo.module';
import {GerarchiaTreeWizardComponent} from './gerarchia-tree/gerarchia-tree-wizard/gerarchia-tree-wizard.component';
import {TreeViewHeaderComponent} from './gerarchia-tree/tree-view/header/tree-view-header.component';
import {TreeViewNodeComponent} from './gerarchia-tree/tree-view/node/tree-view-node.component';
import {TreeViewComponent} from './gerarchia-tree/tree-view/tree-view.component';
import {EntitaLocaleEditFormComponent} from './entitalocale/entitalocale-edit-form.component';
import {GerarchiaTreeWizardService} from './gerarchia-tree/gerarchia-tree-wizard/gerarchia-tree-wizard.service';
import {GeoIndirizzoCreateComponent} from '../+geo/geoindirizzo/geo-indirizzo-create.component';
import {RuoloPersonaListComponent} from './ruolopersona/ruolopersona-list.component';
import {RuoloPersonaEditComponent} from './ruolopersona/ruolopersona-edit.component';
import {RuoloPersonaShowComponent} from './ruolopersona/ruolopersona-show.component';
import {RuoloPersonaService} from './ruolopersona/ruolopersona.service';
import {AnagraficaSectionComponent} from './anagrafica-section.component';
import {GerarchiaTreeEntitaOrganizzativaComponent} from './gerarchia-tree/gerarchia-tree-entita-organizzativa/gerarchia-tree-entitaorganizzativa.component';
import {GerarchiaTreeCopiaAssociaComponent} from './gerarchia-tree/gerarchia-tree-copia-associa/gerarchia-tree-copiaassocia.component';
import {GerarchiaTreeDisassociazioneComponent} from './gerarchia-tree/gerarchia-tree-disassociazione/gerarchia-tree-disassociazione.component';
import {GerarchiaTreeSpostamentoComponent} from './gerarchia-tree/gerarchia-tree-spostamento/gerarchia-tree-spostamento.component';
import {EntitaLocaleCreateModalComponent} from './entitalocale/entitalocale-create-modal.component';
import {EntitaOrganizzativaEditValiditaComponent} from './entitaorganizzativa/entitaorganizzativa-edit-validita.component';
import {GerarchiaEditValiditaComponent} from './gerarchia/gerarchia-edit-validita.component';
import {EntitaOrganizzativaShowTreesComponent} from './entitaorganizzativa/entitaorganizzativa-show.trees.component';
import { DelegaEditComponent } from './delega/delega-edit.component';
import { DelegaService } from './delega/delega.service';
import { DelegaListComponent } from './delega/delega-list.component';
import { DelegaShowComponent } from './delega/delega-show.component';
import {SiperModule} from '../+siper/siper.module';
import {SiperRecapitoService} from '../+siper/siperrecapito/siper-recapito.service';
import { AttributoService } from '../+configurazione/attributo/attributo.service';

@NgModule({
  declarations: [

    AnagraficaSectionComponent,

    PersonaListComponent,
    PersonaEditComponent,
    PersonaShowComponent,
    PersonaEditValoreAttributoComponent,

    GerarchiaTreeComponent,
    GerarchiaTreeWizardComponent,
    GerarchiaTreeEntitaOrganizzativaComponent,
    GerarchiaTreeCopiaAssociaComponent,
    GerarchiaTreeDisassociazioneComponent,
    GerarchiaTreeSpostamentoComponent,

    TreeViewHeaderComponent,
    TreeViewNodeComponent,
    TreeViewComponent,

    EntitaOrganizzativaListComponent,
    EntitaOrganizzativaEditComponent,
    EntitaOrganizzativaShowComponent,
    EntitaOrganizzativaLabelComponent,
    EntitaOrganizzativaEditValiditaComponent,
    EntitaOrganizzativaShowTreesComponent,

    EntitaLocaleListComponent,
    EntitaLocaleEditComponent,
    EntitaLocaleEditFormComponent,
    EntitaLocaleShowComponent,
    EntitaLocaleCreateModalComponent,

    GerarchiaListComponent,
    GerarchiaEditComponent,
    GerarchiaShowComponent,
    GerarchiaEditValiditaComponent,

    RuoloPersonaListComponent,
    RuoloPersonaEditComponent,
    RuoloPersonaShowComponent,

    PersonaEntitaOrganizzativaListComponent,
    PersonaEntitaOrganizzativaEditComponent,
    PersonaEntitaOrganizzativaShowComponent,

    FasciaEntitaOrganizzativaListComponent,
    FasciaEntitaOrganizzativaEditComponent,
    FasciaEntitaOrganizzativaShowComponent,

    DelegaListComponent,
    DelegaEditComponent,
    DelegaShowComponent

  ],
  imports: [
    FormsModule,
    ReactiveFormsModule,

    SharedModule,
    AnagraficaRoutingModule,
    GeoModule,
    SiperModule
  ],
  providers: [
    // Servizi necessari solo al AdminModule.
    GerarchiaTreeService,
    PersonaService,
    PersonaValoreAttributoService,
    EntitaOrganizzativaService,
    TipoEntitaOrganizzativaService,
    GerarchiaService,
    GerarchiaTreeWizardService,
    RuoloPersonaService,
    PersonaEntitaOrganizzativaService,
    FasciaEntitaOrganizzativaService,
    EntitaLocaleService,
    TipoEntitaLocaleService,
    TipoGerarchiaService, // capire se sono usati
    RuoloService,         // capire se sono usati

    DelegaService,
    SiperRecapitoService,
    AttributoService
  ],
  entryComponents: [
    EntitaLocaleEditFormComponent,
    GeoIndirizzoCreateComponent
  ]

})
export class AnagraficaModule {}
