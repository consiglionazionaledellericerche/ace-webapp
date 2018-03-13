import {NgModule} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';

import {AnagraficaRoutingModule} from './anagrafica-routing.module';
import {GerarchiaTreeService} from './gerarchia-tree/gerarchia-tree.service';
import {GerarchiaTreeComponent} from './gerarchia-tree/gerarchia-tree.component';
import {SharedModule} from '../shared/shared.module';
import {RuoloService} from '../+configurazione/ruolo/ruolo.service';
import {TipoGerarchiaService} from '../+configurazione/tipogerarchia/tipogerarchia.service';
import {NgTreeViewModule, TreeViewConfig} from 'ng-treeview';
import {PersonaService} from './persona/persona.service';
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
import {TreeViewConfigAce} from './gerarchia-tree/tree-view-config-ace';
import {AssegnazioneRuoloPersonaEditComponent} from './assegnazioneruolopersona/assegnazioneruolopersona-edit.component';
import {AssegnazioneRuoloPersonaListComponent} from './assegnazioneruolopersona/assegnazioneruolopersona-list.component';
import {AssegnazioneRuoloPersonaShowComponent} from './assegnazioneruolopersona/assegnazioneruolopersona-show.component';
import {AssegnazioneRuoloPersonaService} from './assegnazioneruolopersona/assegnazioneruolopersona.service';
import {PersonaEntitaOrganizzativaListComponent} from './personaentitaorganizzativa/personaentitaorganizzativa-list.component';
import {PersonaEntitaOrganizzativaEditComponent} from './personaentitaorganizzativa/personaentitaorganizzativa-edit.component';
import {PersonaEntitaOrganizzativaShowComponent} from './personaentitaorganizzativa/personaentitaorganizzativa-show.component';
import {PersonaEntitaOrganizzativaService} from './personaentitaorganizzativa/personaentitaorganizzativa.service';
import {PersonaEditComponent} from './persona/persona-edit.component';
import {EntitaLocaleListComponent} from './entitalocale/entitalocale-list.component';
import {EntitaLocaleEditComponent} from './entitalocale/entitalocale-edit.component';
import {EntitaLocaleShowComponent} from './entitalocale/entitalocale-show.component';
import {EntitaLocaleService} from './entitalocale/entitalocale.service';
import {TipoEntitaLocaleService} from '../+configurazione/tipoentitalocale/tipoentitalocale.service';
import {GeoModule} from '../+geo/geo.module';

@NgModule({
  declarations: [

    PersonaListComponent,
    PersonaEditComponent,
    PersonaShowComponent,

    GerarchiaTreeComponent,

    EntitaOrganizzativaListComponent,
    EntitaOrganizzativaEditComponent,
    EntitaOrganizzativaShowComponent,
    EntitaOrganizzativaLabelComponent,

    EntitaLocaleListComponent,
    EntitaLocaleEditComponent,
    EntitaLocaleShowComponent,

    GerarchiaListComponent,
    GerarchiaEditComponent,
    GerarchiaShowComponent,

    AssegnazioneRuoloPersonaListComponent,
    AssegnazioneRuoloPersonaEditComponent,
    AssegnazioneRuoloPersonaShowComponent,

    PersonaEntitaOrganizzativaListComponent,
    PersonaEntitaOrganizzativaEditComponent,
    PersonaEntitaOrganizzativaShowComponent

  ],
  imports: [
    FormsModule,
    ReactiveFormsModule,

    SharedModule,
    AnagraficaRoutingModule,
    GeoModule,

    NgTreeViewModule.forRoot()
  ],
  providers: [
    // Servizi necessari solo al AdminModule.
    GerarchiaTreeService,
    PersonaService,
    EntitaOrganizzativaService,
    TipoEntitaOrganizzativaService,
    GerarchiaService,
    AssegnazioneRuoloPersonaService,
    PersonaEntitaOrganizzativaService,
    EntitaLocaleService,
    TipoEntitaLocaleService,
    TipoGerarchiaService, // capire se sono usati
    RuoloService,          // capire se sono usati
    {provide: TreeViewConfig, useClass: TreeViewConfigAce},
  ]

})
export class AnagraficaModule {}
