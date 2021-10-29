import {Component, Input, Optional} from '@angular/core';
import { BsModalRef } from 'ngx-bootstrap/modal';

@Component({
  selector: 'app-button-back',
  template: `
    <button *ngIf="isModal" type="button" class="btn btn-sm btn-secondary" (click)="modalRef.hide()"> {{ "back" | translate}} </button>

    <button *ngIf="!isModal" type="button" class="btn btn-sm btn-secondary"
                     [queryParams]="queryparams" fragment="{{ fragment }}" [routerLink]="[route]" > {{ "back" | translate}} </button> `
})
export class ButtonBackComponent {

  constructor(@Optional() public modalRef: BsModalRef){};

  @Input() route = '..';

  @Input() queryparams = {};

  @Input() fragment: null;

  @Input() isModal = false;
}

