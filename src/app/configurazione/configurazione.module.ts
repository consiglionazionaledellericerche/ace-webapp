import {NgModule} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {RuoloListComponent} from './ruolo/ruolo-list.component';
import {RuoloEditComponent} from './ruolo/ruolo-edit.component';
import {RuoloShowComponent} from './ruolo/ruolo-show.component';
import {TipoGerarchiaListComponent} from './tipo-gerarchia/list/tipo-gerarchia-list.component';
import {TipoGerarchiaCreateComponent} from './tipo-gerarchia/create/tipo-gerarchia-create.component';
import {TipoGerarchiaShowComponent} from './tipo-gerarchia/show/tipo-gerarchia-show.component';
import {SharedModule} from '../shared/shared.module';
import {ConfigurazioneRoutingModule} from './configurazione-routing.module';
import {TipoGerarchiaService} from './tipo-gerarchia/tipo-gerarchia.service';
import {RuoloService} from './ruolo/ruolo.service';
import {ConfigurazioneComponent} from './configurazione.component';

@NgModule({
  declarations: [
    ConfigurazioneComponent,

    RuoloListComponent,
    RuoloEditComponent,
    RuoloShowComponent,

    TipoGerarchiaListComponent,
    TipoGerarchiaCreateComponent,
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
