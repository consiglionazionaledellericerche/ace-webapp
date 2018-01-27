import {NgModule} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';

import {EntitaOrganizzativeListComponent} from './entita-organizzative/list/entita-organizzative-list.component';
import {EntitaOrganizzativeShowComponent} from './entita-organizzative/show/entita-organizzative-show.component';
import {RuoloShowComponent} from '../configurazione/ruolo/ruolo-show.component';
import {RuoloEditComponent} from '../configurazione/ruolo/ruolo-edit.component';
import {RuoloListComponent} from '../configurazione/ruolo/ruolo-list.component';
import {AdminRoutingModule} from './admin-routing.module';
import {AdminService} from './admin.service';
import {GerarchiaComponent} from './entita-organizzative/gerarchia/gerarchia.component';
import {SharedModule} from '../shared/shared.module';
import {RuoloService} from '../configurazione/ruolo/ruolo.service';
import {TipoGerarchiaService} from '../configurazione/tipo-gerarchia/tipo-gerarchia.service';
import {NgTreeViewModule} from 'ng-treeview';

@NgModule({
  declarations: [
    GerarchiaComponent,

    EntitaOrganizzativeShowComponent,
    EntitaOrganizzativeListComponent,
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
    TipoGerarchiaService, // capire se sono usati
    RuoloService          // capire se sono usati
  ]

})
export class AdminModule {}
