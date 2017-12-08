import {NgModule} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';

import {EntitaOrganizzativeListComponent} from './entita-organizzative/list/entita-organizzative-list.component';
import {EntitaOrganizzativeShowComponent} from './entita-organizzative/show/entita-organizzative-show.component';
import {RuoliShowComponent} from './ruoli/show/ruoli-show.component';
import {RuoliCreateComponent} from './ruoli/create/ruoli-create.component';
import {RuoliListComponent} from './ruoli/list/ruoli-list.component';
import {AdminRoutingModule} from './admin-routing.module';
import {AdminService} from './admin.service';
import {NgTreeViewModule} from 'ng-treeview';
import {GerarchiaComponent} from './entita-organizzative/gerarchia/gerarchia.component';
import {SharedModule} from '../shared/shared.module';

@NgModule({
  declarations: [
    RuoliListComponent,
    RuoliCreateComponent,
    RuoliShowComponent,

    GerarchiaComponent,

    EntitaOrganizzativeShowComponent,
    EntitaOrganizzativeListComponent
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
    AdminService
  ]

})
export class AdminModule {}
