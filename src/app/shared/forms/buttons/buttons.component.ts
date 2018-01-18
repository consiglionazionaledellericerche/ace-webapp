import {Component, Input} from '@angular/core';

/**
 * Bottoni di una generica form.
 *
 * @Input disable disabilita il create-button.
 *
 * @Input backRout rotta percorsa dal cancel-button.
 *
 */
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

