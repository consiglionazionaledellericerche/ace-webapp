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
import {UtenteService} from './utente/utente.service';
import {UtenteShowComponent} from './utente/utente-show.component';
import {UtenteListComponent} from './utente/utente-list.component';
import {UtenteEditComponent} from './utente/utente-edit.component';
import {PersonaService} from '../+anagrafica/persona/persona.service';
import {RuoloUtenteListComponent} from './ruoloutente/ruoloutente-list.component';
import {RuoloUtenteEditComponent} from './ruoloutente/ruoloutente-edit.component';
import {RuoloUtenteShowComponent} from './ruoloutente/ruoloutente-show.component';
import {RuoloUtenteService} from './ruoloutente/ruoloutente.service';
import {CruscottoListComponent} from './cruscotto/cruscotto-list.component';
import {CruscottoEditComponent} from './cruscotto/cruscotto-edit.component';
import {CruscottoShowComponent} from './cruscotto/cruscotto-show.component';
import {CruscottoService} from './cruscotto/cruscotto.service';
import {EntitaOrganizzativaService} from '../+anagrafica/entitaorganizzativa/entitaorganizzativa.service';
import {ConfigurazioneSectionComponent} from './configurazione-section.component';
import {TipoEntitaOrganizzativaAttributoListComponent
} from './tipoentitaorganizzativa/tipoentitaorganizzativaattributo/tipoentitaorganizzativaattributo-list.component';
import {TipoEntitaOrganizzativaAttributoService} from './tipoentitaorganizzativa/tipoentitaorganizzativaattributo/tipoentitaorganizzativaattributo.service';
import {TipoEntitaOrganizzativaAttributoEditComponent
} from './tipoentitaorganizzativa/tipoentitaorganizzativaattributo/tipoentitaorganizzativaattributo-edit.component';
import {TipoEntitaOrganizzativaAttributoShowComponent
} from './tipoentitaorganizzativa/tipoentitaorganizzativaattributo/tipoentitaorganizzativaattributo-show.component';
import {TipoEntitaOrganizzativaAttributoValoreService} from './tipoentitaorganizzativa/tipoentitaorganizzativaattributovalore/tipoentitaorganizzativaattributovalore.service';
import {CategoriaTipiEoListComponent} from './categoriatipieo/categoriatipieo-list.component';
import {CategoriaTipiEoEditComponent} from './categoriatipieo/categoriatipieo-edit.component';
import {CategoriaTipiEoShowComponent} from './categoriatipieo/categoriatipieo-show.component';
import {CategoriaTipiEoService} from './categoriatipieo/categoriatipieo.service';
import {HelpDeskComponent} from './helpdesk/helpdesk.component';
import {HelpDeskService} from './helpdesk/helpdesk.service';
import { FasciaShowComponent } from './fascia/fascia-show.component';
import { FasciaEditComponent } from './fascia/fascia-edit.component';
import { FasciaListComponent } from './fascia/fascia-list.component';
import { FasciaService } from './fascia/fascia.service';
import { AttributoService } from './attributo/attributo.service';

@NgModule({
  declarations: [

    ConfigurazioneSectionComponent,

    ConfigurazioneComponent,
    ConfigurazioneItemComponent,

    UtenteShowComponent,
    UtenteListComponent,
    UtenteEditComponent,

    RuoloListComponent,
    RuoloEditComponent,
    RuoloShowComponent,

    RuoloUtenteListComponent,
    RuoloUtenteEditComponent,
    RuoloUtenteShowComponent,
    
    CruscottoListComponent,
    CruscottoEditComponent,
    CruscottoShowComponent,

    ContestoListComponent,
    ContestoEditComponent,
    ContestoShowComponent,

    FasciaListComponent,
    FasciaEditComponent,
    FasciaShowComponent,

    TipoGerarchiaListComponent,
    TipoGerarchiaEditComponent,
    TipoGerarchiaShowComponent,

    TipoEntitaOrganizzativaListComponent,
    TipoEntitaOrganizzativaEditComponent,
    TipoEntitaOrganizzativaShowComponent,
    TipoEntitaOrganizzativaAttributoListComponent,
    TipoEntitaOrganizzativaAttributoEditComponent,
    TipoEntitaOrganizzativaAttributoShowComponent,

    CategoriaTipiEoListComponent,
    CategoriaTipiEoEditComponent,
    CategoriaTipiEoShowComponent,

    TipoGerarchiaStrutturaListComponent,
    TipoGerarchiaStrutturaEditComponent,
    TipoGerarchiaStrutturaShowComponent,

    TipoEntitaLocaleListComponent,
    TipoEntitaLocaleEditComponent,
    TipoEntitaLocaleShowComponent,

    HelpDeskComponent
  ],
  imports: [
    FormsModule,
    ReactiveFormsModule,

    SharedModule,

    ConfigurazioneRoutingModule

  ],
  providers: [
    // Servizi necessari solo al ConfigurazioneModule.
    TipoGerarchiaService,
    UtenteService,
    RuoloService,
    ContestoService,
    FasciaService,
    AttributoService,
    TipoEntitaOrganizzativaService,
    TipoEntitaOrganizzativaAttributoService,
    TipoEntitaOrganizzativaAttributoValoreService,
    CategoriaTipiEoService,
    TipoEntitaLocaleService,
    TipoGerarchiaStrutturaService,
    RuoloUtenteService,
    CruscottoService,

    PersonaService,
    EntitaOrganizzativaService,

    HelpDeskService
  ]

})
export class ConfigurazioneModule {}
