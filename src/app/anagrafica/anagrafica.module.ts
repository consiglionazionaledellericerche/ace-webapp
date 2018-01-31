import {NgModule} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';

import {AnagraficaRoutingModule} from './anagrafica-routing.module';
import {AdminService} from './anagrafica.service';
import {GerarchiaComponent} from './gerarchia/gerarchia.component';
import {SharedModule} from '../shared/shared.module';
import {RuoloService} from '../configurazione/ruolo/ruolo.service';
import {TipoGerarchiaService} from '../configurazione/tipogerarchia/tipogerarchia.service';
import {NgTreeViewModule} from 'ng-treeview';
import {PersonaService} from './persona/persona.service';
import {PersonaListComponent} from './persona/persona-list.component';
import {PersonaShowComponent} from './persona/persona-show.component';
import {EntitaOrganizzativaListComponent} from './entitaorganizzativa/entitaorganizzativa-list.component';
import {EntitaOrganizzativaEditComponent} from './entitaorganizzativa/entitaorganizzativa-edit.component';
import {EntitaOrganizzativaShowComponent} from './entitaorganizzativa/entitaorganizzativa-show.component';
import {EntitaOrganizzativaService} from './entitaorganizzativa/entitaorganizzativa.service';
import {TipoEntitaOrganizzativaService} from '../configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.service';

@NgModule({
  declarations: [

    PersonaListComponent,
    PersonaShowComponent,

    GerarchiaComponent,

    EntitaOrganizzativaListComponent,
    EntitaOrganizzativaEditComponent,
    EntitaOrganizzativaShowComponent
  ],
  imports: [
    FormsModule,
    ReactiveFormsModule,

    SharedModule,
    AnagraficaRoutingModule,

    NgTreeViewModule.forRoot()
  ],
  providers: [
    // Servizi necessari solo al AdminModule.
    AdminService,
    PersonaService,
    EntitaOrganizzativaService,
    TipoEntitaOrganizzativaService,
    TipoGerarchiaService, // capire se sono usati
    RuoloService          // capire se sono usati
  ]

})
export class AnagraficaModule {}
