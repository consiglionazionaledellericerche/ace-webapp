import {NgModule} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';

import {EntitaOrganizzativeListComponent} from './entita-organizzative/list/entita-organizzative-list.component';
import {EntitaOrganizzativeShowComponent} from './entita-organizzative/show/entita-organizzative-show.component';
import {RuoloShowComponent} from './ruolo/show/ruolo-show.component';
import {RuoloCreateComponent} from './ruolo/create/ruolo-create.component';
import {RuoloListComponent} from './ruolo/list/ruolo-list.component';
import {AdminRoutingModule} from './admin-routing.module';
import {AdminService} from './admin.service';
import {GerarchiaComponent} from './entita-organizzative/gerarchia/gerarchia.component';
import {SharedModule} from '../shared/shared.module';
import {RuoloService} from './ruolo/ruolo.service';
import {TipoGerarchiaShowComponent} from './tipo-gerarchia/show/tipo-gerarchia-show.component';
import {TipoGerarchiaListComponent} from './tipo-gerarchia/list/tipo-gerarchia-list.component';
import {TipoGerarchiaCreateComponent} from './tipo-gerarchia/create/tipo-gerarchia-create.component';
import {TipoGerarchiaService} from './tipo-gerarchia/tipo-gerarchia.service';
import {NgTreeViewModule} from 'ng-treeview';
import {TranslateLoader, TranslateModule} from '@ngx-translate/core';

@NgModule({
  declarations: [
    RuoloListComponent,
    RuoloCreateComponent,
    RuoloShowComponent,

    GerarchiaComponent,

    EntitaOrganizzativeShowComponent,
    EntitaOrganizzativeListComponent,

    TipoGerarchiaListComponent,
    TipoGerarchiaCreateComponent,
    TipoGerarchiaShowComponent

  ],
  imports: [
    FormsModule,
    ReactiveFormsModule,

    SharedModule,
    AdminRoutingModule,

    NgTreeViewModule.forRoot()
  ],
  providers: [
    // Servizi necessari solo al AdminModule.
    AdminService,
    TipoGerarchiaService,
    RuoloService
  ]

})
export class AdminModule {}
