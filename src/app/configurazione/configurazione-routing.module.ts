import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';
import {RuoloListComponent} from './ruolo/ruolo-list.component';
import {RuoloEditComponent} from './ruolo/ruolo-edit.component';
import {RuoloShowComponent} from './ruolo/ruolo-show.component';
import {TipoGerarchiaListComponent} from './tipo-gerarchia/list/tipo-gerarchia-list.component';
import {TipoGerarchiaCreateComponent} from './tipo-gerarchia/create/tipo-gerarchia-create.component';
import {TipoGerarchiaShowComponent} from './tipo-gerarchia/show/tipo-gerarchia-show.component';
import {ConfigurazioneComponent} from './configurazione.component';

const configurazioneRoutes: Routes = [

  { path: '', component: ConfigurazioneComponent },

  { path: 'ruoli', component: RuoloListComponent },
  { path: 'ruoli/create', component: RuoloEditComponent },
  { path: 'ruoli/edit/:id', component: RuoloEditComponent },
  { path: 'ruoli/show/:id', component: RuoloShowComponent },

  { path: 'tipigerarchia', component: TipoGerarchiaListComponent },
  { path: 'tipigerarchia/save', component: TipoGerarchiaCreateComponent },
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
