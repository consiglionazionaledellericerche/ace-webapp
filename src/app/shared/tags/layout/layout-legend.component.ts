import {Component, EventEmitter, Input, Output} from '@angular/core';
import 'rxjs/add/operator/distinctUntilChanged';
import {Legend} from '../../../common/legend.model';

@Component({
  selector: 'app-layout-legend',
  template: `

  `
})
export class LayoutLegendComponent {

  @Input() legend: Legend;

  @Input() showText = true;

}

