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

@NgModule({
  declarations: [
    ConfigurazioneComponent,
    ConfigurazioneItemComponent,

    RuoloListComponent,
    RuoloEditComponent,
    RuoloShowComponent,

    TipoGerarchiaListComponent,
    TipoGerarchiaEditComponent,
    TipoGerarchiaShowComponent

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
    RuoloService
  ]

})
export class ConfigurazioneModule {}
