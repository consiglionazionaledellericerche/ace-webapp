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
import {TipoEntitaOrganizzativaService} from './tipoentitaorganizzativa/tipoentitaorganizzativa.service';
import {TipoEntitaOrganizzativaListComponent} from './tipoentitaorganizzativa/tipoentitaorganizzativa-list.component';
import {TipoEntitaOrganizzativaEditComponent} from './tipoentitaorganizzativa/tipoentitaorganizzativa-edit.component';
import {TipoEntitaOrganizzativaShowComponent} from './tipoentitaorganizzativa/tipoentitaorganizzativa-show.component';
import {TipoEntitaLocaleService} from './tipoentitalocale/tipoentitalocale.service';
import {TipoEntitaLocaleListComponent} from './tipoentitalocale/tipoentitalocale-list.component';
import {TipoEntitaLocaleEditComponent} from './tipoentitalocale/tipoentitalocale-edit.component';
import {TipoEntitaLocaleShowComponent} from './tipoentitalocale/tipoentitalocale-show.component';
import {ContestoService} from './contesto/contesto.service';
import {ContestoListComponent} from './contesto/contesto-list.component';
import {ContestoEditComponent} from './contesto/contesto-edit.component';
import {ContestoShowComponent} from './contesto/contesto-show.component';
import {TipoGerarchiaStrutturaService} from './tipogerarchiastruttura/tipogerarchiastruttura.service';
import {TipoGerarchiaStrutturaListComponent} from './tipogerarchiastruttura/tipogerarchiastruttura-list.component';
import {TipoGerarchiaStrutturaEditComponent} from './tipogerarchiastruttura/tipogerarchiastruttura-edit.component';
import {TipoGerarchiaStrutturaShowComponent} from './tipogerarchiastruttura/tipogerarchiastruttura-show.component';

const configurazioneRoutes: Routes = [

  { path: '', component: ConfigurazioneComponent },

  { path: RuoloService.ROUTE, component: RuoloListComponent },
  { path: RuoloService.ROUTE + '/create', component: RuoloEditComponent },
  { path: RuoloService.ROUTE + '/edit/:id', component: RuoloEditComponent },
  { path: RuoloService.ROUTE + '/show/:id', component: RuoloShowComponent },

  { path: ContestoService.ROUTE, component: ContestoListComponent },
  { path: ContestoService.ROUTE + '/create', component: ContestoEditComponent },
  { path: ContestoService.ROUTE + '/edit/:id', component: ContestoEditComponent },
  { path: ContestoService.ROUTE + '/show/:id', component: ContestoShowComponent },

  { path: TipoGerarchiaService.ROUTE, component: TipoGerarchiaListComponent },
  { path: TipoGerarchiaService.ROUTE + '/create', component: TipoGerarchiaEditComponent },
  { path: TipoGerarchiaService.ROUTE + '/edit/:id', component: TipoGerarchiaEditComponent },
  { path: TipoGerarchiaService.ROUTE + '/show/:id', component: TipoGerarchiaShowComponent },

  { path: TipoEntitaOrganizzativaService.ROUTE, component: TipoEntitaOrganizzativaListComponent },
  { path: TipoEntitaOrganizzativaService.ROUTE + '/create', component: TipoEntitaOrganizzativaEditComponent },
  { path: TipoEntitaOrganizzativaService.ROUTE + '/edit/:id', component: TipoEntitaOrganizzativaEditComponent },
  { path: TipoEntitaOrganizzativaService.ROUTE + '/show/:id', component: TipoEntitaOrganizzativaShowComponent },

  { path: TipoGerarchiaStrutturaService.ROUTE, component: TipoGerarchiaStrutturaListComponent },
  { path: TipoGerarchiaStrutturaService.ROUTE + '/create', component: TipoGerarchiaStrutturaEditComponent },
  { path: TipoGerarchiaStrutturaService.ROUTE + '/edit/:id', component: TipoGerarchiaStrutturaEditComponent },
  { path: TipoGerarchiaStrutturaService.ROUTE + '/show/:id', component: TipoGerarchiaStrutturaShowComponent },

  { path: TipoEntitaLocaleService.ROUTE, component: TipoEntitaLocaleListComponent },
  { path: TipoEntitaLocaleService.ROUTE + '/create', component: TipoEntitaLocaleEditComponent },
  { path: TipoEntitaLocaleService.ROUTE + '/edit/:id', component: TipoEntitaLocaleEditComponent },
  { path: TipoEntitaLocaleService.ROUTE + '/show/:id', component: TipoEntitaLocaleShowComponent }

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
