import {Component, EventEmitter, Input, Output} from '@angular/core';
import 'rxjs/add/operator/distinctUntilChanged';
import {Legend} from '../../../common/legend.model';

@Component({
  selector: 'app-layout-legend',
  template: `
    <span
      tooltip="{{ legend.text }}"
      placement="right"
      triggers="mouseenter:mouseleave">
      <i class="fa fa-{{ legend.icon }} text-{{ legend.color }}" aria-hidden="true" (click)="onClickIcon.emit()"></i>
      <em *ngIf="showText">{{ legend.text }}</em>
    </span>
  `
})
export class LayoutLegendComponent {

  @Input() legend: Legend;

  @Input() showText = true;

  @Output() onClickIcon = new EventEmitter();

}

