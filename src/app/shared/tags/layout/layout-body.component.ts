import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-body-layout',
  template: `

    <div [ngClass]="{'modal-body':isModal}">
      <ng-content></ng-content>
    </div>
  `
})
export class BodyLayoutComponent {

  @Input() isModal = false;

}

