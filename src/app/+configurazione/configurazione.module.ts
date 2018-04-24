import {NgModule} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {RuoloListComponent} from './ruolo/ruolo-list.component';
import {RuoloEditComponent} from './ruolo/ruolo-edit.component';
import {RuoloShowComponent} from './ruolo/ruolo-show.component';
import {SharedModule} from '../shared/shared.module';
import {ConfigurazioneRoutingModule} from './configurazione-routing.module';
import {TipoGerarchiaService} from './tipogerarchia/tipogerarchia.service';
import {RuoloService} from './ruolo/ruolo.service';
import {ConfigurazioneComponent} from './configurazione.component';
import {ConfigurazioneItemComponent} from './configurazione-item.component';
import {TipoGerarchiaListComponent} from './tipogerarchia/tipogerarchia-list.component';
import {TipoGerarchiaEditComponent} from './tipogerarchia/tipogerarchia-edit.component';
import {TipoGerarchiaShowComponent} from './tipogerarchia/tipogerarchia-show.component';
import {TipoEntitaOrganizzativaListComponent} from './tipoentitaorganizzativa/tipoentitaorganizzativa-list.component';
import {TipoEntitaOrganizzativaEditComponent} from './tipoentitaorganizzativa/tipoentitaorganizzativa-edit.component';
import {TipoEntitaOrganizzativaShowComponent} from './tipoentitaorganizzativa/tipoentitaorganizzativa-show.component';
import {TipoEntitaOrganizzativaService} from './tipoentitaorganizzativa/tipoentitaorganizzativa.service';
import {TipoEntitaLocaleListComponent} from './tipoentitalocale/tipoentitalocale-list.component';
import {TipoEntitaLocaleEditComponent} from './tipoentitalocale/tipoentitalocale-edit.component';
import {TipoEntitaLocaleShowComponent} from './tipoentitalocale/tipoentitalocale-show.component';
import {TipoEntitaLocaleService} from './tipoentitalocale/tipoentitalocale.service';
import {ContestoListComponent} from './contesto/contesto-list.component';
import {ContestoEditComponent} from './contesto/contesto-edit.component';
import {ContestoShowComponent} from './contesto/contesto-show.component';
import {ContestoService} from './contesto/contesto.service';
import {TipoGerarchiaStrutturaListComponent} from './tipogerarchiastruttura/tipogerarchiastruttura-list.component';
import {TipoGerarchiaStrutturaEditComponent} from './tipogerarchiastruttura/tipogerarchiastruttura-edit.component';
import {TipoGerarchiaStrutturaShowComponent} from './tipogerarchiastruttura/tipogerarchiastruttura-show.component';
import {TipoGerarchiaStrutturaService} from './tipogerarchiastruttura/tipogerarchiastruttura.service';

@NgModule({
  declarations: [
    ConfigurazioneComponent,
    ConfigurazioneItemComponent,

    RuoloListComponent,
    RuoloEditComponent,
    RuoloShowComponent,

    ContestoListComponent,
    ContestoEditComponent,
    ContestoShowComponent,

    TipoGerarchiaListComponent,
    TipoGerarchiaEditComponent,
    TipoGerarchiaShowComponent,

    TipoEntitaOrganizzativaListComponent,
    TipoEntitaOrganizzativaEditComponent,
    TipoEntitaOrganizzativaShowComponent,

    TipoGerarchiaStrutturaListComponent,
    TipoGerarchiaStrutturaEditComponent,
    TipoGerarchiaStrutturaShowComponent,

    TipoEntitaLocaleListComponent,
    TipoEntitaLocaleEditComponent,
    TipoEntitaLocaleShowComponent

  ],
  imports: [
    FormsModule,
    ReactiveFormsModule,

    SharedModule,

    ConfigurazioneRoutingModule,

  ],
  providers: [
    // Servizi necessari solo al ConfigurazioneModule.
    TipoGerarchiaService,
    RuoloService,
    ContestoService,
    TipoEntitaOrganizzativaService,
    TipoEntitaLocaleService,
    TipoGerarchiaStrutturaService
  ]

})
export class ConfigurazioneModule {}
