import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-buttons-layout',
  template:
      `
    <div [ngClass]="{'row':true, 'form-group pt-2 pb-2':!isModal}"> 
      <div class="col-sm-2"></div>
      <div class="col-sm-10">
        <ng-content></ng-content>
      </div>
    </div>
  `})
export class ButtonsLayoutComponent {
  @Input() isModal = false;
}

