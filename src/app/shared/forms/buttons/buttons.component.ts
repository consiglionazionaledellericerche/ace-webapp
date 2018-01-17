import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-buttons',
  template:
      `
    <div class="form-group row">
      <div class="col-sm-2"></div>
      <div class="col-sm-10">
        <app-button-cancel  *ngIf="backRoute" route="{{ backRoute }}"></app-button-cancel>
        <app-button-create [disable]="disable"></app-button-create>
      </div>
    </div>
  `})
export class ButtonsComponent {

  @Input() disable: boolean;
  @Input() backRoute: string;

}

