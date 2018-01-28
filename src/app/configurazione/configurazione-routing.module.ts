import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';
import {RuoloListComponent} from './ruolo/ruolo-list.component';
import {RuoloEditComponent} from './ruolo/ruolo-edit.component';
import {RuoloShowComponent} from './ruolo/ruolo-show.component';
import {ConfigurazioneComponent} from './configurazione.component';
import {TipoGerarchiaEditComponent} from './tipogerarchia/tipogerarchia-edit.component';
import {TipoGerarchiaListComponent} from './tipogerarchia/tipogerarchia-list.component';
import {TipoGerarchiaShowComponent} from './tipogerarchia/tipogerarchia-show.component';

const configurazioneRoutes: Routes = [

  { path: '', component: ConfigurazioneComponent },

  { path: 'ruoli', component: RuoloListComponent },
  { path: 'ruoli/create', component: RuoloEditComponent },
  { path: 'ruoli/edit/:id', component: RuoloEditComponent },
  { path: 'ruoli/show/:id', component: RuoloShowComponent },

  { path: 'tipigerarchia', component: TipoGerarchiaListComponent },
  { path: 'tipigerarchia/create', component: TipoGerarchiaEditComponent },
  { path: 'tipigerarchia/edit/:id', component: TipoGerarchiaEditComponent },
  { path: 'tipigerarchia/show/:id', component: TipoGerarchiaShowComponent },

];

@NgModule({
  imports: [
    RouterModule.forChild(configurazioneRoutes)
  ],
  exports: [RouterModule],
  providers: [
  ]
})
export class ConfigurazioneRoutingModule {}
