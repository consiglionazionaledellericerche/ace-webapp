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
import {UtenteListComponent} from './utente/utente-list.component';
import {UtenteEditComponent} from './utente/utente-edit.component';
import {UtenteShowComponent} from './utente/utente-show.component';
import {UtenteService} from './utente/utente.service';
import {RuoloUtenteService} from './ruoloutente/ruoloutente.service';
import {RuoloUtenteListComponent} from './ruoloutente/ruoloutente-list.component';
import {RuoloUtenteEditComponent} from './ruoloutente/ruoloutente-edit.component';
import {RuoloUtenteShowComponent} from './ruoloutente/ruoloutente-show.component';
import {Cruscotto} from './cruscotto/cruscotto.model';
import {CruscottoService} from './cruscotto/cruscotto.service';
import {CruscottoListComponent} from './cruscotto/cruscotto-list.component';
import {ConfigurazioneSectionComponent} from './configurazione-section.component';
import {AuthGuard} from '../auth/auth-guard.service';
import {ServiceReg} from '../auth/auth.module';
import {TipoEntitaOrganizzativaAttributoService} from './tipoentitaorganizzativa/tipoentitaorganizzativaattributo/tipoentitaorganizzativaattributo.service';
import {TipoEntitaOrganizzativaAttributoListComponent} from './tipoentitaorganizzativa/tipoentitaorganizzativaattributo/tipoentitaorganizzativaattributo-list.component';
import {TipoEntitaOrganizzativaAttributoEditComponent} from './tipoentitaorganizzativa/tipoentitaorganizzativaattributo/tipoentitaorganizzativaattributo-edit.component';
import {TipoEntitaOrganizzativaAttributoShowComponent} from './tipoentitaorganizzativa/tipoentitaorganizzativaattributo/tipoentitaorganizzativaattributo-show.component';
import {CategoriaTipiEoService} from './categoriatipieo/categoriatipieo.service';
import {CategoriaTipiEoListComponent} from './categoriatipieo/categoriatipieo-list.component';
import {CategoriaTipiEoEditComponent} from './categoriatipieo/categoriatipieo-edit.component';
import {CategoriaTipiEoShowComponent} from './categoriatipieo/categoriatipieo-show.component';
import {HelpDeskComponent} from './helpdesk/helpdesk.component';
import { FasciaService } from './fascia/fascia.service';
import { FasciaListComponent } from './fascia/fascia-list.component';
import { FasciaEditComponent } from './fascia/fascia-edit.component';
import { FasciaShowComponent } from './fascia/fascia-show.component';
import { environment } from '../../environments/environment';
import { AutoLoginAllRoutesGuard } from 'angular-auth-oidc-client';
 
