import {Component, Input, Optional} from '@angular/core';
import { BsModalRef } from 'ngx-bootstrap/modal';

@Component({
  selector: 'app-button-cancel',
  template: `

    <button *ngIf="isModal" type="button" class="btn btn-sm btn-secondary mr-1" (click)="modalRef.hide()"> {{ "cancel" | translate}} </button>

    <button *ngIf="!isModal" type="button" class="btn btn-sm btn-secondary mr-1" [queryParams]="queryParams"
              [routerLink]="route" fragment="{{ fragment }}"> {{ "cancel" | translate}} </button>
  `
})
export class ButtonCancelComponent {

  constructor(@Optional() public modalRef: BsModalRef){};

  @Input() route: string;

  @Input() fragment: null;

  @Input() queryParams = {};

  @Input() isModal = false;
}

