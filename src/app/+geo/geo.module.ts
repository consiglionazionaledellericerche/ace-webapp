import {NgModule} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {GeoIndirizzoCreateComponent} from './geoindirizzo/geo-indirizzo-create.component';
import {SharedModule} from '../shared/shared.module';
import {GeoStradarioService} from './stradario/stradario.service';
import {GeoIndirizzoService} from './geoindirizzo/geo-indirizzo.service';
import {GeoCapService} from './geocap/geo-cap.service';
import {GeoComuneService} from './geocomune/geo-comune.service';
import {GeoNazioneService} from './geonazione/geo-nazione.service';

@NgModule({
  declarations: [
     GeoIndirizzoCreateComponent
  ],
  imports: [
    FormsModule,
    ReactiveFormsModule,
    SharedModule
  ],
  providers: [
    GeoStradarioService,
    GeoIndirizzoService,
    GeoCapService,
    GeoComuneService,
    GeoNazioneService
  ],
  exports: [
    GeoIndirizzoCreateComponent
  ],
  entryComponents: [
    GeoIndirizzoCreateComponent
  ]
})
export class GeoModule {}
