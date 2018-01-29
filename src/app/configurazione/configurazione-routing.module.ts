import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';
import {RuoloListComponent} from './ruolo/ruolo-list.component';
import {RuoloEditComponent} from './ruolo/ruolo-edit.component';
import {RuoloShowComponent} from './ruolo/ruolo-show.component';
import {ConfigurazioneComponent} from './configurazione.component';
import {TipoGerarchiaEditComponent} from './tipogerarchia/tipogerarchia-edit.component';
import {TipoGerarchiaListComponent} from './tipogerarchia/tipogerarchia-list.component';
import {TipoGerarchiaShowComponent} from './tipogerarchia/tipogerarchia-show.component';
import {RuoloService} from './ruolo/ruolo.service';
import {TipoGerarchiaService} from './tipogerarchia/tipogerarchia.service';

const configurazioneRoutes: Routes = [

  { path: '', component: ConfigurazioneComponent },

  { path: RuoloService.ROUTE, component: RuoloListComponent },
  { path: RuoloService.ROUTE + '/create', component: RuoloEditComponent },
  { path: RuoloService.ROUTE + '/edit/:id', component: RuoloEditComponent },
  { path: RuoloService.ROUTE + '/show/:id', component: RuoloShowComponent },

  { path: TipoGerarchiaService.ROUTE, component: TipoGerarchiaListComponent },
  { path: TipoGerarchiaService.ROUTE + '/create', component: TipoGerarchiaEditComponent },
  { path: TipoGerarchiaService.ROUTE + '/edit/:id', component: TipoGerarchiaEditComponent },
  { path: TipoGerarchiaService.ROUTE + '/show/:id', component: TipoGerarchiaShowComponent },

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
