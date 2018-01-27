import {Component} from '@angular/core';
import {BCHelper} from '../shared/helpers/breadcrumbs-helper';

@Component({
  selector: 'app-configurazione',
  template:
      `
      <app-layout-title [title]="'configurazione'"></app-layout-title>

      <p>Riepilogo delle configurazioni.</p>
  `
})
export class ConfigurazioneComponent {

  // breadCrumbs = BCHelper.BREADCRUMBS_CONFIGURAZIONE;

}
