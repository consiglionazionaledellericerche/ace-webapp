import {NgModule} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {SiperRecapitoShowComponent} from './siperrecapito/siper-recapito-show.component';
import {SharedModule} from '../shared/shared.module';
import {SiperRecapitoService} from './siperrecapito/siper-recapito.service';

@NgModule({
  declarations: [
    SiperRecapitoShowComponent
  ],
  imports: [
    FormsModule,
    ReactiveFormsModule,
    SharedModule
  ],
  providers: [
    SiperRecapitoService
  ],
  exports: [
    SiperRecapitoShowComponent
  ],
  entryComponents: [
    SiperRecapitoShowComponent
  ]
})
export class SiperModule {}