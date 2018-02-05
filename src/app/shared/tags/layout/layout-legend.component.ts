import {Component, Input} from '@angular/core';
import 'rxjs/add/operator/distinctUntilChanged';
import {Legend} from '../../../common/legend.model';

@Component({
  selector: 'app-layout-legend',
  template: `
    <small
      tooltip="{{ legend.text }}"
      placement="right"
      triggers="mouseenter:mouseleave">
      <i class="fa fa-{{ legend.icon }} text-{{ legend.color }}" aria-hidden="true"></i>
      <em *ngIf="showText">{{ legend.text }}</em>
    </small>
  `
})
export class LayoutLegendComponent {

  @Input() legend: Legend;

  @Input() showText = true;

}