const configurazioneRoutes: Routes = [

  { path: '', component: ConfigurazioneComponent },
  { path: 'helpdesk/new', component: HelpDeskComponent },

  { path: RuoloService.ROUTE, component: ConfigurazioneSectionComponent, children: [
    { path: '', component: RuoloListComponent },
    { path: 'create', component: RuoloEditComponent },
    { path: 'edit/:id', component: RuoloEditComponent },
    { path: 'show/:id', component: RuoloShowComponent },
  ], canActivate: (environment.oidc.enable === 'true')?[AutoLoginAllRoutesGuard,AuthGuard]:[AuthGuard], data: {service: ServiceReg.RUOLO} },

  { path: UtenteService.ROUTE, component: ConfigurazioneSectionComponent, children: [
    { path: '', component: UtenteListComponent },
    { path: 'create', component: UtenteEditComponent },
    { path: 'edit/:id', component: UtenteEditComponent },
    { path: 'show/:id', component: UtenteShowComponent },
  ], canActivate: (environment.oidc.enable === 'true')?[AutoLoginAllRoutesGuard,AuthGuard]:[AuthGuard], data: {service: ServiceReg.UTENTE} },

  { path: RuoloUtenteService.ROUTE, component: ConfigurazioneSectionComponent, children: [
    { path: '', component: RuoloUtenteListComponent },
    { path: 'create', component: RuoloUtenteEditComponent },
    { path: 'edit/:id', component: RuoloUtenteEditComponent },
    { path: 'show/:id', component: RuoloUtenteShowComponent },
  ], canActivate: (environment.oidc.enable === 'true')?[AutoLoginAllRoutesGuard,AuthGuard]:[AuthGuard], data: {service: ServiceReg.RUOLO_UTENTE} },

  { path: CruscottoService.ROUTE, component: ConfigurazioneSectionComponent, children: [
    { path: '', component: CruscottoListComponent },
  ], canActivate: (environment.oidc.enable === 'true')?[AutoLoginAllRoutesGuard,AuthGuard]:[AuthGuard], data: {service: ServiceReg.CRUSCOTTO} },
  
  { path: ContestoService.ROUTE, component: ConfigurazioneSectionComponent, children: [
    { path: '', component: ContestoListComponent },
    { path: 'create', component: ContestoEditComponent },
    { path: 'edit/:id', component: ContestoEditComponent },
    { path: 'show/:id', component: ContestoShowComponent },
  ], canActivate: (environment.oidc.enable === 'true')?[AutoLoginAllRoutesGuard,AuthGuard]:[AuthGuard], data: {service: ServiceReg.CONTESTO} },

  { path: FasciaService.ROUTE, component: ConfigurazioneSectionComponent, children: [
    { path: '', component: FasciaListComponent },
    { path: 'create', component: FasciaEditComponent },
    { path: 'edit/:id', component: FasciaEditComponent },
    { path: 'show/:id', component: FasciaShowComponent },
  ], canActivate: (environment.oidc.enable === 'true')?[AutoLoginAllRoutesGuard,AuthGuard]:[AuthGuard], data: {service: ServiceReg.FASCIA} },

  { path: TipoGerarchiaService.ROUTE, component: ConfigurazioneSectionComponent, children: [
    { path: '', component: TipoGerarchiaListComponent },
    { path: 'create', component: TipoGerarchiaEditComponent },
    { path: 'edit/:id', component: TipoGerarchiaEditComponent },
    { path: 'show/:id', component: TipoGerarchiaShowComponent },
  ], canActivate: (environment.oidc.enable === 'true')?[AutoLoginAllRoutesGuard,AuthGuard]:[AuthGuard], data: {service: ServiceReg.TIPO_GERARCHIA} },

  { path: TipoEntitaOrganizzativaService.ROUTE, component: ConfigurazioneSectionComponent, children: [
    { path: '', component: TipoEntitaOrganizzativaListComponent },
    { path: 'create', component: TipoEntitaOrganizzativaEditComponent },
    { path: 'edit/:id', component: TipoEntitaOrganizzativaEditComponent },
    { path: 'show/:id', component: TipoEntitaOrganizzativaShowComponent },
  ], canActivate: (environment.oidc.enable === 'true')?[AutoLoginAllRoutesGuard,AuthGuard]:[AuthGuard], data: {service: ServiceReg.TIPO_ENTITA_ORGANIZZATIVA} },

  { path: CategoriaTipiEoService.ROUTE, component: ConfigurazioneSectionComponent, children: [
      { path: '', component: CategoriaTipiEoListComponent },
      { path: 'create', component: CategoriaTipiEoEditComponent },
      { path: 'edit/:id', component: CategoriaTipiEoEditComponent },
      { path: 'show/:id', component: CategoriaTipiEoShowComponent },
    ], canActivate: (environment.oidc.enable === 'true')?[AutoLoginAllRoutesGuard,AuthGuard]:[AuthGuard], data: {service: ServiceReg.CATEGORIA_TIPI_EO} },

  { path: TipoGerarchiaStrutturaService.ROUTE, component: ConfigurazioneSectionComponent, children: [
    { path: '', component: TipoGerarchiaStrutturaListComponent },
    { path: 'create', component: TipoGerarchiaStrutturaEditComponent },
    { path: 'edit/:id', component: TipoGerarchiaStrutturaEditComponent },
    { path: 'show/:id', component: TipoGerarchiaStrutturaShowComponent },
  ], canActivate: (environment.oidc.enable === 'true')?[AutoLoginAllRoutesGuard,AuthGuard]:[AuthGuard], data: {service: ServiceReg.TIPO_GERARCHIA_STRUTTURA} },

  { path: TipoEntitaLocaleService.ROUTE, component: ConfigurazioneSectionComponent, children: [
    { path: '', component: TipoEntitaLocaleListComponent },
    { path: 'create', component: TipoEntitaLocaleEditComponent },
    { path: 'edit/:id', component: TipoEntitaLocaleEditComponent },
    { path: 'show/:id', component: TipoEntitaLocaleShowComponent }
  ], canActivate: (environment.oidc.enable === 'true')?[AutoLoginAllRoutesGuard,AuthGuard]:[AuthGuard], data: {service: ServiceReg.TIPO_ENTITA_LOCALE} },

  { path: TipoEntitaOrganizzativaAttributoService.ROUTE, component: ConfigurazioneSectionComponent, children: [
    { path: '', component: TipoEntitaOrganizzativaAttributoListComponent },
    { path: 'create', component: TipoEntitaOrganizzativaAttributoEditComponent },
    { path: 'edit/:id', component: TipoEntitaOrganizzativaAttributoEditComponent },
    { path: 'show/:id', component: TipoEntitaOrganizzativaAttributoShowComponent },
  ], canActivate: (environment.oidc.enable === 'true')?[AutoLoginAllRoutesGuard,AuthGuard]:[AuthGuard], data: {service: ServiceReg.TIPO_ENTITA_ORGANIZZATIVA_ATTRIBUTO} },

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
